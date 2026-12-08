#!/usr/bin/env python3
"""Length screening of paired Hanzi/Pinyin in the pinned private mock reference."""
from collections import Counter
import hashlib
import json
from pathlib import Path
import sys
import unicodedata

SIZE = 123919
SHA = '7db783ff0dfead67e84ecbf5e1c25d310092781ae5d81ac787b9e21e53d5b157'
EXPECTED = {'audio': 30, 'essay': 3, 'ordering': 6, 'prompt': 6, 'speaking_sample': 15}


def require(ok):
    if not ok:
        raise ValueError('Unsupported reference structure')


def unique(pairs):
    result = {}
    for key, value in pairs:
        require(key not in result)
        result[key] = value
    return result


def measure(hanzi, pinyin):
    require(isinstance(hanzi, str) and isinstance(pinyin, str) and bool(pinyin.strip()))
    ideographs = sum('CJK UNIFIED IDEOGRAPH' in unicodedata.name(c, '') for c in hanzi)
    vowels = sum(c in 'aeiouv' for c in unicodedata.normalize('NFD', pinyin).lower())
    require(ideographs > 0 and vowels > 0)
    # A length signal, NOT a syllable count or an alignment. Erhua, syllabic
    # nasals, foreign words and transcription conventions can affect it.
    return vowels < ideographs


def audit(data):
    require(data['metadata']['level'] == '7-9')
    exams = data['exams']
    require(isinstance(exams, list) and len(exams) == data['metadata']['total_exams'])
    total, flagged = Counter(), Counter()
    seen = set()
    questions = 0

    def pair(group, hanzi, pinyin):
        total[group] += 1
        if measure(hanzi, pinyin):
            flagged[group] += 1

    for number, exam in enumerate(exams, 1):
        require(type(exam['exam_number']) is int and exam['exam_number'] == number)
        for section in exam['sections']:
            require(('parts' in section) != ('questions' in section))
            for part in section.get('parts', [section]):
                for q in part['questions']:
                    require(isinstance(q['id'], str) and q['id'] not in seen)
                    seen.add(q['id'])
                    questions += 1
                    kind = q['type']
                    if section['section_id'] == 'listening':
                        pair('audio', q['audio_script_zh'], q['audio_script_pinyin'])
                    elif kind == 'academic_essay':
                        pair('essay', q['sample_answer_zh'], q['sample_answer_pinyin'])
                    elif kind == 'sentence_ordering':
                        pair('ordering', q['answer'], q['pinyin'])
                    elif kind == 'qa_speaking' or kind == 'situation_speaking':
                        if kind == 'qa_speaking':
                            pair('prompt', q['prompt_zh'], q['prompt_pinyin'])
                        samples = q['sample_answers']
                        require(isinstance(samples, list) and len(samples) == 1)
                        pair('speaking_sample', samples[0]['hanzi'], samples[0]['pinyin'])
    require(questions == data['metadata']['total_questions'])
    return {'scope': 'LENGTH SCREENING ONLY / NOT APPROVED', 'approved': False,
            'exams': len(exams), 'questions': questions,
            'pairs': {key: {'total': total[key], 'vowelsBelowIdeographs': flagged[key]}
                      for key in sorted(total)}}


def main(argv):
    if len(argv) != 1:
        print('Usage: audit-hsk79-mock-pinyin.py PRIVATE_FILE', file=sys.stderr)
        return 2
    try:
        path = Path(argv[0])
        require(path.is_file() and not path.is_symlink() and path.stat().st_size == SIZE)
        with path.open('rb') as stream:
            raw = stream.read(SIZE+1)
        require(len(raw) == SIZE and hashlib.sha256(raw).hexdigest() == SHA)
        result = audit(json.loads(raw, object_pairs_hook=unique))
        require(result['exams'] == 3 and result['questions'] == 90)
        require({key: value['total'] for key, value in result['pairs'].items()} == EXPECTED)
    except (OSError, ValueError, KeyError, TypeError, AttributeError, RecursionError):
        print('Invalid or changed private reference', file=sys.stderr)
        return 2
    print(json.dumps(result, ensure_ascii=True, sort_keys=True, indent=2))
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
