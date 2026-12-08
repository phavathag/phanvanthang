#!/usr/bin/env python3
import copy
import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

PATH = Path(__file__).resolve().parents[1] / 'scripts' / 'verify-hsk79-dialogue-orthography.py'
spec = importlib.util.spec_from_file_location('orthography', PATH)
m = importlib.util.module_from_spec(spec)
spec.loader.exec_module(m)


def fixture():
    source = {'metadata': {'level': '7-9'}, 'exams': []}
    pinyin, vi = {'entries': []}, {'entries': []}
    review = {**{k: pin[1] for k, pin in m.PINS.items()}, 'status': m.STATUS,
              'convention': 'lexical-display-spacing-and-numerals-only', 'entries': []}
    for i in range(1, 4):
        questions = []
        for j in range(3):
            qid = f'synthetic-{i}-{j}'
            numeric = (i, j) == (3, 2)
            zh = '\u7537\uff1a\u5199\u51fa\u3002\n\u5973\uff1a\u597d' + ('35%' if numeric else '') + '\u3002'
            old = 'Nán: Xiě chū.\nNǚ: Hǎo' + (' bǎifēnzhī sānshíwǔ' if numeric else '') + '.'
            translated = 'Nam: Viet ra.\nNu: Tot.'
            questions.append({'id': qid, 'type': 'mcq', 'audio_script_zh': zh,
                              'options': {'A': 'one', 'B': 'two', 'C': 'three'}, 'answer': 'A'})
            pinyin['entries'].append({'questionId': qid, 'replacementPinyin': old})
            vi['entries'].append({'questionId': qid, 'replacementTranslationVi': translated})
            edits = [{'turn': 1, 'before': 'Xiě chū', 'after': 'Xiěchū', 'kind': 'spacing', 'rule': '6.1.2.4'}]
            if numeric:
                edits.append({'turn': 2, 'before': m.NUMBERS['35%'], 'after': '35%', 'kind': 'numeric-display', 'rule': '6.1.5.1'})
            display = old
            for edit in edits:
                display = display.replace(edit['before'], edit['after'])
            review['entries'].append({'questionId': qid, 'originalPinyinSha256': m.digest(old),
                'translationTextSha256': m.digest(translated), 'edits': edits, 'displayPinyin': display,
                'answerReview': {'proposedKey': 'A', 'evidenceZh': ['\u5199\u51fa'], 'noteVi': 'Draft note.'},
                'translationReviewVi': 'Draft note.'})
        source['exams'].append({'exam_number': i, 'sections': [{'section_id': 'listening',
                                'parts': [{'part_number': 2, 'questions': questions}]}]})
    return source, pinyin, vi, review


class OrthographyTests(unittest.TestCase):
    def test_complete_nonmutation(self):
        args = fixture()
        before = copy.deepcopy(args)
        self.assertEqual(m.verify(*args), {'status': m.STATUS, 'dialogues': 9, 'turns': 18,
                         'spacingEdits': 9, 'numericDisplayEdits': 1, 'evidenceSpans': 9,
                         'keyDistribution': {'A': 9, 'B': 0, 'C': 0}})
        self.assertEqual(args, before)

    def test_reject_tone_or_text_change(self):
        for after in ('Xièchū', 'Xiěchú', 'Xiě', 'Xiěchū!', 'Xiěchū\n'):
            args = fixture()
            e = args[-1]['entries'][0]
            e['edits'][0]['after'] = after
            e['displayPinyin'] = e['displayPinyin'].replace('Xiěchū', after)
            with self.assertRaises(ValueError):
                m.verify(*args)

    def test_reject_missing_duplicate_and_wrong_turn(self):
        for change in (lambda d: d['entries'].pop(), lambda d: d['entries'].__setitem__(1, d['entries'][0]),
                       lambda d: d['entries'][0]['edits'][0].__setitem__('turn', 2),
                       lambda d: d['entries'][0]['edits'][0].__setitem__('before', 'absent')):
            args = fixture()
            change(args[-1])
            with self.assertRaises(ValueError):
                m.verify(*args)

    def test_reject_numeric_substitution(self):
        for after in ('10%', '36%', '35'):
            args = fixture()
            e = args[-1]['entries'][-1]
            e['edits'][-1]['after'] = after
            e['displayPinyin'] = e['displayPinyin'].replace('35%', after)
            with self.assertRaises(ValueError):
                m.verify(*args)
        args = fixture()
        args[0]['exams'][-1]['sections'][0]['parts'][0]['questions'][-1]['audio_script_zh'] = '\u7537\uff1a\u5199\u51fa\u3002\n\u5973\uff1a\u597d\u3002'
        with self.assertRaises(ValueError):
            m.verify(*args)

    def test_reject_hash_key_evidence_and_render(self):
        for change in (lambda e: e.__setitem__('originalPinyinSha256', 'bad'),
                       lambda e: e.__setitem__('translationTextSha256', 'bad'),
                       lambda e: e.__setitem__('displayPinyin', 'wrong'),
                       lambda e: e['answerReview'].__setitem__('proposedKey', 'B'),
                       lambda e: e['answerReview'].__setitem__('evidenceZh', ['absent'])):
            args = fixture()
            change(args[-1]['entries'][0])
            with self.assertRaises(ValueError):
                m.verify(*args)
        with self.assertRaises(ValueError):
            json.loads('{"x":1,"x":2}', object_pairs_hook=m.unique)

    def test_cli_invalid_inputs(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / 'wrong.json'
            path.write_bytes(b'x' * 123919)
            link = Path(tmp) / 'link.json'
            link.symlink_to(path)
            for candidate in (path, link, Path(tmp) / 'missing'):
                run = subprocess.run([sys.executable, '-I', '-B', '-S', str(PATH), str(candidate),
                                      str(path), str(path), str(path)], capture_output=True, text=True)
                self.assertEqual(run.returncode, 2)
                self.assertEqual(run.stdout, '')
                self.assertNotIn(str(candidate), run.stderr)
            self.assertEqual(path.read_bytes(), b'x' * 123919)


if __name__ == '__main__':
    unittest.main()
