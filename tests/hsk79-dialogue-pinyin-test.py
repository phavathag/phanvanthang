#!/usr/bin/env python3
import copy
import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

PATH = Path(__file__).resolve().parents[1] / 'scripts' / 'verify-hsk79-dialogue-pinyin.py'
spec = importlib.util.spec_from_file_location('dialogue_pinyin', PATH)
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)


def fixture():
    source = {'metadata': {'level': '7-9'}, 'exams': [
        {'exam_number': i, 'sections': [{'section_id': 'listening', 'parts': [
            {'part_number': 2, 'questions': [
                {'id': f'synthetic-{i}-{j}', 'type': 'mcq',
                 'audio_script_zh': '男：你好？\n女：好。',
                 'audio_script_pinyin': 'Nǚ: Hǎo.'} for j in range(3)]}]}]}
        for i in range(1, 4)]}
    dictionary = {('男', 'nan2'), ('女', 'nu:3'), ('你好', 'ni3 hao3'), ('好', 'hao3')}
    turns = [[['男', 'nan2'], ['：', ''], ['你好', 'ni3 hao3'], ['？', '']],
             [['女', 'nu:3'], ['：', ''], ['好', 'hao3'], ['。', '']]]
    overlay = {'sourceSha256': mod.SOURCE_SHA, 'dictionarySha256': mod.DICT_SHA,
               'status': mod.STATUS, 'convention': mod.CONVENTION,
               'entries': [{'questionId': f'synthetic-{i}-0',
                            'originalPinyinSha256': mod.digest('Nǚ: Hǎo.'.encode()),
                            'turns': copy.deepcopy(turns),
                            'replacementPinyin': 'Nán: Nǐhǎo?\nNǚ: Hǎo.'} for i in range(1, 4)]}
    return source, overlay, dictionary


class DialoguePinyinTests(unittest.TestCase):
    def test_full_alignment_and_nonmutation(self):
        source, overlay, dictionary = fixture()
        before = copy.deepcopy((source, overlay, dictionary))
        result = mod.verify(source, overlay, dictionary)
        self.assertEqual(result, {'status': mod.STATUS, 'alignedDialogues': 3, 'exams': 3,
            'alignedTurns': 6, 'dictionaryTokenMatches': 12, 'hanziIncludingRoles': 15,
            'numberedSyllables': 15})
        self.assertEqual((source, overlay, dictionary), before)
        self.assertNotIn('synthetic-', json.dumps(result))

    def test_marking_and_punctuation(self):
        for raw, expected in [('ma1', 'mā'), ('ma2', 'má'), ('ma3', 'mǎ'), ('ma4', 'mà'),
                              ('ma5', 'ma'), ('nu:3', 'nǚ'), ('Li3', 'Lǐ'), ('liu2', 'liú'),
                              ('gui1', 'guī'), ('dou4', 'dòu')]:
            with self.subTest(raw=raw):
                self.assertEqual(mod.syllable_mark(raw), expected)
        self.assertEqual(mod.render_turn([['女', 'nu:3'], ['：', ''], ['西安', 'Xi1 an1'],
                         ['。', ''], ['你好', 'ni3 hao3'], ['！', '']]), "Nǚ: Xī'ān. Nǐhǎo!")
        for bad in ('ma0', 'ma6', 'ma', 'm2', 'n:u3', 'ma:3'):
            with self.assertRaises(ValueError):
                mod.syllable_mark(bad)

    def test_reject_turn_loss_and_change(self):
        for mutation in (lambda e: e['turns'].pop(0), lambda e: e['turns'].reverse(),
                         lambda e: e['turns'][0].pop(2), lambda e: e['turns'][0].pop(),
                         lambda e: e['turns'][0][0].__setitem__(1, 'nan4'),
                         lambda e: e['turns'][0][2].__setitem__(1, 'ni3 hao4'),
                         lambda e: e['turns'][0][1].__setitem__(1, 'de5'),
                         lambda e: e.__setitem__('replacementPinyin', 'unbound'),
                         lambda e: e.__setitem__('originalPinyinSha256', '0'*64)):
            source, overlay, dictionary = fixture()
            mutation(overlay['entries'][0])
            with self.assertRaises(ValueError):
                mod.verify(source, overlay, dictionary)

    def test_reject_wrong_scope_and_duplicate_keys(self):
        for mutation in (lambda o: o['entries'][1].__setitem__('questionId', 'synthetic-1-0'),
                         lambda o: o['entries'][1].__setitem__('questionId', 'synthetic-1-1'),
                         lambda o: o['entries'].pop(), lambda o: o.__setitem__('status', 'APPROVED'),
                         lambda o: o.__setitem__('dictionarySha256', 'wrong')):
            source, overlay, dictionary = fixture()
            mutation(overlay)
            with self.assertRaises(ValueError):
                mod.verify(source, overlay, dictionary)
        with self.assertRaises(ValueError):
            json.loads('{"x":1,"x":2}', object_pairs_hook=mod.unique)

    def test_dictionary_membership_does_not_bypass_syllable_count(self):
        source, overlay, dictionary = fixture()
        dictionary.add(('你好', 'ni3'))
        overlay['entries'][0]['turns'][0][2][1] = 'ni3'
        overlay['entries'][0]['replacementPinyin'] = 'Nán: Nǐ?\nNǚ: Hǎo.'
        with self.assertRaises(ValueError):
            mod.verify(source, overlay, dictionary)

    def test_cli_rejects_unpinned_missing_and_symlink(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / 'wrong.json'
            path.write_bytes(b'x' * 123919)
            link = Path(tmp) / 'link.json'
            link.symlink_to(path)
            for candidate in (path, link, Path(tmp) / 'missing.json'):
                result = subprocess.run([sys.executable, '-I', '-B', '-S', str(PATH),
                                         str(candidate), str(path), str(path)], capture_output=True, text=True)
                self.assertEqual(result.returncode, 2)
                self.assertEqual(result.stdout, '')
                self.assertNotIn(str(candidate), result.stderr)
            self.assertEqual(path.read_bytes(), b'x' * 123919)


if __name__ == '__main__':
    unittest.main()
