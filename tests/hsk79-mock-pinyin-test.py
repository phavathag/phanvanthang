import copy
import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

SCRIPT = Path(__file__).resolve().parents[1] / 'scripts/audit-hsk79-mock-pinyin.py'
spec = importlib.util.spec_from_file_location('audit', SCRIPT)
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)


def fixture():
    rows = [{'id': 'private-a', 'type': 'mcq', 'audio_script_zh': '\u4f60\u597d\u4e16\u754c',
             'audio_script_pinyin': 'n\u01d0'},
            {'id': 'private-b', 'type': 'mcq', 'audio_script_zh': '\u4f60\u597d',
             'audio_script_pinyin': 'n\u01d0 h\u01ceo'}]
    return {'metadata': {'level': '7-9', 'total_exams': 1, 'total_questions': 2},
            'exams': [{'exam_number': 1, 'sections': [{'section_id': 'listening', 'parts': [{'questions': rows}]}]}]}


class AuditTests(unittest.TestCase):
    def test_signal_and_normalization(self):
        self.assertFalse(module.measure('\u4f60\u597d', 'n\u01d0 h\u01ceo'))
        self.assertFalse(module.measure('\u4f60\u597d', 'ni\u030c ha\u030co'))
        self.assertTrue(module.measure('\u4f60\u597d\u4e16\u754c', 'n\u01d0'))
        for hanzi, pinyin in [('', 'ni'), ('\u4f60', ''), ('\u4f60', None)]:
            with self.assertRaises(ValueError):
                module.measure(hanzi, pinyin)

    def test_aggregate_only_and_immutable_input(self):
        data = fixture()
        before = copy.deepcopy(data)
        result = module.audit(data)
        self.assertEqual(result['pairs'], {'audio': {'total': 2, 'vowelsBelowIdeographs': 1}})
        self.assertFalse(result['approved'])
        self.assertNotIn('private-', json.dumps(result))
        self.assertEqual(data, before)

    def test_bad_structure_and_duplicate_keys(self):
        data = fixture()
        data['exams'][0]['sections'][0]['parts'][0]['questions'][1]['id'] = 'private-a'
        with self.assertRaises(ValueError):
            module.audit(data)
        with self.assertRaises(ValueError):
            json.loads('{"a":1,"a":2}', object_pairs_hook=module.unique)
        data = fixture()
        data['metadata']['total_questions'] = 3
        with self.assertRaises(ValueError):
            module.audit(data)

    def test_pin_rejects_changed_missing_and_symlink(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / 'reference.json'
            raw = b'x' * module.SIZE
            path.write_bytes(raw)
            link = Path(tmp) / 'linked.json'
            link.symlink_to(path)
            for target in (path, link, Path(tmp) / 'missing'):
                result = subprocess.run([sys.executable, '-I', '-B', '-S', str(SCRIPT), str(target)],
                                        capture_output=True, check=False)
                self.assertEqual(result.returncode, 2)
                self.assertEqual(result.stdout, b'')
                self.assertNotIn(str(target).encode(), result.stderr)
            self.assertEqual(path.read_bytes(), raw)


if __name__ == '__main__':
    unittest.main()
