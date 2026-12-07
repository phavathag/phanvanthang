import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

SCRIPT = Path(__file__).resolve().parents[1] / 'scripts' / 'audit-hsk3-reading.py'
spec = importlib.util.spec_from_file_location('reading_audit', SCRIPT)
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)


def row(i, hanzi, pinyin, level='3'):
    return {'id': i, 'hanzi': hanzi, 'pinyin': pinyin, 'level': level}


def entry(hanzi, reading):
    return f'{hanzi} {hanzi} [{reading}] /synthetic/'


class ReadingAuditTests(unittest.TestCase):
    def test_numbered_tones_neutral_umlaut_and_boundaries(self):
        for source, expected in (
            ('ma1 ma5', 'm\u0101ma'), ('liu2', 'li\u00fa'), ('gui4', 'gu\u00ec'),
            ('dou3', 'd\u01d2u'), ('nU:3 er2', "n\u01da'\u00e9r"),
            ('xue2', 'xu\u00e9'), ('shui3', 'shu\u01d0'), ('hua1 r5', 'hu\u0101r'),
            ('n2', 'n\u0301'), ('XI1 AN1', 'x\u012b\u2019\u0101n'),
        ):
            self.assertEqual(mod.cedict_reading(source), mod.flat(expected))
        self.assertNotEqual(mod.cedict_reading('bu4 dan4'), mod.flat('b\u00fad\u00e0n'))
        self.assertNotEqual(mod.cedict_reading('ren5'), mod.flat('r\u00e9n'))
        self.assertNotEqual(mod.cedict_reading('hong2 lu:4 deng1'), mod.flat('h\u00f3ng-l\u01dcd\u0113ng'))
        self.assertEqual(mod.flat('N\u0055\u0308\u030c'), mod.flat('n\u01da'))

    def test_unsupported_syntax_not_guessed(self):
        for source in ('', 'ni', 'ni0', 'ni6', 'ni3/ni2', 'x4', 'ni3-hao3', 'A1+B1'):
            self.assertIsNone(mod.cedict_reading(source))

    def test_categories_and_same_headword_distinct_reference_ids(self):
        rows = [row(1, 'A', 'm\u0101'), row(2, 'B', 'd\u00e9'), row(3, 'B', 'd\u011bi'),
                row(4, 'C', 'b\u00fa'), row(5, 'D', 'm\u0101'), row(6, 'E', 'm\u0101'),
                row(7, 'F', 'm\u0101'), row(8, 'G', 'm\u0101', '2')]
        dictionary = '\n'.join(['# comment', entry('A', 'ma1'), entry('A', 'Ma1'),
            entry('B', 'de2'), entry('B', 'dei3'), entry('C', 'bu4'),
            entry('E', 'ma'), entry('F', 'ma1'), entry('F', 'ma')])
        report = mod.audit(rows, dictionary)
        self.assertEqual(report['selectedRows'], 7)
        self.assertEqual(report['distinctHeadwords'], 6)
        self.assertEqual(report['dictionaryRows'], 8)
        self.assertEqual(report['statusCounts'], {'MATCH_SINGLE_READING': 1,
            'MATCH_MULTIPLE_OR_UNSUPPORTED': 3, 'READING_DIFFERENCE': 1,
            'NO_HEADWORD': 1, 'UNCOMPARABLE_CANDIDATE': 1})
        self.assertEqual(report['rows'][0]['dictionaryLines'], [2, 3])
        self.assertEqual(report['rows'][1]['dictionaryLines'], report['rows'][2]['dictionaryLines'])
        self.assertFalse(report['approved'])
        self.assertFalse(report['officialScopeVerified'])
        self.assertNotIn('synthetic', json.dumps(report))
        self.assertNotIn('hanzi', json.dumps(report))

    def test_invalid_source_rows_and_dictionary_fail_closed(self):
        good = row(1, 'A', 'm\u0101')
        for rows in ([], [good, row(1, 'B', 'b\u00fa', '2')], [row(True, 'A', 'ma')], [row(1, '', 'ma')]):
            with self.assertRaises(ValueError):
                mod.audit(rows, entry('A', 'ma1'))
        with self.assertRaises(ValueError):
            mod.audit([good], 'malformed entry')

    def test_exact_pinned_bytes_and_symlink_refusal(self):
        import hashlib
        with tempfile.TemporaryDirectory() as raw:
            root = Path(raw).resolve()
            p = root / 'input'
            p.write_bytes(b'abc')
            pin = (p.name, 3, hashlib.sha256(b'abc').hexdigest())
            self.assertEqual(mod.pinned_read(root, pin), 'abc')
            p.write_bytes(b'abd')
            with self.assertRaises(ValueError):
                mod.pinned_read(root, pin)
            p.unlink()
            target = root / 'target'
            target.write_bytes(b'abc')
            try:
                p.symlink_to(target)
            except (OSError, NotImplementedError):
                self.skipTest('symlink unavailable')
            with self.assertRaises(ValueError):
                mod.pinned_read(root, pin)

    def test_cli_failure_does_not_expose_private_paths(self):
        with tempfile.TemporaryDirectory() as raw:
            root = Path(raw) / 'private-name'
            root.mkdir()
            run = subprocess.run([sys.executable, '-I', '-B', '-S', str(SCRIPT), str(root)],
                                 capture_output=True, text=True)
            self.assertEqual(run.returncode, 2)
            self.assertEqual(run.stdout, '')
            self.assertNotIn(str(root), run.stderr)


    def test_level4_selection_preserves_default_level3_report(self):
        rows = [row(1, 'A', 'ma'), row(2, 'A', 'ma', '4'),
                row(3, 'B', 'ma', '4'), row(4, 'C', 'ma', '4'),
                row(5, 'D', 'ma', '5')]
        dictionary = '\n'.join([entry('A', 'ma5'), entry('B', 'ma5'),
                                entry('B', 'ma1'), entry('C', 'unknown')])
        self.assertEqual(mod.audit(rows, dictionary), mod.audit(rows, dictionary, '3'))
        report = mod.audit(rows, dictionary, '4')
        self.assertEqual(report['scope'], 'REFERENCE LEVEL 4 READING ONLY / NOT APPROVED')
        self.assertEqual([r['referenceId'] for r in report['rows']], [2, 3, 4])
        self.assertEqual(report['statusCounts'], {'MATCH_SINGLE_READING': 1,
            'MATCH_MULTIPLE_OR_UNSUPPORTED': 1, 'UNCOMPARABLE_CANDIDATE': 1})
        self.assertFalse(report['approved'])
        self.assertFalse(report['officialScopeVerified'])
        self.assertNotIn('unknown', json.dumps(report))
        with self.assertRaises(ValueError):
            mod.audit(rows + [row(2, 'E', 'ma', '5')], dictionary, '4')
        with self.assertRaises(ValueError):
            mod.audit([rows[0]], dictionary, '4')
        for level in ('2', '7', '8', '9', 4, None, []):
            with self.assertRaises(ValueError):
                mod.audit(rows, dictionary, level)

    def test_level_option_rejects_unsupported_or_malformed_arguments(self):
        with tempfile.TemporaryDirectory() as raw:
            root = Path(raw) / 'private-name'
            root.mkdir()
            for args in (['--level', '7'], ['--level'], ['--level', '4', 'extra'], ['--other', '4']):
                run = subprocess.run([sys.executable, '-I', '-B', '-S', str(SCRIPT), str(root), *args],
                                     capture_output=True, text=True)
                self.assertEqual(run.returncode, 2)
                self.assertEqual(run.stdout, '')
                self.assertNotIn(str(root), run.stderr)
            run = subprocess.run([sys.executable, '-I', '-B', '-S', str(SCRIPT), str(root), '--level', '4'],
                                 capture_output=True, text=True)
            self.assertEqual(run.returncode, 2)
            self.assertEqual(run.stdout, '')
            self.assertNotIn(str(root), run.stderr)


    def test_opt_in_set_comparison_does_not_change_raw_results(self):
        rows = [row(1, 'A', 'm\u0101/m\u00e1', '4'), row(2, 'B', 'm\u0101/m\u00e1', '4'),
                row(3, 'C', 'm\u0101/m\u00e1', '4'), row(4, 'D', 'm\u0101/m\u00e1', '4'),
                row(5, 'E', 'm\u0101/m\u00e1', '4'), row(6, 'F', 'm\u0101/m\u00e1', '4'),
                row(7, 'G', 'm\u0101//m\u00e1', '4'), row(8, 'H', 'm\u0101', '4'),
                row(9, 'I', 'm\u0101/m\u00e1', '3')]
        dictionary = '\n'.join([entry('A', 'ma1'), entry('A', 'ma2'), entry('B', 'ma1'),
            entry('B', 'ma2'), entry('B', 'ma3'), entry('C', 'ma2'), entry('D', 'ma3'),
            entry('F', 'ma1'), entry('F', 'ma'), entry('G', 'ma1'), entry('H', 'ma1'),
            entry('I', 'ma1')])
        legacy = mod.audit(rows, dictionary, '4')
        enhanced = mod.audit(rows, dictionary, '4', reading_sets=True)
        supplement = enhanced.pop('slashReadingComparison')
        self.assertEqual(enhanced, legacy)
        self.assertEqual(supplement['selectedRows'], 7)
        self.assertEqual(supplement['statusCounts'], {
            'EQUAL_READING_SETS': 1, 'ALL_REFERENCE_READINGS_MATCH': 1,
            'PARTIAL_REFERENCE_MATCH': 1, 'NO_SHARED_READING': 1,
            'NO_HEADWORD': 1, 'UNCOMPARABLE_CANDIDATE': 1, 'UNCOMPARABLE_REFERENCE': 1})
        self.assertEqual([r['referenceId'] for r in supplement['rows']], list(range(1, 8)))
        self.assertEqual([r['sharedReadings'] for r in supplement['rows']], [2, 2, 1, 0, 0, 1, None])
        for item in supplement['rows']:
            self.assertEqual(item['rawStatus'], legacy['rows'][item['referenceId']-1]['status'])
        self.assertFalse(supplement['approved'])
        self.assertNotIn('synthetic', json.dumps(supplement))
        self.assertNotIn('hanzi', json.dumps(supplement))
        self.assertEqual(mod.audit(rows, dictionary, '3', reading_sets=True)['slashReadingComparison']['selectedRows'], 1)

    def test_slash_display_normalization_and_unsupported_alternatives(self):
        supported = {mod.flat('n\u01da'), mod.flat('n\u01d8')}
        match = mod.compare_slash_readings(' N\u0055\u0308\u030c / n\u01d8 ', supported, False, True)
        self.assertEqual(match['status'], 'EQUAL_READING_SETS')
        for source in ('/ma', 'ma/', 'ma//ma', 'ma/ MA ', 'ma/ma1', 'ma/123', 'ma/---', 'ma/x+y'):
            with self.subTest(source=source):
                result = mod.compare_slash_readings(source, supported, False, True)
                self.assertEqual(result['status'], 'UNCOMPARABLE_REFERENCE')
                self.assertIsNone(result['sharedReadings'])
        self.assertEqual(mod.compare_slash_readings('ma/m\u0101', {'ma'}, False, True)['status'], 'PARTIAL_REFERENCE_MATCH')

    def test_reading_sets_cli_invalid_options_and_private_failure(self):
        with tempfile.TemporaryDirectory() as raw:
            root = Path(raw) / 'private-name'
            root.mkdir()
            for args in (['--reading-sets'], ['--level', '4', '--reading-sets'],
                         ['--reading-sets', '--reading-sets'], ['--reading-sets', '--level', '4'],
                         ['--level', '8', '--reading-sets']):
                run = subprocess.run([sys.executable, '-I', '-B', '-S', str(SCRIPT), str(root), *args],
                                     capture_output=True, text=True)
                self.assertEqual(run.returncode, 2)
                self.assertEqual(run.stdout, '')
                self.assertNotIn(str(root), run.stderr)


    def test_level5_isolated_selection_and_reading_sets(self):
        rows = [row(1, 'A', 'ma'), row(2, 'A', 'ma', '4'),
                row(3, 'A', 'ma', '5'), row(4, 'B', 'm\u0101/m\u00e1', '5'),
                row(5, 'C', 'm\u0101', '5'), row(6, 'D', 'ma', '6')]
        dictionary = '\n'.join([entry('A', 'ma5'), entry('B', 'ma1'),
                                entry('B', 'ma2'), entry('C', 'ma5')])
        for level, ids in (('3', [1]), ('4', [2]), ('5', [3, 4, 5])):
            base = mod.audit(rows, dictionary, level)
            enhanced = mod.audit(rows, dictionary, level, reading_sets=True)
            supplement = enhanced.pop('slashReadingComparison')
            self.assertEqual(enhanced, base)
            self.assertEqual([r['referenceId'] for r in base['rows']], ids)
            self.assertFalse(base['approved'])
            self.assertFalse(base['officialScopeVerified'])
            self.assertEqual(supplement['selectedRows'], int(level == '5'))
        self.assertEqual(mod.LEVEL_COUNTS, {'3': 500, '4': 1000, '5': 1600, '6': 1800, '7-9': 5520})
        self.assertEqual(base['statusCounts'], {'MATCH_SINGLE_READING': 1, 'READING_DIFFERENCE': 2})
        self.assertEqual(supplement['statusCounts'], {'EQUAL_READING_SETS': 1})
        self.assertEqual(supplement['rows'][0]['referenceId'], 4)
        with self.assertRaises(ValueError):
            mod.audit(rows + [row(1, 'E', 'ma', '6')], dictionary, '5')
        with self.assertRaises(ValueError):
            mod.audit(rows[:2], dictionary, '5')

    def test_level5_cli_requires_pinned_private_sources(self):
        with tempfile.TemporaryDirectory() as raw:
            root = Path(raw) / 'private-name'
            root.mkdir()
            for args in (['--level', '5'], ['--level', '5', '--reading-sets']):
                run = subprocess.run([sys.executable, '-I', '-B', '-S', str(SCRIPT), str(root), *args],
                                     capture_output=True, text=True)
                self.assertEqual(run.returncode, 2)
                self.assertEqual(run.stdout, '')
                self.assertIn('Invalid or changed private source snapshot', run.stderr)
                self.assertNotIn(str(root), run.stderr)


    def test_level6_selection_preserves_ids_and_base_report(self):
        rows = [row(1, 'A', 'ma', '3'), row(2, 'A', 'ma', '4'),
                row(3, 'A', 'ma', '5'), row(4, 'A', 'ma', '6'),
                row(5, 'A', 'm\u0101', '6'), row(6, 'B', 'm\u0101/m\u00e1', '6'),
                row(7, 'C', 'ma', '6'), row(8, 'D', 'ma', '7-9')]
        dictionary = '\n'.join([entry('A', 'ma5'), entry('A', 'ma1'),
                                entry('B', 'ma1'), entry('B', 'ma2')])
        for level, ids in (('3', [1]), ('4', [2]), ('5', [3]), ('6', [4, 5, 6, 7])):
            base = mod.audit(rows, dictionary, level)
            enhanced = mod.audit(rows, dictionary, level, reading_sets=True)
            supplement = enhanced.pop('slashReadingComparison')
            self.assertEqual(enhanced, base)
            self.assertEqual([r['referenceId'] for r in base['rows']], ids)
            self.assertEqual(supplement['selectedRows'], int(level == '6'))
            self.assertFalse(base['approved'])
            self.assertFalse(base['officialScopeVerified'])
        self.assertEqual(base['distinctHeadwords'], 3)
        self.assertEqual(base['statusCounts'], {'MATCH_MULTIPLE_OR_UNSUPPORTED': 2,
            'NO_HEADWORD': 1, 'READING_DIFFERENCE': 1})
        self.assertEqual(base['rows'][0]['dictionaryLines'], base['rows'][1]['dictionaryLines'])
        self.assertEqual(supplement['statusCounts'], {'EQUAL_READING_SETS': 1})
        self.assertEqual(supplement['rows'][0]['referenceId'], 6)
        with self.assertRaises(ValueError):
            mod.audit(rows + [row(1, 'E', 'ma', '7-9')], dictionary, '6')
        with self.assertRaises(ValueError):
            mod.audit(rows[:3], dictionary, '6')

    def test_level6_cli_requires_pinned_private_sources(self):
        with tempfile.TemporaryDirectory() as raw:
            root = Path(raw) / 'private-name'
            root.mkdir()
            for args in (['--level', '6'], ['--level', '6', '--reading-sets']):
                run = subprocess.run([sys.executable, '-I', '-B', '-S', str(SCRIPT), str(root), *args],
                                     capture_output=True, text=True)
                self.assertEqual(run.returncode, 2)
                self.assertEqual(run.stdout, '')
                self.assertIn('Invalid or changed private source snapshot', run.stderr)
                self.assertNotIn(str(root), run.stderr)


    def test_combined_level79_isolation_and_alternatives(self):
        rows = [row(1, 'A', 'ma', '6'), row(2, 'A', 'ma', '7-9'),
                row(3, 'A', 'm\u0101', '7-9'), row(4, 'B', 'm\u0101/m\u00e1', '7-9'),
                row(5, 'C', 'ma', '7-9'), row(6, 'D', 'ma', '7'),
                row(7, 'D', 'ma', '8'), row(8, 'D', 'ma', '9')]
        dictionary = '\n'.join([entry('A', 'ma5'), entry('A', 'ma1'),
                                entry('B', 'ma1'), entry('B', 'ma2')])
        base = mod.audit(rows, dictionary, '7-9')
        enhanced = mod.audit(rows, dictionary, '7-9', reading_sets=True)
        supplement = enhanced.pop('slashReadingComparison')
        self.assertEqual(enhanced, base)
        self.assertEqual(base['scope'], 'REFERENCE LEVEL 7-9 READING ONLY / NOT APPROVED')
        self.assertEqual([r['referenceId'] for r in base['rows']], [2, 3, 4, 5])
        self.assertEqual(base['distinctHeadwords'], 3)
        self.assertEqual(base['statusCounts'], {'MATCH_MULTIPLE_OR_UNSUPPORTED': 2,
            'NO_HEADWORD': 1, 'READING_DIFFERENCE': 1})
        self.assertEqual(base['rows'][0]['dictionaryLines'], base['rows'][1]['dictionaryLines'])
        self.assertFalse(base['approved'])
        self.assertFalse(base['officialScopeVerified'])
        self.assertEqual(supplement['statusCounts'], {'EQUAL_READING_SETS': 1})
        self.assertEqual(supplement['rows'][0]['referenceId'], 4)
        self.assertEqual([r['referenceId'] for r in mod.audit(rows, dictionary, '6')['rows']], [1])
        for level in ('7', '8', '9', '7–9', '07-09'):
            with self.assertRaises(ValueError):
                mod.audit(rows, dictionary, level)
        with self.assertRaises(ValueError):
            mod.audit(rows + [row(1, 'E', 'ma', '7-9')], dictionary, '7-9')
        with self.assertRaises(ValueError):
            mod.audit(rows[:1], dictionary, '7-9')

    def test_combined_level79_cli_requires_pinned_sources_and_exact_label(self):
        with tempfile.TemporaryDirectory() as raw:
            root = Path(raw) / 'private-name'
            root.mkdir()
            for args in (['--level', '7-9'], ['--level', '7-9', '--reading-sets']):
                run = subprocess.run([sys.executable, '-I', '-B', '-S', str(SCRIPT), str(root), *args],
                                     capture_output=True, text=True)
                self.assertEqual(run.returncode, 2)
                self.assertEqual(run.stdout, '')
                self.assertIn('Invalid or changed private source snapshot', run.stderr)
                self.assertNotIn(str(root), run.stderr)
            for level in ('7', '8', '9', '7–9'):
                run = subprocess.run([sys.executable, '-I', '-B', '-S', str(SCRIPT), str(root), '--level', level],
                                     capture_output=True, text=True)
                self.assertEqual(run.returncode, 2)
                self.assertEqual(run.stdout, '')
                self.assertIn('Usage:', run.stderr)
                self.assertNotIn(str(root), run.stderr)


if __name__ == '__main__':
    unittest.main()
