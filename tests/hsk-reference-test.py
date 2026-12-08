"""Synthetic offline tests; CI never needs the owner's reference file."""
import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

SCRIPT = Path(__file__).resolve().parents[1] / 'scripts/audit-hsk-reference.py'
spec = importlib.util.spec_from_file_location('audit_hsk_reference', SCRIPT)
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)


def row(i, h, p, level='1'):
    return {'id': i, 'hanzi': h, 'pinyin': p, 'level': level, 'pos': ['noun'], 'meaning_vi': 'synthetic'}


def reference(rows):
    counts = {}
    for r in rows:
        counts[r['level']] = counts.get(r['level'], 0) + 1
    return {'meta': {'count': len(rows), 'count_by_level': counts,
                     'id_range': [min(r['id'] for r in rows), max(r['id'] for r in rows)]}, 'words': rows}


def catalog(words):
    return {'schema': 1, 'lessons': [{'id': 'l1', 'words': [
        {'id': 'w' + str(i), 'hanzi': h, 'pinyin': p} for i, (h, p) in enumerate(words)]}]}


def encoded(obj):
    return json.dumps(obj, ensure_ascii=False).encode('utf-8')


class TestAudit(unittest.TestCase):
    def test_exact_and_typographic_normalization(self):
        ref = reference([row(1, '\u5973\u513f', 'n\u01da\u2019\u00e9r'), row(2, '\u7231', '\u00e0i')])
        cat = catalog([('\u5973\u513f', "n\u01da'\u00e9r"), ('\u7231', '\u00e0i')])
        result = module.audit(encoded(cat), encoded(ref))
        self.assertEqual(result['summary'], {'exact': 1, 'normalized': 1})
        self.assertEqual(result['rows'][0]['reference_id'], 1)
        self.assertEqual(result['scope'], 'reference-only-not-official-hsk')
        self.assertNotIn('meaning_vi', json.dumps(result))

    def test_tones_not_discarded_and_missing_hanzi(self):
        ref = reference([row(1, '\u884c', 'x\u00edng')])
        result = module.audit(encoded(catalog([('\u884c', 'x\u00ecng'), ('\u7231', '\u00e0i')])), encoded(ref))
        self.assertEqual(result['summary'], {'pinyin-mismatch': 1, 'unmatched': 1})
        self.assertEqual(result['rows'][0]['candidate_ids'], [1])

    def test_duplicate_reading_never_auto_assigns(self):
        ref = reference([row(2, '\u884c', 'x\u00edng', '2'), row(1, '\u884c', 'x\u00edng'), row(3, '\u884c', 'h\u00e1ng', '3')])
        result = module.audit(encoded(catalog([('\u884c', 'x\u00edng'), ('\u884c', 'h\u00e1ng')])), encoded(ref))
        self.assertEqual(result['rows'][0]['status'], 'ambiguous')
        self.assertEqual(result['rows'][0]['candidate_ids'], [1, 2])
        self.assertNotIn('reference_id', result['rows'][0])
        self.assertEqual(result['rows'][1]['reference_id'], 3)

    def test_invalid_reference_metadata_and_duplicate_id(self):
        ref = reference([row(1, 'a', 'a')])
        ref['meta']['count'] = 2
        with self.assertRaises(ValueError):
            module.audit(encoded(catalog([('a', 'a')])), encoded(ref))
        with self.assertRaises(ValueError):
            module.audit(encoded(catalog([('a', 'a')])), encoded(reference([row(1, 'a', 'a'), row(1, 'b', 'b')])))

    def test_lesson_filter_and_unknown_id(self):
        ref = encoded(reference([row(1, 'a', 'a')]))
        cat = catalog([('a', 'a')])
        cat['lessons'].append({'id': 'l2', 'words': [{'id': 'other', 'hanzi': 'b', 'pinyin': 'b'}]})
        self.assertEqual(module.audit(encoded(cat), ref, ['l1'])['summary'], {'exact': 1})
        with self.assertRaises(ValueError):
            module.audit(encoded(cat), ref, ['missing'])

    def test_cli_strict_exit_and_no_writes(self):
        with tempfile.TemporaryDirectory() as directory:
            cp, rp = Path(directory) / 'cat.json', Path(directory) / 'ref.json'
            cb, rb = encoded(catalog([('b', 'b')])), encoded(reference([row(1, 'a', 'a')]))
            cp.write_bytes(cb)
            rp.write_bytes(rb)
            args = [sys.executable, str(SCRIPT), '--catalog', str(cp), '--reference', str(rp)]
            result = subprocess.run(args + ['--require-unique'], capture_output=True, check=False)
            self.assertEqual(result.returncode, 1)
            self.assertEqual(json.loads(result.stdout)['summary'], {'unmatched': 1})
            self.assertEqual(subprocess.run(args, capture_output=True, check=False).returncode, 0)
            self.assertEqual((cp.read_bytes(), rp.read_bytes()), (cb, rb))
            rp.write_text('{}')
            self.assertEqual(subprocess.run(args, capture_output=True, check=False).returncode, 2)


if __name__ == '__main__':
    unittest.main()
