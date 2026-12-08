#!/usr/bin/env python3
"""Reproduce a pinned editorial screening queue, not a grammar proof or importer."""
import hashlib
import json
from pathlib import Path
import sys
import unicodedata
import unittest

PINS = {
    1: ('hsk3_0_grammar_curriculum_hsk1_v2.json', 116964, '909a72c19944b6d3bffa1b756d550eddace32e6d0a768b2c8a834afefc5e90b5'),
    2: ('hsk3_0_grammar_curriculum_hsk2_v1.json', 140712, '36a774da43e4e7204938be1ba7a64803733517cfcc9df195adeacffaa8a2d622'),
}
QUEUE = {
    'EX-B02': 'context-dependent',
    'EX-B03': 'alternative-reading',
    'EX-B05': 'alternative-reading',
    'EX2-B02': 'context-dependent',
    'EX2-B05': 'alternative-reading',
    'EX2-B06': 'alternative-reading',
}
ROOT = Path(__file__).resolve().parents[1]


def require(ok):
    if not ok:
        raise ValueError('Invalid grammar screening input')


def unique(pairs):
    result = {}
    for key, value in pairs:
        require(key not in result)
        result[key] = value
    return result


def normalized(value):
    require(isinstance(value, str) and value.strip())
    return unicodedata.normalize('NFC', value).strip()


def screen(data, level):
    require(level in PINS)
    volume = data[f'volume_{level}_hsk{level}']
    points = [p['id'] for m in volume['modules'] for p in m['grammar_points']]
    require(len(points) == len(set(points)) == {1: 66, 2: 75}[level])
    rows = volume['practice_exercises']['part_b_multiple_choice']
    prefix = 'EX' if level == 1 else 'EX2'
    require([r['id'] for r in rows] == [f'{prefix}-B{i:02}' for i in range(1, 9)])
    result = []
    for row in rows:
        normalized(row['question'])
        require(isinstance(row['options'], list) and len(row['options']) == 4)
        options = [normalized(s) for s in row['options']]
        require(len(set(options)) == 4 and options.count(normalized(row['correct_option'])) == 1)
        refs = row['grammar_ref']
        require(isinstance(refs, list) and refs and len(refs) == len(set(refs)) and set(refs) <= set(points))
        result.append({'id': row['id'], 'screen': QUEUE.get(row['id'], 'no-flag-this-pass')})
    return result


def from_bytes(raw, level):
    _, size, pin = PINS[level]
    require(len(raw) == size and hashlib.sha256(raw).hexdigest() == pin)
    return screen(json.loads(raw.decode('utf-8'), object_pairs_hook=unique), level)


def report(directory):
    path = Path(directory).resolve()
    require(path.is_dir() and not path.is_relative_to(ROOT))
    rows = []
    for level, (name, size, _) in PINS.items():
        source = path / name
        require(source.is_file() and not source.is_symlink() and not source.resolve().is_relative_to(ROOT))
        with source.open('rb') as stream:
            rows.extend(from_bytes(stream.read(size + 1), level))
    counts = {status: sum(r['screen'] == status for r in rows) for status in ('alternative-reading', 'context-dependent', 'no-flag-this-pass')}
    return {'status': 'EDITORIAL_SCREEN_NOT_APPROVED', 'approved': False, 'sourceRows': len(rows),
            'keyMembershipChecks': len(rows), 'counts': counts, 'items': rows}


class Tests(unittest.TestCase):
    def fixture(self, level):
        prefix = 'EX' if level == 1 else 'EX2'
        return {f'volume_{level}_hsk{level}': {
            'modules': [{'grammar_points': [{'id': f'G{i}'} for i in range({1: 66, 2: 75}[level])]}],
            'practice_exercises': {'part_b_multiple_choice': [
                {'id': f'{prefix}-B{i:02}', 'question': 'Fixture', 'options': ['a', 'b', 'c', 'd'],
                 'correct_option': 'a', 'grammar_ref': ['G0']} for i in range(1, 9)]}}}

    def test_projection_and_counts(self):
        rows = screen(self.fixture(1), 1) + screen(self.fixture(2), 2)
        self.assertEqual(len(rows), 16)
        self.assertEqual({r['id']: r['screen'] for r in rows if r['screen'] != 'no-flag-this-pass'}, QUEUE)
        self.assertTrue(all(set(r) == {'id', 'screen'} for r in rows))

    def test_invalid_rows(self):
        mutations = [lambda x: x.reverse(), lambda x: x.pop(), lambda x: x[0].update(id=x[1]['id']),
                     lambda x: x[0].update(options=['a', 'a', 'b', 'c']), lambda x: x[0].update(correct_option='z'),
                     lambda x: x[0].update(options=['a', ' a ', 'b', 'c']), lambda x: x[0].update(grammar_ref=['missing']),
                     lambda x: x[0].update(grammar_ref=['G0', 'G0']), lambda x: x[0].update(question=' ')]
        for mutate in mutations:
            data = self.fixture(1)
            rows = data['volume_1_hsk1']['practice_exercises']['part_b_multiple_choice']
            mutate(rows)
            with self.assertRaises(ValueError):
                screen(data, 1)

    def test_pins_and_duplicate_keys(self):
        for level in PINS:
            with self.assertRaises(ValueError):
                from_bytes(b'{}', level)
        with self.assertRaises(ValueError):
            json.loads('{"a":1,"a":2}', object_pairs_hook=unique)

    def test_no_file_content_in_output(self):
        for level in PINS:
            self.assertNotIn('Fixture', json.dumps(screen(self.fixture(level), level)))
            self.assertNotIn('correct_option', json.dumps(screen(self.fixture(level), level)))


def main(argv):
    if argv == ['--self-test']:
        return 0 if unittest.TextTestRunner().run(unittest.defaultTestLoader.loadTestsFromTestCase(Tests)).wasSuccessful() else 1
    try:
        require(len(argv) == 2 and argv[0] == '--private-dir')
        output = report(argv[1])
    except (OSError, ValueError, KeyError, TypeError, AttributeError, RecursionError):
        print('BLOCKED: invalid or changed grammar reference', file=sys.stderr)
        return 2
    print(json.dumps(output, ensure_ascii=False, indent=2))
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
