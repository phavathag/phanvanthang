#!/usr/bin/env python3
"""Structural screening of the pinned private HSK 7-9 reading passages."""
from collections import Counter
import hashlib
import json
from pathlib import Path
import re
import sys
import unicodedata

SIZE = 6066914
SHA = 'd5b6567bcc8f8df29a7b2a37169c41b5615a4894dc91e343cd8b062ad7b93d93'
SOURCE_KEYS = {'source', 'sources', 'source_url', 'url', 'citation'}


def require(ok):
    if not ok:
        raise ValueError('Unsupported reference structure')


def pairs(items):
    result = {}
    for key, value in items:
        require(key not in result)
        result[key] = value
    return result


def text(value):
    require(isinstance(value, str) and bool(value.strip()))
    return unicodedata.normalize('NFC', value).strip()


def has_latin(value):
    return any(c.isalpha() and 'LATIN' in unicodedata.name(c, '') for c in value)


def shape(value):
    # Recognize the observed layout, not general Mandarin discourse structure.
    opening, stop, rest = text(value).partition('\u3002')
    topic = re.findall(r'\u201c([^\u201d]+)\u201d', opening)
    label, colon, body = rest.partition('\uff1a')
    parts = body.rsplit(None, 1)
    require(stop and colon and len(topic) == 1 and len(parts) == 2)
    claim, closing = map(text, parts)
    require(closing.endswith(('\u3002', '\uff01', '\uff1f')))
    return opening.replace('\u201c'+topic[0]+'\u201d', '', 1)+stop, topic[0], text(label), claim, closing


def audit(data):
    lessons = data['lessons']
    require(isinstance(lessons, list) and bool(lessons))
    require(data['metadata']['level'] == '7-9' and data['metadata']['total_lessons'] == len(lessons))
    counts = {key: Counter() for key in ('opening', 'topic', 'label', 'claim', 'closing', 'question', 'answer')}
    latin = {key: [] for key in ('passage', 'topic', 'claim', 'other')}
    absent = 0
    for number, lesson in enumerate(lessons, 1):
        require(type(lesson['lesson_number']) is int and lesson['lesson_number'] == number)
        reading = lesson['real_world_reading']
        passage = text(reading['content_zh'])
        values = shape(passage)
        for key, value in zip(('opening', 'topic', 'label', 'claim', 'closing'), values):
            counts[key][value] += 1
        qs = reading['questions']
        require(isinstance(qs, list) and len(qs) == 1)
        for key in ('question', 'answer'):
            counts[key][text(qs[0][key])] += 1
        if not SOURCE_KEYS.intersection(reading):
            absent += 1
        for key, value in zip(('passage', 'topic', 'claim', 'other'), (passage, values[1], values[3], values[0]+values[2]+values[4])):
            if has_latin(value):
                latin[key].append(number)
    return {'scope': 'REFERENCE READING STRUCTURE ONLY / NOT APPROVED',
            'approved': False, 'officialScopeVerified': False, 'lessons': len(lessons),
            'components': {key: {'distinct': len(counter), 'groupSizes': sorted(counter.values())}
                           for key, counter in counts.items()},
            'latinLetterLessons': latin, 'readingObjectsWithoutExplicitSourceKey': absent}


def main(argv):
    if len(argv) != 1:
        print('Usage: audit-hsk79-reading-shape.py PRIVATE_FILE', file=sys.stderr)
        return 2
    try:
        path = Path(argv[0])
        require(path.is_file() and not path.is_symlink() and path.stat().st_size == SIZE)
        with path.open('rb') as stream:
            raw = stream.read(SIZE+1)
        require(len(raw) == SIZE and hashlib.sha256(raw).hexdigest() == SHA)
        result = audit(json.loads(raw, object_pairs_hook=pairs))
        require(result['lessons'] == 60)
    except (OSError, ValueError, KeyError, TypeError, AttributeError, RecursionError):
        print('Invalid or changed private reference', file=sys.stderr)
        return 2
    print(json.dumps(result, ensure_ascii=True, sort_keys=True, indent=2))
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
