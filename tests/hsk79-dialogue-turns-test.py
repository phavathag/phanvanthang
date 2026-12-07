#!/usr/bin/env python3
import copy
import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest
import unicodedata

PATH = Path(__file__).resolve().parents[1] / 'scripts' / 'audit-hsk79-dialogue-turns.py'
spec = importlib.util.spec_from_file_location('dialogue_audit', PATH)
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)


def fixture():
    return {'metadata': {'level': '7-9'}, 'exams': [
        {'exam_number': i, 'sections': [{'section_id': 'listening', 'parts': [
            {'part_number': 2, 'questions': [
                {'id': f'synthetic-{i}-{n}', 'type': 'mcq',
                 'audio_script_zh': '男：甲\n女：乙',
                 'audio_script_pinyin': 'Nán: A\nNǚ: B',
                 'audio_translation_vi': 'Nam: X\nNữ: Y'} for n in range(3)]}]}]}
        for i in range(1, 4)]}


def question(source):
    return source['exams'][0]['sections'][0]['parts'][0]['questions'][0]


class DialogueTests(unittest.TestCase):
    def test_complete_and_nonmutation(self):
        source = fixture()
        before = copy.deepcopy(source)
        result = mod.audit(source)
        self.assertEqual(result, {'status': 'SCREEN_ONLY_NOT_APPROVED', 'exams': 3,
            'dialogues': 9, 'sourceTurns': 18, 'pinyinTurns': 18,
            'translationTurns': 18, 'pinyinRoleSequenceMismatch': 0,
            'pinyinSecondOnly': 0, 'translationRoleSequenceMismatch': 0})
        self.assertEqual(source, before)
        self.assertNotIn('synthetic-', json.dumps(result))

    def test_missing_second_only_and_reordering(self):
        source = fixture()
        q = question(source)
        q['audio_script_pinyin'] = unicodedata.normalize('NFD', 'Nǚ: B')
        q['audio_translation_vi'] = 'Nữ: Y\nNam: X'
        result = mod.audit(source)
        self.assertEqual((result['pinyinTurns'], result['pinyinRoleSequenceMismatch'],
            result['pinyinSecondOnly'], result['translationRoleSequenceMismatch']), (17, 1, 1, 1))
        q['audio_script_pinyin'] = 'Nán: A'
        self.assertEqual(mod.audit(source)['pinyinSecondOnly'], 0)
        q['audio_script_pinyin'] = 'Nǚ: B\nNán: A'
        self.assertEqual(mod.audit(source)['pinyinRoleSequenceMismatch'], 1)

    def test_host_and_scholar(self):
        source = fixture()
        q = question(source)
        q.update(audio_script_zh='主持人：甲\n学者：乙',
                 audio_script_pinyin='Zhǔchírén: A\nXuézhě: B',
                 audio_translation_vi='MC: X\nHọc giả: Y')
        self.assertEqual(mod.audit(source)['pinyinRoleSequenceMismatch'], 0)
        q['audio_script_pinyin'] = 'Xuézhě: B'
        self.assertEqual(mod.audit(source)['pinyinSecondOnly'], 1)

    def test_invalid_shape(self):
        for bad in ('', 'Nán:', 'unknown: A', 'Nán: A\n\nNǚ: B', None):
            with self.subTest(bad=bad):
                source = fixture()
                question(source)['audio_script_pinyin'] = bad
                with self.assertRaises(ValueError):
                    mod.audit(source)
        source = fixture()
        questions = source['exams'][0]['sections'][0]['parts'][0]['questions']
        questions[1]['id'] = questions[0]['id']
        with self.assertRaises(ValueError):
            mod.audit(source)
        with self.assertRaises(ValueError):
            json.loads('{"x":1,"x":2}', object_pairs_hook=mod.unique)

    def test_cli_rejects_unpinned_missing_and_symlink(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / 'wrong.json'
            path.write_bytes(b'x' * mod.SOURCE_SIZE)
            link = Path(tmp) / 'link.json'
            link.symlink_to(path)
            for candidate in (path, link, Path(tmp) / 'missing.json'):
                run = subprocess.run([sys.executable, '-I', '-B', '-S', str(PATH), str(candidate)],
                                     capture_output=True, text=True)
                self.assertEqual(run.returncode, 2)
                self.assertEqual(run.stdout, '')
                self.assertNotIn(str(candidate), run.stderr)
            self.assertEqual(path.read_bytes(), b'x' * mod.SOURCE_SIZE)


if __name__ == '__main__':
    unittest.main()
