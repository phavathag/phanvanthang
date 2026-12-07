#!/usr/bin/env python3
"""Aggregate-only structural screen of the pinned private mock dialogue part."""
import hashlib
import json
from pathlib import Path
import re
import sys
import unicodedata

SOURCE_SHA = '7db783ff0dfead67e84ecbf5e1c25d310092781ae5d81ac787b9e21e53d5b157'
SOURCE_SIZE = 123919
ROLES = (
    {'男': 'male', '女': 'female', '主持人': 'host', '学者': 'scholar'},
    {'nán': 'male', 'nǚ': 'female', 'zhǔchírén': 'host', 'xuézhě': 'scholar'},
    {'nam': 'male', 'nữ': 'female', 'mc': 'host', 'học giả': 'scholar'},
)


def require(ok):
    if not ok:
        raise ValueError('Invalid private dialogue shape')


def unique(pairs):
    result = {}
    for key, value in pairs:
        require(key not in result)
        result[key] = value
    return result


def role_sequence(value, roles):
    require(isinstance(value, str) and bool(value.strip()))
    result = []
    for line in value.splitlines():
        match = re.fullmatch(r'([^:：]+)[:：]\s*(\S.*)', line.strip())
        require(match is not None)
        label = unicodedata.normalize('NFC', match[1].strip()).casefold()
        require(label in roles)
        result.append(roles[label])
    return tuple(result)


def audit(source):
    require(source['metadata']['level'] == '7-9')
    exams = source['exams']
    require(isinstance(exams, list) and len(exams) == 3)
    counts = {'exams': 0, 'dialogues': 0, 'sourceTurns': 0,
              'pinyinTurns': 0, 'translationTurns': 0,
              'pinyinRoleSequenceMismatch': 0, 'pinyinSecondOnly': 0,
              'translationRoleSequenceMismatch': 0}
    seen = set()
    for number, exam in enumerate(exams, 1):
        require(type(exam['exam_number']) is int and exam['exam_number'] == number)
        sections = [s for s in exam['sections'] if s['section_id'] == 'listening']
        require(len(sections) == 1)
        parts = [p for p in sections[0]['parts'] if type(p['part_number']) is int and p['part_number'] == 2]
        require(len(parts) == 1)
        questions = parts[0]['questions']
        require(isinstance(questions, list) and len(questions) == 3)
        counts['exams'] += 1
        for q in questions:
            require(q['type'] == 'mcq')
            qid = q['id']
            require(isinstance(qid, str) and bool(qid.strip()) and qid not in seen)
            seen.add(qid)
            zh, py, vi = (role_sequence(q[key], roles) for key, roles in zip(
                ('audio_script_zh', 'audio_script_pinyin', 'audio_translation_vi'), ROLES))
            require(zh in (('male', 'female'), ('female', 'male'), ('host', 'scholar')))
            counts['dialogues'] += 1
            counts['sourceTurns'] += len(zh)
            counts['pinyinTurns'] += len(py)
            counts['translationTurns'] += len(vi)
            counts['pinyinRoleSequenceMismatch'] += py != zh
            counts['pinyinSecondOnly'] += py == zh[1:]
            counts['translationRoleSequenceMismatch'] += vi != zh
    return {'status': 'SCREEN_ONLY_NOT_APPROVED', **counts}


def main(argv):
    if len(argv) != 1:
        print('Usage: audit-hsk79-dialogue-turns.py PRIVATE_SOURCE', file=sys.stderr)
        return 2
    try:
        path = Path(argv[0])
        require(path.is_file() and not path.is_symlink() and path.stat().st_size == SOURCE_SIZE)
        with path.open('rb') as stream:
            raw = stream.read(SOURCE_SIZE + 1)
        require(len(raw) == SOURCE_SIZE and hashlib.sha256(raw).hexdigest() == SOURCE_SHA)
        result = audit(json.loads(raw, object_pairs_hook=unique))
    except (OSError, ValueError, KeyError, TypeError, AttributeError, RecursionError):
        print('BLOCKED: invalid private source or dialogue shape', file=sys.stderr)
        return 2
    print(json.dumps(result, sort_keys=True))
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
