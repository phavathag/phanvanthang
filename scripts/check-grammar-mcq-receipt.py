#!/usr/bin/env python3
"""Validate private MCQ review receipt structure, never approve language or sources."""
import copy
import hashlib
from itertools import combinations
import json
from pathlib import Path
import sys
import tempfile
import unittest

PIN = (3985, '3ab28c556ccd1226fd2f7bdfd1339783b1638312c2ee64892e2dd27ae5f2b279')
IDS = tuple(f'Q{i:02d}' for i in range(1, 17))
POSITIONS = (1, 2, 3, 4)
STATUSES = ('acceptable', 'unacceptable', 'context-dependent', 'unresolved')
ROOT = Path(__file__).resolve().parents[1]
TEMPLATE = 'TEMPLATE_NOT_SUBMITTED'
RESPONSE = 'RESPONSE_UNVERIFIED_NOT_APPROVED'


def require(ok):
    if not ok:
        raise ValueError('Invalid private receipt')


def digest(raw):
    return hashlib.sha256(raw).hexdigest()


def unique(pairs):
    result = {}
    for key, value in pairs:
        require(key not in result)
        result[key] = value
    return result


def decode(raw):
    return json.loads(raw.decode('utf-8'), object_pairs_hook=unique)


def keys(value, expected):
    require(isinstance(value, dict) and set(value) == set(expected))


def text(value):
    require(isinstance(value, str) and 0 < len(value) <= 4000 and value == value.strip())
    require(not any(ord(c) < 32 or 127 <= ord(c) <= 159 or 0xD800 <= ord(c) <= 0xDFFF for c in value))


def check_packet(raw):
    require((len(raw), digest(raw)) == PIN)
    packet = decode(raw)
    keys(packet, ('schema', 'status', 'instructions', 'items'))
    require(packet['schema'] == 'grammar-mcq-blind-review-v1' and packet['status'] == 'REVIEW_REQUEST_NOT_APPROVED')
    require(tuple(row['itemId'] for row in packet['items']) == IDS)
    for row in packet['items']:
        keys(row, ('itemId', 'question', 'options'))
        require(isinstance(row['options'], list) and len(row['options']) == 4)
    return digest(raw)


def template(packet_hash):
    return {'status': TEMPLATE, 'packetSha256': packet_hash, 'rawResponseSha256': None,
            'reviewerType': None, 'priorExposure': None, 'provenanceNoteVi': None,
            'responses': [{'itemId': qid, 'options': [{'position': n, 'status': None, 'reasonVi': None} for n in POSITIONS],
                           'mostNaturalPositions': None, 'contextVi': None, 'repairZh': None,
                           'sourcesConsulted': [], 'uncertaintyVi': None} for qid in IDS]}


def verify(packet_hash, raw, receipt):
    require(bool(raw.decode('utf-8').strip()) and digest(raw) != packet_hash)
    keys(receipt, template(packet_hash))
    require(receipt['status'] == RESPONSE and receipt['packetSha256'] == packet_hash)
    require(receipt['rawResponseSha256'] == digest(raw))
    require(receipt['reviewerType'] in ('separate-ai-session', 'human', 'unknown'))
    require(receipt['priorExposure'] in ('not-seen', 'seen', 'unknown'))
    text(receipt['provenanceNoteVi'])
    rows = receipt['responses']
    require(isinstance(rows, list) and len(rows) == len(IDS))
    counts = dict.fromkeys(STATUSES, 0)
    multiple = none = unresolved = sources_count = 0
    for qid, row in zip(IDS, rows):
        keys(row, template(packet_hash)['responses'][0])
        require(row['itemId'] == qid)
        options = row['options']
        require(isinstance(options, list) and len(options) == 4)
        plausible = []
        for pos, opt in zip(POSITIONS, options):
            keys(opt, ('position', 'status', 'reasonVi'))
            require(type(opt['position']) is int and opt['position'] == pos)
            require(opt['status'] in STATUSES)
            text(opt['reasonVi'])
            counts[opt['status']] += 1
            if opt['status'] in ('acceptable', 'context-dependent'):
                plausible.append(pos)
        preferred = row['mostNaturalPositions']
        require(isinstance(preferred, list) and len(preferred) <= 4)
        require(all(type(pos) is int and pos in plausible for pos in preferred))
        require(preferred == sorted(set(preferred)))
        text(row['contextVi'])
        text(row['uncertaintyVi'])
        if row['repairZh'] is not None:
            text(row['repairZh'])
        sources = row['sourcesConsulted']
        require(isinstance(sources, list) and len(sources) <= 12)
        for source in sources:
            text(source)
        require(len(set(sources)) == len(sources))
        multiple += len(plausible) > 1
        none += not plausible
        unresolved += any(opt['status'] == 'unresolved' for opt in options)
        sources_count += bool(sources)
    return {'status': 'STRUCTURE_ONLY_NOT_APPROVED', 'approved': False,
            'items': 16, 'options': 64, 'optionDeclarations': counts,
            'itemsWithMultiplePlausibleOptions': multiple, 'itemsWithNoDeclaredPlausibleOption': none,
            'itemsWithUnresolvedOptions': unresolved, 'itemsWithDeclaredSources': sources_count,
            'declaredPriorExposure': receipt['priorExposure']}


def read_private(name, limit):
    path = Path(name)
    require(path.is_file() and not path.is_symlink() and not path.resolve().is_relative_to(ROOT))
    with path.open('rb') as stream:
        raw = stream.read(limit + 1)
    require(0 < len(raw) <= limit)
    return raw


def distinct(names):
    require(all(not a.samefile(b) for a, b in combinations(map(Path, names), 2)))


class Tests(unittest.TestCase):
    def setUp(self):
        self.pin = PIN[1]
        self.raw = b'SYNTHETIC RESPONSE ONLY'
        self.receipt = template(self.pin)
        self.receipt.update(status=RESPONSE, rawResponseSha256=digest(self.raw), reviewerType='unknown',
                            priorExposure='unknown', provenanceNoteVi='Synthetic fixture')
        for row in self.receipt['responses']:
            row.update(mostNaturalPositions=[], contextVi='Synthetic context', uncertaintyVi='Synthetic uncertainty')
            for opt in row['options']:
                opt.update(status='unresolved', reasonVi='Synthetic reason')

    def test_template_not_a_response(self):
        with self.assertRaises(ValueError):
            verify(self.pin, self.raw, template(self.pin))

    def test_all_unresolved_valid_without_approval(self):
        report = verify(self.pin, self.raw, self.receipt)
        self.assertEqual(report, {'status': 'STRUCTURE_ONLY_NOT_APPROVED', 'approved': False,
                                  'items': 16, 'options': 64,
                                  'optionDeclarations': dict.fromkeys(STATUSES[:-1], 0) | {'unresolved': 64},
                                  'itemsWithMultiplePlausibleOptions': 0, 'itemsWithNoDeclaredPlausibleOption': 16,
                                  'itemsWithUnresolvedOptions': 16, 'itemsWithDeclaredSources': 0,
                                  'declaredPriorExposure': 'unknown'})

    def test_multiple_plausible_and_no_preferred_allowed(self):
        row = self.receipt['responses'][0]
        row['options'][0]['status'] = 'acceptable'
        row['options'][1]['status'] = 'context-dependent'
        row['options'][2]['status'] = 'unacceptable'
        row['sourcesConsulted'] = ['Synthetic locator']
        self.receipt['priorExposure'] = 'seen'
        for preferred in ([], [1], [1, 2]):
            row['mostNaturalPositions'] = preferred
            report = verify(self.pin, self.raw, self.receipt)
            self.assertEqual(report['itemsWithMultiplePlausibleOptions'], 1)
            self.assertEqual(report['itemsWithNoDeclaredPlausibleOption'], 15)
            self.assertEqual(report['itemsWithDeclaredSources'], 1)
            self.assertEqual(report['optionDeclarations'], dict(zip(STATUSES, (1, 1, 1, 61))))
            self.assertEqual(report['declaredPriorExposure'], 'seen')
            self.assertFalse(report['approved'])
            self.assertNotIn('Synthetic', json.dumps(report))

    def test_mutations_rejected(self):
        mutations = [lambda r: r.update(status='APPROVED'), lambda r: r.update(approved=True),
                     lambda r: r.update(packetSha256='wrong'), lambda r: r.update(rawResponseSha256='wrong'),
                     lambda r: r.update(priorExposure=False), lambda r: r.update(reviewerType='expert'),
                     lambda r: r['responses'].reverse(), lambda r: r['responses'].pop(),
                     lambda r: r['responses'][0]['options'].pop(), lambda r: r['responses'][0]['options'].reverse(),
                     lambda r: r['responses'][0]['options'][0].update(position=True),
                     lambda r: r['responses'][0]['options'][0].update(status='correct'),
                     lambda r: r['responses'][0]['options'][0].update(reasonVi=None),
                     lambda r: r['responses'][0].update(mostNaturalPositions=[1]),
                     lambda r: r['responses'][0].update(mostNaturalPositions=None),
                     lambda r: r['responses'][0].update(uncertaintyVi=' '),
                     lambda r: r['responses'][0].update(sourcesConsulted=['same', 'same']),
                     lambda r: r['responses'][0].update(contextVi='bad\ntext')]
        for i, mutate in enumerate(mutations):
            receipt = copy.deepcopy(self.receipt)
            mutate(receipt)
            with self.subTest(i=i), self.assertRaises(ValueError):
                verify(self.pin, self.raw, receipt)

    def test_preferred_positions_must_be_unique_ordered_integers(self):
        row = self.receipt['responses'][0]
        for opt in row['options']:
            opt['status'] = 'acceptable'
        for value in ([True], [1, 1], [2, 1], [0], [5], ['1']):
            row['mostNaturalPositions'] = value
            with self.subTest(value=value), self.assertRaises(ValueError):
                verify(self.pin, self.raw, self.receipt)

    def test_packet_reuse_changed_raw_and_duplicate_keys_rejected(self):
        with self.assertRaises(ValueError):
            verify(self.pin, self.raw + b'!', self.receipt)
        self.receipt['packetSha256'] = digest(self.raw)
        with self.assertRaises(ValueError):
            verify(digest(self.raw), self.raw, self.receipt)
        with self.assertRaises(ValueError):
            check_packet(b'{}')
        with self.assertRaises(ValueError):
            decode(b'{"x":1,"x":2}')

    def test_file_aliases_and_private_paths(self):
        with tempfile.TemporaryDirectory() as directory:
            paths = [Path(directory) / name for name in ('packet', 'raw', 'receipt')]
            for path in paths:
                path.write_bytes(b'fixture')
            distinct(paths)
            self.assertEqual(read_private(paths[0], 7), b'fixture')
            with self.assertRaises(ValueError):
                read_private(paths[0], 6)
            with self.assertRaises(ValueError):
                read_private(__file__, 100000)
            for a, b in combinations(range(3), 2):
                alias = Path(directory) / 'alias'
                alias.hardlink_to(paths[a])
                try:
                    duplicate = paths.copy()
                    duplicate[b] = alias
                    with self.assertRaises(ValueError):
                        distinct(duplicate)
                    duplicate[b] = paths[a]
                    with self.assertRaises(ValueError):
                        distinct(duplicate)
                finally:
                    alias.unlink()


def main(argv):
    if argv == ['--self-test']:
        suite = unittest.defaultTestLoader.loadTestsFromTestCase(Tests)
        return 0 if unittest.TextTestRunner().run(suite).wasSuccessful() else 1
    try:
        require(len(argv) in (2, 4))
        packet_hash = check_packet(read_private(argv[1], PIN[0]))
        if len(argv) == 2 and argv[0] == '--template':
            output = template(packet_hash)
        else:
            require(len(argv) == 4 and argv[0] == '--check')
            distinct(argv[1:])
            output = verify(packet_hash, read_private(argv[2], 1048576), decode(read_private(argv[3], 262144)))
    except (OSError, ValueError, KeyError, TypeError, AttributeError, RecursionError):
        print('BLOCKED: invalid private packet or receipt', file=sys.stderr)
        return 2
    sys.stdout.buffer.write((json.dumps(output, ensure_ascii=False, indent=2) + '\n').encode('utf-8'))
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
