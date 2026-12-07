import copy
import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

SCRIPT = Path(__file__).resolve().parents[1]/'scripts/audit-hsk79-reading-shape.py'
SPEC = importlib.util.spec_from_file_location('shape_audit', SCRIPT)
MOD = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(MOD)


def fixture():
    def lesson(n, topic, claim):
        return {'lesson_number': n, 'real_world_reading': {
            'content_zh': '\u7532\u201c'+topic+'\u201d\u3002\u4e59\uff1a'+claim+' \u4e19\u3002',
            'questions': [{'question': 'Q', 'answer': 'A'}]}}
    return {'metadata': {'level': '7-9', 'total_lessons': 3}, 'lessons': [
        lesson(1, '\u4e00', '\u4e01\u3002'), lesson(2, 'HSK', '\u4e01\u3002'),
        lesson(3, '\u4e09', '\u4e01\u3002 (Tie\u0302\u0301ng Vie\u0323\u0302t)')]}


class ReadingShapeTest(unittest.TestCase):
    def test_components_and_latin_locations_no_text_or_mutation(self):
        data = fixture()
        data['lessons'][1]['real_world_reading']['source'] = 'private-marker'
        before = copy.deepcopy(data)
        result = MOD.audit(data)
        self.assertEqual(result['components']['opening'], {'distinct': 1, 'groupSizes': [3]})
        self.assertEqual(result['components']['topic'], {'distinct': 3, 'groupSizes': [1, 1, 1]})
        self.assertEqual(result['components']['claim'], {'distinct': 2, 'groupSizes': [1, 2]})
        self.assertEqual(result['components']['closing'], {'distinct': 1, 'groupSizes': [3]})
        self.assertEqual(result['latinLetterLessons'], {'passage': [2, 3], 'topic': [2], 'claim': [3], 'other': []})
        self.assertEqual(result['readingObjectsWithoutExplicitSourceKey'], 2)
        self.assertFalse(result['approved'])
        self.assertFalse(result['officialScopeVerified'])
        self.assertNotIn('private-marker', json.dumps(result))
        self.assertNotIn('HSK', json.dumps(result))
        self.assertEqual(data, before)

    def test_invalid_layout_and_duplicate_keys(self):
        for value in ('', '\u7532\u3002', '\u7532\u201c\u4e00\u201d\u3002\u4e59\uff1a\u4e01'):
            with self.assertRaises(ValueError):
                MOD.shape(value)
        with self.assertRaises(ValueError):
            json.loads('{"x":1,"x":2}', object_pairs_hook=MOD.pairs)
        for key, value in [('lesson_number', 2), ('lesson_number', True)]:
            data = fixture()
            data['lessons'][0][key] = value
            with self.assertRaises(ValueError):
                MOD.audit(data)
        data = fixture()
        data['lessons'][0]['real_world_reading']['questions'] = []
        with self.assertRaises(ValueError):
            MOD.audit(data)

    def test_latin_detection_and_nfc(self):
        self.assertTrue(MOD.has_latin('Vie\u0323\u0302t'))
        self.assertFalse(MOD.has_latin('\u4e2d\u6587 123\uff01'))
        self.assertEqual(MOD.text(' e\u0301 '), '\u00e9')

    def test_cli_rejects_changed_missing_and_symlink_without_leaking_path(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp)/'private-name.json'
            path.write_text('{}')
            link = path.with_name('alias.json')
            link.symlink_to(path)
            for candidate in (path, link, path.with_name('missing')):
                run = subprocess.run([sys.executable, '-I', '-B', '-S', str(SCRIPT), str(candidate)],
                                     capture_output=True, text=True)
                self.assertEqual(run.returncode, 2)
                self.assertEqual(run.stdout, '')
                self.assertIn('Invalid or changed private reference', run.stderr)
                self.assertNotIn(tmp, run.stderr)


if __name__ == '__main__':
    unittest.main()
