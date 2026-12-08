"""Synthetic regression tests for HSK1 reference shape and open-response gates."""
import copy
import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

SCRIPT = Path(__file__).resolve().parents[1] / 'scripts/audit-hsk-mock.py'
spec = importlib.util.spec_from_file_location('audit_mock', SCRIPT)
audit = importlib.util.module_from_spec(spec)
spec.loader.exec_module(audit)


def fixture(level=1):
    # Three skills in the HSK1 reference; four in this HSK2 fixture.
    skills = ('listening', 'reading', 'speaking') if level == 1 else (
        'listening', 'reading', 'writing', 'speaking')
    sections = []
    for i, skill in enumerate(skills):
        q = {'id': f'SYNTHETIC_PRIVATE_{i}', 'type': 'mcq',
             'options': {'A': 'private-a', 'B': 'private-b'}, 'answer': 'A'}
        if skill == 'speaking':
            q = {'id': f'SYNTHETIC_PRIVATE_{i}', 'type': 'qa_speaking',
                 'sample_answers': ['private-sample']}
        sections.append({'section_id': skill, 'duration_minutes': 5,
                         'max_score': 2, 'parts': [
                             {'points_per_question': 2, 'questions': [q]}]})
    n = len(skills)
    return {'metadata': {'level': level, 'total_exams': 1, 'questions_per_exam': n,
                         'total_questions': n,
                         'scoring': {**dict.fromkeys(skills, 2), 'total': n * 2,
                                     'passing': 1}},
            'exams': [{'exam_id': 'SYNTHETIC_PRIVATE_EXAM', 'exam_number': 1,
                       'level': level, 'total_score': n * 2, 'passing_score': 1,
                       'duration_minutes': n * 5, 'sections': sections}]}


def question(data, skill):
    section = next(s for s in data['exams'][0]['sections'] if s['section_id'] == skill)
    return section['parts'][0]['questions'][0]


def raw(data):
    return json.dumps(data).encode('utf-8')


def report(data):
    return audit.audit(raw(data))


def codes(data):
    return {x['code'] for x in report(data)['findings']}


class ReferenceShape(unittest.TestCase):
    def test_level1_three_skills_no_fake_writing(self):
        r = report(fixture())
        self.assertEqual(r['exams'][0]['counts'], {'listening': 1, 'reading': 1, 'speaking': 1})
        self.assertEqual(r['total_questions'], 3)
        self.assertEqual(r['exams'][0]['computed_points'], 6)
        self.assertEqual(r['summary'], {'review': 1})
        self.assertEqual(r['scope'], 'reference-structure-only-not-official-hsk')
        self.assertEqual(r['import_status'], 'NOT IMPORTED / NOT APPROVED')

    def test_level1_missing_skill_is_blocking(self):
        data = fixture()
        data['exams'][0]['sections'].pop(1)
        self.assertTrue({'missing-section', 'question-count-mismatch',
                         'computed-score-mismatch'} <= codes(data))

    def test_level1_unexpected_writing_metadata_and_section_rejected(self):
        data = fixture()
        data['metadata']['scoring']['writing'] = 2
        with self.assertRaises(ValueError):
            report(data)
        data = fixture()
        data['exams'][0]['sections'][1]['section_id'] = 'writing'
        with self.assertRaises(ValueError):
            report(data)

    def test_level2_four_skills_preserved(self):
        data = fixture(2)
        r = report(data)
        self.assertEqual(r['total_questions'], 4)
        self.assertEqual(r['summary'], {'review': 1})
        self.assertIn('writing', r['exams'][0]['counts'])
        data['metadata']['scoring'].pop('writing')
        with self.assertRaises(ValueError):
            report(data)

    def test_level1_score_and_duplicate_section_checks_preserved(self):
        data = fixture()
        data['exams'][0]['sections'][1]['max_score'] = 3
        self.assertIn('section-score-mismatch', codes(data))
        data = fixture()
        data['exams'][0]['sections'][1]['section_id'] = 'listening'
        self.assertTrue({'duplicate-section', 'missing-section'} <= codes(data))

    def test_explicit_open_skill_and_fixed_key_blocked(self):
        data = fixture(2)
        question(data, 'listening').update(type='qa_speaking')
        self.assertTrue({'open-response-skill-mismatch', 'open-response-has-fixed-key',
                         'open-response-manual-review'} <= codes(data))
        question(data, 'speaking')['answer'] = 'private-fixed-key'
        finding = [f for f in report(data)['findings']
                   if f['code'] == 'open-response-has-fixed-key']
        self.assertEqual({f['section'] for f in finding}, {'listening', 'speaking'})
        question(data, 'writing').update(type='practical_writing')
        question(data, 'writing').pop('answer')
        self.assertFalse(any(f['section'] == 'writing' and f['severity'] == 'blocking'
                             for f in report(data)['findings']))

    def test_open_short_answer_still_manual_only(self):
        data = fixture()
        question(data, 'reading').update(type='short_answer')
        findings = [f for f in report(data)['findings'] if f['section'] == 'reading']
        self.assertEqual([f['code'] for f in findings], ['open-response-manual-review'])

    def test_cli_exit_privacy_and_no_write(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / 'private-source.json'
            data = fixture()
            before = raw(data)
            path.write_bytes(before)
            args = [sys.executable, '-I', '-B', '-S', str(SCRIPT), '--reference', str(path)]
            run = subprocess.run(args, capture_output=True, timeout=20)
            self.assertEqual(run.returncode, 0)
            self.assertEqual(run.stderr, b'')
            self.assertEqual(path.read_bytes(), before)
            for text in (b'SYNTHETIC_PRIVATE', b'private-sample', b'private-a',
                         str(path).encode()):
                self.assertNotIn(text, run.stdout + run.stderr)
            question(data, 'speaking')['answer'] = 'private-fixed-key'
            path.write_bytes(raw(data))
            run = subprocess.run(args, capture_output=True, timeout=20)
            self.assertEqual(run.returncode, 1)
            self.assertNotIn(b'private-fixed-key', run.stdout + run.stderr)
            self.assertEqual(list(Path(directory).iterdir()), [path])


if __name__ == '__main__':
    unittest.main()
