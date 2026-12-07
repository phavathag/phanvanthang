#!/usr/bin/env python3
"""Exact cross-lesson text reuse in a pinned private HSK 7-9 reference."""
from collections import defaultdict
import hashlib
import json
from pathlib import Path
import sys
import unicodedata

SIZE = 6066914
SHA = 'd5b6567bcc8f8df29a7b2a37169c41b5615a4894dc91e343cd8b062ad7b93d93'
FIELDS = {
    'listening': ('audio_script_zh', 'prompt'),
    'translation': ('prompt', 'sample_answer_zh'),
    'writing': ('prompt', 'sample_answer_zh'),
}
OTHER = ('reading.content_zh', 'reading.question', 'reading.answer',
         'grammar.hanzi', 'dialogue.hanzi', 'vocab.example.hanzi')


def require(ok):
    if not ok:
        raise ValueError('Unsupported reference structure')


def pairs(items):
    out = {}
    for key, value in items:
        require(key not in out)
        out[key] = value
    return out


def rows(value):
    require(isinstance(value, list) and bool(value))
    require(all(isinstance(item, dict) for item in value))
    return value


def audit(data, details=False):
    meta = data['metadata']
    lessons = rows(data['lessons'])
    require(meta['level'] == '7-9' and meta['total_lessons'] == len(lessons))
    groups = {key: defaultdict(list) for key in
              [skill+'.'+field for skill, fields in FIELDS.items() for field in fields]+list(OTHER)}
    for number, lesson in enumerate(lessons, 1):
        require(type(lesson['lesson_number']) is int and lesson['lesson_number'] == number)
        values = {key: [] for key in groups}
        for item in rows(lesson['exercises']):
            skill = item['skill']
            require(skill in FIELDS)
            for field in FIELDS[skill]:
                values[skill+'.'+field].append(item[field])
        reading = lesson['real_world_reading']
        values['reading.content_zh'] = [reading['content_zh']]
        for question in rows(reading['questions']):
            for field in ('question', 'answer'):
                values['reading.'+field].append(question[field])
        values['grammar.hanzi'] = [e['hanzi'] for point in rows(lesson['grammar_points'])
                                   for e in rows(point['examples'])]
        values['dialogue.hanzi'] = [e['hanzi'] for dialogue in rows(lesson['dialogues'])
                                    for e in rows(dialogue['lines'])]
        values['vocab.example.hanzi'] = [w['example']['hanzi'] for w in rows(lesson['vocabulary'])]
        for field, texts in values.items():
            require(bool(texts))
            for ordinal, value in enumerate(texts, 1):
                require(isinstance(value, str) and bool(value.strip()))
                key = unicodedata.normalize('NFC', value).strip()
                groups[field][key].append([number, ordinal])
    results = {}
    for field, index in groups.items():
        cross = [locs for locs in index.values() if len({loc[0] for loc in locs}) > 1]
        result = {'rows': sum(map(len, index.values())), 'distinct': len(index),
                  'crossLessonGroups': len(cross), 'crossLessonRows': sum(map(len, cross)),
                  'maxCrossGroup': max(map(len, cross), default=0)}
        if details:
            result['locations'] = sorted(cross)
        results[field] = result
    return {'scope': 'EXACT REFERENCE TEXT REUSE ONLY / NOT APPROVED',
            'approved': False, 'officialScopeVerified': False,
            'lessons': len(lessons), 'fields': results}


def main(argv):
    if len(argv) not in (1, 2) or (len(argv) == 2 and argv[1] != '--locations'):
        print('Usage: audit-hsk79-reuse.py PRIVATE_FILE [--locations]', file=sys.stderr)
        return 2
    try:
        path = Path(argv[0])
        require(path.is_file() and not path.is_symlink())
        require(path.stat().st_size == SIZE)
        with path.open('rb') as stream:
            raw = stream.read(SIZE+1)
        require(len(raw) == SIZE and hashlib.sha256(raw).hexdigest() == SHA)
        result = audit(json.loads(raw, object_pairs_hook=pairs), len(argv) == 2)
        require(result['lessons'] == 60)
    except (OSError, ValueError, KeyError, TypeError, AttributeError, RecursionError):
        print('Invalid or changed private reference', file=sys.stderr)
        return 2
    print(json.dumps(result, ensure_ascii=True, sort_keys=True, indent=2))
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
