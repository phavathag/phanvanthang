#!/usr/bin/env python3
"""Read-only, pinned editorial candidate audit; never imports or writes a source."""
import argparse
import hashlib
import json
import re
import unicodedata as ud
from pathlib import Path

SOURCE = '219036b22680c53fc982343e796963a6da74c75cedaf2617612b6e32a7fd796a'
DICT = '0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c'
# (zero-based gap between old space-delimited Pinyin tokens, Hanzi, CEDICT line)
# Original source titles are not reproduced here. The corrections are candidates only.
EDITS = {
    1: [(4, '追求', 107612)], 3: [(3, '公民', 11924)],
    4: [(4, '艺术', 96598)], 5: [(0, '现代', 73563)],
    6: [(4, '规律', 100072)], 7: [(4, '管理', 83587)],
    10: [(3, '社会', 80537)], 11: [(3, '多边', 27576)],
    12: [(0, '现代', 73563), (4, '培养', 25871)],
    13: [(3, '学术', 31861)], 14: [(1, '航空', 92939)],
    15: [(4, '转型', 106799)],
}
MARKS = '\u0304\u0301\u030c\u0300'


def check(ok):
    if not ok:
        raise ValueError('candidate/source mismatch')


def digest(data):
    return hashlib.sha256(data).hexdigest()


def tone_count(text):
    return sum(c in MARKS for c in ud.normalize('NFD', text))


def hanzi(text):
    return ''.join(c for c in text if '\u4e00' <= c <= '\u9fff')


def marked(syllable):
    m = re.fullmatch(r'([a-z:]+)([1-4])', syllable)
    check(m is not None)
    s, tone = m.groups()
    s = s.replace('u:', 'ü')
    pos = next((s.index(v) for v in ('a', 'e', 'ou') if v in s), None)
    if pos is None:
        pos = max(s.rfind(v) for v in 'aeiouü')
    check(pos >= 0)
    return ud.normalize('NFC', s[:pos+1]+MARKS[int(tone)-1]+s[pos+1:])


def reading(lines, word, line):
    check(1 <= line <= len(lines))
    m = re.match(r'^\S+ (\S+) \[([^\]]+)\] /', lines[line-1])
    check(m is not None and m[1] == word)
    syllables = m[2].split()
    check(len(syllables) == len(word))
    return ''.join(marked(s) for s in syllables)


def propose(title, old, edits, lines):
    tokens = old.split(' ')
    check(all(tokens) and all(tone_count(t) > 0 for t in tokens))
    plain = hanzi(title)
    check(len(plain)+sum(c in '、，' for c in title) == len(title))
    gaps = {}
    added = 0
    for gap, word, line in edits:
        check(0 <= gap <= len(tokens) and gap not in gaps)
        position = sum(tone_count(t) for t in tokens[:gap])+added
        check(plain[position:position+len(word)] == word)
        pinyin = reading(lines, word, line)
        check(tone_count(pinyin) == len(word))
        gaps[gap] = pinyin
        added += len(word)
    check(len(plain) == tone_count(old)+added)
    output = []
    for gap in range(len(tokens)+1):
        if gap in gaps:
            output.append(gaps[gap])
        if gap < len(tokens):
            output.append(tokens[gap].lower() if gap == 0 and 0 in gaps else tokens[gap])
    result = ' '.join(output)
    result = result[0].upper()+result[1:]
    check(tone_count(result) == len(plain))
    return result


def linked(lesson, new):
    title, old = lesson['title_zh'], lesson['title_pinyin']
    quote_zh, quote_old, quote_new = '“'+title+'”', "'"+old+"'", "'"+new+"'"
    groups = ([v['example'] for v in lesson['vocabulary']],
              [row for d in lesson['dialogues'] for row in d['lines']])
    counts = []
    for rows in groups:
        count = 0
        for row in rows:
            h, p = row['hanzi'], row['pinyin']
            a, b = h.count(quote_zh), p.count(quote_old)
            check(a == b and a in (0, 1))
            if a:
                candidate = p.replace(quote_old, quote_new, 1)
                check(candidate.replace(quote_new, quote_old, 1) == p)
                check(tone_count(candidate)-tone_count(p) == tone_count(new)-tone_count(old))
                count += 1
        counts.append(count)
    return counts


def audit(source, dictionary):
    check(digest(source) == SOURCE and digest(dictionary) == DICT)
    lessons = json.loads(source)['lessons']
    lines = dictionary.decode('utf-8').splitlines()
    check(len(lessons) == 36)
    rows = []
    for n, lesson in enumerate(lessons[:15], 1):
        check(lesson['lesson_number'] == n)
        old = lesson['title_pinyin']
        edits = EDITS.get(n, [])
        new = propose(lesson['title_zh'], old, edits, lines)
        counts = linked(lesson, new)
        check(counts == [50, 1] and (old != new) == bool(edits))
        rows.append({'lesson': n, 'omitted_syllables': tone_count(new)-tone_count(old),
                     'candidate_title_fields': int(bool(edits)),
                     'linked_example_fields': counts[0] if edits else 0,
                     'linked_dialogue_fields': counts[1] if edits else 0})
    return {'status': 'EDITORIAL CANDIDATES ONLY / NOT IMPORTED / NOT APPROVED',
            'titles_checked': len(rows), 'rows': rows,
            'totals': {k: sum(r[k] for r in rows) for k in rows[0] if k != 'lesson'}}


def self_test():
    lines = ['公民 公民 [gong1 min2] /citizen/', '規律 规律 [gui1 lu:4] /pattern/']
    check(propose('公民规律', 'Guīlǜ', [(0, '公民', 1)], lines) == 'Gōngmín guīlǜ')
    check(propose('公民规律', 'Gōngmín', [(1, '规律', 2)], lines) == 'Gōngmín guīlǜ')
    check(propose('公民、规律', 'Gōngmín, guīlǜ', [], lines) == 'Gōngmín, guīlǜ')
    for bad in (
        lambda: propose('公民规律', 'Guīlǜ', [(1, '公民', 1)], lines),
        lambda: propose('公民规律', 'Guīlǜ', [(0, '公民', 2)], lines),
        lambda: propose('公民规律', 'Guīlǜ', [(0, '公民', 1), (0, '公民', 1)], lines),
        lambda: propose('公民规律', 'Guīlǜ', [], lines),
        lambda: audit(b'{}', b''),
        lambda: linked({'title_zh': '公民', 'title_pinyin': 'Gōngmín',
                        'vocabulary': [{'example': {'hanzi': '“公民”', 'pinyin': 'unmatched'}}],
                        'dialogues': []}, 'Gōngmín'),
    ):
        try:
            bad()
        except ValueError:
            continue
        raise AssertionError('negative control accepted')
    return {'positive_controls': 3, 'negative_controls': 6, 'real_sources_checked': 0}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--self-test', action='store_true')
    parser.add_argument('--reference', type=Path)
    parser.add_argument('--cedict', type=Path)
    args = parser.parse_args()
    try:
        if args.self_test and args.reference is None and args.cedict is None:
            report = self_test()
        elif not args.self_test and args.reference and args.cedict:
            report = audit(args.reference.read_bytes(), args.cedict.read_bytes())
        else:
            raise ValueError('invalid arguments')
        print(json.dumps(report, ensure_ascii=False, sort_keys=True))
        return 0
    except (OSError, UnicodeError, ValueError, TypeError, KeyError, IndexError):
        print('BLOCKED: invalid source or candidate; no files changed.')
        return 2


if __name__ == '__main__':
    raise SystemExit(main())
