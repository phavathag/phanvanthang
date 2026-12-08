#!/usr/bin/env python3
"""Index actual private feedback; structural validation only, never approval."""
import copy
import hashlib
from itertools import combinations
import json
from pathlib import Path
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
PIN = (4287, '5d46c35be79956b2ae423f8679f0d69bc9985e30e6ca3fe2f7b72a667f194551')
IDS = tuple(f'Q{i:02d}' for i in range(1, 11))
POSITIONS = (1, 2, 3)
DIMENSIONS = ('grammar', 'naturalness', 'intent')
STATES = ('acceptable', 'unacceptable', 'context-dependent', 'unresolved')
PLAUSIBLE = ('acceptable', 'context-dependent')
TEMPLATE = 'TEMPLATE_NOT_SUBMITTED'
RESPONSE = 'RESPONSE_UNVERIFIED_NOT_APPROVED'


def require(ok):
    if not ok:
        raise ValueError('Invalid private receipt')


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


def optional(value):
    if value is not None:
        text(value)


def check_packet(raw):
    require((len(raw), digest(raw)) == PIN)
    packet = decode(raw)
    keys(packet, ('schema', 'status', 'instructionsVi', 'items'))
    require(packet['schema'] == 'guided-cloze-blind-review-v1' and packet['status'] == 'review-request-not-approved')
    require(tuple(row['itemId'] for row in packet['items']) == IDS)
    for row in packet['items']:
        keys(row, ('itemId', 'instructionVi', 'cloze', 'options'))
        require(isinstance(row['options'], list) and len(row['options']) == 3)
    return digest(raw)


def template(pin):
    return {'status': TEMPLATE, 'packetSha256': pin, 'rawResponseSha256': None,
            'reviewerType': None, 'priorExposure': None, 'provenanceNoteVi': None,
            'responses': [
                {'itemId': qid, 'options': [
                    {'position': pos, 'grammar': None, 'naturalness': None, 'intent': None,
                     'reasonVi': None, 'contextVi': None, 'pinyin': None,
                     'translationVi': None, 'speechNotesVi': None} for pos in POSITIONS],
                 'preferredPositions': None, 'instructionQualityVi': None, 'distractorQualityVi': None,
                 'repairZh': None, 'sourcesConsulted': [], 'uncertaintyVi': None} for qid in IDS]}


def receipt_details(rows):
    """Project validated declarations only; never echo reviewer text or hashes."""
    output = []
    for row in rows:
        preferred = row['preferredPositions']
        plausible = [opt['position'] for opt in row['options']
                     if opt['grammar'] in PLAUSIBLE and opt['intent'] in PLAUSIBLE]
        options = []
        for opt in row['options']:
            unresolved = [dim for dim in DIMENSIONS if opt[dim] == 'unresolved']
            contextual = [dim for dim in DIMENSIONS if opt[dim] == 'context-dependent']
            missing = [field for field in ('pinyin', 'translationVi', 'speechNotesVi')
                       if opt['position'] in preferred and opt[field] is None]
            options.append({'position': opt['position'], 'unresolvedDimensions': unresolved,
                            'contextDependentDimensions': contextual,
                            'missingContextForContextDependent': bool(contextual and opt['contextVi'] is None),
                            'missingPreferredLanguageFields': missing})
        output.append({'itemId': row['itemId'], 'declaredPlausiblePositions': plausible,
                       'declaredPreferredPositions': preferred.copy(),
                       'hasDeclaredSources': bool(row['sourcesConsulted']),
                       'options': options})
    return output


def verify(pin, raw, receipt, *, details=False):
    require(bool(raw.decode('utf-8').strip()) and digest(raw) != pin)
    shape = template(pin)
    keys(receipt, shape)
    require(receipt['status'] == RESPONSE and receipt['packetSha256'] == pin)
    require(receipt['rawResponseSha256'] == digest(raw))
    require(receipt['reviewerType'] in ('separate-ai-session', 'human', 'unknown'))
    require(receipt['priorExposure'] in ('not-seen', 'seen', 'unknown'))
    text(receipt['provenanceNoteVi'])
    rows = receipt['responses']
    require(isinstance(rows, list) and len(rows) == len(IDS))
    counts = {dim: dict.fromkeys(STATES, 0) for dim in DIMENSIONS}
    multiple = none = unresolved = sources_count = preferred_incomplete = 0
    for qid, row in zip(IDS, rows):
        keys(row, shape['responses'][0])
        require(row['itemId'] == qid)
        options = row['options']
        require(isinstance(options, list) and len(options) == 3)
        plausible = []
        for pos, opt in zip(POSITIONS, options):
            keys(opt, shape['responses'][0]['options'][0])
            require(type(opt['position']) is int and opt['position'] == pos)
            for dim in DIMENSIONS:
                require(opt[dim] in STATES)
                counts[dim][opt[dim]] += 1
            text(opt['reasonVi'])
            for field in ('contextVi', 'pinyin', 'translationVi', 'speechNotesVi'):
                optional(opt[field])
            if opt['intent'] in PLAUSIBLE and opt['grammar'] in PLAUSIBLE:
                plausible.append(pos)
        preferred = row['preferredPositions']
        require(isinstance(preferred, list) and len(preferred) <= 3)
        require(all(type(pos) is int and pos in plausible for pos in preferred))
        require(preferred == sorted(set(preferred)))
        for field in ('instructionQualityVi', 'distractorQualityVi', 'repairZh'):
            optional(row[field])
        text(row['uncertaintyVi'])
        sources = row['sourcesConsulted']
        require(isinstance(sources, list) and len(sources) <= 12)
        for source in sources:
            text(source)
        require(len(set(sources)) == len(sources))
        multiple += len(plausible) > 1
        none += not plausible
        unresolved += any(opt[dim] == 'unresolved' for opt in options for dim in DIMENSIONS)
        sources_count += bool(sources)
        preferred_incomplete += sum(any(options[pos - 1][field] is None for field in
                                        ('pinyin', 'translationVi', 'speechNotesVi')) for pos in preferred)
    report = {'status': 'STRUCTURE_ONLY_NOT_APPROVED', 'approved': False,
            'items': 10, 'options': 30, 'dimensionDeclarations': counts,
            'itemsWithMultipleDeclaredPlausibleOptions': multiple,
            'itemsWithNoDeclaredPlausibleOption': none,
            'itemsWithUnresolvedDimensions': unresolved,
            'itemsWithDeclaredSources': sources_count,
            'preferredOptionsWithMissingLanguageNotes': preferred_incomplete,
            'declaredPriorExposure': receipt['priorExposure']}
    if details:
        report['itemDiagnostics'] = receipt_details(rows)
    return report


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
            row.update(preferredPositions=[], uncertaintyVi='Synthetic uncertainty')
            for opt in row['options']:
                opt.update(grammar='unresolved', naturalness='unresolved', intent='unresolved',
                           reasonVi='Synthetic reason')

    def test_template_and_unresolved(self):
        with self.assertRaises(ValueError):
            verify(self.pin, self.raw, template(self.pin))
        report = verify(self.pin, self.raw, self.receipt)
        self.assertFalse(report['approved'])
        self.assertEqual(report['itemsWithUnresolvedDimensions'], 10)
        self.assertEqual(report['itemsWithNoDeclaredPlausibleOption'], 10)
        for dim in DIMENSIONS:
            self.assertEqual(report['dimensionDeclarations'][dim]['unresolved'], 30)
        self.assertNotIn('Synthetic', json.dumps(report))

    def test_dimensions_distinct_and_multiple_preferences(self):
        row = self.receipt['responses'][0]
        row['options'][0].update(grammar='acceptable', naturalness='acceptable', intent='unacceptable')
        row['options'][1].update(grammar='acceptable', naturalness='context-dependent', intent='acceptable')
        row['options'][2].update(grammar='context-dependent', naturalness='unresolved', intent='context-dependent')
        row['sourcesConsulted'] = ['Synthetic source']
        self.receipt['priorExposure'] = 'seen'
        for positions in ([], [2], [2, 3]):
            row['preferredPositions'] = positions
            report = verify(self.pin, self.raw, self.receipt)
            self.assertEqual(report['itemsWithMultipleDeclaredPlausibleOptions'], 1)
            self.assertEqual(report['itemsWithDeclaredSources'], 1)
            self.assertEqual(report['preferredOptionsWithMissingLanguageNotes'], len(positions))
            self.assertEqual(report['dimensionDeclarations']['grammar']['acceptable'], 2)
            self.assertEqual(report['dimensionDeclarations']['intent']['acceptable'], 1)
            self.assertEqual(report['declaredPriorExposure'], 'seen')
        row['options'][1].update(pinyin='fixture', translationVi='fixture', speechNotesVi='fixture')
        self.assertEqual(verify(self.pin, self.raw, self.receipt)['preferredOptionsWithMissingLanguageNotes'], 1)

    def test_details_projection_and_aggregate_parity(self):
        row = self.receipt['responses'][0]
        row['options'][0].update(grammar='acceptable', naturalness='acceptable', intent='unacceptable')
        row['options'][1].update(grammar='acceptable', naturalness='context-dependent', intent='acceptable',
                                 pinyin='PRIVATE-FIXTURE')
        row['options'][2].update(grammar='context-dependent', naturalness='unresolved', intent='context-dependent',
                                 contextVi='PRIVATE-FIXTURE')
        row.update(preferredPositions=[2], sourcesConsulted=['PRIVATE-FIXTURE'])
        before = copy.deepcopy(self.receipt)
        baseline = verify(self.pin, self.raw, self.receipt)
        report = verify(self.pin, self.raw, self.receipt, details=True)
        detail = report.pop('itemDiagnostics')
        self.assertEqual(report, baseline)
        self.assertEqual([r['itemId'] for r in detail], list(IDS))
        self.assertEqual(detail[0]['declaredPlausiblePositions'], [2, 3])
        self.assertEqual(detail[0]['declaredPreferredPositions'], [2])
        self.assertTrue(detail[0]['hasDeclaredSources'])
        opts = detail[0]['options']
        self.assertEqual(opts[0]['missingPreferredLanguageFields'], [])
        self.assertEqual(opts[1]['contextDependentDimensions'], ['naturalness'])
        self.assertTrue(opts[1]['missingContextForContextDependent'])
        self.assertEqual(opts[1]['missingPreferredLanguageFields'], ['translationVi', 'speechNotesVi'])
        self.assertEqual(opts[2]['unresolvedDimensions'], ['naturalness'])
        self.assertFalse(opts[2]['missingContextForContextDependent'])
        for item in detail[1:]:
            self.assertFalse(item['hasDeclaredSources'])
            self.assertEqual(item['declaredPlausiblePositions'], [])
            self.assertEqual(item['declaredPreferredPositions'], [])
            self.assertEqual([o['position'] for o in item['options']], list(POSITIONS))
            for opt in item['options']:
                self.assertEqual(opt['unresolvedDimensions'], list(DIMENSIONS))
                self.assertFalse(opt['missingContextForContextDependent'])
        serialized = json.dumps(detail)
        for secret in ('PRIVATE-FIXTURE', 'Synthetic', self.pin, digest(self.raw)):
            self.assertNotIn(secret, serialized)
        detail[0]['declaredPreferredPositions'].append(3)
        self.assertEqual(self.receipt, before)
        self.receipt['responses'][0]['options'][0]['position'] = True
        with self.assertRaises(ValueError):
            verify(self.pin, self.raw, self.receipt, details=True)

    def test_mutations(self):
        edits = [lambda r: r.update(approved=True), lambda r: r.update(status='APPROVED'),
                 lambda r: r.update(packetSha256='wrong'), lambda r: r.update(rawResponseSha256='wrong'),
                 lambda r: r.update(priorExposure=False), lambda r: r.update(reviewerType='expert'),
                 lambda r: r['responses'].reverse(), lambda r: r['responses'].pop(),
                 lambda r: r['responses'][0]['options'].reverse(), lambda r: r['responses'][0]['options'].pop(),
                 lambda r: r['responses'][0]['options'][0].update(position=True),
                 lambda r: r['responses'][0]['options'][0].update(grammar='correct'),
                 lambda r: r['responses'][0]['options'][0].update(naturalness=None),
                 lambda r: r['responses'][0]['options'][0].update(intent='correct'),
                 lambda r: r['responses'][0]['options'][0].update(reasonVi=' '),
                 lambda r: r['responses'][0]['options'][0].update(pinyin='bad\ntext'),
                 lambda r: r['responses'][0].update(uncertaintyVi=None),
                 lambda r: r['responses'][0].update(sourcesConsulted=['same', 'same'])]
        for i, edit in enumerate(edits):
            bad = copy.deepcopy(self.receipt)
            edit(bad)
            with self.subTest(i=i), self.assertRaises(ValueError):
                verify(self.pin, self.raw, bad)

    def test_preferences_must_be_plausible_ordered_integers(self):
        row = self.receipt['responses'][0]
        row['options'][0].update(grammar='acceptable', intent='acceptable')
        row['options'][1].update(grammar='acceptable', intent='context-dependent')
        for positions in ([True], [1, 1], [2, 1], [0], [3], ['1'], None):
            row['preferredPositions'] = positions
            with self.subTest(positions=positions), self.assertRaises(ValueError):
                verify(self.pin, self.raw, self.receipt)

    def test_changed_raw_packet_reuse_and_blank_rejected(self):
        for raw in (self.raw + b'!', b' ', b'\xff'):
            with self.assertRaises(ValueError):
                verify(self.pin, raw, self.receipt)
        self.receipt['packetSha256'] = digest(self.raw)
        with self.assertRaises(ValueError):
            verify(digest(self.raw), self.raw, self.receipt)
        with self.assertRaises(ValueError):
            check_packet(b'{}')

    def test_json_strict(self):
        for raw in (b'{"x":1,"x":2}', b'{"x":NaN}', b'{"x":Infinity}'):
            with self.assertRaises(ValueError):
                decode(raw)

    def test_private_file_aliases_and_bounds(self):
        with tempfile.TemporaryDirectory() as directory:
            paths = [Path(directory) / name for name in ('packet', 'raw', 'receipt')]
            for path in paths:
                path.write_bytes(b'fixture')
            distinct(paths)
            self.assertEqual(read_private(paths[0], 7), b'fixture')
            for name, limit in ((paths[0], 6), (__file__, 100000)):
                with self.assertRaises(ValueError):
                    read_private(name, limit)
            alias = Path(directory) / 'alias'
            alias.symlink_to(paths[0])
            with self.assertRaises(ValueError):
                read_private(alias, 7)
            alias.unlink()
            for a, b in combinations(range(3), 2):
                alias.hardlink_to(paths[a])
                try:
                    duplicate = paths.copy()
                    duplicate[b] = alias
                    with self.assertRaises(ValueError):
                        distinct(duplicate)
                finally:
                    alias.unlink()


def main(argv):
    if argv == ['--self-test']:
        suite = unittest.defaultTestLoader.loadTestsFromTestCase(Tests)
        return 0 if unittest.TextTestRunner(verbosity=2).run(suite).wasSuccessful() else 1
    try:
        details = len(argv) == 5 and argv[-1] == '--details'
        if details:
            argv = argv[:-1]
        require(len(argv) in (2, 4) and (not details or (len(argv) == 4 and argv[0] == '--check')))
        pin = check_packet(read_private(argv[1], PIN[0]))
        if len(argv) == 2 and argv[0] == '--template':
            output = template(pin)
        else:
            require(len(argv) == 4 and argv[0] == '--check')
            distinct(argv[1:])
            output = verify(pin, read_private(argv[2], 1048576), decode(read_private(argv[3], 262144)),
                            details=details)
    except (OSError, ValueError, KeyError, TypeError, AttributeError, RecursionError):
        print('BLOCKED: invalid private packet or receipt', file=sys.stderr)
        return 2
    sys.stdout.buffer.write((json.dumps(output, ensure_ascii=False, indent=2) + '\n').encode('utf-8'))
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
