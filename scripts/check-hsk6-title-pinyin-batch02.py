#!/usr/bin/env python3
"""Pinned HSK6 title-only editorial audit, lessons 16-36; read-only."""
import argparse
import hashlib
import json
import re
import unicodedata as ud
from collections import defaultdict
from pathlib import Path

SOURCE = '219036b22680c53fc982343e796963a6da74c75cedaf2617612b6e32a7fd796a'
DICT = '0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c'
# Insert at a gap between lexical tokens; labels and numbering are not lexical tokens.
# The single partial-token repair is handled separately (lesson 32).
INSERT = {
    16: (4, ('科学',)), 17: (3, ('公共',)), 18: (3, ('作品',)),
    19: (4, ('产业',)), 20: (4, ('发现',)), 21: (3, ('民族',)),
    22: (1, ('美学',)), 23: (4, ('发展',)), 24: (4, ('保护',)),
    25: (4, ('安全',)), 26: (3, ('社会',)), 27: (3, ('体育',)),
    28: (4, ('文化',)), 29: (0, ('高级',)), 30: (0, ('高级',)),
    31: (1, ('描写', '与', '情感')), 33: (4, ('辨析',)),
    34: (0, ('核心',)), 35: (0, ('核心',)), 36: (4, ('实战',)),
}
# Exact selected CC-CEDICT line numbers, not syllabus/learner IDs.
LINES = {
    '科学': 81483, '公共': 11793, '作品': 7448, '产业': 74814,
    '发现': 76532, '民族': 62017, '美学': 88176, '发展': 76461,
    '保护': 8228, '安全': 32008, '社会': 80537, '体育': 121914,
    '文化': 51459, '高级': 122230, '描写': 48315, '与': 92534,
    '情感': 42374, '关联词': 114462, '辨析': 107089, '核心': 57571,
    '实战': 33498,
}
MARKS = '\u0304\u0301\u030c\u0300'
ENTRY = re.compile(r'^\S+ (\S+) \[([^\]]+)\] /')


def require(ok):
    if not ok:
        raise ValueError('candidate/source mismatch')


def sha(data):
    return hashlib.sha256(data).hexdigest()


def norm(s):
    return ud.normalize('NFC', s).lower()


def marked(syllable):
    m = re.fullmatch(r'([a-z:]+)([1-5])', syllable)
    require(m is not None)
    s, tone = m.groups()
    s = s.replace('u:', 'ü')
    if tone == '5':
        return s
    pos = next((s.index(v) for v in ('a', 'e', 'ou') if v in s), None)
    if pos is None:
        pos = max(s.rfind(v) for v in 'aeiouü')
    require(pos >= 0)
    return ud.normalize('NFC', s[:pos+1]+MARKS[int(tone)-1]+s[pos+1:])


def lexicon(lines):
    index = defaultdict(set)
    for line in lines:
        m = ENTRY.match(line)
        if not m:
            continue
        word, raw = m.groups()
        if not re.fullmatch(r'[\u4e00-\u9fff]+', word):
            continue
        syllables = raw.split()
        if len(syllables) != len(word):
            continue
        try:
            index[word].add(''.join(marked(s.lower()) for s in syllables))
        except ValueError:
            continue
    return index


def reading(lines, word, line):
    require(1 <= line <= len(lines))
    m = ENTRY.match(lines[line-1])
    require(m is not None and m[1] == word)
    syllables = m[2].split()
    require(len(syllables) == len(word))
    return ''.join(marked(s) for s in syllables)


def split_title(title, old):
    # HSK 6 is a display label; parenthesized ordinal is preserved as a digit.
    prefix = title.startswith('HSK 6 ')
    old_prefix = old.startswith('HSK 6 ')
    require(not old_prefix or prefix)
    h = title[6:] if prefix else title
    p = old[6:] if old_prefix else old
    num = re.search(r'（([一二])）$', h)
    suffix = ' ('+{'一':'1', '二':'2'}[num[1]]+')' if num else ''
    if num:
        require(p.endswith(suffix))
        h, p = h[:num.start()], p[:-len(suffix)]
    require(re.fullmatch(r'[\u4e00-\u9fff]+', h) is not None)
    require(p and all(p.split(' ')))
    return h, p.split(' '), prefix, old_prefix, suffix


def align(h, tokens, index):
    # Count actual matched characters, not tone marks; each token must match
    # one dictionary entry at its precise position, including neutral tones.
    states = {0: [()]}
    for token in tokens:
        next_states = defaultdict(list)
        for start, paths in states.items():
            for end in range(start+1, len(h)+1):
                word = h[start:end]
                if norm(token) in index.get(word, ()):
                    for path in paths:
                        if len(next_states[end]) < 2:
                            next_states[end].append(path+(word,))
        states = next_states
    matches = states.get(len(h), [])
    require(len(matches) == 1)
    return matches[0]


def propose(n, title, old, lines, index):
    h, tokens, prefix, old_prefix, suffix = split_title(title, old)
    corrected = list(tokens)
    if n == 32:
        require(norm(tokens[-1]) == 'liáncí')
        corrected[-1] = reading(lines, '关联词', LINES['关联词'])
        added = 1  # missing 关, not three missing syllables
    else:
        require(n in INSERT)
        gap, words = INSERT[n]
        require(0 <= gap <= len(tokens))
        inserted = [reading(lines, w, LINES[w]) for w in words]
        corrected[gap:gap] = inserted
        added = sum(map(len, words))
    result_tokens = [norm(t) for t in corrected]
    actual = align(h, result_tokens, index)
    # An insertion must align to the exact intended word, not just any match.
    if n == 32:
        require(actual[-1] == '关联词')
        require(norm(corrected[-1]) == 'guān'+norm(tokens[-1]))
    else:
        require(actual[gap:gap+len(words)] == words)
    result_tokens[0] = result_tokens[0][0].upper()+result_tokens[0][1:]
    result = ('HSK 6 ' if prefix else '')+' '.join(result_tokens)+suffix
    require(result != old)
    return result, added, int(prefix and not old_prefix), len(actual)


def linked(lesson, new):
    title, old = lesson['title_zh'], lesson['title_pinyin']
    zh, before, after = '“'+title+'”', "'"+old+"'", "'"+new+"'"
    result = []
    for rows in ([v['example'] for v in lesson['vocabulary']],
                 [r for d in lesson['dialogues'] for r in d['lines']]):
        count = 0
        for row in rows:
            a, b = row['hanzi'].count(zh), row['pinyin'].count(before)
            require(a == b and a in (0, 1))
            if a:
                p = row['pinyin']
                require(after not in p)
                candidate = p.replace(before, after, 1)
                require(candidate.replace(after, before, 1) == p)
                count += 1
        result.append(count)
    require(result == [50, 1])
    return result


def audit(source, dictionary):
    require(sha(source) == SOURCE and sha(dictionary) == DICT)
    lessons = json.loads(source)['lessons']
    require(len(lessons) == 36)
    lines = dictionary.decode('utf-8').splitlines()
    index = lexicon(lines)
    rows = []
    for n, lesson in enumerate(lessons[15:], 16):
        require(lesson['lesson_number'] == n)
        new, added, label, tokens = propose(n, lesson['title_zh'], lesson['title_pinyin'], lines, index)
        counts = linked(lesson, new)
        rows.append({'lesson': n, 'omitted_syllables': added, 'missing_labels': label,
                     'aligned_lexical_tokens': tokens, 'candidate_title_fields': 1,
                     'linked_example_fields': counts[0], 'linked_dialogue_fields': counts[1]})
    return {'status': 'EDITORIAL CANDIDATES ONLY / NOT IMPORTED / NOT APPROVED',
            'titles_checked': len(rows), 'rows': rows,
            'totals': {k: sum(r[k] for r in rows) for k in rows[0] if k != 'lesson'}}


def self_test():
    index = lexicon(['糧食 粮食 [liang2 shi5] /food/', '安全 安全 [an1 quan2] /safety/',
                     '公民 公民 [gong1 min2] /citizen/', '公 公 [gong1] /public/'])
    require(align('粮食安全', ['liángshi', 'ānquán'], index) == ('粮食', '安全'))
    require(split_title('HSK 6 公民（一）', 'Gōngmín (1)') == ('公民', ['Gōngmín'], True, False, ' (1)'))
    require(split_title('HSK 6 公民（二）', 'HSK 6 Gōngmín (2)') == ('公民', ['Gōngmín'], True, True, ' (2)'))
    require(marked('lu:4') == 'lǜ' and marked('shi5') == 'shi')
    for bad in (
        lambda: align('粮食安全', ['liángshí', 'ānquán'], index),
        lambda: align('粮食安全', ['ānquán', 'liángshi'], index),
        lambda: align('粮食安全', ['liángshi'], index),
        lambda: align('公民', ['gōngmín'], {'公': {'gōngmín'}}),
        lambda: split_title('公民（一）', 'Gōngmín (2)'),
        lambda: split_title('公民', 'HSK 6 Gōngmín'),
        lambda: reading(['公民 公民 [gong1 min2] /citizen/'], '安全', 1),
        lambda: audit(b'{}', b''),
        lambda: linked({'title_zh':'公民','title_pinyin':'Gōngmín','vocabulary':[
            {'example':{'hanzi':'“公民”','pinyin':'unmatched'}}], 'dialogues':[]}, 'Gōngmín'),
    ):
        try:
            bad()
        except ValueError:
            continue
        raise AssertionError('negative control accepted')
    return {'positive_controls': 4, 'negative_controls': 9, 'real_sources_checked': 0}


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--self-test', action='store_true')
    p.add_argument('--reference', type=Path)
    p.add_argument('--cedict', type=Path)
    args = p.parse_args()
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
