import copy
import hashlib
import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
SCRIPT = ROOT / 'scripts/check-hsk5-context-batch01.py'
spec = importlib.util.spec_from_file_location('batch01', SCRIPT)
qa = importlib.util.module_from_spec(spec)
spec.loader.exec_module(qa)


class Batch01(unittest.TestCase):
    def setUp(self):
        self.draft = qa.load(qa.read_pinned(ROOT / 'docs', qa.DRAFT))

    def cli(self, *args):
        return subprocess.run([sys.executable, '-I', '-B', '-S', str(SCRIPT), *args],
                              capture_output=True, text=True, timeout=10)

    def test_pinned_draft_only(self):
        rows = qa.shape(self.draft)
        self.assertEqual(tuple(r['referenceId'] for r in rows), qa.IDS)
        before = copy.deepcopy(self.draft)
        result = self.cli()
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(json.loads(result.stdout), {
            'status': 'DRAFT ONLY / NOT IMPORTED / NOT APPROVED', 'approved': False,
            'examples': 10, 'reference_occurrences': 65, 'distinct_reference_ids': 57,
            'private_source_checks': None})
        self.assertEqual(result.stderr, '')
        self.assertEqual(self.cli().stdout, result.stdout)
        self.assertEqual(self.draft, before)

    def test_shape_rejections(self):
        edits = [lambda d: d.update(approved=True), lambda d: d.update(sourceLesson=True),
                 lambda d: d.update(scorePolicy='graded'), lambda d: d['examples'].pop(),
                 lambda d: d['examples'].reverse(), lambda d: d['examples'][0].update(referenceId=True),
                 lambda d: d['examples'][0].update(cedictLine=0), lambda d: d['examples'][0].update(learnerId='x'),
                 lambda d: d['examples'][0].update(refs=[2004, 2004]), lambda d: d['examples'][0].update(refs=[2004, 3601]),
                 lambda d: d['examples'][0].update(refs=[2004, True]), lambda d: d['examples'][0].update(target='x'),
                 lambda d: d['examples'][0].update(meaningVi=' '), lambda d: d['examples'][0].update(hanzi='x'),
                 lambda d: d['examples'][0].update(pinyin='x' * 1001)]
        for edit in edits:
            bad = copy.deepcopy(self.draft)
            edit(bad)
            with self.assertRaises(ValueError):
                qa.shape(bad)
        for raw in (b'{"approved":false,"approved":true}', b'{"n":NaN}'):
            with self.assertRaises(ValueError):
                qa.load(raw)

    def test_pinned_file_checks(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory).resolve()
            raw = b'synthetic pinned bytes'
            pin = ('file.txt', len(raw), hashlib.sha256(raw).hexdigest())
            path = root / pin[0]
            path.write_bytes(raw)
            self.assertEqual(qa.read_pinned(root, pin), raw)
            for bad in (raw + b'x', b'X' + raw[1:]):
                path.write_bytes(bad)
                with self.assertRaises(ValueError):
                    qa.read_pinned(root, pin)
                self.assertEqual(path.read_bytes(), bad)
            path.unlink()
            path.mkdir()
            with self.assertRaises(ValueError):
                qa.read_pinned(root, pin)

    def test_exact_and_scoped_sandhi(self):
        self.assertEqual(qa.marked('liu2'), 'li\u00fa')
        self.assertEqual(qa.marked('lu:3'), 'l\u01da')
        self.assertEqual(qa.marked('ma5'), 'ma')
        self.assertEqual(qa.classify(1, '\u597d', 'h\u01ceo', 1, 'hao3'), 'exact')
        args = (2075, '\u4e0d\u8981\u7d27', 'b\u00fa y\u00e0o j\u01d0n', 2853, 'bu4 yao4 jin3')
        self.assertEqual(qa.classify(*args), 'sandhi')
        for bad in ((1, *args[1:]), (*args[:3], 2854, args[4]),
                    (*args[:2], 'b\u00f9 y\u00e0o j\u01d0n', *args[3:]), (*args[:4], 'bu2 yao4 jin3'),
                    (1, '\u597d', 'h\u01ceo', 1, 'hao4')):
            with self.assertRaises(ValueError):
                qa.classify(*bad)

    def test_all_support_readings_and_exact_target_locator(self):
        rows = [{'referenceId': 1, 'cedictLine': 1, 'refs': [1, 2, 2]}]
        vocab = {1: {'hanzi': '\u597d', 'pinyin': 'h\u01ceo'}, 2: {'hanzi': '\u597d', 'pinyin': 'h\u00e0o'}}
        lines = ['\u597d \u597d [hao3] /synthetic/', '\u597d \u597d [hao4] /synthetic/']
        self.assertEqual(qa.audit_readings(rows, vocab, lines), {
            'target_reading_counts': {'exact': 1}, 'distinct_reading_counts': {'exact': 2},
            'occurrence_reading_counts': {'exact': 3}})
        with self.assertRaises(ValueError):
            qa.audit_readings(rows, vocab, lines[:1])
        with self.assertRaises(ValueError):
            qa.audit_readings([{**rows[0], 'cedictLine': 2}], vocab, lines)

    def test_cli_rejects_missing_wrong_and_inside_sources(self):
        with tempfile.TemporaryDirectory(prefix='private-marker-') as directory:
            root = Path(directory)
            for args in (('--private-dir',), ('--private-dir', str(ROOT)),
                         ('--private-dir', directory), ('--private-dir', str(root / 'absent')),
                         ('--unknown', directory)):
                result = self.cli(*args)
                self.assertEqual(result.returncode, 2)
                self.assertEqual(result.stdout, '')
                self.assertNotIn(directory, result.stderr)
                self.assertTrue(result.stderr.startswith('BLOCKED:'))
            path = root / qa.SOURCES[0][0]
            path.write_bytes(b'wrong')
            self.assertEqual(self.cli('--private-dir', directory).returncode, 2)
            self.assertEqual(path.read_bytes(), b'wrong')


if __name__ == '__main__':
    unittest.main()
