#!/usr/bin/env python3
"""Check private HSK5 review receipt structure, not linguistic accuracy or independence."""
import copy
import hashlib
from itertools import combinations
import json
from pathlib import Path
import sys
import tempfile
import unittest

PACKET_PIN = (2147, '9b242e52a57e51063a3ac3814af78ad985c8eb3a32f2f468c4a69d38de118812')
IDS = tuple(f'Q{i:02d}' for i in range(1, 11))
ROOT = Path(__file__).resolve().parents[1]
TEMPLATE = 'TEMPLATE_NOT_SUBMITTED'
RESPONSE = 'RESPONSE_UNVERIFIED_NOT_APPROVED'
FIELDS = ('pinyin', 'speechNotesVi', 'translationVi', 'targetUsageVi', 'naturalnessVi', 'correctionZh')
CORE = ('pinyin', 'translationVi', 'targetUsageVi', 'naturalnessVi')
VERDICTS = ('issue-noted', 'unresolved', 'no-issue-noted')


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
    require((len(raw), digest(raw)) == PACKET_PIN)
    packet = decode(raw)
    keys(packet, ('schema', 'status', 'instructionsVi', 'items'))
    require(packet['schema'] == 'context-blind-review-v1' and packet['status'] == 'review-request-not-approved')
    require(tuple(row['itemId'] for row in packet['items']) == IDS)
    return digest(raw)


def template(packet_hash):
    return {'status': TEMPLATE, 'packetSha256': packet_hash, 'rawResponseSha256': None,
            'reviewerType': None, 'priorExposure': None, 'provenanceNoteVi': None,
            'responses': [{'itemId': qid, 'verdict': None, **dict.fromkeys(FIELDS),
                           'sourcesConsulted': [], 'uncertaintyVi': None} for qid in IDS]}


def verify(packet_hash, raw, receipt):
    require(bool(raw.decode('utf-8').strip()))
    require(digest(raw) != packet_hash)
    keys(receipt, template(packet_hash))
    require(receipt['status'] == RESPONSE and receipt['packetSha256'] == packet_hash)
    require(receipt['rawResponseSha256'] == digest(raw))
    require(receipt['reviewerType'] in ('separate-ai-session', 'human', 'unknown'))
    require(receipt['priorExposure'] in ('not-seen', 'seen', 'unknown'))
    text(receipt['provenanceNoteVi'])
    rows = receipt['responses']
    require(isinstance(rows, list) and len(rows) == len(IDS))
    counts = dict.fromkeys(VERDICTS, 0)
    with_sources = missing_core = 0
    for qid, row in zip(IDS, rows):
        keys(row, template(packet_hash)['responses'][0])
        require(row['itemId'] == qid and row['verdict'] in VERDICTS)
        for field in FIELDS:
            if row[field] is not None:
                text(row[field])
        missing = any(row[field] is None for field in CORE)
        require(not missing or row['verdict'] == 'unresolved')
        text(row['uncertaintyVi'])
        sources = row['sourcesConsulted']
        require(isinstance(sources, list) and len(sources) <= 12)
        for source in sources:
            text(source)
        require(len(set(sources)) == len(sources))
        counts[row['verdict']] += 1
        with_sources += bool(sources)
        missing_core += missing
    return {'status': 'STRUCTURE_ONLY_NOT_APPROVED', 'approved': False,
            'items': len(IDS), 'declarations': counts, 'itemsWithDeclaredSources': with_sources,
            'itemsWithMissingCoreFields': missing_core, 'declaredPriorExposure': receipt['priorExposure']}


def read_private(name, limit):
    path = Path(name)
    require(path.is_file() and not path.is_symlink() and not path.resolve().is_relative_to(ROOT))
    with path.open('rb') as stream:
        raw = stream.read(limit + 1)
    require(0 < len(raw) <= limit)
    return raw


def require_distinct_inputs(names):
    require(all(not a.samefile(b) for a, b in combinations(map(Path, names), 2)))


class ReceiptTests(unittest.TestCase):
    def setUp(self):
        self.pin = PACKET_PIN[1]
        self.raw = b'SYNTHETIC TEST ONLY'
        self.receipt = template(self.pin)
        self.receipt.update(status=RESPONSE, rawResponseSha256=digest(self.raw),
                            reviewerType='unknown', priorExposure='unknown', provenanceNoteVi='Synthetic fixture')
        for row in self.receipt['responses']:
            row.update(verdict='unresolved', uncertaintyVi='Synthetic fixture')

    def test_blank_template_never_accepted(self):
        with self.assertRaises(ValueError):
            verify(self.pin, self.raw, template(self.pin))

    def test_unknown_declarations_remain_unknown(self):
        result = verify(self.pin, self.raw, self.receipt)
        self.assertEqual(result, {'status': 'STRUCTURE_ONLY_NOT_APPROVED', 'approved': False,
                                 'items': 10, 'declarations': {'issue-noted': 0, 'unresolved': 10, 'no-issue-noted': 0},
                                 'itemsWithDeclaredSources': 0, 'itemsWithMissingCoreFields': 10, 'declaredPriorExposure': 'unknown'})

    def test_complete_fields_and_sources_count_only(self):
        row = self.receipt['responses'][0]
        row.update(dict.fromkeys(CORE, 'Synthetic test'))
        row.update(verdict='issue-noted', sourcesConsulted=['Synthetic locator'])
        self.receipt['priorExposure'] = 'seen'
        result = verify(self.pin, self.raw, self.receipt)
        self.assertEqual(result['itemsWithDeclaredSources'], 1)
        self.assertEqual(result['itemsWithMissingCoreFields'], 9)
        self.assertEqual(result['declarations']['issue-noted'], 1)
        self.assertEqual(result['declaredPriorExposure'], 'seen')
        self.assertFalse(result['approved'])
        self.assertNotIn('Synthetic', json.dumps(result))

    def test_reject_mutations(self):
        mutations = [lambda x: x.update(status='APPROVED'), lambda x: x.update(packetSha256='wrong'),
                     lambda x: x.update(rawResponseSha256='wrong'), lambda x: x.update(priorExposure=True),
                     lambda x: x.update(reviewerType='expert'), lambda x: x.update(provenanceNoteVi=' '),
                     lambda x: x.update(approved=True), lambda x: x['responses'].pop(),
                     lambda x: x['responses'].reverse(), lambda x: x['responses'][1].update(itemId='Q01'),
                     lambda x: x['responses'][0].update(verdict='no-issue-noted'),
                     lambda x: x['responses'][0].update(sourcesConsulted=['same', 'same']),
                     lambda x: x['responses'][0].update(pinyin='x\n'),
                     lambda x: x['responses'][0].update(uncertaintyVi=None)]
        for index, mutate in enumerate(mutations):
            value = copy.deepcopy(self.receipt)
            mutate(value)
            with self.subTest(index=index), self.assertRaises(ValueError):
                verify(self.pin, self.raw, value)

    def test_packet_bytes_are_not_a_response(self):
        packet_hash = digest(self.raw)
        self.receipt['packetSha256'] = packet_hash
        with self.assertRaises(ValueError):
            verify(packet_hash, self.raw, self.receipt)

    def test_distinct_files_and_aliases(self):
        with tempfile.TemporaryDirectory() as directory:
            files = [Path(directory) / name for name in ('packet', 'raw', 'receipt')]
            for path in files:
                path.write_bytes(b'identical synthetic bytes')
            require_distinct_inputs(files)
            for a, b in combinations(range(3), 2):
                duplicate = files.copy()
                duplicate[b] = files[a]
                with self.subTest(a=a, b=b, kind='same path'), self.assertRaises(ValueError):
                    require_distinct_inputs(duplicate)
                alias = Path(directory) / 'alias'
                alias.hardlink_to(files[a])
                try:
                    duplicate[b] = alias
                    with self.subTest(a=a, b=b, kind='hard link'), self.assertRaises(ValueError):
                        require_distinct_inputs(duplicate)
                finally:
                    alias.unlink()

    def test_modified_raw_and_bad_json_rejected(self):
        with self.assertRaises(ValueError):
            verify(self.pin, self.raw + b'!', self.receipt)
        with self.assertRaises(ValueError):
            decode(b'{"status":1,"status":2}')
        with self.assertRaises(ValueError):
            check_packet(b'altered')


def main(argv):
    if argv == ['--self-test']:
        suite = unittest.defaultTestLoader.loadTestsFromTestCase(ReceiptTests)
        return 0 if unittest.TextTestRunner().run(suite).wasSuccessful() else 1
    try:
        require(len(argv) in (2, 4))
        packet_hash = check_packet(read_private(argv[1], PACKET_PIN[0]))
        if len(argv) == 2 and argv[0] == '--template':
            result = template(packet_hash)
        else:
            require(len(argv) == 4 and argv[0] == '--check')
            require_distinct_inputs(argv[1:])
            result = verify(packet_hash, read_private(argv[2], 1048576), decode(read_private(argv[3], 131072)))
    except (OSError, ValueError, KeyError, TypeError, AttributeError, RecursionError):
        print('BLOCKED: invalid private packet or receipt', file=sys.stderr)
        return 2
    print(json.dumps(result, ensure_ascii=False, indent=2))
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
