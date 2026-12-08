#!/usr/bin/env python3
import copy
import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

PATH = Path(__file__).resolve().parents[1] / 'scripts' / 'verify-hsk79-dialogue-options.py'
spec = importlib.util.spec_from_file_location('options', PATH)
m = importlib.util.module_from_spec(spec)
spec.loader.exec_module(m)


def fixture():
    source = {'metadata': {'level': '7-9'}, 'exams': []}
    prior = {'entries': []}
    draft = {'sourceSha256': m.SOURCE_PIN[1], 'reviewSha256': m.REVIEW_PIN[1], 'status': m.STATUS, 'entries': []}
    for i in range(1, 4):
        questions = []
        for j, label in enumerate(m.LABELS):
            qid = f'synthetic-{i}-{j}'
            q = {'id': qid, 'type': 'mcq', 'audio_script_zh': '\u597d\u3002', 'question_vi': 'Question?',
                 'options': {'A': 'old correct', 'B': 'old B', 'C': 'old C'}, 'answer': 'A'}
            questions.append(q)
            prior['entries'].append({'questionId': qid, 'answerReview': {'proposedKey': 'A', 'evidenceZh': ['\u597d']}})
            mapping = dict(zip(m.LABELS, m.LABELS[-j:]+m.LABELS[:-j] if j else m.LABELS))
            options = {k: 'new correct' if k == label else 'new wrong '+k for k in m.LABELS}
            draft['entries'].append({'questionId': qid, 'originalQuestionSha256': m.digest(q), 'originalAnswer': 'A',
                'newToOld': mapping, 'proposedOptions': options, 'proposedAnswer': label,
                'rationalesVi': dict.fromkeys(m.LABELS, 'Reason.'), 'evidenceZh': ['\u597d']})
        source['exams'].append({'exam_number': i, 'sections': [{'section_id': 'listening',
                                'parts': [{'part_number': 2, 'questions': questions}]}]})
    return source, prior, draft


class OptionsTests(unittest.TestCase):
    def test_complete_and_nonmutation(self):
        args = fixture()
        before = copy.deepcopy(args)
        report, packet = m.verify(*args)
        self.assertEqual(report, {'status': m.STATUS, 'dialogues': 9, 'newDistractors': 18,
            'correctWordingChanged': 9, 'proposedPositionChanges': 6, 'evidenceSpans': 9,
            'originalDistribution': {'A': 9, 'B': 0, 'C': 0}, 'proposedDistribution': dict.fromkeys(m.LABELS, 3)})
        self.assertEqual(len(packet['items']), 9)
        self.assertEqual(args, before)

    def test_blind_whitelist(self):
        _, packet = m.verify(*fixture())
        self.assertEqual(set(packet), {'status', 'items'})
        self.assertEqual([x['itemId'] for x in packet['items']], [f'D{i:02}' for i in range(1, 10)])
        for item in packet['items']:
            self.assertEqual(set(item), {'itemId', 'scriptZh', 'questionVi', 'optionsVi'})
        for secret in ('synthetic-', 'newToOld', 'proposedAnswer', 'rationalesVi', 'evidenceZh', 'Reason.', 'old correct'):
            self.assertNotIn(secret, json.dumps(packet, ensure_ascii=False))

    def test_reject_wrong_mapping_and_key(self):
        for change in (lambda e: e['newToOld'].__setitem__('B', 'A'),
                       lambda e: e.__setitem__('proposedAnswer', 'B'),
                       lambda e: e.__setitem__('originalAnswer', 'B'),
                       lambda e: e['newToOld'].__setitem__('A', 'D')):
            args = fixture()
            change(args[2]['entries'][0])
            with self.assertRaises(ValueError):
                m.verify(*args)

    def test_reject_duplicate_empty_old_and_missing_options(self):
        for change in (lambda e: e['proposedOptions'].__setitem__('B', 'NEW CORRECT'),
                       lambda e: e['proposedOptions'].__setitem__('B', 'old B'),
                       lambda e: e['proposedOptions'].__setitem__('B', ''),
                       lambda e: e['proposedOptions'].pop('B'),
                       lambda e: e['rationalesVi'].__setitem__('B', 'Reason\nextra')):
            args = fixture()
            change(args[2]['entries'][0])
            with self.assertRaises(ValueError):
                m.verify(*args)

    def test_reject_stale_evidence_scope_and_hash(self):
        for change in (lambda d: d['entries'].pop(), lambda d: d['entries'].__setitem__(1, d['entries'][0]),
                       lambda d: d.__setitem__('status', 'APPROVED'), lambda d: d.__setitem__('reviewSha256', 'bad'),
                       lambda d: d['entries'][0].__setitem__('originalQuestionSha256', 'bad'),
                       lambda d: d['entries'][0].__setitem__('evidenceZh', ['absent'])):
            args = fixture()
            change(args[2])
            with self.assertRaises(ValueError):
                m.verify(*args)
        with self.assertRaises(ValueError):
            json.loads('{"x":1,"x":2}', object_pairs_hook=m.unique)

    def test_reject_valid_mapping_but_unbalanced(self):
        args = fixture()
        e = args[2]['entries'][0]
        e['newToOld'] = {'A': 'B', 'B': 'A', 'C': 'C'}
        e['proposedAnswer'] = 'B'
        with self.assertRaises(ValueError):
            m.verify(*args)

    def test_cli_rejects_unpinned_missing_symlink(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / 'wrong.json'
            path.write_bytes(b'x' * m.SOURCE_PIN[0])
            link = Path(tmp) / 'link.json'
            link.symlink_to(path)
            for candidate in (path, link, Path(tmp) / 'missing.json'):
                result = subprocess.run([sys.executable, '-I', '-B', '-S', str(PATH), str(candidate),
                                         str(path), str(path), '--blind'], capture_output=True, text=True)
                self.assertEqual(result.returncode, 2)
                self.assertEqual(result.stdout, '')
                self.assertNotIn(str(candidate), result.stderr)
            self.assertEqual(path.read_bytes(), b'x' * m.SOURCE_PIN[0])


if __name__ == '__main__':
    unittest.main()
