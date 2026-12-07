#!/usr/bin/env python3
"""Verify private lexical Pinyin draft alignment, not pronunciation or approval."""
import hashlib
import json
from pathlib import Path
import re
import sys
import unicodedata

SOURCE_SHA = '7db783ff0dfead67e84ecbf5e1c25d310092781ae5d81ac787b9e21e53d5b157'
DICT_SHA = '0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c'
STATUS = 'DRAFT_NOT_APPROVED_NOT_IMPORTED'
PUNCT = {'\u201c': '\u201c', '\u201d': '\u201d', '\uff0c': ',', '\u3001': ',', '\uff1f': '?', '\u3002': '.', '\uff01': '!'}


def require(ok):
    if not ok:
        raise ValueError('Invalid private draft')


def digest(value):
    return hashlib.sha256(value).hexdigest()


def unique(pairs):
    result = {}
    for key, value in pairs:
        require(key not in result)
        result[key] = value
    return result


def marked(syllable):
    require(re.fullmatch(r'[a-zv]+[1-5]', syllable))
    letters, tone = syllable[:-1].replace('v', '\u00fc'), int(syllable[-1])
    if tone == 5:
        return letters
    vowels = [i for i, c in enumerate(letters) if c in 'aeiou\u00fc']
    require(bool(vowels))
    i = letters.index('a') if 'a' in letters else letters.index('e') if 'e' in letters else letters.index('ou') if 'ou' in letters else vowels[-1]
    mark = ['','\u0304','\u0301','\u030c','\u0300'][tone]
    return unicodedata.normalize('NFC', letters[:i+1] + mark + letters[i+1:])


def render(segments):
    result = ''
    capitalize = True
    for text, reading in segments:
        if text in PUNCT:
            require(reading == '')
            if text == '\u201c':
                result += (' ' if result and not result.endswith(' ') else '') + PUNCT[text]
            else:
                result = result.rstrip() + PUNCT[text]
            if text in '\uff1f\u3002\uff01':
                capitalize = True
            continue
        require(bool(reading) and bool(text))
        word = ''.join(marked(s) for s in reading.split(' '))
        if capitalize:
            word = word[0].upper() + word[1:]
            capitalize = False
        result += (' ' if result and not result.endswith('\u201c') else '') + word
    return result


def prompts(source):
    result = {}
    require(source['metadata']['level'] == '7-9')
    for exam in source['exams']:
        for section in exam['sections']:
            if section['section_id'] != 'speaking':
                continue
            for part in section.get('parts', [section]):
                for q in part['questions']:
                    if q['type'] == 'qa_speaking':
                        require(q['id'] not in result)
                        result[q['id']] = (q['prompt_zh'], q['prompt_pinyin'])
    return result


def verify(source, overlay, dictionary):
    require(set(overlay) == {'sourceSha256', 'dictionarySha256', 'status', 'convention', 'entries'})
    require(overlay['sourceSha256'] == SOURCE_SHA and overlay['dictionarySha256'] == DICT_SHA)
    require(overlay['status'] == STATUS and overlay['convention'] == 'lexical-tone-draft')
    expected = prompts(source)
    require(isinstance(overlay['entries'], list) and len(overlay['entries']) == len(expected) == 6)
    seen, tokens = set(), 0
    for entry in overlay['entries']:
        require(set(entry) == {'questionId', 'originalPinyinSha256', 'segments', 'replacementPinyin'})
        qid = entry['questionId']
        require(qid in expected and qid not in seen)
        seen.add(qid)
        hanzi, old = expected[qid]
        require(entry['originalPinyinSha256'] == digest(old.encode('utf-8')))
        segments = entry['segments']
        require(isinstance(segments, list) and bool(segments))
        require(all(isinstance(s, list) and len(s) == 2 and all(isinstance(v, str) for v in s) for s in segments))
        require(''.join(s[0] for s in segments) == hanzi)
        for word, reading in segments:
            if word not in PUNCT:
                require((word, reading) in dictionary)
                tokens += 1
        require(render(segments) == entry['replacementPinyin'])
    return {'status': STATUS, 'alignedPrompts': len(seen), 'dictionaryTokenMatches': tokens}


def main(argv):
    if len(argv) != 3:
        print('Usage: verify-hsk79-speaking-pinyin.py PRIVATE_SOURCE PRIVATE_OVERLAY PRIVATE_CEDICT', file=sys.stderr)
        return 2
    try:
        src, overlay, cedict = (Path(p) for p in argv)
        require(all(p.is_file() and not p.is_symlink() for p in (src, overlay, cedict)))
        require(src.stat().st_size == 123919 and cedict.stat().st_size == 9884470 and overlay.stat().st_size <= 65536)
        raw, db, draft = src.read_bytes(), cedict.read_bytes(), overlay.read_bytes()
        require(digest(raw) == SOURCE_SHA and digest(db) == DICT_SHA and len(draft) <= 65536)
        readings = set()
        for line in db.decode('utf-8').splitlines():
            match = re.match(r'\S+ (\S+) \[([^]]+)\]', line)
            if match:
                readings.add(match.groups())
        result = verify(json.loads(raw, object_pairs_hook=unique), json.loads(draft, object_pairs_hook=unique), readings)
    except (OSError, ValueError, KeyError, TypeError, AttributeError, RecursionError):
        print('BLOCKED: invalid private source or overlay', file=sys.stderr)
        return 2
    print(json.dumps(result, sort_keys=True))
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
