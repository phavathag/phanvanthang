#!/usr/bin/env python3
"""Export a separate written speech-review request, never a review result."""
import hashlib
import json
from pathlib import Path
import sys
import unittest

DRAFT = Path(__file__).resolve().parents[1] / 'docs' / 'HSK1_GUIDED_GRAMMAR_01.json'
SIZE = 8494
DIGEST = 'df7af821135d51d50217a2e868cbd84ccd537a6f86fda1c5b2ce8f6fb4c24acd'
INSTRUCTIONS = (
    'Review these written Mandarin sentences for a Vietnamese beginner; reply in Vietnamese. '
    'This is a request for a written pronunciation analysis, not an audio test or official exam. '
    'Use only this packet and language references you actually access. Do not look up the draft, '
    'answer keys or previous editorial analysis. Declare whether you have seen any related '
    'draft, review, or answer before; if unsure, say so. Use a separate session from any '
    'grammar-cloze reviewer, because completed sentences can disclose cloze answers. '
    'For each S01-S10, preserve the sentence and punctuation, provide orthographic Pinyin '
    'with word boundaries and lexical tones, then separately discuss possible spoken tones, '
    'neutral tones, prosodic grouping and context-dependent readings. Do not mechanically '
    'apply one tone pattern to every context. Identify legitimate variants and unresolved '
    'points; explain in Vietnamese for a beginner. If proposing repairs, distinguish them '
    'from the original. List specific references actually consulted for each claim, or '
    'state explicitly that none were accessed. Do not invent citations, audio, scores, '
    'a verified HSK level, or approval. Keep the response private.'
)


def read_draft():
    with DRAFT.open('rb') as stream:
        return stream.read(SIZE + 1)


def project(raw):
    if len(raw) != SIZE or hashlib.sha256(raw).hexdigest() != DIGEST:
        raise ValueError('Pinned draft mismatch')
    draft = json.loads(raw)
    rows = draft['items']
    if (draft['status'] != 'draft-not-imported' or draft['approved'] is not False
            or draft['scorePolicy'] != 'none' or len(rows) != 10
            or [row['id'] for row in rows] != [f'G{i:02d}' for i in range(1, 11)]):
        raise ValueError('Unexpected draft shape')
    return {
        'schema': 'written-speech-blind-review-v1',
        'status': 'review-request-not-approved',
        'instructions': INSTRUCTIONS,
        'items': [
            {'itemId': f'S{i:02d}', 'sentence': row['sentence']}
            for i, row in enumerate(rows, 1)
        ],
    }


def encode(packet):
    return (json.dumps(packet, ensure_ascii=False, indent=2) + '\n').encode('utf-8')


class PacketTests(unittest.TestCase):
    def setUp(self):
        self.raw = read_draft()
        self.rows = json.loads(self.raw)['items']
        self.packet = project(self.raw)

    def test_exact_projection(self):
        self.assertEqual(self.packet['items'], [
            {'itemId': f'S{i:02d}', 'sentence': row['sentence']}
            for i, row in enumerate(self.rows, 1)])

    def test_allowlist(self):
        self.assertEqual(set(self.packet), {'schema', 'status', 'instructions', 'items'})
        self.assertEqual(self.packet['status'], 'review-request-not-approved')
        for row in self.packet['items']:
            self.assertEqual(set(row), {'itemId', 'sentence'})

    def test_no_editorial_fields(self):
        output = encode(self.packet).decode('utf-8')
        for field in ('candidateAnswer', 'cloze', 'options', 'instructionVi', 'grammarPage',
                      'target', 'stemIds', 'optionIds', 'pinyin', 'meaningVi', 'explanationVi',
                      'lexicalEvidence', 'cedictLine', 'readingMatch'):
            self.assertNotIn('"' + field + '"', output)
        for row in self.rows:
            for field in ('pinyin', 'meaningVi', 'explanationVi', 'cloze', 'instructionVi'):
                self.assertNotIn(row[field], output)
            self.assertNotIn('"' + row['id'] + '"', output)
        self.assertNotIn(DIGEST, output)

    def test_separation_and_uncertainty(self):
        instructions = self.packet['instructions']
        for fragment in ('separate session', 'can disclose cloze answers', 'written pronunciation',
                         'lexical tones', 'possible spoken tones', 'context-dependent',
                         'references actually consulted', 'Do not invent citations'):
            self.assertIn(fragment, instructions)

    def test_repeat_and_preserve(self):
        encoded = encode(self.packet)
        self.assertEqual(encoded, encode(project(self.raw)))
        self.assertEqual(json.loads(encoded), self.packet)
        self.assertTrue(encoded.endswith(b'\n'))
        self.assertEqual(read_draft(), self.raw)

    def test_pin_rejects_changes(self):
        for raw in (b'', self.raw[:-1], self.raw+b'\n', b'X'+self.raw[1:],
                    self.raw.replace(b'false', b'true ', 1), self.raw.replace(b'none', b'NONE', 1)):
            with self.subTest(size=len(raw)), self.assertRaises(ValueError):
                project(raw)


def main(args):
    if args == ['--self-test']:
        suite = unittest.defaultTestLoader.loadTestsFromTestCase(PacketTests)
        return 0 if unittest.TextTestRunner(verbosity=2).run(suite).wasSuccessful() else 1
    if args:
        print('Usage: export-hsk1-guided-speech-blind01.py [--self-test]', file=sys.stderr)
        return 2
    try:
        output = encode(project(read_draft()))
    except (OSError, ValueError, KeyError, TypeError):
        print('Cannot export exact pinned draft', file=sys.stderr)
        return 2
    sys.stdout.buffer.write(output)
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
