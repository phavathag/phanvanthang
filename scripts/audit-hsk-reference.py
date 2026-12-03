#!/usr/bin/env python3
"""Offline cross-check only. Never import vocabulary into the learner catalog."""
import argparse
from collections import Counter, defaultdict
import hashlib
import json
from pathlib import Path
import sys
import unicodedata

LEVELS = {'1', '2', '3', '4', '5', '6', '7-9'}


def require(ok, message):
    if not ok:
        raise ValueError(message)


def nonempty(value):
    return isinstance(value, str) and bool(value.strip())


def reading(value):
    # Preserve tones, letters, case, and apostrophe boundaries. Ignore only
    # whitespace and the two typographic variants of the apostrophe.
    value = unicodedata.normalize('NFC', value).replace('\u2019', "'").replace('\u2018', "'")
    return ''.join(value.split())


def audit(catalog_bytes, reference_bytes, lesson_ids=()):
    catalog = json.loads(catalog_bytes)
    reference = json.loads(reference_bytes)
    require(isinstance(reference, dict) and isinstance(reference.get('meta'), dict)
            and isinstance(reference.get('words'), list), 'Invalid reference envelope')
    rows, meta = reference['words'], reference['meta']
    require(bool(rows), 'Empty reference')
    by_hanzi, seen, counts = defaultdict(list), set(), Counter()
    for row in rows:
        require(isinstance(row, dict) and type(row.get('id')) is int and row['id'] > 0
                and row['id'] not in seen and nonempty(row.get('hanzi'))
                and nonempty(row.get('pinyin')) and nonempty(row.get('meaning_vi'))
                and isinstance(row.get('pos'), list) and all(nonempty(p) for p in row['pos'])
                and isinstance(row.get('level'), str) and row['level'] in LEVELS,
                'Invalid or duplicate reference row')
        seen.add(row['id'])
        counts[row['level']] += 1
        by_hanzi[row['hanzi']].append(row)
    require(type(meta.get('count')) is int and meta['count'] == len(rows)
            and meta.get('count_by_level') == dict(counts)
            and meta.get('id_range') == [min(seen), max(seen)], 'Reference metadata mismatch')
    require(isinstance(catalog, dict) and catalog.get('schema') == 1
            and isinstance(catalog.get('lessons'), list) and bool(catalog['lessons']),
            'Invalid catalog envelope')
    selected, known, word_ids, results = set(lesson_ids), set(), set(), []
    for lesson in catalog['lessons']:
        require(isinstance(lesson, dict) and nonempty(lesson.get('id'))
                and lesson['id'] not in known and isinstance(lesson.get('words'), list)
                and bool(lesson['words']), 'Invalid or duplicate lesson')
        known.add(lesson['id'])
        for word in lesson['words']:
            require(isinstance(word, dict) and nonempty(word.get('id'))
                    and word['id'] not in word_ids and nonempty(word.get('hanzi'))
                    and nonempty(word.get('pinyin')), 'Invalid or duplicate catalog word')
            word_ids.add(word['id'])
            if selected and lesson['id'] not in selected:
                continue
            candidates = by_hanzi.get(word['hanzi'], [])
            matches = [r for r in candidates if reading(r['pinyin']) == reading(word['pinyin'])]
            result = {'lesson_id': lesson['id'], 'word_id': word['id']}
            if len(matches) == 1:
                row = matches[0]
                result.update(status='exact' if row['pinyin'] == word['pinyin'] else 'normalized',
                              reference_id=row['id'], reference_level=row['level'])
            else:
                result.update(status='ambiguous' if matches else ('pinyin-mismatch' if candidates else 'unmatched'),
                              candidate_ids=sorted(r['id'] for r in (matches or candidates)))
            results.append(result)
    require(selected <= known and bool(results), 'Unknown lesson or no selected words')
    summary = dict(sorted(Counter(r['status'] for r in results).items()))
    return {'format': 'pvt-hsk-reference-audit-v1', 'scope': 'reference-only-not-official-hsk',
            'catalog_sha256': hashlib.sha256(catalog_bytes).hexdigest(),
            'reference_sha256': hashlib.sha256(reference_bytes).hexdigest(),
            'reference_count': len(rows), 'reference_count_by_level': dict(sorted(counts.items())),
            'summary': summary, 'rows': results}


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--reference', required=True, type=Path, help='Local hsk3_all.json; not committed')
    parser.add_argument('--catalog', type=Path, default=Path(__file__).resolve().parents[1] / 'content/foundation.json')
    parser.add_argument('--lesson', action='append', default=[], help='Limit report to a lesson ID; repeatable')
    parser.add_argument('--require-unique', action='store_true', help='Exit 1 if any row is not uniquely matched')
    args = parser.parse_args(argv)
    try:
        result = audit(args.catalog.read_bytes(), args.reference.read_bytes(), args.lesson)
    except (ValueError, OSError) as exc:
        print('Reference audit failed: ' + str(exc), file=sys.stderr)
        return 2
    print(json.dumps(result, ensure_ascii=True, indent=2))
    if args.require_unique and any(r['status'] not in {'exact', 'normalized'} for r in result['rows']):
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
