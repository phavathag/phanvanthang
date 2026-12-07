#!/usr/bin/env python3
"""Verify the full private nine-dialogue draft; never apply or approve it."""
import hashlib
import json
from pathlib import Path
import re
import sys
import unicodedata

SOURCE_SHA = '7db783ff0dfead67e84ecbf5e1c25d310092781ae5d81ac787b9e21e53d5b157'
DICT_SHA = '0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c'
BASE_SHA = '6d765b1e8a2acbea51d188c7302d53d1198515d4d0ba7b3a12ba4169191db937'
STATUS = 'DRAFT_NOT_APPROVED_NOT_IMPORTED'
CONVENTION = 'lexical-tone-dialogue-full-draft'
PUNCT = {'：': ':', '，': ',', '、': ',', '。': '.', '？': '?', '！': '!', '“': '“', '”': '”'}
ROLES = {'男': 'nan2', '女': 'nu:3', '主持人': 'zhu3 chi2 ren2', '学者': 'xue2 zhe3'}
DIGITS = ('ling2', 'yi1', 'er4', 'san1', 'si4', 'wu3', 'liu4', 'qi1', 'ba1', 'jiu3')


def percent_reading(word):
    if not re.fullmatch(r'(?:0|[1-9][0-9]?)%', word):
        return None
    n = int(word[:-1])
    tens, ones = divmod(n, 10)
    if not tens:
        reading = DIGITS[ones]
    else:
        reading = (DIGITS[tens]+' ' if tens > 1 else '')+'shi2'
        if ones:
            reading += ' '+DIGITS[ones]
    return 'bai3 fen1 zhi1 '+reading


def require(ok):
    if not ok:
        raise ValueError('Invalid private full dialogue draft')


def digest(raw):
    return hashlib.sha256(raw).hexdigest()


def unique(pairs):
    result = {}
    for key, value in pairs:
        require(key not in result)
        result[key] = value
    return result


def marked(s):
    require(re.fullmatch(r'[A-Za-z]+(?::[a-z]*)?[1-5]', s))
    letters = s[:-1].replace('u:', 'ü').replace('U:', 'Ü').replace('v', 'ü')
    low = letters.lower()
    vowels = [i for i, c in enumerate(low) if c in 'aeiouü']
    require(bool(vowels) and ':' not in letters)
    i = low.index('a') if 'a' in low else low.index('e') if 'e' in low else low.index('ou') if 'ou' in low else vowels[-1]
    mark = ['', '\u0304', '\u0301', '\u030c', '\u0300', ''][int(s[-1])]
    return unicodedata.normalize('NFC', letters[:i+1]+mark+letters[i+1:])


def word_pinyin(reading):
    return ''.join(("'" if i and s[0].lower() in 'aeo' else '')+marked(s)
                   for i, s in enumerate(reading.split(' ')))


def render(segments):
    result = ''
    capitalize = True
    for word, reading in segments:
        if word == ' ':
            require(reading == '')
            continue
        if word in PUNCT:
            require(reading == '')
            if word == '“':
                result += (' ' if result and not result.endswith(' ') else '') + word
            else:
                result = result.rstrip() + PUNCT[word]
            if word in '：。？！':
                capitalize = True
            continue
        if percent_reading(word) is not None:
            require(reading == percent_reading(word))
            rendered = 'bǎifēnzhī ' + word_pinyin(' '.join(reading.split(' ')[3:]))
        else:
            rendered = word_pinyin(reading)
        if capitalize:
            rendered = rendered[0].upper()+rendered[1:]
            capitalize = False
        result += (' ' if result and not result.endswith('“') else '') + rendered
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


def verify(source, base, overlay, dictionary):
    header = {'sourceSha256': SOURCE_SHA, 'dictionarySha256': DICT_SHA, 'status': STATUS}
    require(set(base) == set(header) | {'convention', 'entries'})
    require(all(base[k] == v for k, v in header.items()) and base['convention'] == 'lexical-tone-dialogue-draft')
    require(set(overlay) == set(header) | {'convention', 'baseOverlaySha256', 'entries'})
    require(all(overlay[k] == v for k, v in header.items()))
    require(overlay['convention'] == CONVENTION and overlay['baseOverlaySha256'] == BASE_SHA)
    expected = candidates(source)
    require(isinstance(base['entries'], list) and len(base['entries']) == 3)
    old = {e['questionId']: e for e in base['entries']}
    require(len(old) == 3 and all(k in expected for k in old))
    require(len({expected[k][0] for k in old}) == 3)
    require(isinstance(overlay['entries'], list) and len(overlay['entries']) == len(expected))
    seen, exams, number_tokens = set(), set(), []
    turns = tokens = characters = lexical_syllables = number_syllables = 0
    for entry in overlay['entries']:
        require(set(entry) == {'questionId', 'originalPinyinSha256', 'turns', 'replacementPinyin'})
        qid = entry['questionId']
        require(isinstance(qid, str) and qid in expected and qid not in seen)
        if qid in old:
            require(entry == old[qid])
        number, hanzi, prior = expected[qid]
        seen.add(qid)
        exams.add(number)
        require(entry['originalPinyinSha256'] == digest(prior.encode('utf-8')))
        source_turns = hanzi.split('\n')
        roles = tuple(t.partition('：')[0] for t in source_turns)
        require(roles in (('男', '女'), ('女', '男'), ('主持人', '学者')))
        if qid in old:
            require(roles != ('主持人', '学者'))
        proposed = entry['turns']
        require(isinstance(proposed, list) and len(proposed) == 2)
        rendered = []
        for role, source_turn, segments in zip(roles, source_turns, proposed):
            require(isinstance(segments, list) and len(segments) >= 3)
            require(all(isinstance(s, list) and len(s) == 2 and all(isinstance(v, str) for v in s) for s in segments))
            require(segments[:2] == [[role, ROLES[role]], ['：', '']])
            require(''.join(word for word, _ in segments) == source_turn)
            for word, reading in segments:
                if word in PUNCT or word == ' ':
                    require(reading == '')
                elif percent_reading(word) is not None:
                    require(reading == percent_reading(word))
                    number_tokens.append(word)
                    number_syllables += len(reading.split(' '))
                else:
                    require(re.fullmatch(r'[\u3400-\u4dbf\u4e00-\u9fff]+', word) and (word, reading) in dictionary)
                    count = len(reading.split(' '))
                    require(count == len(word))
                    characters += len(word)
                    lexical_syllables += count
                    tokens += 1
            rendered.append(render(segments))
            turns += 1
        require('\n'.join(rendered) == entry['replacementPinyin'])
    require(seen == set(expected) and len(number_tokens) == 2)
    return {'status': STATUS, 'alignedDialogues': len(seen), 'exams': len(exams),
            'preservedBaseEntries': len(old), 'alignedTurns': turns, 'dictionaryTokenMatches': tokens,
            'hanziIncludingRoles': characters, 'lexicalSyllables': lexical_syllables,
            'numericTokens': len(number_tokens), 'numericSyllables': number_syllables}


def pinned(path, size, sha):
    require(path.is_file() and not path.is_symlink() and path.stat().st_size == size)
    with path.open('rb') as stream:
        raw = stream.read(size+1)
    require(len(raw) == size and digest(raw) == sha)
    return raw


def main(argv):
    if len(argv) != 4:
        print('Usage: verify-hsk79-dialogue-pinyin-full.py PRIVATE_SOURCE PRIVATE_V1 PRIVATE_V2 PRIVATE_CEDICT', file=sys.stderr)
        return 2
    try:
        src, base, overlay, cedict = (Path(p) for p in argv)
        raw = pinned(src, 123919, SOURCE_SHA)
        previous = pinned(base, 13211, BASE_SHA)
        db = pinned(cedict, 9884470, DICT_SHA)
        require(overlay.is_file() and not overlay.is_symlink() and 0 < overlay.stat().st_size <= 131072)
        with overlay.open('rb') as stream:
            draft = stream.read(131073)
        require(0 < len(draft) <= 131072)
        readings = set()
        for line in db.decode('utf-8').splitlines():
            match = re.match(r'\S+ (\S+) \[([^]]+)\]', line)
            if match:
                readings.add(match.groups())
        result = verify(json.loads(raw, object_pairs_hook=unique), json.loads(previous, object_pairs_hook=unique),
                        json.loads(draft, object_pairs_hook=unique), readings)
    except (OSError, ValueError, KeyError, TypeError, AttributeError, RecursionError):
        print('BLOCKED: invalid private source or full dialogue draft', file=sys.stderr)
        return 2
    print(json.dumps(result, sort_keys=True))
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
