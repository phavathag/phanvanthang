import contextlib
import hashlib
import importlib.util
import io
import json
from pathlib import Path
import tempfile
import unittest

SCRIPT = Path(__file__).resolve().parents[1] / 'scripts' / 'audit-hsk-identity.py'
spec = importlib.util.spec_from_file_location('identity_audit', SCRIPT)
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)


def row(i, head, pinyin, level='1', pos=None, meaning='private meaning'):
    return {'id': i, 'hanzi': head, 'pinyin': pinyin, 'level': level,
            'pos': [] if pos is None else pos, 'meaning_vi': meaning}


def source(rows):
    return {'meta': {'count': len(rows), 'id_range': [1, len(rows)],
                     'count_by_level': dict(mod.Counter(r['level'] for r in rows))}, 'words': rows}


class IdentityAuditTests(unittest.TestCase):
    def fixture(self):
        return source([row(1, 'A-private', 'm\u0101'), row(2, 'A-private', 'ma\u0304', pos=['x']),
                       row(3, 'A-private', 'm\u00e1', '2'), row(4, 'B-private', 'x\u012b\u2019\u0101n'),
                       row(5, 'B-private', "x\u012b ' \u0101n", '2'), row(6, 'C-private', 'n\u01da'),
                       row(7, 'C-private', 'n\u01da'), row(8, 'D-private', 'ma')])

    def test_collision_counts_and_level_membership(self):
        report = mod.audit(self.fixture(), groups=True)
        self.assertEqual((report['rows'], report['distinctHeadwords'], report['collisionGroups'],
                          report['rowsInCollisionGroups'], report['excessRowsIfMergedByHeadword']), (8, 4, 3, 7, 4))
        self.assertEqual((report['crossLevelGroups'], report['withinSingleLevelGroups'], report['sameReadingGroups'],
                          report['mixedReadingGroups'], report['repeatedReadingClusters'], report['equalSourceFieldClusters']), (2, 1, 2, 1, 3, 1))
        self.assertEqual(report['levels']['1'], {'rows': 6, 'distinctHeadwords': 4, 'withinLevelGroups': 2,
                         'rowsInCollisionGroups': 5, 'rowsInCrossLevelGroups': 3})
        self.assertEqual(report['levels']['2'], {'rows': 2, 'distinctHeadwords': 2, 'withinLevelGroups': 0,
                         'rowsInCollisionGroups': 2, 'rowsInCrossLevelGroups': 2})
        self.assertEqual(report['groups'][0], {'referenceIds': [1, 2, 3], 'crossLevel': True,
                         'readingClusterCount': 2, 'repeatedReadingIds': [[1, 2]]})

    def test_normalization_preserves_important_reading_distinctions(self):
        self.assertEqual(mod.reading('n\u0075\u0308\u030c'), mod.reading('n\u01da'))
        self.assertEqual(mod.reading('x\u012b\u2019\u0101n'), mod.reading("x\u012b ' \u0101n"))
        for a, b in [('m\u0101', 'm\u00e1'), ("x\u012b'\u0101n", 'x\u012b\u0101n'), ('Ma', 'ma'), ('a/b', 'ab')]:
            self.assertNotEqual(mod.reading(a), mod.reading(b))

    def test_reports_are_deterministic_private_and_nonapproving(self):
        data = self.fixture(); before = json.dumps(data)
        full = mod.audit(data, groups=True)
        self.assertEqual(json.dumps(data), before)
        data['words'].reverse()
        self.assertEqual(mod.audit(data, groups=True), full)
        details = full.pop('groups')
        self.assertEqual(mod.audit(data), full)
        self.assertEqual(len(details), 3)
        self.assertFalse(full['approved']); self.assertFalse(full['officialScopeVerified'])
        for text in ('A-private', 'private meaning', 'pinyin', 'hanzi', 'meaning_vi'):
            self.assertNotIn(text, json.dumps(full)+json.dumps(details))

    def test_duplicate_missing_boolean_ids_and_invalid_metadata_rejected(self):
        for mutate in (lambda d: d['words'][1].update(id=1), lambda d: d['words'][1].update(id=9),
                       lambda d: d['words'][0].update(id=True), lambda d: d['meta'].update(count=9),
                       lambda d: d['meta'].update(id_range=[0, 8]), lambda d: d['meta'].update(count_by_level={})):
            data = self.fixture(); mutate(data)
            with self.assertRaises(ValueError): mod.audit(data)

    def test_invalid_lexical_fields_and_level_rejected(self):
        for patch in ({'hanzi': ''}, {'pinyin': ' '}, {'meaning_vi': None}, {'pos': 'noun'},
                      {'pos': ['']}, {'level': '7'}, {'level': []}):
            data = self.fixture(); data['words'][0].update(patch)
            with self.assertRaises(ValueError): mod.audit(data)

    def test_cli_pin_failure_and_success_using_only_synthetic_fixture(self):
        # Substitute pins only in this in-process synthetic test, never the CLI source.
        original = mod.SIZE, mod.SHA, mod.COUNTS
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp)/'fixture.json'; data = self.fixture(); raw = json.dumps(data).encode()
            path.write_bytes(raw); link = path.with_name('link.json'); link.symlink_to(path)
            try:
                mod.SIZE, mod.SHA = len(raw), hashlib.sha256(raw).hexdigest()
                mod.COUNTS = {lv: data['meta']['count_by_level'].get(lv, 0) for lv in original[2]}
                def run(args):
                    out, err = io.StringIO(), io.StringIO()
                    with contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):
                        result = mod.main(args)
                    return result, out.getvalue(), err.getvalue()
                code, out, err = run([str(path), '--groups'])
                self.assertEqual((code, err), (0, '')); self.assertIn('groups', json.loads(out))
                for args in ([str(link)], [str(path), '--unknown'], [str(path.with_name('missing'))]):
                    code, out, err = run(args); self.assertEqual((code, out), (2, '')); self.assertNotIn(tmp, err)
                path.write_bytes(raw[:-1]+b' ')
                code, out, _ = run([str(path)]); self.assertEqual((code, out), (2, ''))
            finally:
                mod.SIZE, mod.SHA, mod.COUNTS = original


if __name__ == '__main__':
    unittest.main()
