#!/usr/bin/env python3
"""Verify a private dialogue Pinyin pilot without applying or approving it."""
import hashlib
import json
from pathlib import Path
import re
import sys
import unicodedata

SOURCE_SHA = '7db783ff0dfead67e84ecbf5e1c25d310092781ae5d81ac787b9e21e53d5b157'
DICT_SHA = '0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c'
STATUS = 'DRAFT_NOT_APPROVED_NOT_IMPORTED'
CONVENTION = 'lexical-tone-dialogue-draft'
PUNCT = {'：': ':', '，': ',', '、': ',', '。': '.', '？': '?', '！': '!'}
ROLES = {'男': 'nan2', '女': 'nu:3'}


def require(ok):
    if not ok:
        raise ValueError('Invalid private dialogue Pinyin draft')


def digest(raw):
    return hashlib.sha256(raw).hexdigest()


def unique(pairs):
    result = {}
    for key, value in pairs:
        require(key not in result)
        result[key] = value
    return result


def syllable_mark(syllable):
    require(re.fullmatch(r'[A-Za-z]+(?::[a-z]*)?[1-5]', syllable))
    letters = syllable[:-1].replace('u:', 'ü').replace('U:', 'Ü').replace('v', 'ü')
    tone = int(syllable[-1])
    lower = letters.lower()
    vowels = [i for i, c in enumerate(lower) if c in 'aeiouü']
    require(bool(vowels) and ':' not in letters)
    i = lower.index('a') if 'a' in lower else lower.index('e') if 'e' in lower else lower.index('ou') if 'ou' in lower else vowels[-1]
    mark = ['', '\u0304', '\u0301', '\u030c', '\u0300', ''][tone]
    return unicodedata.normalize('NFC', letters[:i+1]+mark+letters[i+1:])


def render_turn(segments):
    result = ''
    capitalize = True
    for word, reading in segments:
        if word in PUNCT:
            require(reading == '')
            result = result.rstrip() + PUNCT[word]
            if word in '：。？！':
                capitalize = True
            continue
        syllables = reading.split(' ')
        rendered = ''.join(("'" if i and s[0].lower() in 'aeo' else '')+syllable_mark(s)
                           for i, s in enumerate(syllables))
        if capitalize:
            rendered = rendered[0].upper()+rendered[1:]
            capitalize = False
        result += (' ' if result else '') + rendered
    return result


def candidates(source):
    require(source['metadata']['level'] == '7-9')
    exams = source['exams']
    require(isinstance(exams, list) and len(exams) == 3)
    result = {}
    for number, exam in enumerate(exams, 1):
        require(type(exam['exam_number']) is int and exam['exam_number'] == number)
        sections = [s for s in exam['sections'] if s['section_id'] == 'listening']
        require(len(sections) == 1)
        parts = [p for p in sections[0]['parts'] if type(p['part_number']) is int and p['part_number'] == 2]
        require(len(parts) == 1)
        questions = parts[0]['questions']
        require(isinstance(questions, list) and len(questions) == 3)
        for q in questions:
            qid = q['id']
            require(q['type'] == 'mcq' and isinstance(qid, str) and bool(qid.strip()) and qid not in result)
            result[qid] = (number, q['audio_script_zh'], q['audio_script_pinyin'])
    return result


def verify(source, overlay, dictionary):
    require(set(overlay) == {'sourceSha256', 'dictionarySha256', 'status', 'convention', 'entries'})
    require(overlay['sourceSha256'] == SOURCE_SHA and overlay['dictionarySha256'] == DICT_SHA)
    require(overlay['status'] == STATUS and overlay['convention'] == CONVENTION)
    expected = candidates(source)
    require(isinstance(overlay['entries'], list) and len(overlay['entries']) == 3)
    seen, exams = set(), set()
    turns = tokens = characters = syllables = 0
    for entry in overlay['entries']:
        require(set(entry) == {'questionId', 'originalPinyinSha256', 'turns', 'replacementPinyin'})
        qid = entry['questionId']
        require(isinstance(qid, str) and qid in expected and qid not in seen)
        number, hanzi, old = expected[qid]
        require(number not in exams)
        seen.add(qid)
        exams.add(number)
        require(entry['originalPinyinSha256'] == digest(old.encode('utf-8')))
        source_turns = hanzi.split('\n')
        require(len(source_turns) == 2 and tuple(t[:2] for t in source_turns) in (('男：', '女：'), ('女：', '男：')))
        proposed = entry['turns']
        require(isinstance(proposed, list) and len(proposed) == 2)
        rendered = []
        for source_turn, segments in zip(source_turns, proposed):
            require(isinstance(segments, list) and len(segments) >= 3)
            require(all(isinstance(s, list) and len(s) == 2 and all(isinstance(v, str) for v in s) for s in segments))
            require(segments[:2] == [[source_turn[0], ROLES[source_turn[0]]], ['：', '']])
            require(''.join(word for word, _ in segments) == source_turn)
            for word, reading in segments:
                if word in PUNCT:
                    require(reading == '')
                else:
                    require(re.fullmatch(r'[\u3400-\u4dbf\u4e00-\u9fff]+', word) and (word, reading) in dictionary)
                    count = len(reading.split(' '))
                    require(count == len(word))
                    characters += len(word)
                    syllables += count
                    tokens += 1
            rendered.append(render_turn(segments))
            turns += 1
        require('\n'.join(rendered) == entry['replacementPinyin'])
    return {'status': STATUS, 'alignedDialogues': len(seen), 'exams': len(exams),
            'alignedTurns': turns, 'dictionaryTokenMatches': tokens,
            'hanziIncludingRoles': characters, 'numberedSyllables': syllables}


def pinned(path, size, sha):
    require(path.is_file() and not path.is_symlink() and path.stat().st_size == size)
    with path.open('rb') as stream:
        raw = stream.read(size+1)
    require(len(raw) == size and digest(raw) == sha)
    return raw


def main(argv):
    if len(argv) != 3:
        print('Usage: verify-hsk79-dialogue-pinyin.py PRIVATE_SOURCE PRIVATE_OVERLAY PRIVATE_CEDICT', file=sys.stderr)
        return 2
    try:
        src, overlay, cedict = (Path(p) for p in argv)
        raw = pinned(src, 123919, SOURCE_SHA)
        db = pinned(cedict, 9884470, DICT_SHA)
        require(overlay.is_file() and not overlay.is_symlink() and 0 < overlay.stat().st_size <= 65536)
        with overlay.open('rb') as stream:
            draft = stream.read(65537)
        require(0 < len(draft) <= 65536)
        readings = set()
        for line in db.decode('utf-8').splitlines():
            match = re.match(r'\S+ (\S+) \[([^]]+)\]', line)
            if match:
                readings.add(match.groups())
        result = verify(json.loads(raw, object_pairs_hook=unique), json.loads(draft, object_pairs_hook=unique), readings)
    except (OSError, ValueError, KeyError, TypeError, AttributeError, RecursionError):
        print('BLOCKED: invalid private source or dialogue draft', file=sys.stderr)
        return 2
    print(json.dumps(result, sort_keys=True))
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
