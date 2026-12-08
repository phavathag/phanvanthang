#!/usr/bin/env python3
"""Read-only structural intake of private HSK mock references; never publish the source."""
import argparse
from collections import Counter
from decimal import Decimal, DecimalException
from functools import lru_cache
import hashlib
import json
from pathlib import Path
import re
import sys
import unicodedata

LIMIT = 8 * 1024 * 1024
SKILLS = ('listening', 'reading', 'writing', 'speaking')
# HSK1 private reference shape, not an official exam specification.
LEVEL1_SKILLS = ('listening', 'reading', 'speaking')
OPEN = {'practical_writing', 'essay_80_chars', 'qa_speaking', 'situation_speaking',
        'short_writing', 'short_answer', 'summary_writing', 'essay_150_chars'}
GROUPED_SKILLS = ('listening', 'reading', 'writing', 'translation', 'speaking')
# Only explicit open-response types with a known intended skill.
OPEN_SKILL = {kind: 'writing' for kind in (
    'practical_writing', 'essay_80_chars', 'short_writing', 'summary_writing', 'essay_150_chars')}
OPEN_SKILL.update({'qa_speaking': 'speaking', 'situation_speaking': 'speaking'})
BAND_NAMES = ('HSK_7', 'HSK_8', 'HSK_9')
# Source shape only. Never grade or classify a learner by reference bands.
GROUPED_OPEN = {'academic_essay': ('writing', 'sample_answer_zh'),
                'vi_to_zh_translation': ('translation', 'sample_answer_zh'),
                'zh_to_vi_interpreting': ('translation', 'sample_answer_vi')}
KEYS = set('ABCDEF')
PUNCT = set('，。！？、；：,.!?;:')


def require(ok):
    if not ok:
        raise ValueError('Unsupported or invalid reference structure')


def unique(pairs):
    result = {}
    for key, value in pairs:
        require(key not in result)
        result[key] = value
    return result


def obj(value):
    require(isinstance(value, dict))
    return value


def rows(value, maximum):
    require(isinstance(value, list) and 0 < len(value) <= maximum)
    return value


def integer(value, low=1, high=10000):
    require(type(value) is int and low <= value <= high)
    return value


def half_point_units(value):
    """Accept positive whole/half points, calculate with integer half-units."""
    if type(value) is int:
        return 2 * integer(value)
    require(isinstance(value, Decimal) and value.is_finite()
            and Decimal('0.5') <= value <= Decimal(10000))
    units = int(value * 2)
    require(value == Decimal(units) / 2)
    return units


def display_points(units):
    return units // 2 if units % 2 == 0 else units / 2


def nonempty(value):
    require(isinstance(value, str) and bool(value.strip()))
    return value


def bands(value, total):
    """Read bounded integer bands with optional Vietnamese unit suffix."""
    value = obj(value)
    require(set(value) == set(BAND_NAMES))
    result = []
    for key in BAND_NAMES:
        label = nonempty(value[key])
        match = re.fullmatch(r'\s*([0-9]{1,5})\s*[-\u2013]\s*([0-9]{1,5})(?:\s+\u0111i\u1ec3m)?\s*', label)
        require(match is not None)
        lo, hi = map(int, match.groups())
        require(0 <= lo <= hi <= total)
        result.append((lo, hi))
    return tuple(result)


def valid_partition(intervals, total):
    # Scores below the first band may intentionally remain unclassified.
    return (intervals[-1][1] == total
            and all(a[1] + 1 == b[0] for a, b in zip(intervals, intervals[1:])))


def norm(text):
    # Ignore spacing and common sentence punctuation for token reconstruction,
    # not for meaning, pronunciation, or grading.
    return ''.join(c for c in unicodedata.normalize('NFC', text)
                   if not c.isspace() and c not in PUNCT)


def can_reconstruct(words, answer):
    """Bounded token-instance permutation check; None means not evaluated."""
    if len(words) > 12 or sum(map(len, words)) > 512 or len(answer) > 512:
        return None
    tokens = tuple(norm(w) for w in words)
    target = norm(answer)
    if not all(tokens) or not target or sum(map(len, tokens)) != len(target):
        return False
    full = (1 << len(tokens)) - 1

    @lru_cache(maxsize=None)
    def visit(mask, offset):
        if mask == full:
            return offset == len(target)
        seen = set()
        for i, token in enumerate(tokens):
            if mask & (1 << i) or token in seen:
                continue
            seen.add(token)
            if target.startswith(token, offset) and visit(mask | (1 << i), offset + len(token)):
                return True
        return False

    return visit(0, 0)


def audit(raw):
    require(isinstance(raw, bytes) and 0 < len(raw) <= LIMIT)
    def reject_constant(_):
        require(False)
    data = obj(json.loads(raw, object_pairs_hook=unique, parse_float=Decimal, parse_constant=reject_constant))
    meta = obj(data.get('metadata'))
    raw_level = meta.get('level')
    grouped = raw_level == '7-9'
    level = '7-9' if grouped else integer(raw_level, 1, 9)
    skills = GROUPED_SKILLS if grouped else LEVEL1_SKILLS if level == 1 else SKILLS
    exams = rows(data.get('exams'), 100)
    expected_count = integer(meta.get('total_exams'))
    expected_questions = integer(meta.get('questions_per_exam'))
    expected_total = integer(meta.get('total_questions'))
    scoring = obj(meta.get('scoring'))
    expected_points = {skill: integer(scoring.get(skill)) for skill in skills}
    score_total = integer(scoring.get('total'))
    require(('passing' in scoring) != grouped and ('bands' in scoring) == grouped)
    require(set(scoring) == set(skills) | {'total', 'bands' if grouped else 'passing'})
    pass_score = None if grouped else integer(scoring.get('passing'), 0, score_total)
    declared_bands = bands(scoring.get('bands'), score_total) if grouped else None
    findings, summaries = [], []
    exam_ids, question_ids = set(), set()
    total_questions = 0

    def flag(code, severity='blocking', **loc):
        # Fixed codes and numeric ordinals only: no source text, IDs, paths,
        # options, answer keys or sample responses in the report.
        findings.append({'code': code, 'severity': severity, **loc})

    if grouped and not valid_partition(declared_bands, score_total):
        flag('metadata-band-partition-mismatch')
    if expected_count != len(exams):
        flag('exam-count-mismatch')
    if sum(expected_points.values()) != score_total:
        flag('metadata-score-mismatch')
    for ei, exam in enumerate(exams, 1):
        exam = obj(exam)
        loc = {'exam': ei}
        eid = nonempty(exam.get('exam_id'))
        if eid in exam_ids:
            flag('duplicate-exam-id', **loc)
        exam_ids.add(eid)
        exam_level = exam.get('level') if grouped else integer(exam.get('level'), 1, 9)
        if integer(exam.get('exam_number')) != ei or exam_level != level:
            flag('exam-identity-mismatch', **loc)
        if integer(exam.get('total_score')) != score_total:
            flag('exam-score-metadata-mismatch', **loc)
        require(('passing_score' in exam) != grouped and ('band_thresholds' in exam) == grouped)
        if grouped:
            exam_bands = bands(exam.get('band_thresholds'), score_total)
            if exam_bands != declared_bands or not valid_partition(exam_bands, score_total):
                flag('exam-band-metadata-mismatch', **loc)
        elif integer(exam.get('passing_score'), 0) != pass_score:
            flag('exam-score-metadata-mismatch', **loc)
        duration = integer(exam.get('duration_minutes'))
        section_counts = {}
        minutes = points = open_count = count = 0
        for section in rows(exam.get('sections'), len(skills)):
            section = obj(section)
            skill = section.get('section_id')
            require(isinstance(skill, str) and skill in skills)
            sloc = {**loc, 'section': skill}
            if skill in section_counts:
                flag('duplicate-section', **sloc)
            minutes += integer(section.get('duration_minutes'))
            declared = integer(section.get('max_score'))
            # A section either groups questions in parts or has a direct list.
            require(('parts' in section) != ('questions' in section))
            groups = rows(section['parts'], 100) if 'parts' in section else [section]
            sec_count = sec_points = 0
            for pi, part in enumerate(groups, 1):
                part = obj(part)
                ploc = {**sloc, 'part': pi}
                weight = half_point_units(part.get('points_per_question'))
                questions = rows(part.get('questions'), 500)
                sec_count += len(questions)
                sec_points += len(questions) * weight
                total_questions += len(questions)
                require(total_questions <= 10000)
                keys = []
                for qi, q in enumerate(questions, 1):
                    q = obj(q)
                    qloc = {**ploc, 'question': qi}
                    qid = nonempty(q.get('id'))
                    if qid in question_ids:
                        flag('duplicate-question-id', **qloc)
                    question_ids.add(qid)
                    kind = nonempty(q.get('type'))
                    if skill == 'translation' and kind not in ('vi_to_zh_translation', 'zh_to_vi_interpreting'):
                        flag('unsupported-translation-question-type', **qloc)
                    if kind in GROUPED_OPEN:
                        open_count += 1
                        expected_skill, sample_field = GROUPED_OPEN[kind]
                        if not grouped or skill != expected_skill:
                            flag('open-response-skill-mismatch', **qloc)
                        sample = q.get(sample_field)
                        if not isinstance(sample, str) or not sample.strip():
                            flag('missing-open-response-sample', **qloc)
                        if 'answer' in q:
                            flag('open-response-has-fixed-key', **qloc)
                        flag('open-response-manual-review', 'review', **qloc)
                    elif kind == 'mcq':
                        options = obj(q.get('options'))
                        require(2 <= len(options) <= 6 and set(options) <= KEYS)
                        values = [nonempty(v) for v in options.values()]
                        if len(set(unicodedata.normalize('NFC', v).strip() for v in values)) != len(values):
                            flag('duplicate-option-text', **qloc)
                        answer = q.get('answer')
                        if isinstance(answer, str) and answer in options:
                            keys.append(answer)
                        else:
                            flag('invalid-mcq-key', **qloc)
                    elif kind == 'true_false':
                        if type(q.get('answer')) is not bool:
                            flag('invalid-boolean-key', **qloc)
                    elif kind == 'sentence_ordering':
                        words = [nonempty(w) for w in rows(q.get('words'), 100)]
                        answer = nonempty(q.get('answer'))
                        possible = can_reconstruct(words, answer)
                        if possible is False:
                            flag('ordering-key-not-reconstructible', **qloc)
                        elif possible is None:
                            flag('ordering-check-skipped', 'review', **qloc)
                        if len(set(norm(w) for w in words)) != len(words):
                            flag('repeated-ordering-token', 'review', **qloc)
                    elif kind in OPEN:
                        open_count += 1
                        if kind in OPEN_SKILL:
                            if skill != OPEN_SKILL[kind]:
                                flag('open-response-skill-mismatch', **qloc)
                            if 'answer' in q:
                                flag('open-response-has-fixed-key', **qloc)
                        flag('open-response-manual-review', 'review', **qloc)
                    else:
                        flag('unhandled-question-type', **qloc)
                if len(keys) >= (4 if grouped else 5) and len(set(keys)) == 1:
                    flag('uniform-mcq-key', 'review', **ploc)
            if sec_points != 2 * declared or declared != expected_points[skill]:
                flag('section-score-mismatch', **sloc)
            section_counts[skill] = section_counts.get(skill, 0) + sec_count
            count += sec_count
            points += sec_points
        if set(section_counts) != set(skills):
            flag('missing-section', **loc)
        if count != expected_questions:
            flag('question-count-mismatch', **loc)
        if minutes != duration:
            flag('duration-mismatch', **loc)
        if points != 2 * score_total:
            flag('computed-score-mismatch', **loc)
        summaries.append({'exam': ei, 'counts': section_counts, 'questions': count,
                          'minutes': minutes, 'computed_points': display_points(points),
                          'open_responses': open_count})
    if total_questions != expected_total:
        flag('total-question-count-mismatch')
    summary = dict(sorted(Counter(f['severity'] for f in findings).items()))
    report = {'scope': 'reference-structure-only-not-official-hsk',
            'import_status': 'NOT IMPORTED / NOT APPROVED',
            'sha256': hashlib.sha256(raw).hexdigest(), 'level': level,
            'exams': summaries, 'total_questions': total_questions,
            'findings': findings, 'summary': summary}
    if grouped:
        report['band_scope'] = 'source-metadata-only-not-official-hsk-classification'
    return report


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--reference', required=True, type=Path,
                        help='Private JSON outside the repository')
    args = parser.parse_args(argv)
    try:
        with args.reference.open('rb') as stream:
            raw = stream.read(LIMIT + 1)
        report = audit(raw)
    except (OSError, ValueError, TypeError, UnicodeError, RecursionError, DecimalException):
        print('FAIL: unreadable or unsupported reference structure', file=sys.stderr)
        return 2
    print(json.dumps(report, ensure_ascii=True, sort_keys=True, indent=2))
    return 1 if report['summary'].get('blocking', 0) else 0


if __name__ == '__main__':
    sys.exit(main())
