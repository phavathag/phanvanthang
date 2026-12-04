#!/usr/bin/env python3
"""Check HSK1 draft review records and catalog isolation; never import or approve."""
import argparse
from collections import Counter
import hashlib
import json
from pathlib import Path
import re
import sys
import unicodedata

ROOT = Path(__file__).resolve().parents[1]
DRAFT = ROOT / 'docs/HSK1_DRAFT_BATCH_01.md'
LEDGER = ROOT / 'docs/HSK1_DRAFT_BATCH_01.review.json'
DRAFT_02 = ROOT / 'docs/HSK1_DRAFT_BATCH_02.md'
LEDGER_02 = ROOT / 'docs/HSK1_DRAFT_BATCH_02.review.json'
CATALOG = ROOT / 'content/foundation.json'
LIMIT = 1024 * 1024
GATES = ('foundation-review', 'rights', 'audio', 'device-qa')
GATES_02 = GATES + ('batch-01-review',)
BATCH_SESSIONS = {'01': ('hsk1-draft-01', 'hsk1-draft-02'),
                  '02': ('hsk1-draft-03', 'hsk1-draft-04')}
STATES = ('pending', 'needs-fix', 'recorded')


def require(ok, message):
    if not ok:
        raise ValueError(message)


def sha(raw):
    return hashlib.sha256(raw).hexdigest()


def decode(raw):
    require(isinstance(raw, bytes) and 0 < len(raw) <= LIMIT, 'Invalid input size')
    return raw.decode('utf-8')


def unique(pairs):
    result = {}
    for key, value in pairs:
        require(key not in result, 'Duplicate JSON field')
        result[key] = value
    return result


def parse(raw):
    def reject_constant(_):
        raise ValueError('Unsupported JSON value')
    return json.loads(decode(raw), object_pairs_hook=unique, parse_constant=reject_constant)


def text(value):
    return isinstance(value, str) and bool(value.strip())


def nfc(value):
    return unicodedata.normalize('NFC', value).strip()


def fields(value, keys, message):
    require(isinstance(value, dict) and set(value) == set(keys), message)


def draft_items(raw, batch='01'):
    """Deliberately limited to the checked-in batch-01/02 Markdown convention."""
    require(batch in ('01', '02'), 'Unsupported draft batch')
    body = decode(raw)
    require('DRAFT / NOT IMPORTED / NOT APPROVED' in body, 'Missing draft marker')
    sections = list(re.finditer(r'^## [34]\. [^\n]+ — (hsk1-draft-0[1-4])$', body, re.M))
    require(tuple(m[1] for m in sections) == BATCH_SESSIONS[batch],
            'Invalid draft session headings')
    end = re.search(r'^## 5\. ', body, re.M)
    require(end is not None and end.start() > sections[1].start(), 'Missing draft evidence section')
    items, hanzi = {}, set()

    def add(ident, kind):
        require(ident not in items, 'Duplicate draft ID')
        items[ident] = kind

    for i, section in enumerate(sections):
        sid = section[1]
        part = body[section.end():sections[i + 1].start() if i == 0 else end.start()]
        require(part.count('### Tự luyện nói — không có đáp án duy nhất') == 1,
                'Missing or duplicate open speaking exercise')
        add(sid, 'session')
        words = re.findall(r'^\| (hsk1-draft-0[1-4]-[a-z]+) \| ([^\s|]+) · ([^|\n]+) \|',
                           part, re.M)
        require(len(words) == 6, 'Expected six word rows per draft session')
        local = {}
        for ident, word, pinyin in words:
            require(ident.startswith(sid + '-') and text(pinyin), 'Invalid draft word row')
            require(nfc(word) not in hanzi, 'Duplicate draft Hanzi')
            hanzi.add(nfc(word))
            local[ident.removeprefix(sid + '-')] = nfc(word)
            add(ident, 'word')
        questions = re.findall(
            r'^([0-9]+)\. ' + chr(96) + r'(hsk1-draft-0[1-4]-q-[a-z]+)' + chr(96) +
            r' — ([^\n]+)\n   - A\. ([^\n]+?) · B\. ([^\n]+?) · C\. ([^\n]+?)'
            r'\n   - Đáp án dự kiến: ([ABC])\. ([^\n]+)$', part, re.M)
        require([q[0] for q in questions] == [str(n) for n in range(1, 7)],
                'Expected six complete ordered draft questions')
        used = set()
        for _, ident, stem, a, b, c, key, explanation in questions:
            require(ident.startswith(sid + '-q-'), 'Invalid draft question session')
            suffix = ident.removeprefix(sid + '-q-')
            options = [nfc(v) for v in (a, b, c)]
            require(suffix in local and suffix not in used and text(stem) and text(explanation)
                    and all(options) and len(set(options)) == 3
                    and options['ABC'.index(key)] == local[suffix],
                    'Invalid draft question reference, options or key')
            used.add(suffix)
            add(ident, 'question')
        require(used == set(local), 'Draft question coverage mismatch')
    return items, hanzi


def assert_isolated(catalog, draft_ids, draft_hanzi):
    require(isinstance(catalog, dict) and type(catalog.get('schema')) is int
            and catalog['schema'] == 1 and isinstance(catalog.get('lessons'), list)
            and bool(catalog['lessons']), 'Invalid current catalog')
    for lesson in catalog['lessons']:
        require(isinstance(lesson, dict) and text(lesson.get('id'))
                and isinstance(lesson.get('words'), list)
                and isinstance(lesson.get('questions'), list), 'Invalid current lesson')
        require(lesson['id'] not in draft_ids, 'Draft lesson ID in current catalog')
        for word in lesson['words']:
            require(isinstance(word, dict) and text(word.get('id'))
                    and text(word.get('hanzi')), 'Invalid current word')
            require(word['id'] not in draft_ids, 'Draft word ID in current catalog')
            require(nfc(word['hanzi']) not in draft_hanzi, 'Draft Hanzi in current catalog')
        for question in lesson['questions']:
            require(isinstance(question, dict) and text(question.get('id')),
                    'Invalid current question')
            require(question['id'] not in draft_ids, 'Draft question ID in current catalog')


def records(rows, expected, with_kind, revision):
    require(isinstance(rows, list) and len(rows) == len(expected), 'Review record count mismatch')
    seen, pending = set(), []
    for row in rows:
        keys = {'id', 'status', 'evidence', 'revision'} | ({'kind'} if with_kind else set())
        fields(row, keys, 'Invalid review record fields')
        ident, status, evidence = row['id'], row['status'], row['evidence']
        require(isinstance(ident, str) and ident in expected and ident not in seen,
                'Missing, unexpected or duplicate review ID')
        seen.add(ident)
        if with_kind:
            require(row['kind'] == expected[ident], 'Review record kind mismatch')
        require(isinstance(status, str) and status in STATES, 'Unsupported review status')
        require(isinstance(evidence, list) and len(evidence) <= 10
                and all(text(v) and len(v) <= 500 for v in evidence)
                and (bool(evidence) == (status != 'pending')), 'Invalid review evidence')
        require(row['revision'] == (None if status == 'pending' else revision),
                'Stale or missing per-record review revision')
        # Evidence is deliberately not reproduced, nor treated as proof of approval.
        if status != 'recorded':
            pending.append({'id': ident, 'status': status})
    return pending, dict(sorted(Counter(row['status'] for row in rows).items()))


def audit(draft_raw, catalog_raw, ledger_raw, *, batch='01', prerequisite_raw=None):
    require(batch in ('01', '02'), 'Unsupported draft batch')
    second = batch == '02'
    require((prerequisite_raw is not None) == second, 'Missing or unexpected prerequisite draft')
    expected_gates = GATES_02 if second else GATES
    version = 'v2' if second else 'v1'
    batch_id = 'hsk1-draft-batch-' + batch
    ledger = parse(ledger_raw)
    keys = ('format', 'batch', 'draft_sha256', 'catalog_sha256',
            'release_state', 'items', 'gates')
    if second:
        keys += ('prerequisite_draft_sha256',)
    fields(ledger, keys, 'Invalid review ledger envelope')
    require(ledger['format'] == 'pvt-hsk1-draft-review-' + version
            and ledger['batch'] == batch_id
            and ledger['release_state'] == 'draft-not-approved', 'Unsupported review ledger or approval')
    draft_digest, catalog_digest = sha(draft_raw), sha(catalog_raw)
    require(ledger['draft_sha256'] == draft_digest, 'Stale draft review digest')
    require(ledger['catalog_sha256'] == catalog_digest, 'Stale catalog review digest')
    items, hanzi = draft_items(draft_raw, batch)
    catalog = parse(catalog_raw)
    assert_isolated(catalog, set(items), hanzi)
    revision = {'draft_sha256': draft_digest, 'catalog_sha256': catalog_digest}
    if second:
        prerequisite_digest = sha(prerequisite_raw)
        require(ledger['prerequisite_draft_sha256'] == prerequisite_digest,
                'Stale prerequisite draft digest')
        prior_items, prior_hanzi = draft_items(prerequisite_raw, '01')
        require(not set(items) & set(prior_items), 'Draft ID collision across batches')
        require(not hanzi & prior_hanzi, 'Draft Hanzi collision across batches')
        assert_isolated(catalog, set(prior_items), prior_hanzi)
        revision['prerequisite_draft_sha256'] = prerequisite_digest
    pending, counts = records(ledger['items'], items, True, revision)
    gates, gate_counts = records(ledger['gates'], dict.fromkeys(expected_gates), False, revision)
    return {'format': 'pvt-hsk1-draft-review-report-' + version,
            'batch': batch_id, **revision,
            'catalog_isolation': 'PASS', 'item_count': len(items), 'gate_count': len(expected_gates),
            'item_status_counts': counts, 'gate_status_counts': gate_counts,
            'pending_items': pending, 'pending_gates': gates,
            'review_status': 'BLOCKED' if pending or gates else 'RECORDS COMPLETE / NOT APPROVAL',
            'import_status': 'NOT IMPORTED / NOT APPROVED'}

def read(path):
    with path.open('rb') as stream:
        return stream.read(LIMIT + 1)


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--batch', choices=('01', '02'), default='01')
    parser.add_argument('--draft', type=Path)
    parser.add_argument('--catalog', type=Path, default=CATALOG)
    parser.add_argument('--ledger', type=Path)
    parser.add_argument('--prerequisite-draft', type=Path,
                        help='batch 02 only; defaults to checked-in batch 01 draft')
    parser.add_argument('--check-isolation', action='store_true',
                        help='CI integrity/isolation only; success does not mean approved')
    args = parser.parse_args(argv)
    try:
        second = args.batch == '02'
        require(second or args.prerequisite_draft is None, 'Unexpected prerequisite draft')
        draft = args.draft or (DRAFT_02 if second else DRAFT)
        ledger = args.ledger or (LEDGER_02 if second else LEDGER)
        prior = read(args.prerequisite_draft or DRAFT) if second else None
        report = audit(read(draft), read(args.catalog), read(ledger),
                       batch=args.batch, prerequisite_raw=prior)
    except (OSError, ValueError, TypeError, RecursionError, OverflowError):
        # Do not echo paths, arbitrary review references, or source content.
        print('FAIL: invalid or stale draft review ledger, or catalog isolation failure', file=sys.stderr)
        return 2
    print(json.dumps(report, ensure_ascii=True, indent=2))
    return 0 if args.check_isolation or report['review_status'] != 'BLOCKED' else 1


if __name__ == '__main__':
    sys.exit(main())
