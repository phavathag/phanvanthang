#!/usr/bin/env python3
"""Pinned private reference identity audit; no merging, import or official-scope claims."""
from collections import Counter, defaultdict
import hashlib
import json
from pathlib import Path
import stat
import sys
import unicodedata

SIZE = 1510941
SHA = '87af84023a5c1373646483a1e799bc9f35f477049654d86b64a44bb9012bb6d1'
COUNTS = {'1': 300, '2': 200, '3': 500, '4': 1000, '5': 1600, '6': 1800, '7-9': 5520}


def require(ok):
    if not ok:
        raise ValueError('Invalid reference identity structure')


def nonempty(value):
    return isinstance(value, str) and bool(value.strip())


def reading(value):
    # Same display normalization as audit-hsk-reference.py. Keep case, tones,
    # apostrophe boundaries and other separators; not a syllable/sense check.
    return ''.join(unicodedata.normalize('NFC', value).replace('\u2019', "'").replace('\u2018', "'").split())


def audit(source, *, groups=False):
    require(isinstance(source, dict) and isinstance(source.get('meta'), dict)
            and isinstance(source.get('words'), list) and bool(source['words']))
    rows, meta = source['words'], source['meta']
    seen, counts, by_head = set(), Counter(), defaultdict(list)
    for row in rows:
        require(isinstance(row, dict) and type(row.get('id')) is int and row['id'] > 0
                and row['id'] not in seen and nonempty(row.get('hanzi'))
                and nonempty(row.get('pinyin')) and nonempty(row.get('meaning_vi'))
                and isinstance(row.get('pos'), list) and all(nonempty(p) for p in row['pos'])
                and isinstance(row.get('level'), str) and row['level'] in COUNTS)
        seen.add(row['id'])
        counts[row['level']] += 1
        by_head[row['hanzi']].append(row)
    require(seen == set(range(1, len(rows)+1)) and type(meta.get('count')) is int
            and meta['count'] == len(rows) and meta.get('id_range') == [1, len(rows)]
            and meta.get('count_by_level') == dict(counts))
    collisions = [sorted(group, key=lambda r: r['id']) for group in by_head.values() if len(group) > 1]
    collisions.sort(key=lambda group: group[0]['id'])
    per_level = {lv: {'rows': counts[lv], 'distinctHeadwords': 0, 'withinLevelGroups': 0,
                      'rowsInCollisionGroups': 0, 'rowsInCrossLevelGroups': 0} for lv in COUNTS}
    cross_level = same_reading = reading_clusters = equal_fields = 0
    detail = []
    for group in by_head.values():
        levels = Counter(r['level'] for r in group)
        for lv, n in levels.items():
            level = per_level[lv]
            level['distinctHeadwords'] += 1
            level['withinLevelGroups'] += int(n > 1)
            if len(group) > 1:
                level['rowsInCollisionGroups'] += n
                level['rowsInCrossLevelGroups'] += n if len(levels) > 1 else 0
    for group in collisions:
        cross = len({r['level'] for r in group}) > 1
        cross_level += int(cross)
        by_reading = defaultdict(list)
        for row in group:
            by_reading[reading(row['pinyin'])].append(row)
        same_reading += int(len(by_reading) == 1)
        repeated = []
        for cluster in by_reading.values():
            if len(cluster) < 2:
                continue
            reading_clusters += 1
            # Compare source fields, not equivalence of meanings or lexical senses.
            fields = Counter((r['level'], tuple(sorted(r['pos'])), r['meaning_vi']) for r in cluster)
            equal_fields += sum(n > 1 for n in fields.values())
            repeated.append([r['id'] for r in cluster])
        if groups:
            detail.append({'referenceIds': [r['id'] for r in group], 'crossLevel': cross,
                           'readingClusterCount': len(by_reading), 'repeatedReadingIds': repeated})
    report = {'scope': 'REFERENCE IDENTITY ONLY / NOT APPROVED', 'approved': False,
              'officialScopeVerified': False, 'rows': len(rows), 'distinctHeadwords': len(by_head),
              'collisionGroups': len(collisions), 'rowsInCollisionGroups': sum(map(len, collisions)),
              'excessRowsIfMergedByHeadword': len(rows)-len(by_head), 'crossLevelGroups': cross_level,
              'withinSingleLevelGroups': len(collisions)-cross_level, 'sameReadingGroups': same_reading,
              'mixedReadingGroups': len(collisions)-same_reading, 'repeatedReadingClusters': reading_clusters,
              'equalSourceFieldClusters': equal_fields, 'levels': per_level}
    if groups:
        report['groups'] = detail
    return report


def main(args):
    groups = len(args) == 2 and args[1] == '--groups'
    if not (len(args) == 1 or groups):
        print('Usage: audit-hsk-identity.py PRIVATE_HSK_JSON [--groups]', file=sys.stderr)
        return 2
    try:
        path = Path(args[0]).absolute()
        repo = Path(__file__).resolve().parents[1]
        info = path.lstat()
        require(path.resolve() == path and repo not in path.parents
                and stat.S_ISREG(info.st_mode) and info.st_size == SIZE)
        with path.open('rb') as stream:
            data = stream.read(SIZE+1)
        require(len(data) == SIZE and hashlib.sha256(data).hexdigest() == SHA)
        report = audit(json.loads(data), groups=groups)
        require({lv: item['rows'] for lv, item in report['levels'].items()} == COUNTS)
    except (OSError, ValueError, TypeError, KeyError, RuntimeError):
        print('Invalid or changed private reference snapshot; no report produced.', file=sys.stderr)
        return 2
    print(json.dumps(report, ensure_ascii=True))
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
