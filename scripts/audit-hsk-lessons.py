#!/usr/bin/env python3
"""Offline intake of complete-level lesson references, not a catalog importer."""
import argparse
from collections import Counter, defaultdict
import hashlib
import json
from pathlib import Path
import sys
import unicodedata

LIMIT = 16 * 1024 * 1024
MAX_ROWS = 20000
LEVELS = {'1', '2', '3', '4', '5', '6', '7-9'}


def require(ok):
    if not ok:
        raise ValueError('Invalid or unsupported input')


def unique(pairs):
    result = {}
    for key, value in pairs:
        require(key not in result)
        result[key] = value
    return result


def parse(raw):
    require(isinstance(raw, bytes) and 0 < len(raw) <= LIMIT)
    def reject_constant(_):
        require(False)
    return obj(json.loads(raw, object_pairs_hook=unique, parse_constant=reject_constant))


def obj(value):
    require(isinstance(value, dict))
    return value


def rows(value, maximum=MAX_ROWS):
    require(isinstance(value, list) and 0 < len(value) <= maximum)
    return value


def number(value, low=1, high=MAX_ROWS):
    require(type(value) is int and low <= value <= high)
    return value


def word(value):
    require(isinstance(value, str) and bool(value.strip()) and len(value) <= 10000)
    return value


def nfc(value):
    return unicodedata.normalize('NFC', value)


def reading(value):
    # Same limited typography normalization as audit-hsk-reference.py.
    return ''.join(nfc(value).replace('\u2019', "'").replace('\u2018', "'").split())


def fields(row):
    require(isinstance(row.get('pos'), list) and len(row['pos']) <= 32)
    pos = tuple(word(p) for p in row['pos'])
    level = row.get('level')
    require(isinstance(level, str) and level in LEVELS)
    return word(row.get('hanzi')), word(row.get('pinyin')), word(row.get('meaning_vi')), pos, level


def id_range(value):
    require(isinstance(value, list) and len(value) == 2)
    lo, hi = map(number, value)
    require(lo <= hi)
    return lo, hi


def reference_index(raw):
    ref = parse(raw)
    meta = obj(ref.get('meta'))
    by_id, counts = {}, Counter()
    for entry in rows(ref.get('words')):
        row = obj(entry)
        rid = number(row.get('id'))
        require(rid not in by_id)
        by_id[rid] = fields(row)
        counts[by_id[rid][-1]] += 1
    declared = obj(meta.get('count_by_level'))
    require(all(k in LEVELS and type(v) is int and v > 0 for k, v in declared.items()))
    require(number(meta.get('count')) == len(by_id)
            and declared == dict(counts)
            and id_range(meta.get('id_range')) == (min(by_id), max(by_id)))
    return by_id


def audit(lesson_bytes, reference_bytes):
    data = parse(lesson_bytes)
    index = reference_index(reference_bytes)
    meta = obj(data.get('metadata'))
    level = str(number(meta.get('level'), 1, 6))
    lessons = rows(data.get('lessons'), 200)
    expected_lessons = number(meta.get('total_lessons'))
    aliases = [number(meta[k]) for k in ('total_vocabulary', 'total_new_vocabulary') if k in meta]
    require(bool(aliases) and len(set(aliases)) == 1)
    expected_words = aliases[0]
    lo, hi = id_range(meta.get('vocab_id_range'))
    declared_ids = set(range(lo, hi + 1))
    reference_ids = {rid for rid, field in index.items() if field[-1] == level}
    require(bool(reference_ids))
    expected = {k: number(meta.get('total_' + k), 0)
                for k in ('dialogues', 'grammar_points', 'exercises')}
    findings, summaries = [], []
    seen, slugs = set(), set()
    item_ids = set()
    totals = Counter()
    listening_keys = []
    duplicate_words = 0

    def flag(code, severity='blocking', **where):
        # Fixed codes and numeric source ordinals only. Never expose any source
        # ID, content, template, answer, filename, or vocabulary list.
        findings.append({'code': code, 'severity': severity, **where})

    if len(lessons) != expected_lessons:
        flag('lesson-count-mismatch')
    if len(declared_ids) != expected_words or declared_ids != reference_ids:
        flag('declared-scope-mismatch')
    for li, entry in enumerate(lessons, 1):
        lesson = obj(entry)
        loc = {'lesson': li}
        if number(lesson.get('lesson_number')) != li:
            flag('lesson-order-mismatch', **loc)
        slug = word(lesson.get('slug'))
        if slug in slugs:
            flag('duplicate-lesson-slug', **loc)
        slugs.add(slug)
        for name in ('title_zh', 'title_pinyin', 'title_vi'):
            word(lesson.get(name))
        words = rows(lesson.get('vocabulary'), 500)
        totals['vocabulary_rows'] += len(words)
        require(totals['vocabulary_rows'] <= MAX_ROWS)
        templates = defaultdict(list)
        for wi, entry in enumerate(words, 1):
            row = obj(entry)
            wloc = {**loc, 'word': wi}
            rid = number(row.get('word_id'))
            hanzi, pinyin, meaning, pos, row_level = fields(row)
            if rid in seen:
                duplicate_words += 1
                flag('repeated-word-id', 'review', **wloc)
            seen.add(rid)
            if rid not in reference_ids or rid not in declared_ids or row_level != level:
                flag('word-outside-declared-level', **wloc)
            ref = index.get(rid)
            if ref is None:
                flag('unknown-reference-id', **wloc)
            else:
                if nfc(hanzi) != nfc(ref[0]):
                    flag('hanzi-id-mismatch', **wloc)
                if reading(pinyin) != reading(ref[1]):
                    flag('pinyin-reference-difference', 'review', **wloc)
                if nfc(meaning).strip() != nfc(ref[2]).strip() or set(pos) != set(ref[3]):
                    flag('meaning-or-pos-reference-difference', 'review', **wloc)
            example = obj(row.get('example'))
            sentence = nfc(word(example.get('hanzi')))
            word(example.get('pinyin'))
            word(example.get('meaning_vi'))
            target = nfc(hanzi)
            if target in sentence:
                templates[sentence.replace(target, '\0')].append(wi)
            else:
                # A separable word may be used correctly without a contiguous match.
                flag('example-target-not-contiguous', 'review', **wloc)
        for positions in templates.values():
            if len(positions) >= 5:
                flag('repeated-example-template', 'review', **loc,
                     words=positions)
        counts = {'vocabulary': len(words)}
        for kind, key in (('dialogues', 'dialogue_id'),
                          ('grammar_points', 'id'), ('exercises', 'id')):
            values = lesson.get(kind)
            require(isinstance(values, list) and len(values) <= 500)
            totals[kind] += len(values)
            require(totals[kind] <= MAX_ROWS)
            counts[kind] = len(values)
            for ii, value in enumerate(values, 1):
                item = obj(value)
                ident = (kind, word(item.get(key)))
                iloc = {**loc, 'group': kind, 'item': ii}
                if ident in item_ids:
                    flag('duplicate-content-id', **iloc)
                item_ids.add(ident)
                if kind == 'exercises':
                    skill = word(item.get('skill'))
                    exercise_type = word(item.get('type'))
                    if exercise_type == 'true_false':
                        answer = item.get('answer')
                        if type(answer) is not bool:
                            flag('invalid-boolean-key', **iloc)
                        elif skill == 'listening':
                            listening_keys.append(answer)
        summaries.append({'lesson': li, **counts})
    missing = reference_ids - seen
    unexpected = seen - reference_ids
    if missing or unexpected:
        flag('reference-coverage-mismatch')
    if len(seen) != expected_words:
        flag('unique-vocabulary-count-mismatch')
    for kind, count in expected.items():
        if totals[kind] != count:
            flag('content-count-mismatch', group=kind)
    if len(listening_keys) >= 5 and len(set(listening_keys)) == 1:
        flag('uniform-listening-boolean-keys', 'review', count=len(listening_keys))
    return {'format': 'pvt-hsk-lesson-intake-v1',
            'scope': 'reference-comparison-only-not-official-hsk',
            'import_status': 'NOT IMPORTED / NOT APPROVED',
            'lesson_sha256': hashlib.sha256(lesson_bytes).hexdigest(),
            'reference_sha256': hashlib.sha256(reference_bytes).hexdigest(),
            'level': int(level), 'lessons': summaries, 'totals': dict(totals),
            'coverage': {'expected_reference_ids': len(reference_ids),
                         'present_reference_ids': len(seen & reference_ids),
                         'unique_ids': len(seen), 'missing_ids': len(missing),
                         'unexpected_ids': len(unexpected), 'repeated_rows': duplicate_words},
            'findings': findings,
            'summary': dict(sorted(Counter(f['severity'] for f in findings).items()))}


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--lessons', required=True, type=Path, help='Private lesson JSON outside repo')
    parser.add_argument('--reference', required=True, type=Path, help='Private vocabulary JSON outside repo')
    args = parser.parse_args(argv)
    try:
        with args.lessons.open('rb') as f:
            lesson_bytes = f.read(LIMIT + 1)
        with args.reference.open('rb') as f:
            reference_bytes = f.read(LIMIT + 1)
        report = audit(lesson_bytes, reference_bytes)
    except (OSError, ValueError, TypeError, UnicodeError, RecursionError):
        print('FAIL: unreadable or unsupported reference structure', file=sys.stderr)
        return 2
    print(json.dumps(report, ensure_ascii=True, sort_keys=True, indent=2))
    return 1 if report['summary'].get('blocking') else 0


if __name__ == '__main__':
    sys.exit(main())
