#!/usr/bin/env python3
"""Compare level-3, level-4, level-5, level-6 or combined level-7-9 reference readings with exact simplified CC-CEDICT headwords."""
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
LEVEL_COUNTS = {'3': 500, '4': 1000, '5': 1600, '6': 1800, '7-9': 5520}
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


def compare_slash_readings(reference, supported, unsupported, has_candidates):
    """Opt-in comparison of explicitly separated display readings, not syllable validation."""
    parts = reference.split('/')
    readings = set()
    for part in parts:
        reading = flat(part)
        decomposed = unicodedata.normalize('NFD', reading)
        # Conservative display character check. Do not guess numbered pinyin,
        # other separators, or readings with missing alternatives.
        if (not any('a' <= c <= 'z' for c in decomposed)
                or any(c not in 'abcdefghijklmnopqrstuvwxyz-\u0304\u0301\u030c\u0300\u0308' for c in decomposed)
                or reading in readings):
            return {'status': 'UNCOMPARABLE_REFERENCE', 'referenceReadings': None,
                    'dictionaryReadings': len(supported), 'sharedReadings': None}
        readings.add(reading)
    shared = len(readings & supported)
    if not has_candidates:
        status = 'NO_HEADWORD'
    elif unsupported:
        status = 'UNCOMPARABLE_CANDIDATE'
    elif readings == supported:
        status = 'EQUAL_READING_SETS'
    elif readings <= supported:
        status = 'ALL_REFERENCE_READINGS_MATCH'
    elif shared:
        status = 'PARTIAL_REFERENCE_MATCH'
    else:
        status = 'NO_SHARED_READING'
    return {'status': status, 'referenceReadings': len(readings),
            'dictionaryReadings': len(supported), 'sharedReadings': shared}


def audit(rows, dictionary, level='3', *, reading_sets=False):
    if not isinstance(level, str) or level not in LEVEL_COUNTS:
        raise ValueError('Unsupported reference level')
    ids = set()
    selected = []
    for row in rows:
        if not isinstance(row, dict) or type(row.get('id')) is not int or row['id'] <= 0 or row['id'] in ids:
            raise ValueError('Invalid reference row or ID')
        ids.add(row['id'])
        if row.get('level') != level:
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
    set_report = []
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
        if reading_sets and '/' in row['pinyin']:
            comparison = compare_slash_readings(row['pinyin'], supported, unsupported, bool(candidates))
            set_report.append({'referenceId': row['id'], 'rawStatus': status, **comparison})
    result = {'scope': f'REFERENCE LEVEL {level} READING ONLY / NOT APPROVED',
            'approved': False, 'officialScopeVerified': False,
            'selectedRows': len(selected), 'distinctHeadwords': len(keys),
            'dictionaryRows': count, 'statusCounts': dict(sorted(Counter(r['status'] for r in report).items())),
            'rows': report}
    if reading_sets:
        result['slashReadingComparison'] = {
            'scope': 'DISPLAY READING SETS ONLY / NOT APPROVED', 'approved': False,
            'selectedRows': len(set_report),
            'statusCounts': dict(sorted(Counter(r['status'] for r in set_report).items())),
            'rows': set_report}
    return result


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
    reading_sets = bool(args and args[-1] == '--reading-sets')
    if reading_sets:
        args = args[:-1]
    if len(args) == 1:
        level = '3'
    elif len(args) == 3 and args[1] == '--level' and args[2] in LEVEL_COUNTS:
        level = args[2]
    else:
        print('Usage: audit-hsk3-reading.py PRIVATE_DIRECTORY [--level 3|4|5|6|7-9] [--reading-sets]', file=sys.stderr)
        return 2
    try:
        root = Path(args[0]).resolve(strict=True)
        repo = Path(__file__).resolve().parents[1]
        if not root.is_dir() or root == repo or repo in root.parents:
            raise ValueError('Private source directory required')
        source = json.loads(pinned_read(root, PINS[0]))
        result = audit(source['words'], pinned_read(root, PINS[1]), level, reading_sets=reading_sets)
        if result['selectedRows'] != LEVEL_COUNTS[level] or result['dictionaryRows'] != 125498:
            raise ValueError('Unexpected pinned source size')
    except (OSError, ValueError, RuntimeError, KeyError, TypeError):
        print('Invalid or changed private source snapshot; no report produced.', file=sys.stderr)
        return 2
    print(json.dumps(result, ensure_ascii=True))
    return 0  # A completed audit is not an approval, even when differences exist.


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
