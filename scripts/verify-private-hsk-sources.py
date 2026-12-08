#!/usr/bin/env python3
"""Check identity of a private Project HSK snapshot; never parse or import it."""
import hashlib
import json
import os
from pathlib import Path
import stat
import sys

# Raw-file SHA-256 (not Git blob IDs), observed 2026-12-06. Not authority/rights.
PINS = (
    ('syllabus', '\u65b0\u7248HSK\u8003\u8bd5\u5927\u7eb21219.pdf', 4943759, 'd8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad'),
    ('ability', 'HSK3.0\u8003\u8bd5\u80fd\u529b\u63cf\u8ff0.pdf', 73253, '2f9ecd7d0b9c08248be3ed624d267bd94e131d61c44d9cbdcec01739505b6427'),
    ('dictionary', 'cedict_1_0_ts_utf-8_mdbg.txt', 9884470, '0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c'),
    ('vocabulary', 'hsk3_all.json', 1510941, '87af84023a5c1373646483a1e799bc9f35f477049654d86b64a44bb9012bb6d1'),
    ('foundation', 'hsk3_stage0_foundation.json', 48652, 'd16742bd06e8819551448f81145a29ef5ef1665f68b126465c3d1b6a3fb3c578'),
    ('grammar1', 'hsk3_0_grammar_curriculum_hsk1_v2.json', 116964, '909a72c19944b6d3bffa1b756d550eddace32e6d0a768b2c8a834afefc5e90b5'),
    ('grammar2', 'hsk3_0_grammar_curriculum_hsk2_v1.json', 140712, '36a774da43e4e7204938be1ba7a64803733517cfcc9df195adeacffaa8a2d622'),
    ('lesson1', 'hsk3_hsk1_complete_15_lessons.json', 344463, 'e21585393ccc08c38e3420e3dea013caa17b7e00328c09f0a293b30b738d3e42'),
    ('lesson2', 'hsk3_hsk2_complete_15_lessons.json', 267314, 'bac69610674bae4f7b6cd8f6f99932b0a62d29abaeb9948aa4292356a1548e42'),
    ('lesson3', 'hsk3_hsk3_complete_20_lessons.json', 448858, '7075b6397e8cfc8915b99362b69a67d390b37c306d3da850b2bf8d6b6fa4218a'),
    ('lesson4', 'hsk3_hsk4_complete_25_lessons.json', 856835, '8efd9c4f57875dd0131299826ffa493c659506a5e3205edfa3c2409b1b326228'),
    ('lesson5', 'hsk3_hsk5_complete_32_lessons.json', 1572530, '63267c05b844f9dff2417a64a152dc2400e0ea18625614508b78ab63ed9dd545'),
    ('lesson6', 'hsk3_hsk6_complete_36_lessons.json', 1869835, '219036b22680c53fc982343e796963a6da74c75cedaf2617612b6e32a7fd796a'),
    ('lesson7-9', 'hsk3_hsk7_9_complete_60_lessons.json', 6066914, 'd5b6567bcc8f8df29a7b2a37169c41b5615a4894dc91e343cd8b062ad7b93d93'),
    ('mock1', 'hsk3_hsk1_mock_exams.json', 85836, '806c9e9cad8d543b67bf8985cf2309796afac4b8719f370913561e3328af889a'),
    ('mock2', 'hsk3_hsk2_mock_exams.json', 100223, '1b51eb94a58ac88057631c1debb793fc41429bb6a57f88a430d9e1930c4aa3eb'),
    ('mock3', 'hsk3_hsk3_mock_exams.json', 119218, '217d7f51ee3818a1398d085a165c707543b2d54f010eb1c0b8e162ebc4ea358f'),
    ('mock4', 'hsk3_hsk4_mock_exams.json', 134474, '994b07bf7f0d1d1f81d1dcd0b947e2c7df610538dbeff075dd10e5e0977553f9'),
    ('mock5', 'hsk3_hsk5_mock_exams.json', 139983, '9a35495a3e0d91e80f5fe156937b07e875090f1c7300a0e2882a1e9f314f8080'),
    ('mock6', 'hsk3_hsk6_mock_exams.json', 155814, 'c7606012bf139b2b7b94f3a74ce81f2fbc308acf04d8199c1298160687b91fc3'),
    ('mock7-9', 'hsk3_hsk7_9_mock_exams.json', 123919, '7db783ff0dfead67e84ecbf5e1c25d310092781ae5d81ac787b9e21e53d5b157'),
)


def fingerprint(s):
    return (s.st_dev, s.st_ino, s.st_mode, s.st_size, s.st_mtime_ns, s.st_ctime_ns)


def check(path, size, digest):
    try:
        before = path.lstat()
    except FileNotFoundError:
        return 'MISSING'
    except OSError:
        return 'UNREADABLE'
    if not stat.S_ISREG(before.st_mode) or path.resolve() != path:
        return 'UNSAFE'
    if before.st_size != size:
        return 'MISMATCH'
    try:
        h = hashlib.sha256()
        with path.open('rb') as stream:
            if fingerprint(os.fstat(stream.fileno())) != fingerprint(before):
                return 'UNSAFE'
            remaining = size
            while remaining:
                chunk = stream.read(min(remaining, 65536))
                if not chunk:
                    return 'MISMATCH'
                remaining -= len(chunk)
                h.update(chunk)
            if stream.read(1):
                return 'MISMATCH'
            if fingerprint(os.fstat(stream.fileno())) != fingerprint(before):
                return 'UNSAFE'
        if fingerprint(path.lstat()) != fingerprint(before):
            return 'UNSAFE'
    except OSError:
        return 'UNREADABLE'
    return 'MATCH' if h.hexdigest() == digest else 'MISMATCH'


def verify(raw_root, raw_repo, pins=PINS):
    root = Path(raw_root).resolve(strict=True)
    repo = Path(raw_repo).resolve(strict=True)
    if not root.is_dir() or root == repo or repo in root.parents:
        raise ValueError('Private directory required outside checkout')
    rows = [{'source': code, 'status': check(root / name, size, digest)}
            for code, name, size, digest in pins]
    matched = sum(row['status'] == 'MATCH' for row in rows)
    return {'scope': '2026-12-06 PROJECT SNAPSHOT IDENTITY ONLY',
            'approved': False, 'officialLatestVerified': False,
            'archiveVerified': False, 'expected': len(rows), 'matched': matched,
            'status': 'MATCH' if matched == len(rows) else 'BLOCKED', 'sources': rows}


def main(args):
    if len(args) != 1:
        print('Usage: verify-private-hsk-sources.py PRIVATE_DIRECTORY', file=sys.stderr)
        return 2
    try:
        report = verify(args[0], Path(__file__).resolve().parents[1])
    except (OSError, RuntimeError, ValueError):
        print('Invalid private directory; use a directory outside the checkout.', file=sys.stderr)
        return 2
    print(json.dumps(report, ensure_ascii=True))
    return 0 if report['status'] == 'MATCH' else 1


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
