#!/usr/bin/env python3
import copy
import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

PATH = Path(__file__).resolve().parents[1] / 'scripts' / 'verify-hsk79-dialogue-pinyin-full.py'
spec = importlib.util.spec_from_file_location('full_dialogue', PATH)
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)


def fixture():
    regular = [[['男', 'nan2'], ['：', ''], ['好', 'hao3'], ['？', '']],
               [['女', 'nu:3'], ['：', ''], ['好', 'hao3'], ['。', '']]]
    hosted = [[['主持人', 'zhu3 chi2 ren2'], ['：', ''], ['“', ''], ['好', 'hao3'], ['”', ''], ['？', '']],
              [['学者', 'xue2 zhe3'], ['：', ''], ['好', 'hao3'], ['。', '']]]
    numeric = [[['女', 'nu:3'], ['：', ''], ['好', 'hao3'], [' ', ''], ['27%', 'bai3 fen1 zhi1 er4 shi2 qi1'], ['？', '']],
               [['男', 'nan2'], ['：', ''], ['好', 'hao3'], [' ', ''], ['5%', 'bai3 fen1 zhi1 wu3'], ['。', '']]]
    source = {'metadata': {'level': '7-9'}, 'exams': []}
    entries, dictionary = [], set()
    for i in range(1, 4):
        questions = []
        for j in range(3):
            qid = f'synthetic-{i}-{j}'
            turns = copy.deepcopy(hosted if (i,j)==(1,1) else numeric if (i,j)==(3,2) else regular)
            hanzi = '\n'.join(''.join(word for word, _ in turn) for turn in turns)
            old = 'old reading'
            questions.append({'id': qid, 'type': 'mcq', 'audio_script_zh': hanzi, 'audio_script_pinyin': old})
            entries.append({'questionId': qid, 'originalPinyinSha256': mod.digest(old.encode()),
                            'turns': turns, 'replacementPinyin': '\n'.join(mod.render(t) for t in turns)})
            dictionary.update((w,r) for t in turns for w,r in t if r and mod.percent_reading(w) is None)
        source['exams'].append({'exam_number': i, 'sections': [{'section_id': 'listening',
                                 'parts': [{'part_number': 2, 'questions': questions}]}]})
    header = {'sourceSha256': mod.SOURCE_SHA, 'dictionarySha256': mod.DICT_SHA, 'status': mod.STATUS}
    base = {**header, 'convention': 'lexical-tone-dialogue-draft', 'entries': copy.deepcopy(entries[::3])}
    overlay = {**header, 'convention': mod.CONVENTION, 'baseOverlaySha256': mod.BASE_SHA, 'entries': entries}
    return source, base, overlay, dictionary


class FullDialogueTests(unittest.TestCase):
    def test_full_and_nonmutation(self):
        source, base, overlay, dictionary = fixture()
        before = copy.deepcopy((source, base, overlay, dictionary))
        result = mod.verify(source, base, overlay, dictionary)
        self.assertEqual(result, {'status': mod.STATUS, 'alignedDialogues': 9, 'exams': 3,
            'preservedBaseEntries': 3, 'alignedTurns': 18, 'dictionaryTokenMatches': 36,
            'hanziIncludingRoles': 39, 'lexicalSyllables': 39, 'numericTokens': 2, 'numericSyllables': 10})
        self.assertEqual((source, base, overlay, dictionary), before)
        self.assertNotIn('synthetic-', json.dumps(result))

    def test_percentages_and_display(self):
        for number, expected in [('0%', 'ling2'), ('7%', 'qi1'), ('10%', 'shi2'), ('19%', 'shi2 jiu3'),
                                 ('20%', 'er4 shi2'), ('99%', 'jiu3 shi2 jiu3')]:
            self.assertEqual(mod.percent_reading(number), 'bai3 fen1 zhi1 '+expected)
        for number in ('05%', '100%', '-1%', '2.5%', 'a%', '5 %', '５%'):
            self.assertIsNone(mod.percent_reading(number))
        _, _, overlay, _ = fixture()
        self.assertEqual(overlay['entries'][1]['replacementPinyin'], 'Zhǔchírén: “Hǎo”?\nXuézhě: Hǎo.')
        self.assertEqual(overlay['entries'][-1]['replacementPinyin'], 'Nǚ: Hǎo bǎifēnzhī èrshíqī?\nNán: Hǎo bǎifēnzhī wǔ.')
        self.assertEqual(mod.marked('nu:3'), 'nǚ')
        self.assertEqual(mod.word_pinyin('xi1 an1'), "xī'ān")
        with self.assertRaises(ValueError):
            mod.render([['5%', 'bai3 fen1 zhi1 si4']])

    def test_reject_loss_and_wrong_roles(self):
        for change in (lambda e:e['turns'].pop(0), lambda e:e['turns'].reverse(),
                       lambda e:e['turns'][0].pop(2), lambda e:e['turns'][0][0].__setitem__(1, 'zhu3 chi2 ren4'),
                       lambda e:e['turns'][0][3].__setitem__(1, 'hao4'),
                       lambda e:e.__setitem__('replacementPinyin', 'short'),
                       lambda e:e.__setitem__('originalPinyinSha256', '0'*64)):
            source, base, overlay, dictionary = fixture()
            change(overlay['entries'][1])
            with self.assertRaises(ValueError):
                mod.verify(source, base, overlay, dictionary)

    def test_reject_changed_base_even_if_structurally_valid(self):
        source, base, overlay, dictionary = fixture()
        e = overlay['entries'][0]
        dictionary.add(('好','hao4'))
        e['turns'][0][2][1] = 'hao4'
        e['replacementPinyin'] = '\n'.join(mod.render(t) for t in e['turns'])
        with self.assertRaises(ValueError):
            mod.verify(source, base, overlay, dictionary)

    def test_reject_numeric_and_whitespace_changes(self):
        for change in (lambda e:e['turns'][0][4].__setitem__(1, 'bai3 fen1 zhi1 er4 shi2 liu4'),
                       lambda e:e['turns'][0].pop(3), lambda e:e['turns'][0][3].__setitem__(1, 'de5'),
                       lambda e:e['turns'][0][4].__setitem__(0, '28%')):
            source, base, overlay, dictionary = fixture()
            change(overlay['entries'][-1])
            with self.assertRaises(ValueError):
                mod.verify(source, base, overlay, dictionary)

    def test_reject_scope_and_duplicate_keys(self):
        for change in (lambda o:o['entries'].pop(), lambda o:o['entries'].__setitem__(1, o['entries'][0]),
                       lambda o:o.__setitem__('status','APPROVED'), lambda o:o.__setitem__('baseOverlaySha256','wrong')):
            source, base, overlay, dictionary = fixture()
            change(overlay)
            with self.assertRaises(ValueError):
                mod.verify(source, base, overlay, dictionary)
        with self.assertRaises(ValueError):
            json.loads('{"x":1,"x":2}', object_pairs_hook=mod.unique)

    def test_cli_rejects_unpinned_missing_and_symlink(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / 'wrong.json'
            path.write_bytes(b'x' * 123919)
            link = Path(tmp) / 'link.json'
            link.symlink_to(path)
            for candidate in (path, link, Path(tmp) / 'missing.json'):
                run = subprocess.run([sys.executable, '-I', '-B', '-S', str(PATH),
                                      str(candidate), str(path), str(path), str(path)], capture_output=True, text=True)
                self.assertEqual(run.returncode, 2)
                self.assertEqual(run.stdout, '')
                self.assertNotIn(str(candidate), run.stderr)
            self.assertEqual(path.read_bytes(), b'x' * 123919)


if __name__ == '__main__':
    unittest.main()
