"""Synthetic fixtures only; do not copy private reference exams into CI."""
import copy
import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

SCRIPT = Path(__file__).resolve().parents[1] / 'scripts/audit-hsk-mock.py'
spec = importlib.util.spec_from_file_location('audit_hsk_mock', SCRIPT)
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)


def fixture():
    skills = module.SKILLS
    sections = []
    for i, skill in enumerate(skills):
        questions = [{'id': 'synthetic-' + str(i), 'type': 'mcq',
                      'options': {'A': 'private-example-a', 'B': 'private-example-b'},
                      'answer': 'A'}]
        section = {'section_id': skill, 'duration_minutes': 5, 'max_score': 2}
        if skill == 'speaking':
            section.update(points_per_question=2, questions=questions)
        else:
            section['parts'] = [{'points_per_question': 2, 'questions': questions}]
        sections.append(section)
    return {'metadata': {'level': 5, 'total_exams': 1, 'questions_per_exam': 4,
                         'total_questions': 4,
                         'scoring': {**dict.fromkeys(skills, 2), 'total': 8, 'passing': 5}},
            'exams': [{'exam_id': 'private-id', 'exam_number': 1, 'level': 5,
                       'total_score': 8, 'passing_score': 5, 'duration_minutes': 20,
                       'sections': sections}]}


def encode(data):
    return json.dumps(data, ensure_ascii=False).encode('utf-8')


def questions(data, section=0):
    sec = data['exams'][0]['sections'][section]
    return sec['parts'][0]['questions'] if 'parts' in sec else sec['questions']


def codes(data):
    return {f['code'] for f in module.audit(encode(data))['findings']}


class TestAudit(unittest.TestCase):
    def test_structure_and_privacy(self):
        data = fixture()
        report = module.audit(encode(data))
        self.assertEqual(report['findings'], [])
        self.assertEqual(report['total_questions'], 4)
        self.assertEqual(report['exams'][0]['computed_points'], 8)
        self.assertEqual(report['exams'][0]['counts'], dict.fromkeys(module.SKILLS, 1))
        self.assertEqual(report['import_status'], 'NOT IMPORTED / NOT APPROVED')
        for secret in ('private-example', 'private-id', 'synthetic-'):
            self.assertNotIn(secret, json.dumps(report))

    def test_totals_and_scoring(self):
        data = fixture()
        data['metadata']['total_questions'] = 5
        data['metadata']['questions_per_exam'] = 5
        data['exams'][0]['duration_minutes'] = 21
        data['exams'][0]['sections'][0]['max_score'] = 3
        self.assertTrue({'total-question-count-mismatch', 'question-count-mismatch',
                         'duration-mismatch', 'section-score-mismatch'} <= codes(data))

    def test_duplicate_ids_and_bad_keys(self):
        data = fixture()
        questions(data, 1)[0]['id'] = questions(data)[0]['id']
        questions(data)[0]['answer'] = 'C'
        questions(data, 2)[0].update(type='true_false', answer=1)
        self.assertTrue({'duplicate-question-id', 'invalid-mcq-key',
                         'invalid-boolean-key'} <= codes(data))

    def test_uniform_keys_and_open_response(self):
        data = fixture()
        part = questions(data)
        for i in range(4):
            part.append({**copy.deepcopy(part[0]), 'id': 'extra-' + str(i)})
        questions(data, 3)[0].update(type='qa_speaking', sample_answers=['private-example'])
        report = module.audit(encode(data))
        self.assertIn('uniform-mcq-key', {f['code'] for f in report['findings']})
        self.assertIn('open-response-manual-review', {f['code'] for f in report['findings']})
        self.assertEqual(report['exams'][0]['open_responses'], 1)

    def test_ordering_preserves_indivisible_and_duplicate_tokens(self):
        self.assertTrue(module.can_reconstruct(['a', 'a', 'b'], 'a, b a.'))
        self.assertFalse(module.can_reconstruct(['ab', 'x'], 'axb'))
        self.assertIsNone(module.can_reconstruct(['a'] * 13, 'a' * 13))
        data = fixture()
        questions(data, 2)[0].update(type='sentence_ordering', words=['ab', 'x'], answer='axb')
        self.assertIn('ordering-key-not-reconstructible', codes(data))
        questions(data, 2)[0].update(words=['a', 'a'], answer='aa')
        self.assertIn('repeated-ordering-token', codes(data))
        self.assertNotIn('ordering-key-not-reconstructible', codes(data))

    def test_half_point_scoring_and_new_open_types(self):
        data = fixture()
        writing = data['exams'][0]['sections'][2]
        writing['max_score'] = 5
        group = writing['parts'][0]
        group['points_per_question'] = 2.5
        group['questions'] = [
            {'id': 'synthetic-open-1', 'type': 'summary_writing'},
            {'id': 'synthetic-open-2', 'type': 'essay_150_chars'},
        ]
        data['metadata']['scoring'].update(writing=5, total=11)
        data['metadata'].update(questions_per_exam=5, total_questions=5)
        data['exams'][0]['total_score'] = 11
        result = module.audit(encode(data))
        self.assertEqual(result['summary'], {'review': 2})
        self.assertEqual(result['exams'][0]['computed_points'], 11)
        self.assertEqual(result['exams'][0]['open_responses'], 2)
        group['questions'].pop()
        result = module.audit(encode(data))
        self.assertEqual(result['exams'][0]['computed_points'], 8.5)
        self.assertIn('section-score-mismatch', {f['code'] for f in result['findings']})

    def test_invalid_point_weights_fail_closed(self):
        data = fixture()
        group = data['exams'][0]['sections'][0]['parts'][0]
        for invalid in (True, 0, -0.5, 0.25, 2.1, 10000.5, '2.5'):
            with self.subTest(weight=invalid), self.assertRaises(ValueError):
                group['points_per_question'] = invalid
                module.audit(encode(data))
        group['points_per_question'] = 2.5
        raw = encode(data).replace(b'2.5', b'2.50000000000000000000000000000001')
        with self.assertRaises(ValueError):
            module.audit(raw)

    def test_invalid_json_and_shape(self):
        for raw in (b'{}', b'{"metadata":{}, "metadata":{}}', b'{"value":NaN}'):
            with self.subTest(raw=raw), self.assertRaises(ValueError):
                module.audit(raw)
        data = fixture()
        data['metadata']['total_exams'] = True
        with self.assertRaises(ValueError):
            module.audit(encode(data))
        data = fixture()
        data['exams'][0]['sections'][0]['questions'] = questions(data)
        with self.assertRaises(ValueError):
            module.audit(encode(data))

    def test_cli_exit_and_no_writes(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / 'private.json'
            data = fixture()
            raw = encode(data)
            path.write_bytes(raw)
            args = [sys.executable, str(SCRIPT), '--reference', str(path)]
            result = subprocess.run(args, capture_output=True, check=False)
            self.assertEqual(result.returncode, 0)
            self.assertEqual(json.loads(result.stdout)['total_questions'], 4)
            self.assertEqual(path.read_bytes(), raw)
            data['metadata']['total_questions'] = 5
            path.write_bytes(encode(data))
            result = subprocess.run(args, capture_output=True, check=False)
            self.assertEqual(result.returncode, 1)
            path.write_text('{"secret": "do-not-print"}', encoding='utf-8')
            result = subprocess.run(args, capture_output=True, check=False)
            self.assertEqual(result.returncode, 2)
            self.assertNotIn(b'do-not-print', result.stdout + result.stderr)
            self.assertEqual(list(Path(directory).iterdir()), [path])


if __name__ == '__main__':
    unittest.main()
