#!/usr/bin/env python3
"""Export only prompts and options for a private, separate grammar review."""
import copy
import hashlib
import json
from pathlib import Path
import sys
import tempfile
import unicodedata
import unittest

PINS = {
    1: ('hsk3_0_grammar_curriculum_hsk1_v2.json', 116964, '909a72c19944b6d3bffa1b756d550eddace32e6d0a768b2c8a834afefc5e90b5'),
    2: ('hsk3_0_grammar_curriculum_hsk2_v1.json', 140712, '36a774da43e4e7204938be1ba7a64803733517cfcc9df195adeacffaa8a2d622'),
}
ROOT = Path(__file__).resolve().parents[1]
INSTRUCTIONS = (
    'Review every item Q01-Q16 independently. Respond in Vietnamese. '
    'For each option, explain its grammatical acceptability, naturalness and meaning in the given sentence; '
    'for paired options, evaluate both blanks together. Distinguish the most natural choice from all plausible choices. '
    'Do not assume exactly one valid option. Note any missing context, ambiguity or uncertain judgment. '
    'If appropriate, propose a minimal repair with a clear intended meaning, without changing the original item. '
    'Record concrete sources actually consulted, what they support, and remaining uncertainty for each item. '
    'Declare any prior exposure to these items or earlier reviews. Do not look up the original exercise answer key. '
    'This is a review request, not a scored test, official HSK classification or approval.'
)


def require(ok):
    if not ok:
        raise ValueError('Invalid private source')


def unique(pairs):
    result = {}
    for key, value in pairs:
        require(key not in result)
        result[key] = value
    return result


def normalized(value):
    require(isinstance(value, str) and value.strip())
    return unicodedata.normalize('NFC', value).strip()


def project(data, level):
    require(level in PINS)
    volume = data[f'volume_{level}_hsk{level}']
    rows = volume['practice_exercises']['part_b_multiple_choice']
    prefix = 'EX' if level == 1 else 'EX2'
    require(isinstance(rows, list) and [r['id'] for r in rows] == [f'{prefix}-B{i:02}' for i in range(1, 9)])
    items = []
    for index, row in enumerate(rows, 1):
        normalized(row['question'])
        options = row['options']
        require(isinstance(options, list) and len(options) == 4)
        require(len({normalized(s) for s in options}) == 4)
        items.append({'itemId': f'Q{index + (level - 1) * 8:02}',
                      'question': row['question'], 'options': list(options)})
    return items


def from_bytes(raw, level):
    _, size, digest = PINS[level]
    require(len(raw) == size and hashlib.sha256(raw).hexdigest() == digest)
    return project(json.loads(raw.decode('utf-8'), object_pairs_hook=unique), level)


def packet(items):
    require([row['itemId'] for row in items] == [f'Q{i:02}' for i in range(1, 17)])
    require(all(set(row) == {'itemId', 'question', 'options'} for row in items))
    return {'schema': 'grammar-mcq-blind-review-v1', 'status': 'REVIEW_REQUEST_NOT_APPROVED',
            'instructions': INSTRUCTIONS, 'items': items}


def export(directory):
    path = Path(directory).resolve()
    require(path.is_dir() and not path.is_relative_to(ROOT))
    items = []
    for level, (name, size, _) in PINS.items():
        source = path / name
        require(source.is_file() and not source.is_symlink() and not source.resolve().is_relative_to(ROOT))
        with source.open('rb') as stream:
            items.extend(from_bytes(stream.read(size + 1), level))
    return packet(items)


def serialize(value):
    return (json.dumps(value, ensure_ascii=False, indent=2) + '\n').encode('utf-8')


class Tests(unittest.TestCase):
    def fixture(self, level):
        prefix = 'EX' if level == 1 else 'EX2'
        rows = [{'id': f'{prefix}-B{i:02}', 'question': f'Fixture {i} ____',
                 'options': ['a', 'b', 'c', 'd'], 'correct_option': 'SECRET_KEY',
                 'grammar_ref': ['SECRET_REF'], 'explanation': 'SECRET_EXPLANATION',
                 'screen': 'SECRET_SCREEN', 'pinyin': 'SECRET_PINYIN'} for i in range(1, 9)]
        return {'metadata': 'SECRET_METADATA', f'volume_{level}_hsk{level}': {
            'practice_exercises': {'part_b_multiple_choice': rows}}}

    def test_all_items_exact_order_and_projection(self):
        left, right = self.fixture(1), self.fixture(2)
        before = copy.deepcopy((left, right))
        items = project(left, 1) + project(right, 2)
        value = packet(items)
        self.assertEqual(set(value), {'schema', 'status', 'instructions', 'items'})
        self.assertEqual([r['itemId'] for r in items], [f'Q{i:02}' for i in range(1, 17)])
        self.assertEqual((left, right), before)
        for level, source in [(1, left), (2, right)]:
            rows = source[f'volume_{level}_hsk{level}']['practice_exercises']['part_b_multiple_choice']
            for index, row in enumerate(rows, (level - 1) * 8):
                self.assertEqual(items[index], {'itemId': f'Q{index + 1:02}',
                                                 'question': row['question'], 'options': row['options']})

    def test_no_keys_prior_reviews_or_source_locators(self):
        raw = serialize(packet(project(self.fixture(1), 1) + project(self.fixture(2), 2)))
        for forbidden in (b'SECRET_', b'EX-B', b'EX2-B', b'correct_option', b'grammar_ref',
                          b'alternative-reading', b'context-dependent', b'sha256', b'no-flag-this-pass'):
            self.assertNotIn(forbidden, raw)

    def test_reject_invalid_ids_options_and_fields(self):
        mutations = [lambda rows: rows.reverse(), lambda rows: rows.pop(),
                     lambda rows: rows[0].update(id=rows[1]['id']),
                     lambda rows: rows[0].update(question=' '),
                     lambda rows: rows[0].update(options=['a', 'a ', 'c', 'd']),
                     lambda rows: rows[0].update(options=['a', 'b', 'c']),
                     lambda rows: rows[0].update(options=['a', 'b', 'c', None])]
        for mutate in mutations:
            source = self.fixture(1)
            mutate(source['volume_1_hsk1']['practice_exercises']['part_b_multiple_choice'])
            with self.subTest(mutate=mutate), self.assertRaises(ValueError):
                project(source, 1)
        items = project(self.fixture(1), 1) + project(self.fixture(2), 2)
        items[0]['answer'] = 'leak'
        with self.assertRaises(ValueError):
            packet(items)

    def test_pins_and_duplicate_keys_fail_closed(self):
        for level in PINS:
            for raw in (b'{}', b'x' * PINS[level][1]):
                with self.assertRaises(ValueError):
                    from_bytes(raw, level)
        with self.assertRaises(ValueError):
            json.loads('{"a":1,"a":2}', object_pairs_hook=unique)

    def test_serialization_preserves_unicode_and_lf(self):
        data = self.fixture(1)
        row = data['volume_1_hsk1']['practice_exercises']['part_b_multiple_choice'][0]
        row['question'] = '\u6211 ____ \u4e66\u3002 '
        row['options'][0] = 'e\u0301'
        value = packet(project(data, 1) + project(self.fixture(2), 2))
        raw = serialize(value)
        self.assertEqual(serialize(value), raw)
        self.assertEqual(json.loads(raw), value)
        self.assertIn(row['question'].encode('utf-8'), raw)
        self.assertIn(row['options'][0].encode('utf-8'), raw)
        self.assertTrue(raw.endswith(b'\n'))
        self.assertNotIn(b'\r', raw)

    def test_input_directory_and_symlink_rejected(self):
        with self.assertRaises(ValueError):
            export(ROOT)
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory)
            target = path / 'other.json'
            target.write_bytes(b'{}')
            (path / PINS[1][0]).symlink_to(target)
            with self.assertRaises(ValueError):
                export(path)


def main(argv):
    if argv == ['--self-test']:
        return 0 if unittest.TextTestRunner().run(unittest.defaultTestLoader.loadTestsFromTestCase(Tests)).wasSuccessful() else 1
    try:
        require(len(argv) == 2 and argv[0] == '--private-dir')
        output = serialize(export(argv[1]))
    except (OSError, ValueError, KeyError, TypeError, AttributeError, RecursionError):
        print('BLOCKED: invalid or changed grammar reference', file=sys.stderr)
        return 2
    sys.stdout.buffer.write(output)
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
