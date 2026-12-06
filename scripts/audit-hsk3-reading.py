#!/usr/bin/env python3
"""Compare level-3 reference readings with exact simplified CC-CEDICT headwords."""
from collections import Counter, defaultdict
import hashlib
import json
from pathlib import Path
import re
import stat
import sys
import unicodedata

# Exact raw source snapshot (2026-12-06); not official-scope or semantic evidence.
PINS = (
    ('hsk3_all.json', 1510941, '87af84023a5c1373646483a1e799bc9f35f477049654d86b64a44bb9012bb6d1'),
    ('cedict_1_0_ts_utf-8_mdbg.txt', 9884470, '0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c'),
)
ROW = re.compile(r'^\S+ (\S+) \[([^\]]+)\] /')
SYLLABLE = re.compile(r'([a-z]+)([1-5])\Z')
MARKS = ('', '\u0304', '\u0301', '\u030c', '\u0300', '')


def flat(text):
    # Compare only displayed reading, not verified syllable boundaries/case.
    return unicodedata.normalize('NFC', ''.join(c for c in text.casefold()
        if not c.isspace() and c not in "'\u2018\u2019"))


def cedict_reading(text):
    """Convert supported legacy numbered syllables; reject unknown syntax."""
    out = []
    for token in text.lower().replace('u:', 'v').split():
        match = SYLLABLE.fullmatch(token)
        if not match:
            return None
        letters, number = match.groups()
        letters = letters.replace('v', '\u00fc')
        tone = int(number)
        if tone != 5:
            if 'a' in letters:
                pos = letters.index('a')
            elif 'e' in letters:
                pos = letters.index('e')
            elif 'ou' in letters:
                pos = letters.index('o')
            else:
                vowels = [i for i, c in enumerate(letters) if c in 'iou\u00fc']
                if vowels:
                    pos = vowels[-1]
                elif letters in ('m', 'n', 'ng', 'hm', 'hng'):
                    pos = 1 if letters.startswith('h') else 0
                else:
                    return None
            letters = letters[:pos+1] + MARKS[tone] + letters[pos+1:]
        out.append(letters)
    return flat(''.join(out)) if out else None


def audit(rows, dictionary):
    ids = set()
    selected = []
    for row in rows:
        if not isinstance(row, dict) or type(row.get('id')) is not int or row['id'] <= 0 or row['id'] in ids:
            raise ValueError('Invalid reference row or ID')
        ids.add(row['id'])
        if row.get('level') != '3':
            continue
        if not all(isinstance(row.get(k), str) and row[k].strip() for k in ('hanzi', 'pinyin')):
            raise ValueError('Invalid selected reading')
        selected.append(row)
    if not selected:
        raise ValueError('No selected reference rows')
    keys = {row['hanzi'] for row in selected}
    entries = defaultdict(list)
    count = 0
    for line_no, line in enumerate(dictionary.splitlines(), 1):
        if not line.strip() or line.startswith('#'):
            continue
        match = ROW.match(line)
        if not match:
            raise ValueError('Unsupported dictionary row')
        count += 1
        if match[1] in keys:
            entries[match[1]].append((line_no, cedict_reading(match[2])))
    report = []
    for row in sorted(selected, key=lambda x: x['id']):
        candidates = entries[row['hanzi']]
        supported = {reading for _, reading in candidates if reading is not None}
        unsupported = any(reading is None for _, reading in candidates)
        expected = flat(row['pinyin'])
        if expected in supported:
            status = 'MATCH_MULTIPLE_OR_UNSUPPORTED' if len(supported) > 1 or unsupported else 'MATCH_SINGLE_READING'
        elif not candidates:
            status = 'NO_HEADWORD'
        elif unsupported:
            status = 'UNCOMPARABLE_CANDIDATE'
        else:
            status = 'READING_DIFFERENCE'
        report.append({'referenceId': row['id'], 'status': status,
                       'dictionaryLines': [n for n, _ in candidates],
                       'distinctSupportedReadings': len(supported)})
    return {'scope': 'REFERENCE LEVEL 3 READING ONLY / NOT APPROVED',
            'approved': False, 'officialScopeVerified': False,
            'selectedRows': len(selected), 'distinctHeadwords': len(keys),
            'dictionaryRows': count, 'statusCounts': dict(sorted(Counter(r['status'] for r in report).items())),
            'rows': report}


def pinned_read(root, pin):
    name, size, digest = pin
    path = root / name
    info = path.lstat()
    if not stat.S_ISREG(info.st_mode) or path.resolve() != path or info.st_size != size:
        raise ValueError('Unsafe or changed source')
    with path.open('rb') as stream:
        data = stream.read(size + 1)
    if len(data) != size or hashlib.sha256(data).hexdigest() != digest:
        raise ValueError('Source snapshot mismatch')
    return data.decode('utf-8-sig')


def main(args):
    if len(args) != 1:
        print('Usage: audit-hsk3-reading.py PRIVATE_DIRECTORY', file=sys.stderr)
        return 2
    try:
        root = Path(args[0]).resolve(strict=True)
        repo = Path(__file__).resolve().parents[1]
        if not root.is_dir() or root == repo or repo in root.parents:
            raise ValueError('Private source directory required')
        source = json.loads(pinned_read(root, PINS[0]))
        result = audit(source['words'], pinned_read(root, PINS[1]))
        if result['selectedRows'] != 500 or result['dictionaryRows'] != 125498:
            raise ValueError('Unexpected pinned source size')
    except (OSError, ValueError, RuntimeError, KeyError, TypeError):
        print('Invalid or changed private source snapshot; no report produced.', file=sys.stderr)
        return 2
    print(json.dumps(result, ensure_ascii=True))
    return 0  # A completed audit is not an approval, even when differences exist.


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
