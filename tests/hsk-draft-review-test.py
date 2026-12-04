"""Draft review gate tests; use public project draft and in-memory mutations."""
import copy
import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
SCRIPT = ROOT / 'scripts/check-hsk-draft-review.py'
spec = importlib.util.spec_from_file_location('check_hsk_draft_review', SCRIPT)
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)


def encode(value):
    return json.dumps(value, ensure_ascii=False).encode('utf-8')


class TestDraftReview(unittest.TestCase):
    def setUp(self):
        self.draft = module.DRAFT.read_bytes()
        self.catalog = module.CATALOG.read_bytes()
        self.checked_in_ledger = json.loads(module.LEDGER.read_bytes())
        # Test pending/error paths independently of later legitimate reviews.
        self.ledger = copy.deepcopy(self.checked_in_ledger)
        for row in self.ledger['items'] + self.ledger['gates']:
            row.update(status='pending', evidence=[], revision=None)

    def audit(self, ledger=None, draft=None, catalog=None, repin=False):
        ledger = copy.deepcopy(self.ledger if ledger is None else ledger)
        draft = self.draft if draft is None else draft
        catalog = self.catalog if catalog is None else catalog
        if repin:
            ledger.update(draft_sha256=module.sha(draft), catalog_sha256=module.sha(catalog))
        return module.audit(draft, catalog, encode(ledger))

    def test_checked_in_draft_is_isolated_not_approved(self):
        result = self.audit(self.checked_in_ledger)
        self.assertEqual(result['catalog_isolation'], 'PASS')
        self.assertEqual(result['item_count'], 26)
        self.assertEqual(result['gate_count'], 4)
        self.assertEqual(result['import_status'], 'NOT IMPORTED / NOT APPROVED')
        incomplete = any(row['status'] != 'recorded'
                         for row in self.checked_in_ledger['items'] + self.checked_in_ledger['gates'])
        self.assertEqual(result['review_status'], 'BLOCKED' if incomplete
                         else 'RECORDS COMPLETE / NOT APPROVAL')

    def test_pending_records_are_blocked(self):
        result = self.audit()
        self.assertEqual(result['catalog_isolation'], 'PASS')
        self.assertEqual(result['item_count'], 26)
        self.assertEqual(result['gate_count'], 4)
        self.assertEqual(result['item_status_counts'], {'pending': 26})
        self.assertEqual(result['gate_status_counts'], {'pending': 4})
        self.assertEqual(result['review_status'], 'BLOCKED')
        self.assertEqual(result['import_status'], 'NOT IMPORTED / NOT APPROVED')

    def test_stale_draft_or_catalog_even_for_one_byte_change(self):
        with self.assertRaisesRegex(ValueError, 'Stale draft'):
            self.audit(draft=self.draft + b'\n')
        with self.assertRaisesRegex(ValueError, 'Stale catalog'):
            self.audit(catalog=self.catalog + b'\n')

    def test_collision_rejected_even_if_digest_replaced(self):
        candidates, hanzi = module.draft_items(self.draft)
        ids = {kind: next(i for i, k in candidates.items() if k == kind)
               for kind in ('session', 'word', 'question')}
        for group, field, value in (
                ('lesson', 'id', ids['session']), ('word', 'id', ids['word']),
                ('question', 'id', ids['question']), ('word', 'hanzi', next(iter(hanzi)))):
            catalog = json.loads(self.catalog)
            lesson = catalog['lessons'][0]
            row = lesson if group == 'lesson' else lesson[group + 's'][0]
            row[field] = value
            with self.subTest(group=group, field=field), self.assertRaisesRegex(ValueError, 'in current catalog'):
                self.audit(catalog=encode(catalog), repin=True)

    def test_repin_does_not_hide_bad_draft_shape(self):
        text = self.draft.decode('utf-8')
        variants = (
            text.replace('DRAFT / NOT IMPORTED / NOT APPROVED', 'APPROVED', 1),
            text.replace('### Tự luyện nói — không có đáp án duy nhất', '### Removed', 1),
            text.replace('hsk1-draft-01-q-shi', 'hsk1-draft-01-q-missing', 1),
            text.replace('Đáp án dự kiến: B. 是 nối', 'Đáp án dự kiến: A. 是 nối', 1),
        )
        for variant in variants:
            self.assertNotEqual(variant, text)
            with self.subTest(length=len(variant)), self.assertRaises(ValueError):
                self.audit(draft=variant.encode('utf-8'), repin=True)

    def test_duplicate_missing_unknown_and_wrong_kind(self):
        for change in ('duplicate', 'missing', 'unknown', 'kind'):
            ledger = copy.deepcopy(self.ledger)
            if change == 'duplicate':
                ledger['items'][1] = copy.deepcopy(ledger['items'][0])
            elif change == 'missing':
                ledger['items'].pop()
            elif change == 'unknown':
                ledger['items'][0]['id'] = 'unknown'
            else:
                ledger['items'][0]['kind'] = 'unknown'
            with self.subTest(change=change), self.assertRaises(ValueError):
                self.audit(ledger)
        ledger = copy.deepcopy(self.ledger)
        ledger['gates'].pop()
        with self.assertRaises(ValueError):
            self.audit(ledger)

    def test_review_records_require_evidence_and_cannot_approve(self):
        for status, evidence in (('approved', ['ref']), ('recorded', []),
                                 ('needs-fix', []), ('pending', ['ref']), ('recorded', [' '])):
            ledger = copy.deepcopy(self.ledger)
            ledger['items'][0].update(status=status, evidence=evidence)
            with self.subTest(status=status), self.assertRaises(ValueError):
                self.audit(ledger)
        ledger = copy.deepcopy(self.ledger)
        for row in ledger['items'] + ledger['gates']:
            row.update(status='recorded', evidence=['synthetic-test-evidence'],
                       revision={k: ledger[k] for k in ('draft_sha256', 'catalog_sha256')})
        result = self.audit(ledger)
        self.assertEqual(result['review_status'], 'RECORDS COMPLETE / NOT APPROVAL')
        self.assertEqual(result['import_status'], 'NOT IMPORTED / NOT APPROVED')
        self.assertNotIn('synthetic-test-evidence', json.dumps(result))
        ledger['items'][0]['status'] = 'needs-fix'
        self.assertEqual(self.audit(ledger)['review_status'], 'BLOCKED')
        ledger['release_state'] = 'approved'
        with self.assertRaises(ValueError):
            self.audit(ledger)

    def test_record_revision_cannot_be_reused_after_global_repin(self):
        ledger = copy.deepcopy(self.ledger)
        revision = {k: ledger[k] for k in ('draft_sha256', 'catalog_sha256')}
        for group in ('items', 'gates'):
            row = ledger[group][0]
            row.update(status='recorded', evidence=['synthetic-review'], revision=revision)
            self.assertEqual(self.audit(ledger)['review_status'], 'BLOCKED')
            with self.assertRaisesRegex(ValueError, 'per-record review revision'):
                self.audit(ledger, draft=self.draft + b'\n', repin=True)
            with self.assertRaisesRegex(ValueError, 'per-record review revision'):
                self.audit(ledger, catalog=self.catalog + b'\n', repin=True)
            row.update(status='pending', evidence=[], revision=None)
        self.assertEqual(self.audit(ledger, draft=self.draft + b'\n', repin=True)['review_status'],
                         'BLOCKED')

    def test_malformed_json_and_duplicate_fields_fail_closed(self):
        for raw in (b'{}', b'{"batch":"a","batch":"b"}', b'{"x":NaN}', b'\xff'):
            with self.subTest(raw=raw), self.assertRaises(ValueError):
                module.audit(self.draft, self.catalog, raw)
        ledger = copy.deepcopy(self.ledger)
        ledger['unexpected'] = True
        with self.assertRaises(ValueError):
            self.audit(ledger)

    def test_cli_exit_codes_no_writes_or_evidence_disclosure(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            files = [root / n for n in ('draft.md', 'catalog.json', 'review.json')]
            for path, raw in zip(files, (self.draft, self.catalog, encode(self.ledger))):
                path.write_bytes(raw)
            original = [p.read_bytes() for p in files]
            args = [sys.executable, str(SCRIPT), '--draft', str(files[0]),
                    '--catalog', str(files[1]), '--ledger', str(files[2])]
            result = subprocess.run(args, capture_output=True, check=False)
            self.assertEqual(result.returncode, 1)
            self.assertEqual(json.loads(result.stdout)['review_status'], 'BLOCKED')
            result = subprocess.run(args + ['--check-isolation'], capture_output=True, check=False)
            self.assertEqual(result.returncode, 0)
            self.assertEqual(json.loads(result.stdout)['import_status'], 'NOT IMPORTED / NOT APPROVED')
            self.assertEqual([p.read_bytes() for p in files], original)
            files[2].write_bytes(b'{"private-path":"do-not-print"}')
            result = subprocess.run(args + ['--check-isolation'], capture_output=True, check=False)
            self.assertEqual(result.returncode, 2)
            self.assertNotIn(b'do-not-print', result.stdout + result.stderr)
            self.assertEqual(set(root.iterdir()), set(files))


class TestDraftReviewBatch02(unittest.TestCase):
    def setUp(self):
        self.draft = module.DRAFT_02.read_bytes()
        self.prior = module.DRAFT.read_bytes()
        self.catalog = module.CATALOG.read_bytes()
        self.checked_in = json.loads(module.LEDGER_02.read_bytes())
        self.ledger = copy.deepcopy(self.checked_in)
        for row in self.ledger['items'] + self.ledger['gates']:
            row.update(status='pending', evidence=[], revision=None)

    def audit(self, ledger=None, draft=None, prior=None, catalog=None, repin=False):
        ledger = copy.deepcopy(self.ledger if ledger is None else ledger)
        draft = self.draft if draft is None else draft
        prior = self.prior if prior is None else prior
        catalog = self.catalog if catalog is None else catalog
        if repin:
            ledger.update(draft_sha256=module.sha(draft), catalog_sha256=module.sha(catalog),
                          prerequisite_draft_sha256=module.sha(prior))
        return module.audit(draft, catalog, encode(ledger), batch='02', prerequisite_raw=prior)

    def test_checked_in_and_pending_batch02(self):
        report = self.audit(self.checked_in)
        self.assertEqual(report['batch'], 'hsk1-draft-batch-02')
        self.assertEqual(report['format'], 'pvt-hsk1-draft-review-report-v2')
        self.assertEqual(report['catalog_isolation'], 'PASS')
        self.assertEqual(report['item_count'], 26)
        self.assertEqual(report['gate_count'], 5)
        self.assertEqual(report['prerequisite_draft_sha256'], module.sha(self.prior))
        self.assertEqual(report['import_status'], 'NOT IMPORTED / NOT APPROVED')
        self.assertEqual(self.audit()['review_status'], 'BLOCKED')
        self.assertEqual(self.audit()['item_status_counts'], {'pending': 26})
        self.assertEqual(self.audit()['gate_status_counts'], {'pending': 5})
        self.assertIn({'id': 'batch-01-review', 'status': 'pending'}, self.audit()['pending_gates'])

    def test_explicit_batch_and_prerequisite_required(self):
        with self.assertRaisesRegex(ValueError, 'Missing or unexpected prerequisite'):
            module.audit(self.draft, self.catalog, encode(self.ledger), batch='02')
        with self.assertRaisesRegex(ValueError, 'Missing or unexpected prerequisite'):
            module.audit(self.draft, self.catalog, encode(self.ledger), prerequisite_raw=self.prior)
        with self.assertRaises(ValueError):
            module.audit(self.draft, self.catalog, encode(self.ledger))
        with self.assertRaisesRegex(ValueError, 'Stale prerequisite'):
            self.audit(prior=self.prior + b'\n')
        with self.assertRaises(ValueError):
            self.audit(prior=self.draft, repin=True)
        with self.assertRaises(ValueError):
            self.audit(draft=self.prior, repin=True)
        v1 = json.loads(module.LEDGER.read_bytes())
        with self.assertRaises(ValueError):
            self.audit(ledger=v1)

    def test_repin_does_not_hide_cross_batch_hanzi_or_prior_catalog_collision(self):
        draft = self.draft.decode('utf-8').replace(' | 有 · ', ' | 老师 · ', 1)
        draft = draft.replace('A. 是 · B. 有 · C. 没有', 'A. 是 · B. 老师 · C. 没有', 1)
        with self.assertRaisesRegex(ValueError, 'Hanzi collision across batches'):
            self.audit(draft=draft.encode('utf-8'), repin=True)
        catalog = json.loads(self.catalog)
        catalog['lessons'][0]['words'][0]['hanzi'] = '老师'
        with self.assertRaisesRegex(ValueError, 'Draft Hanzi in current catalog'):
            self.audit(catalog=encode(catalog), repin=True)

    def test_per_record_revision_and_dependency_gate(self):
        ledger = copy.deepcopy(self.ledger)
        revision = {k: ledger[k] for k in ('draft_sha256', 'catalog_sha256',
                                          'prerequisite_draft_sha256')}
        for row in ledger['items'] + ledger['gates']:
            row.update(status='recorded', evidence=['synthetic-test-only'], revision=revision)
        report = self.audit(ledger)
        self.assertEqual(report['review_status'], 'RECORDS COMPLETE / NOT APPROVAL')
        self.assertEqual(report['import_status'], 'NOT IMPORTED / NOT APPROVED')
        self.assertNotIn('synthetic-test-only', json.dumps(report))
        with self.assertRaisesRegex(ValueError, 'per-record review revision'):
            self.audit(ledger, prior=self.prior + b'\n', repin=True)
        ledger['gates'][-1].update(status='pending', evidence=[], revision=None)
        self.assertEqual(self.audit(ledger)['review_status'], 'BLOCKED')
        ledger['gates'].pop()
        with self.assertRaises(ValueError):
            self.audit(ledger)

    def test_cli_batch02_paths_exit_codes_and_no_writes(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            files = [root / n for n in ('draft.md', 'prior.md', 'catalog.json', 'review.json')]
            data = (self.draft, self.prior, self.catalog, encode(self.ledger))
            for path, raw in zip(files, data):
                path.write_bytes(raw)
            args = [sys.executable, str(SCRIPT), '--batch', '02', '--draft', str(files[0]),
                    '--prerequisite-draft', str(files[1]), '--catalog', str(files[2]),
                    '--ledger', str(files[3])]
            result = subprocess.run(args, capture_output=True, check=False)
            self.assertEqual(result.returncode, 1)
            self.assertEqual(json.loads(result.stdout)['review_status'], 'BLOCKED')
            result = subprocess.run(args + ['--check-isolation'], capture_output=True, check=False)
            self.assertEqual(result.returncode, 0)
            self.assertEqual(json.loads(result.stdout)['import_status'], 'NOT IMPORTED / NOT APPROVED')
            self.assertEqual([p.read_bytes() for p in files], list(data))
            files[1].write_bytes(self.prior + b'\n')
            result = subprocess.run(args + ['--check-isolation'], capture_output=True, check=False)
            self.assertEqual(result.returncode, 2)
            self.assertNotIn(str(root).encode(), result.stdout + result.stderr)
            self.assertEqual(set(root.iterdir()), set(files))


if __name__ == '__main__':
    unittest.main()
