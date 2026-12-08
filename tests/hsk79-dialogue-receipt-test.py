#!/usr/bin/env python3
import copy
import hashlib
import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

PATH = Path(__file__).resolve().parents[1] / 'scripts' / 'verify-hsk79-dialogue-receipt.py'
spec = importlib.util.spec_from_file_location('dialogue_receipt', PATH)
m = importlib.util.module_from_spec(spec)
spec.loader.exec_module(m)


def fixture():
    packet = {'status': 'BLIND_REVIEW_NOT_APPROVED', 'items': [
        {'itemId': qid, 'scriptZh': '\u7537\uff1a\u4f60\u597d\u3002\n\u5973\uff1a\u597d\u3002',
         'questionVi': 'Synthetic question?', 'optionsVi': {'A': 'One', 'B': 'Two', 'C': 'Three'}}
        for qid in m.IDS]}
    sha = hashlib.sha256(json.dumps(packet).encode()).hexdigest()
    receipt = m.template(packet, sha)
    receipt['status'] = m.RESPONSE
    for row in receipt['responses']:
        row.update(selectedOption='A', evidenceZh=['\u4f60\u597d'],
                   optionNotesVi=dict.fromkeys(m.LABELS, 'Synthetic note.'), ambiguityNoteVi='Synthetic note.')
    return packet, sha, receipt


class ReceiptTests(unittest.TestCase):
    def test_template_empty_and_nonmutation(self):
        packet, sha, _ = fixture()
        before = copy.deepcopy(packet)
        t = m.template(packet, sha)
        self.assertEqual(t['status'], m.TEMPLATE)
        self.assertEqual(t['packetSha256'], sha)
        self.assertEqual([r['itemId'] for r in t['responses']], list(m.IDS))
        self.assertTrue(all(r['selectedOption'] is None and not r['evidenceZh']
                            and not any(r['optionNotesVi'].values()) and not r['ambiguityNoteVi'] for r in t['responses']))
        self.assertNotIn('Synthetic question?', json.dumps(t))
        self.assertEqual(packet, before)
        with self.assertRaises(ValueError):
            m.verify(packet, sha, t)
        t['status'] = m.RESPONSE
        with self.assertRaises(ValueError):
            m.verify(packet, sha, t)

    def test_valid_and_uncertain(self):
        packet, sha, receipt = fixture()
        row = receipt['responses'][0]
        row.update(selectedOption=None, evidenceZh=[], plausibleAlternatives=['B', 'C'])
        before = copy.deepcopy((packet, receipt))
        result = m.verify(packet, sha, receipt)
        self.assertEqual(result, {'status': 'STRUCTURE_ONLY_NOT_APPROVED', 'items': 9,
            'selected': 8, 'uncertain': 1, 'itemsWithAlternatives': 1, 'evidenceSpans': 8})
        self.assertEqual((packet, receipt), before)
        self.assertNotIn('Synthetic note.', json.dumps(result))
        receipt['responses'].reverse()
        self.assertEqual(m.verify(packet, sha, receipt), result)

    def test_reject_bad_rows(self):
        for change in (lambda r: r.update(selectedOption='D'), lambda r: r.update(selectedOption=True),
                       lambda r: r.update(evidenceZh=[]), lambda r: r.update(evidenceZh=['absent']),
                       lambda r: r.update(evidenceZh=['\u597d', '\u597d']),
                       lambda r: r.update(plausibleAlternatives=['B', 'B']),
                       lambda r: r.update(plausibleAlternatives=['A']),
                       lambda r: r.update(plausibleAlternatives=['D']),
                       lambda r: r.update(ambiguityNoteVi=' '),
                       lambda r: r['optionNotesVi'].pop('C'),
                       lambda r: r['optionNotesVi'].update(B=''),
                       lambda r: r.update(approved=True)):
            packet, sha, receipt = fixture()
            change(receipt['responses'][0])
            with self.assertRaises(ValueError):
                m.verify(packet, sha, receipt)

    def test_reject_wrong_scope_and_hash(self):
        for change in (lambda r: r.update(status='APPROVED'), lambda r: r.update(packetSha256='bad'),
                       lambda r: r['responses'].pop(),
                       lambda r: r['responses'][0].update(itemId='D99'),
                       lambda r: r['responses'][1].update(itemId='D01')):
            packet, sha, receipt = fixture()
            change(receipt)
            with self.assertRaises(ValueError):
                m.verify(packet, sha, receipt)
        with self.assertRaises(ValueError):
            json.loads('{"x":1,"x":2}', object_pairs_hook=m.unique)

    def test_reject_nonblind_packet(self):
        for change in (lambda p: p['items'][0].update(answer='A'),
                       lambda p: p['items'][0].update(itemId='D02'),
                       lambda p: p['items'][0].update(scriptZh='one line')):
            packet, sha, _ = fixture()
            change(packet)
            with self.assertRaises(ValueError):
                m.template(packet, sha)

    def test_cli_rejects_wrong_missing_and_symlink_packet(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / 'wrong.json'
            path.write_bytes(b'x' * m.PACKET_PIN[0])
            link = Path(tmp) / 'link.json'
            link.symlink_to(path)
            for candidate in (path, link, Path(tmp) / 'missing.json'):
                result = subprocess.run([sys.executable, '-I', '-B', '-S', str(PATH), str(candidate), '--template'],
                                        capture_output=True, text=True)
                self.assertEqual(result.returncode, 2)
                self.assertEqual(result.stdout, '')
                self.assertNotIn(str(candidate), result.stderr)
            self.assertEqual(path.read_bytes(), b'x' * m.PACKET_PIN[0])


if __name__ == '__main__':
    unittest.main()
