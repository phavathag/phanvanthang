"""Synthetic only; no private texts or question IDs."""
import copy
import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

SCRIPT = Path(__file__).resolve().parents[1] / 'scripts/verify-hsk79-listening-pinyin.py'
spec = importlib.util.spec_from_file_location('verify', SCRIPT)
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)


def fixture():
    segments = [['\u65b9\u6848', 'fang1 an4'], ['\uff0c', ''], ['\u503c\u5f97', 'zhi2 de5'], ['\u3002', '']]
    exams, entries = [], []
    for i in range(1, 4):
        q = {'id': 'fixture-'+str(i), 'type': 'true_false', 'audio_script_zh': ''.join(s[0] for s in segments), 'audio_script_pinyin': 'old'}
        exams.append({'exam_number': i, 'sections': [{'section_id': 'listening', 'parts': [{'questions': [q]}]}]})
        entries.append({'questionId': q['id'], 'originalPinyinSha256': module.digest(b'old'), 'segments': copy.deepcopy(segments), 'replacementPinyin': module.render(segments)})
    return {'metadata': {'level': '7-9'}, 'exams': exams}, {'sourceSha256': module.SOURCE_SHA, 'dictionarySha256': module.DICT_SHA, 'status': module.STATUS, 'convention': 'lexical-tone-listening-draft', 'entries': entries}, {('\u65b9\u6848', 'fang1 an4'), ('\u503c\u5f97', 'zhi2 de5')}


class Tests(unittest.TestCase):
    def test_tone_marks_and_apostrophe(self):
        self.assertEqual(module.marked('liu2'), 'li\u00fa')
        self.assertEqual(module.marked('nv3'), 'n\u01da')
        self.assertEqual(module.marked('de5'), 'de')
        self.assertEqual(module.render(fixture()[1]['entries'][0]['segments']), "F\u0101ng'\u00e0n, zh\u00edde.")
        for bad in ('ni6', 'm2', '', 'ni3 '):
            with self.assertRaises(ValueError):
                module.marked(bad)

    def test_complete_alignment_and_no_mutation(self):
        inputs = fixture()
        before = copy.deepcopy(inputs)
        result = module.verify(*inputs)
        self.assertEqual(result, {'status': module.STATUS, 'alignedScripts': 3, 'exams': 3, 'dictionaryTokenMatches': 6})
        self.assertNotIn('fixture-', json.dumps(result))
        self.assertEqual(inputs, before)

    def test_reject_invalid_or_stale_draft(self):
        mutations = [lambda o: o.update(status='approved'), lambda o: o.update(sourceSha256='wrong'),
                     lambda o: o.update(dictionarySha256='wrong'), lambda o: o['entries'].pop(),
                     lambda o: o['entries'][1].update(questionId='fixture-1'),
                     lambda o: o['entries'][0].update(originalPinyinSha256='wrong'),
                     lambda o: o['entries'][0]['segments'].pop(1),
                     lambda o: o['entries'][0]['segments'][0].__setitem__(1, 'fang1 an3'),
                     lambda o: o['entries'][0]['segments'][1].__setitem__(1, 'de5'),
                     lambda o: o['entries'][0].update(replacementPinyin='wrong'),
                     lambda o: o['entries'][0].update(approved=True)]
        for mutate in mutations:
            src, draft, db = fixture()
            mutate(draft)
            with self.assertRaises(ValueError):
                module.verify(src, draft, db)
        with self.assertRaises(ValueError):
            json.loads('{"a":1,"a":2}', object_pairs_hook=module.unique)

    def test_reject_wrong_exam_or_skill(self):
        src, draft, db = fixture()
        q = copy.deepcopy(src['exams'][0]['sections'][0]['parts'][0]['questions'][0])
        q['id'] = 'other'
        src['exams'][0]['sections'][0]['parts'][0]['questions'].append(q)
        draft['entries'][1]['questionId'] = 'other'
        with self.assertRaises(ValueError):
            module.verify(src, draft, db)
        src, draft, db = fixture()
        src['exams'][0]['sections'][0]['parts'][0]['questions'][0]['type'] = 'mcq'
        with self.assertRaises(ValueError):
            module.verify(src, draft, db)

    def test_pin_rejects_changed_missing_and_symlink(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp)/'reference.json'
            raw = b'x'*123919
            path.write_bytes(raw)
            link = Path(tmp)/'linked.json'
            link.symlink_to(path)
            for target in (path, link, Path(tmp)/'missing'):
                result = subprocess.run([sys.executable, '-I', '-B', '-S', str(SCRIPT), str(target), str(path), str(path)], capture_output=True, check=False)
                self.assertEqual(result.returncode, 2)
                self.assertEqual(result.stdout, b'')
                self.assertNotIn(str(target).encode(), result.stderr)
            self.assertEqual(path.read_bytes(), raw)


if __name__ == '__main__':
    unittest.main()
