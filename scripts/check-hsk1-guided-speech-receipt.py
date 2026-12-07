#!/usr/bin/env python3
"""Index preserved written speech feedback; structure only, never approval."""
import copy
import hashlib
from itertools import combinations
import json
from pathlib import Path
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
PIN = (2061, 'ccb75e105ad5759c8a6a11fce4bf9e3a665ffb73f5dd120dca0e78da49a4d98f')
IDS = tuple(f'S{i:02d}' for i in range(1, 11))
TEMPLATE = 'TEMPLATE_NOT_SUBMITTED'
RESPONSE = 'RESPONSE_UNVERIFIED_NOT_APPROVED'
EXPOSURE = ('not-seen', 'seen', 'unknown')
VERDICTS = ('issue-noted', 'unresolved', 'no-issue-noted')
CORE = ('sentenceEcho', 'pinyin', 'speechNotesVi', 'neutralToneNotesVi',
        'prosodyNotesVi', 'variantsVi', 'explanationVi')
FIELDS = (*CORE, 'repairZh')


def require(ok):
    if not ok:
        raise ValueError('Invalid private speech receipt')


def digest(raw):
    return hashlib.sha256(raw).hexdigest()


def unique(pairs):
    out = {}
    for key, value in pairs:
        require(key not in out)
        out[key] = value
    return out


def invalid_constant(_):
    raise ValueError('Invalid JSON constant')


def decode(raw):
    return json.loads(raw.decode('utf-8'), object_pairs_hook=unique, parse_constant=invalid_constant)


def keys(value, expected):
    require(isinstance(value, dict) and set(value) == set(expected))


def text(value):
    require(isinstance(value, str) and 0 < len(value) <= 4000 and value == value.strip())
    require(not any(ord(c) < 32 or 127 <= ord(c) <= 159 or 0xD800 <= ord(c) <= 0xDFFF for c in value))


def check_packet(raw):
    require((len(raw), digest(raw)) == PIN)
    packet = decode(raw)
    keys(packet, ('schema', 'status', 'instructions', 'items'))
    require(packet['schema'] == 'written-speech-blind-review-v1' and packet['status'] == 'review-request-not-approved')
    rows = packet['items']
    require(isinstance(rows, list) and tuple(row['itemId'] for row in rows) == IDS)
    for row in rows:
        keys(row, ('itemId', 'sentence'))
        text(row['sentence'])
    return dict((row['itemId'], row['sentence']) for row in rows)


def template():
    return {'status': TEMPLATE, 'packetSha256': PIN[1], 'rawResponseSha256': None,
            'reviewerType': None, 'priorExposure': None, 'clozeReviewExposure': None,
            'provenanceNoteVi': None,
            'responses': [{'itemId': sid, 'verdict': None, **dict.fromkeys(FIELDS),
                           'sourcesConsulted': [], 'uncertaintyVi': None} for sid in IDS]}


def verify(sentences, raw, receipt):
    require(tuple(sentences) == IDS)
    require(bool(raw.decode('utf-8').strip()) and digest(raw) != PIN[1])
    shape = template()
    keys(receipt, shape)
    require(receipt['status'] == RESPONSE and receipt['packetSha256'] == PIN[1])
    require(receipt['rawResponseSha256'] == digest(raw))
    require(receipt['reviewerType'] in ('separate-ai-session', 'human', 'unknown'))
    require(receipt['priorExposure'] in EXPOSURE and receipt['clozeReviewExposure'] in EXPOSURE)
    text(receipt['provenanceNoteVi'])
    rows = receipt['responses']
    require(isinstance(rows, list) and len(rows) == len(IDS))
    counts = dict.fromkeys(VERDICTS, 0)
    diagnostics = []
    for sid, row in zip(IDS, rows):
        keys(row, shape['responses'][0])
        require(row['itemId'] == sid and row['verdict'] in VERDICTS)
        for field in FIELDS:
            if row[field] is not None:
                text(row[field])
        missing = [field for field in CORE if row[field] is None]
        require(not missing or row['verdict'] == 'unresolved')
        text(row['uncertaintyVi'])
        sources = row['sourcesConsulted']
        require(isinstance(sources, list) and len(sources) <= 12)
        for source in sources:
            text(source)
        require(len(set(sources)) == len(sources))
        echo = row['sentenceEcho']
        diagnostics.append({'itemId': sid, 'declaredVerdict': row['verdict'],
                            'sentenceEchoMatches': None if echo is None else echo == sentences[sid],
                            'missingCoreFields': missing, 'hasDeclaredSources': bool(sources)})
        counts[row['verdict']] += 1
    return {'status': 'STRUCTURE_ONLY_NOT_APPROVED', 'approved': False,
            'items': len(IDS), 'declarations': counts,
            'itemsWithDeclaredSources': sum(row['hasDeclaredSources'] for row in diagnostics),
            'itemsWithMissingCoreFields': sum(bool(row['missingCoreFields']) for row in diagnostics),
            'itemsWithChangedSentenceEcho': sum(row['sentenceEchoMatches'] is False for row in diagnostics),
            'declaredPriorExposure': receipt['priorExposure'],
            'declaredClozeReviewExposure': receipt['clozeReviewExposure'],
            'itemDiagnostics': diagnostics}


def read_private(name, limit):
    path = Path(name)
    require(path.is_file() and not path.is_symlink() and not path.resolve().is_relative_to(ROOT))
    with path.open('rb') as stream:
        raw = stream.read(limit + 1)
    require(0 < len(raw) <= limit)
    return raw


def distinct(names):
    require(all(not a.samefile(b) for a, b in combinations(map(Path, names), 2)))


class ReceiptTests(unittest.TestCase):
    def setUp(self):
        self.sentences = dict.fromkeys(IDS, 'Synthetic sentence.')
        self.raw = b'SYNTHETIC TEST ONLY'
        self.receipt = template()
        self.receipt.update(status=RESPONSE, rawResponseSha256=digest(self.raw),
                            reviewerType='unknown', priorExposure='unknown',
                            clozeReviewExposure='unknown', provenanceNoteVi='Synthetic fixture')
        for row in self.receipt['responses']:
            row.update(verdict='unresolved', uncertaintyVi='Synthetic fixture')

    def test_blank_template_rejected(self):
        with self.assertRaises(ValueError):
            verify(self.sentences, self.raw, template())

    def test_unresolved_and_missing_are_explicit(self):
        result = verify(self.sentences, self.raw, self.receipt)
        self.assertEqual(result['declarations'], {'issue-noted': 0, 'unresolved': 10, 'no-issue-noted': 0})
        self.assertEqual(result['itemsWithMissingCoreFields'], 10)
        self.assertEqual(result['itemsWithDeclaredSources'], 0)
        self.assertEqual(result['itemsWithChangedSentenceEcho'], 0)
        self.assertEqual(result['itemDiagnostics'][0]['missingCoreFields'], list(CORE))
        self.assertIsNone(result['itemDiagnostics'][0]['sentenceEchoMatches'])
        self.assertFalse(result['approved'])

    def test_echo_mismatch_is_retained_as_diagnostic(self):
        self.receipt['responses'][0].update(sentenceEcho='Changed sentence.')
        self.receipt['responses'][1].update(sentenceEcho=self.sentences[IDS[1]])
        result = verify(self.sentences, self.raw, self.receipt)
        self.assertEqual(result['itemsWithChangedSentenceEcho'], 1)
        self.assertFalse(result['itemDiagnostics'][0]['sentenceEchoMatches'])
        self.assertTrue(result['itemDiagnostics'][1]['sentenceEchoMatches'])

    def test_source_and_exposure_declarations_are_not_approval(self):
        row = self.receipt['responses'][0]
        row.update(dict.fromkeys(CORE, 'Synthetic text'))
        row.update(verdict='no-issue-noted', sentenceEcho=self.sentences[IDS[0]], sourcesConsulted=['Synthetic source'])
        self.receipt.update(priorExposure='seen', clozeReviewExposure='seen')
        result = verify(self.sentences, self.raw, self.receipt)
        self.assertEqual(result['itemsWithMissingCoreFields'], 9)
        self.assertEqual(result['itemsWithDeclaredSources'], 1)
        self.assertEqual(result['declaredClozeReviewExposure'], 'seen')
        self.assertEqual(result['declaredPriorExposure'], 'seen')
        self.assertEqual(result['declarations']['no-issue-noted'], 1)
        self.assertFalse(result['approved'])
        for forbidden in ('Synthetic', PIN[1], digest(self.raw), 'provenanceNoteVi'):
            self.assertNotIn(forbidden, json.dumps(result))

    def test_reject_bad_receipts(self):
        mutations = [lambda x: x.update(status='APPROVED'), lambda x: x.update(packetSha256='wrong'),
                     lambda x: x.update(rawResponseSha256='wrong'), lambda x: x.update(priorExposure=True),
                     lambda x: x.update(clozeReviewExposure=None), lambda x: x.update(reviewerType='expert'),
                     lambda x: x.update(provenanceNoteVi=' '), lambda x: x.update(approved=True),
                     lambda x: x['responses'].pop(), lambda x: x['responses'].reverse(),
                     lambda x: x['responses'][1].update(itemId='S01'),
                     lambda x: x['responses'][0].update(verdict='no-issue-noted'),
                     lambda x: x['responses'][0].update(sourcesConsulted=['same', 'same']),
                     lambda x: x['responses'][0].update(pinyin='x\n'),
                     lambda x: x['responses'][0].update(uncertaintyVi=None),
                     lambda x: x['responses'][0].update(score=100)]
        for index, mutate in enumerate(mutations):
            value = copy.deepcopy(self.receipt)
            mutate(value)
            with self.subTest(index=index), self.assertRaises(ValueError):
                verify(self.sentences, self.raw, value)

    def test_bad_bytes_and_json(self):
        for raw in (b'', b' ', b'\xff', self.raw + b'!'):
            with self.assertRaises(ValueError):
                verify(self.sentences, raw, self.receipt)
        for raw in (b'{"x":1,"x":2}', b'{"x":NaN}', b'{"x":Infinity}', b'{"x":-Infinity}'):
            with self.assertRaises(ValueError):
                decode(raw)
        with self.assertRaises(ValueError):
            check_packet(b'changed')

    def test_distinct_files_and_aliases(self):
        with tempfile.TemporaryDirectory() as directory:
            files = [Path(directory) / name for name in ('packet', 'raw', 'receipt')]
            for path in files:
                path.write_bytes(b'test')
            distinct(files)
            for a, b in combinations(range(3), 2):
                aliases = files.copy()
                aliases[b] = files[a]
                with self.assertRaises(ValueError):
                    distinct(aliases)
                alias = Path(directory) / 'alias'
                alias.hardlink_to(files[a])
                try:
                    aliases[b] = alias
                    with self.assertRaises(ValueError):
                        distinct(aliases)
                finally:
                    alias.unlink()

    def test_private_path_and_limit(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / 'raw'
            path.write_bytes(b'test')
            self.assertEqual(read_private(path, 4), b'test')
            with self.assertRaises(ValueError):
                read_private(path, 3)
            alias = Path(directory) / 'alias'
            alias.symlink_to(path)
            with self.assertRaises(ValueError):
                read_private(alias, 4)
        with self.assertRaises(ValueError):
            read_private(__file__, 100000)


def main(args):
    if args == ['--self-test']:
        suite = unittest.defaultTestLoader.loadTestsFromTestCase(ReceiptTests)
        return 0 if unittest.TextTestRunner(verbosity=2).run(suite).wasSuccessful() else 1
    try:
        require(len(args) in (2, 4))
        sentences = check_packet(read_private(args[1], PIN[0]))
        if len(args) == 2 and args[0] == '--template':
            result = template()
        else:
            require(len(args) == 4 and args[0] == '--check')
            distinct(args[1:])
            result = verify(sentences, read_private(args[2], 1048576), decode(read_private(args[3], 131072)))
    except (OSError, ValueError, KeyError, TypeError, AttributeError, RecursionError):
        print('BLOCKED: invalid private speech packet or receipt', file=sys.stderr)
        return 2
    sys.stdout.buffer.write((json.dumps(result, ensure_ascii=False, indent=2) + '\n').encode('utf-8'))
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
