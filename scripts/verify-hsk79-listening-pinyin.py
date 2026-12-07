#!/usr/bin/env python3
"""Validate a private three-script lexical Pinyin draft; never apply or approve it."""
import hashlib
import json
from pathlib import Path
import re
import sys
import unicodedata

SOURCE_SHA = '7db783ff0dfead67e84ecbf5e1c25d310092781ae5d81ac787b9e21e53d5b157'
DICT_SHA = '0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c'
STATUS = 'DRAFT_NOT_APPROVED_NOT_IMPORTED'
PUNCT = {'\uff0c': ',', '\u3002': '.'}


def require(ok):
    if not ok:
        raise ValueError('Invalid private listening draft')


def digest(raw):
    return hashlib.sha256(raw).hexdigest()


def unique(pairs):
    result = {}
    for key, value in pairs:
        require(key not in result)
        result[key] = value
    return result


def marked(syllable):
    require(re.fullmatch(r'[a-zv]+[1-5]', syllable))
    letters, tone = syllable[:-1].replace('v', '\u00fc'), int(syllable[-1])
    vowels = [i for i, c in enumerate(letters) if c in 'aeiou\u00fc']
    require(bool(vowels))
    if tone == 5:
        return letters
    i = letters.index('a') if 'a' in letters else letters.index('e') if 'e' in letters else letters.index('ou') if 'ou' in letters else vowels[-1]
    mark = ['', '\u0304', '\u0301', '\u030c', '\u0300'][tone]
    return unicodedata.normalize('NFC', letters[:i+1]+mark+letters[i+1:])


def render(segments):
    """Dictionary-token spacing and lexical tones, not final orthography/sandhi."""
    result = ''
    capitalize = True
    for text, reading in segments:
        if text in PUNCT:
            require(reading == '')
            result = result.rstrip()+PUNCT[text]
            if text == '\u3002':
                capitalize = True
            continue
        syllables = reading.split(' ')
        word = ''.join(("'" if i and s[0] in 'aeo' else '')+marked(s)
                       for i, s in enumerate(syllables))
        if capitalize:
            word = word[0].upper()+word[1:]
            capitalize = False
        result += (' ' if result else '')+word
    return result


def candidates(source):
    require(source['metadata']['level'] == '7-9')
    exams = source['exams']
    require(isinstance(exams, list) and len(exams) == 3)
    result = {}
    for number, exam in enumerate(exams, 1):
        require(type(exam['exam_number']) is int and exam['exam_number'] == number)
        for section in exam['sections']:
            if section['section_id'] != 'listening':
                continue
            require(('parts' in section) != ('questions' in section))
            for part in section.get('parts', [section]):
                for q in part['questions']:
                    if q['type'] != 'true_false':
                        continue
                    qid = q['id']
                    require(isinstance(qid, str) and bool(qid) and qid not in result)
                    result[qid] = (number, q['audio_script_zh'], q['audio_script_pinyin'])
    return result


def verify(source, overlay, dictionary):
    require(set(overlay) == {'sourceSha256', 'dictionarySha256', 'status', 'convention', 'entries'})
    require(overlay['sourceSha256'] == SOURCE_SHA and overlay['dictionarySha256'] == DICT_SHA)
    require(overlay['status'] == STATUS and overlay['convention'] == 'lexical-tone-listening-draft')
    expected = candidates(source)
    require(isinstance(overlay['entries'], list) and len(overlay['entries']) == 3)
    seen, exams, tokens = set(), set(), 0
    for entry in overlay['entries']:
        require(set(entry) == {'questionId', 'originalPinyinSha256', 'segments', 'replacementPinyin'})
        qid = entry['questionId']
        require(qid in expected and qid not in seen)
        number, hanzi, old = expected[qid]
        require(number not in exams)
        seen.add(qid)
        exams.add(number)
        require(entry['originalPinyinSha256'] == digest(old.encode('utf-8')))
        segments = entry['segments']
        require(isinstance(segments, list) and bool(segments))
        require(all(isinstance(s, list) and len(s) == 2 and all(isinstance(v, str) for v in s) for s in segments))
        require(''.join(s[0] for s in segments) == hanzi)
        for word, reading in segments:
            if word in PUNCT:
                require(reading == '')
            else:
                require(bool(word) and bool(reading) and (word, reading) in dictionary)
                tokens += 1
        require(render(segments) == entry['replacementPinyin'])
    return {'status': STATUS, 'alignedScripts': len(seen), 'exams': len(exams), 'dictionaryTokenMatches': tokens}


def pinned(path, size, sha):
    require(path.is_file() and not path.is_symlink() and path.stat().st_size == size)
    with path.open('rb') as stream:
        raw = stream.read(size+1)
    require(len(raw) == size and digest(raw) == sha)
    return raw


def main(argv):
    if len(argv) != 3:
        print('Usage: verify-hsk79-listening-pinyin.py PRIVATE_SOURCE PRIVATE_OVERLAY PRIVATE_CEDICT', file=sys.stderr)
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
        print('BLOCKED: invalid private source or listening draft', file=sys.stderr)
        return 2
    print(json.dumps(result, sort_keys=True))
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
