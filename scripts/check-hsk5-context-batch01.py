#!/usr/bin/env python3
"""Read-only pinned HSK5 batch 01 checks; not semantic or release approval."""
import hashlib
import json
import os
from pathlib import Path
import re
import stat
import sys
import unicodedata as ud
from collections import Counter

ROOT = Path(__file__).resolve().parents[1]
DRAFT = ('HSK5_CONTEXT_EXAMPLES_01.json', 4090, '6f48bd18b3cb81ce74f12b8f010d07fb0b4cc9b8e8274d34a1659798e36e59a0')
SOURCES = (
    ('hsk3_all.json', 1510941, '87af84023a5c1373646483a1e799bc9f35f477049654d86b64a44bb9012bb6d1'),
    ('hsk3_hsk5_complete_32_lessons.json', 1572530, '63267c05b844f9dff2417a64a152dc2400e0ea18625614508b78ab63ed9dd545'),
    ('cedict_1_0_ts_utf-8_mdbg.txt', 9884470, '0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c'),
)
IDS = (2004, 2012, 2023, 2038, 2075, 2078, 2079, 2080, 2082, 2107)
ENTRY = re.compile(r'^\S+ (\S+) \[([^\]]+)\] /')
LEVELS = ('1', '2', '3', '4', '5')


def require(ok):
    if not ok:
        raise ValueError('Invalid pinned draft or source')


def fingerprint(s):
    return (s.st_dev, s.st_ino, s.st_mode, s.st_size, s.st_mtime_ns, s.st_ctime_ns)


def read_pinned(root, pin):
    name, size, digest = pin
    path = root / name
    before = path.lstat()
    require(stat.S_ISREG(before.st_mode) and path.resolve(strict=True) == path and before.st_size == size)
    with path.open('rb') as stream:
        require(fingerprint(os.fstat(stream.fileno())) == fingerprint(before))
        raw = stream.read(size + 1)
        require(fingerprint(os.fstat(stream.fileno())) == fingerprint(before))
    require(fingerprint(path.lstat()) == fingerprint(before))
    require(len(raw) == size and hashlib.sha256(raw).hexdigest() == digest)
    return raw


def pairs(items):
    out = {}
    for key, value in items:
        require(key not in out)
        out[key] = value
    return out


def load(raw):
    def reject_constant(_):
        raise ValueError('Nonfinite JSON constant')
    return json.loads(raw.decode('utf-8'), object_pairs_hook=pairs, parse_constant=reject_constant)


def norm(s):
    return ''.join(c for c in ud.normalize('NFC', s).casefold()
                   if not c.isspace() and not ud.category(c).startswith('P'))


def shape(draft):
    require(isinstance(draft, dict) and set(draft) == {'status', 'approved', 'scorePolicy', 'sourceLesson', 'idPolicy', 'examples'})
    require(draft['status'] == 'draft-not-imported' and draft['approved'] is False and draft['scorePolicy'] == 'none')
    require(type(draft['sourceLesson']) is int and draft['sourceLesson'] == 1)
    require(draft['idPolicy'] == 'reference IDs only; official scope unresolved; no learner IDs')
    rows = draft['examples']
    require(isinstance(rows, list) and len(rows) == len(IDS))
    seen = set()
    for row, rid in zip(rows, IDS):
        require(isinstance(row, dict) and set(row) == {'referenceId', 'cedictLine', 'target', 'hanzi', 'pinyin', 'meaningVi', 'usageVi', 'refs'})
        require(type(row['referenceId']) is int and row['referenceId'] == rid)
        require(type(row['cedictLine']) is int and 1 <= row['cedictLine'] <= 125528)
        require(all(isinstance(row[k], str) and 0 < len(row[k].strip()) <= 1000 and len(row[k]) <= 1000
                    for k in ('target', 'hanzi', 'pinyin', 'meaningVi', 'usageVi')))
        text = norm(row['hanzi'])
        require(re.fullmatch(r'[\u4e00-\u9fff]+', row['target']) and re.fullmatch(r'[\u4e00-\u9fff]+', text))
        require(row['target'] in text and text not in seen)
        seen.add(text)
        refs = row['refs']
        require(isinstance(refs, list) and 1 <= len(refs) <= 30)
        require(all(type(i) is int and 1 <= i <= 3600 for i in refs) and refs.count(rid) == 1)
    return rows


def marked(s):
    match = re.fullmatch(r'([a-z:]+)([1-5])', s.lower())
    require(match is not None)
    st, tone = match.groups()
    st = st.replace('u:', '\u00fc')
    require(':' not in st)
    if tone == '5':
        return st
    pos = next((st.index(v) for v in ('a', 'e', 'ou') if v in st), None)
    if pos is None:
        pos = max(st.rfind(v) for v in 'aeiou\u00fc')
    require(pos >= 0)
    return ud.normalize('NFC', st[:pos + 1] + '\u0304\u0301\u030c\u0300'[int(tone) - 1] + st[pos + 1:])


def classify(rid, head, reference, line_no, numbered):
    dictionary = norm(''.join(marked(s) for s in numbered.split()))
    if rid == 2075:
        require(head == '\u4e0d\u8981\u7d27' and line_no == 2853)
        require(dictionary == norm('b\u00f9 y\u00e0o j\u01d0n') and norm(reference) == norm('b\u00fa y\u00e0o j\u01d0n'))
        return 'sandhi'
    require(dictionary == norm(reference))
    return 'exact'


def audit_readings(rows, vocab, lines):
    occurrences = Counter(i for row in rows for i in row['refs'])
    heads = {vocab[i]['hanzi'] for i in occurrences}
    index = {head: [] for head in heads}
    for line_no, line in enumerate(lines, 1):
        match = ENTRY.match(line)
        if match and match[1] in index:
            index[match[1]].append((line_no, match[2]))
    # Target locator must be the exact selected headword and primary reading.
    target_counts = Counter()
    for row in rows:
        rid, line_no = row['referenceId'], row['cedictLine']
        word = vocab[rid]
        selected = [numbered for n, numbered in index[word['hanzi']] if n == line_no]
        require(len(selected) == 1)
        target_counts[classify(rid, word['hanzi'], word['pinyin'], line_no, selected[0])] += 1
    unique_counts, occurrence_counts = Counter(), Counter()
    for rid, count in occurrences.items():
        word = vocab[rid]
        kinds = set()
        for line_no, numbered in index[word['hanzi']]:
            try:
                kinds.add(classify(rid, word['hanzi'], word['pinyin'], line_no, numbered))
            except ValueError:
                continue
        require(len(kinds) == 1)
        kind = kinds.pop()
        unique_counts[kind] += 1
        occurrence_counts[kind] += count
    return {'target_reading_counts': dict(target_counts), 'distinct_reading_counts': dict(unique_counts),
            'occurrence_reading_counts': dict(occurrence_counts)}


def private(rows, raws):
    words = load(raws[0])['words']
    vocab = {w['id']: w for w in words}
    lessons = load(raws[1])['lessons']
    require(len(words) == len(vocab) == 10920 and len(lessons) == 32)
    source_ids, originals = set(), set()
    templates = 0
    for number, lesson in enumerate(lessons, 1):
        require(lesson['lesson_number'] == number and len(lesson['vocabulary']) == 50)
        for word in lesson['vocabulary']:
            rid = word['word_id']
            ref = vocab[rid]
            require(rid not in source_ids and ref['level'] == '5')
            require(all(word[k] == ref[k] for k in ('hanzi', 'pinyin', 'pos', 'meaning_vi', 'level')))
            source_ids.add(rid)
            example = word['example']['hanzi']
            originals.add(norm(example))
            expected = '\u5728\u8ba8\u8bba\u201c' + lesson['title_zh'] + '\u201d\u65f6\uff0c\u6211\u4eec\u7ecf\u5e38\u4f1a\u7528\u5230\u201c' + word['hanzi'] + '\u201d\u8fd9\u4e2a\u8bcd\u3002'
            templates += example == expected
    require(source_ids == {i for i, w in vocab.items() if w['level'] == '5'} and len(source_ids) == 1600)
    require(tuple(w['word_id'] for w in lessons[0]['vocabulary'][:10]) == IDS and templates == 1600)
    counts = Counter()
    for row in rows:
        rid = row['referenceId']
        require(vocab[rid]['hanzi'] == row['target'] and norm(row['hanzi']) not in originals)
        tokens = [vocab[i] for i in row['refs']]
        require(all(t['level'] in LEVELS for t in tokens))
        py = ''.join('b\u00f9y\u00e0oj\u01d0n' if i == 2075 else t['pinyin'] for i, t in zip(row['refs'], tokens))
        require(norm(''.join(t['hanzi'] for t in tokens)) == norm(row['hanzi']) and norm(py) == norm(row['pinyin']))
        counts.update(t['level'] for t in tokens)
    return {'source_lessons': len(lessons), 'source_words': len(source_ids), 'source_template_matches': templates,
            'reference_level_occurrences': dict(counts), **audit_readings(rows, vocab, raws[2].decode('utf-8').splitlines())}


def main(args):
    try:
        require(not args or len(args) == 2 and args[0] == '--private-dir')
        rows = shape(load(read_pinned(ROOT / 'docs', DRAFT)))
        report = {'status': 'DRAFT ONLY / NOT IMPORTED / NOT APPROVED', 'approved': False,
                  'examples': len(rows), 'reference_occurrences': sum(len(r['refs']) for r in rows),
                  'distinct_reference_ids': len({i for r in rows for i in r['refs']}), 'private_source_checks': None}
        if args:
            root = Path(args[1]).resolve(strict=True)
            require(root.is_dir() and root != ROOT and ROOT not in root.parents)
            report['private_source_checks'] = private(rows, [read_pinned(root, pin) for pin in SOURCES])
        print(json.dumps(report, sort_keys=True))
        return 0
    except (OSError, UnicodeError, ValueError, TypeError, KeyError, IndexError, RuntimeError):
        print('BLOCKED: invalid draft, arguments or pinned source. No files changed.', file=sys.stderr)
        return 2


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
