#!/usr/bin/env python3
"""Offline intake of complete-level lesson references, not a catalog importer."""
import argparse
from collections import Counter, defaultdict
import hashlib
import json
from pathlib import Path
import re
import sys
import unicodedata

LIMIT = 16 * 1024 * 1024
MAX_ROWS = 20000
LEVELS = {'1', '2', '3', '4', '5', '6', '7-9'}
EXERCISE_SKILLS = ('listening', 'reading', 'writing', 'speaking')
OPTION_LABELS = set('ABCDEF')
PINYIN_FIELDS = ('title', 'example', 'dialogue', 'grammar_example', 'audio_script',
                 'roleplay_sample')
PINYIN_OUTCOMES = ('checked_no_shortfall', 'checked_shortfall', 'skipped_hanzi',
                   'skipped_pinyin', 'invalid_pair')


def require(ok):
    if not ok:
        raise ValueError('Invalid or unsupported input')


def unique(pairs):
    result = {}
    for key, value in pairs:
        require(key not in result)
        result[key] = value
    return result


def parse(raw):
    require(isinstance(raw, bytes) and 0 < len(raw) <= LIMIT)
    def reject_constant(_):
        require(False)
    return obj(json.loads(raw, object_pairs_hook=unique, parse_constant=reject_constant))


def obj(value):
    require(isinstance(value, dict))
    return value


def rows(value, maximum=MAX_ROWS):
    require(isinstance(value, list) and 0 < len(value) <= maximum)
    return value


def number(value, low=1, high=MAX_ROWS):
    require(type(value) is int and low <= value <= high)
    return value


def word(value):
    require(isinstance(value, str) and bool(value.strip()) and len(value) <= 10000)
    return value


def nfc(value):
    return unicodedata.normalize('NFC', value)


def reading(value):
    # Same limited typography normalization as audit-hsk-reference.py.
    return ''.join(nfc(value).replace('\u2019', "'").replace('\u2018', "'").split())


def exclude_matched_hsk_literal(hanzi, pinyin):
    """Exclude only equally repeated, bounded, literal uppercase HSK tokens.

    This is not transliteration or alignment of arbitrary mixed-script text.
    Preserve all other characters, and do not join neighboring vowel groups.
    """
    def boundary(c, allow_han):
        return (c.isspace() or unicodedata.category(c).startswith('P')
                or (allow_han and ('\u3400' <= c <= '\u4dbf'
                                   or '\u4e00' <= c <= '\u9fff')))

    def positions(text, allow_han):
        return [m.start() for m in re.finditer('HSK', text)
                if (m.start() == 0 or boundary(text[m.start() - 1], allow_han))
                and (m.end() == len(text) or boundary(text[m.end()], allow_han))]

    zh_positions = positions(hanzi, True)
    py_positions = positions(pinyin, False)
    # Reject unbounded occurrences too, rather than partially removing a token.
    if (not zh_positions or len(zh_positions) != len(py_positions)
            or len(zh_positions) != hanzi.count('HSK')
            or len(py_positions) != pinyin.count('HSK')):
        return hanzi, pinyin, False
    return hanzi.replace('HSK', ' '), pinyin.replace('HSK', ' '), True


def check_reading_coverage(hanzi, pinyin, loc, flag, coverage):
    """Conservative lower-bound check for Hanzi and alphabetic Pinyin."""
    hanzi, pinyin, adjusted = exclude_matched_hsk_literal(hanzi, pinyin)
    # Count written Han characters, ignoring punctuation and spaces only.
    # Other mixed scripts, digits, symbols and nonstandard transcriptions are skipped.
    chars = [c for c in hanzi if not c.isspace()
             and not unicodedata.category(c).startswith('P')]
    if not chars or any(not ('\u3400' <= c <= '\u4dbf' or '\u4e00' <= c <= '\u9fff')
                        for c in chars):
        coverage[loc['field']]['skipped_hanzi'] += 1
        return
    # Every written vowel nucleus contributes at most its number of vowel
    # letters to the upper bound on ordinary Pinyin syllables. Syllabic m/n/ng
    # and erhua need separate human review; skip rather than guess.
    plain = ''.join(c for c in unicodedata.normalize('NFD', pinyin.lower())
                    if unicodedata.category(c) != 'Mn')
    if not re.fullmatch(r"[a-z\s'’‘\-，。！？、,.!?;；:：]+", plain):
        coverage[loc['field']]['skipped_pinyin'] += 1
        return
    tokens = re.findall(r'[a-z]+', plain)
    if not tokens or any(not re.search(r'[aeiou]', t) for t in tokens):
        coverage[loc['field']]['skipped_pinyin'] += 1
        return
    # Standalone 儿 may be represented as a suffix r without an extra vowel.
    # Exclude 儿 from this lower-bound heuristic, not from actual Hanzi counts.
    minimum = sum(c != '儿' for c in chars)
    if adjusted:
        coverage[loc['field']]['hsk_literal_checked'] += 1
    upper = sum(c in 'aeiou' for c in plain)
    if upper < minimum:
        coverage[loc['field']]['checked_shortfall'] += 1
        flag('pinyin-coverage-shortfall', 'review', **loc,
             minimum_syllables=minimum, vowel_upper_bound=upper)
    else:
        # Standard alphabetic Pinyin uses a consonant/y/w onset or an
        # apostrophe/word boundary before an otherwise ambiguous a/o/e
        # syllable. Adjacent vowels usually belong to one syllable.
        # This is a stricter editorial signal, not a syllable parser:
        # missing separators and syllabic consonants can yield false positives.
        # Do not override the original, looser vowel-letter finding.
        groups = len(re.findall(r'[aeiou]+', plain))
        if groups < minimum:
            coverage[loc['field']]['checked_shortfall'] += 1
            flag('pinyin-vowel-group-shortfall', 'review', **loc,
                 minimum_syllables=minimum, vowel_groups=groups)
        else:
            coverage[loc['field']]['checked_no_shortfall'] += 1


def check_reading_pair(item, zh_key, pinyin_key, loc, flag, coverage):
    """Validate an observed text/reading pair without exposing source text."""
    zh, pinyin = item.get(zh_key), item.get(pinyin_key)
    if any(not isinstance(v, str) or not v.strip() or len(v) > 10000
           for v in (zh, pinyin)):
        coverage[loc['field']]['invalid_pair'] += 1
        flag('invalid-pinyin-pair-shape', **loc)
        return
    check_reading_coverage(zh, pinyin, loc, flag, coverage)


def check_dialogue_readings(item, loc, flag, coverage):
    # Other dialogue formats remain outside this check.
    if 'lines' not in item:
        return
    lines = item['lines']
    if not isinstance(lines, list) or not 1 <= len(lines) <= 500:
        flag('invalid-dialogue-lines-shape', **loc)
        return
    for ordinal, line in enumerate(lines, 1):
        line_loc = {**loc, 'line': ordinal, 'field': 'dialogue'}
        if not isinstance(line, dict):
            flag('invalid-dialogue-line-shape', **line_loc)
            continue
        check_reading_pair(line, 'hanzi', 'pinyin', line_loc, flag, coverage)


def check_grammar_examples(item, loc, flag, coverage):
    """Inspect examples in the observed grammar format, not grammar correctness."""
    if 'examples' not in item:
        return
    examples = item['examples']
    if not isinstance(examples, list) or not 1 <= len(examples) <= 500:
        flag('invalid-grammar-examples-shape', **loc)
        return
    seen = set()
    for ordinal, example in enumerate(examples, 1):
        eloc = {**loc, 'example': ordinal, 'field': 'grammar_example'}
        if not isinstance(example, dict):
            flag('invalid-grammar-example-shape', **eloc)
            continue
        check_reading_pair(example, 'hanzi', 'pinyin', eloc, flag, coverage)
        meaning = example.get('meaning_vi')
        if not isinstance(meaning, str) or not meaning.strip() or len(meaning) > 10000:
            flag('invalid-grammar-example-meaning', **eloc)
        hanzi = example.get('hanzi')
        if isinstance(hanzi, str) and hanzi.strip() and len(hanzi) <= 10000:
            # Exact duplicate after NFC and outer whitespace normalization.
            # Repetition across different grammar points may be intentional.
            key = nfc(hanzi).strip()
            if key in seen:
                flag('repeated-grammar-example', 'review', **eloc)
            seen.add(key)


def check_reading_passage(lesson, loc, flag):
    """Validate the observed reading passage and open answer format, not answers."""
    if 'real_world_reading' not in lesson:
        return
    passage = lesson['real_world_reading']
    rloc = {**loc, 'group': 'real_world_reading'}
    if not isinstance(passage, dict):
        flag('invalid-reading-passage-shape', **rloc)
        return
    for field in ('type', 'title', 'content_zh'):
        value = passage.get(field)
        if not isinstance(value, str) or not value.strip() or len(value) > 10000:
            flag('invalid-reading-passage-field', **rloc, field=field)
    questions = passage.get('questions')
    if not isinstance(questions, list) or not 1 <= len(questions) <= 500:
        flag('invalid-reading-questions-shape', **rloc)
        return
    seen = {}
    for ordinal, item in enumerate(questions, 1):
        qloc = {**rloc, 'item': ordinal}
        if not isinstance(item, dict):
            flag('invalid-reading-question-shape', **qloc)
            continue
        question, answer = item.get('question'), item.get('answer')
        valid_question = isinstance(question, str) and bool(question.strip()) and len(question) <= 10000
        valid_answer = isinstance(answer, str) and bool(answer.strip()) and len(answer) <= 10000
        if not valid_question:
            flag('invalid-reading-question-text', **qloc)
        if not valid_answer:
            flag('invalid-reading-answer-text', **qloc)
        if valid_question and valid_answer:
            # Open questions may have multiple acceptable answers.
            # Never treat a reference answer as an exact-match grading key.
            key = nfc(question).strip()
            normalized_answer = nfc(answer).strip()
            if key in seen:
                flag('repeated-reading-question', 'review', **qloc)
                if normalized_answer not in seen[key]:
                    flag('different-repeated-reading-answer', 'review', **qloc)
            seen.setdefault(key, set()).add(normalized_answer)



def check_reused_assessment_material(lesson, loc, flag):
    """Flag exact same-lesson reuse for editorial review, never grade it."""
    def text_key(value):
        if isinstance(value, str) and value.strip() and len(value) <= 10000:
            return nfc(value).strip()
        return None

    grammar = {}
    for gi, point in enumerate(lesson['grammar_points'], 1):
        examples = point.get('examples')
        if not isinstance(examples, list) or not 1 <= len(examples) <= 500:
            continue
        for ei, example in enumerate(examples, 1):
            if isinstance(example, dict):
                key = text_key(example.get('hanzi'))
                if key is not None:
                    grammar.setdefault(key, (gi, ei))

    listening = {}
    for ii, item in enumerate(lesson['exercises'], 1):
        if item.get('skill') != 'listening':
            continue
        key = text_key(item.get('audio_script_zh'))
        if key is None:
            continue
        listening.setdefault(key, ii)
        if key in grammar:
            gi, ei = grammar[key]
            flag('listening-reuses-grammar-example', 'review', **loc,
                 group='exercises', item=ii, grammar_item=gi, example=ei)

    for ii, item in enumerate(lesson['exercises'], 1):
        if item.get('skill') != 'translation' or item.get('type') != 'vi_to_zh_translation':
            continue
        key = text_key(item.get('sample_answer_zh'))
        if key is not None and key in listening:
            flag('translation-reuses-listening-script', 'review', **loc,
                 group='exercises', item=ii, listening_item=listening[key])


def fields(row):
    require(isinstance(row.get('pos'), list) and len(row['pos']) <= 32)
    pos = tuple(word(p) for p in row['pos'])
    level = row.get('level')
    require(isinstance(level, str) and level in LEVELS)
    return word(row.get('hanzi')), word(row.get('pinyin')), word(row.get('meaning_vi')), pos, level


def id_range(value):
    require(isinstance(value, list) and len(value) == 2)
    lo, hi = map(number, value)
    require(lo <= hi)
    return lo, hi


def reference_index(raw):
    ref = parse(raw)
    meta = obj(ref.get('meta'))
    by_id, counts = {}, Counter()
    for entry in rows(ref.get('words')):
        row = obj(entry)
        rid = number(row.get('id'))
        require(rid not in by_id)
        by_id[rid] = fields(row)
        counts[by_id[rid][-1]] += 1
    declared = obj(meta.get('count_by_level'))
    require(all(k in LEVELS and type(v) is int and v > 0 for k, v in declared.items()))
    require(number(meta.get('count')) == len(by_id)
            and declared == dict(counts)
            and id_range(meta.get('id_range')) == (min(by_id), max(by_id)))
    return by_id


def module_partition(meta, expected_lessons):
    """Validate the source's editorial partition, not official level boundaries."""
    modules = rows(meta.get('modules'), 3)
    require(len(modules) == 3)
    assignment, expected = {}, []
    first = 1
    for ordinal, entry in enumerate(modules, 1):
        module = obj(entry)
        require(module.get('module') == 'HSK ' + str(ordinal + 6))
        interval = word(module.get('lessons'))
        match = re.fullmatch(r'([1-9][0-9]{0,2})[\u2013-]([1-9][0-9]{0,2})', interval)
        require(match is not None)
        lo, hi = map(int, match.groups())
        require(lo == first and lo <= hi <= expected_lessons <= 200)
        assignment.update({i: ordinal for i in range(lo, hi + 1)})
        expected.append(number(module.get('new_words')))
        first = hi + 1
    require(first == expected_lessons + 1)
    return assignment, expected


def check_beginner_exercise(item, skill, kind, loc, flag, offered, used, level, coverage):
    """Check observed HSK1/2/3 exercise shapes, not linguistic validity or grading."""
    if skill not in EXERCISE_SKILLS:
        flag('unsupported-exercise-skill', **loc)
        return
    if kind == 'true_false':
        return  # Boolean keys are checked by the shared path.
    if kind == 'mcq':
        options = item.get('options')
        if (not isinstance(options, dict) or not 2 <= len(options) <= 6
                or not set(options) <= OPTION_LABELS
                or any(not isinstance(v, str) or not v.strip() for v in options.values())):
            flag('invalid-exercise-options', **loc)
            return
        if len({nfc(v).strip() for v in options.values()}) != len(options):
            flag('duplicate-exercise-option-text', **loc)
        answer = item.get('answer')
        if not isinstance(answer, str) or answer not in options:
            flag('invalid-exercise-mcq-key', **loc)
            return
        offered[skill].update(options.keys())
        used[skill][answer] += 1
    elif kind == 'fill_in':
        # Only the explicitly observed Vietnamese word-bank convention.
        # Other prompt conventions need review rather than guessed parsing.
        flag('fill-in-manual-review', 'review', **loc)
        prompt = item.get('prompt')
        answer = item.get('answer')
        if not isinstance(prompt, str) or not prompt.strip() or not isinstance(answer, str) or not answer.strip():
            flag('invalid-fill-in-key-shape', **loc)
            return
        prefix = {'1': r'Điền từ thích hợp',
                  '2': r'(?:Điền từ|Điền động từ đúng|Điền lượng từ đúng|Điền bổ ngữ kết quả)',
                  '3': r'Điền từ'}[level]
        match = re.fullmatch(r'\s*' + prefix + r'\s*\(([^()\n\r]+)\)\s*:\s*(.+)',
                             nfc(prompt), re.DOTALL)
        if match is None:
            flag('fill-in-bank-shape-unchecked', 'review', **loc)
            return
        bank = [v.strip() for v in match[1].split('/')]
        parts = [v.strip() for v in nfc(answer).split('/')]
        blanks = len(re.findall(r'_{3,}', match[2]))
        if not all(bank) or not all(parts) or not blanks:
            flag('invalid-fill-in-key-shape', **loc)
            return
        if len(parts) != blanks:
            flag('fill-in-key-count-mismatch', **loc)
        if any(part not in bank for part in parts):
            flag('fill-in-key-outside-bank', **loc)
    elif kind == 'short_answer' and level in ('2', '3'):
        # The source calls a model answer "answer"; it is not an exact key.
        flag('open-exercise-manual-review', 'review', **loc)
        if skill != 'writing':
            flag('open-exercise-skill-mismatch', **loc)
        for field in ('prompt', 'answer'):
            value = item.get(field)
            if not isinstance(value, str) or not value.strip() or len(value) > 10000:
                flag('invalid-open-exercise-text', **loc, field=field)
    elif kind == 'roleplay':
        flag('open-exercise-manual-review', 'review', **loc)
        if level in ('2', '3'):
            prompt = item.get('prompt')
            if not isinstance(prompt, str) or not prompt.strip() or len(prompt) > 10000:
                flag('invalid-open-exercise-text', **loc, field='prompt')
        if skill != 'speaking':
            flag('open-exercise-skill-mismatch', **loc)
        if 'answer' in item:
            flag('open-exercise-has-fixed-key', **loc)
        zh, pinyin = item.get('sample_answer_zh'), item.get('sample_answer_pinyin')
        if any(not isinstance(v, str) or not v.strip() or len(v) > 10000
               for v in (zh, pinyin)):
            coverage['roleplay_sample']['invalid_pair'] += 1
            flag('missing-open-exercise-sample', **loc)
        else:
            check_reading_coverage(zh, pinyin, {**loc, 'field': 'roleplay_sample'},
                                   flag, coverage)
    else:
        flag('exercise-type-unchecked', 'review', **loc)


def check_hsk4_exercise(item, skill, kind, loc, flag):
    """Check observed HSK4 reference shapes and explicit sample length only."""
    if skill not in EXERCISE_SKILLS:
        flag('unsupported-exercise-skill', **loc)
        return
    if kind == 'true_false':
        return  # Shared Boolean check and listening distribution check.
    if kind not in ('comprehension', 'short_paragraph'):
        flag('exercise-type-unchecked', 'review', **loc)
        return
    flag('open-exercise-manual-review', 'review', **loc)
    expected_skill = 'reading' if kind == 'comprehension' else 'writing'
    if skill != expected_skill:
        flag('open-exercise-skill-mismatch', **loc)
    sample_field = 'answer' if kind == 'comprehension' else 'sample_answer_zh'
    prompt, sample = item.get('prompt'), item.get(sample_field)
    invalid = False
    for field, value in (('prompt', prompt), (sample_field, sample)):
        if not isinstance(value, str) or not value.strip() or len(value) > 10000:
            flag('invalid-open-exercise-text', **loc, field=field)
            invalid = True
    if invalid or kind != 'short_paragraph':
        return
    prompt = nfc(prompt)
    match = re.match(
        r'\s*Viết\s+(?:đoạn ngắn\s+)?([1-9][0-9]?)(?:\s*[-–—]\s*([1-9][0-9]?))?\s*câu\b',
        prompt)
    if match is None:
        match = re.match(
            r'\s*Tổng ôn HSK 4:\s*Viết 1 đoạn văn ngắn\s*\(([1-9][0-9]?)\s*[-–—]\s*([1-9][0-9]?)\s*câu\)',
            prompt)
    if match is None:
        flag('writing-sample-length-unchecked', 'review', **loc)
        return
    minimum = int(match[1])
    maximum = int(match[2] or match[1])
    if maximum < minimum:
        flag('writing-sample-length-unchecked', 'review', **loc)
        return
    # Count nonempty segments separated by sentence-ending punctuation,
    # not linguistic sentences; quotes, abbreviations and omitted punctuation
    # may affect the result. Never reject an otherwise valid open answer.
    segments = sum(bool(part.strip()) for part in re.split(r'[。！？!?]+', nfc(sample)))
    if not minimum <= segments <= maximum:
        flag('writing-sample-length-review', 'review', **loc,
             minimum=minimum, maximum=maximum, observed_segments=segments)


def check_hsk5_exercise(item, skill, kind, loc, flag):
    """Limit HSK5 shape checks to the three observed exercise types."""
    if kind in ('true_false', 'comprehension'):
        check_hsk4_exercise(item, skill, kind, loc, flag)
    elif kind == 'essay_80_chars':
        if skill != 'writing':
            flag('advanced-writing-skill-mismatch', **loc)
        check_advanced_writing(item, loc, flag, '5')
        # "Khoảng 80 chữ" is approximate; no arbitrary hard length threshold.
    elif skill not in EXERCISE_SKILLS:
        flag('unsupported-exercise-skill', **loc)
    else:
        flag('exercise-type-unchecked', 'review', **loc)


def check_advanced_writing(item, loc, flag, level):
    """Check observed HSK5/6/7-9 prompt banks; never grade writing."""
    flag('advanced-writing-manual-review', 'review', **loc)
    prompt, sample = item.get('prompt'), item.get('sample_answer_zh')
    if (not isinstance(prompt, str) or not prompt.strip()
            or not isinstance(sample, str) or not sample.strip()
            or len(prompt) > 10000 or len(sample) > 10000):
        flag('invalid-advanced-writing-sample-shape', **loc)
        return
    # Exact observed convention, not a general Vietnamese prompt parser.
    if level == '5':
        matches = list(re.finditer(
            r'sử dụng ít nhất ([1-9][0-9]?) trong ([1-9][0-9]?) từ sau:\s*([^\r\n]+?)\s+và cấu trúc\b',
            nfc(prompt)))
    else:
        matches = list(re.finditer(
            r'(?:vận dụng|lồng ghép) ít nhất ([1-9][0-9]?) từ trong nhóm:\s*([^\r\n]+?)\s+và cấu trúc\b',
            nfc(prompt)))
    if len(matches) != 1:
        flag('advanced-writing-bank-unchecked', 'review', **loc)
        return
    minimum = int(matches[0][1])
    declared = int(matches[0][2]) if level == '5' else None
    bank = [part.strip() for part in matches[0][3 if level == '5' else 2].split(',')]
    if (not 1 <= len(bank) <= 30 or minimum > len(bank) or len(set(bank)) != len(bank)
            or (declared is not None and declared != len(bank))
            or any(not re.fullmatch(r'[\u3400-\u4dbf\u4e00-\u9fff]+', term) for term in bank)):
        flag('advanced-writing-bank-unchecked', 'review', **loc)
        return
    # Count distinct listed contiguous strings, not occurrences, segmentation,
    # lexical correctness, separable forms or semantic equivalence.
    normalized_sample = nfc(sample)
    matched = sum(term in normalized_sample for term in bank)
    if matched < minimum:
        flag('advanced-writing-sample-bank-shortfall', 'review', **loc,
             required=minimum, matched=matched, bank_size=len(bank))


def audit(lesson_bytes, reference_bytes):
    data = parse(lesson_bytes)
    index = reference_index(reference_bytes)
    meta = obj(data.get('metadata'))
    raw_level = meta.get('level')
    level = '7-9' if raw_level == '7-9' else str(number(raw_level, 1, 6))
    lessons = rows(data.get('lessons'), 200)
    expected_lessons = number(meta.get('total_lessons'))
    aliases = [number(meta[k]) for k in ('total_vocabulary', 'total_new_vocabulary') if k in meta]
    require(bool(aliases) and len(set(aliases)) == 1)
    expected_words = aliases[0]
    grouped = level == '7-9'
    assignment, module_expected = module_partition(meta, expected_lessons) if grouped else ({}, [])
    module_ids = [set() for _ in module_expected]
    module_rows = Counter()
    first_module = {}
    per_lesson = number(meta.get('words_per_lesson'), 1, 500) if grouped else None
    lo, hi = id_range(meta.get('vocab_id_range'))
    declared_ids = set(range(lo, hi + 1))
    reference_ids = {rid for rid, field in index.items() if field[-1] == level}
    require(bool(reference_ids))
    expected = {k: number(meta.get('total_' + k), 0)
                for k in ('dialogues', 'grammar_points', 'exercises')}
    findings, summaries = [], []
    pinyin_coverage = {field: {outcome: 0 for outcome in (*PINYIN_OUTCOMES, 'hsk_literal_checked')}
                       for field in PINYIN_FIELDS}
    seen, slugs = set(), set()
    item_ids = set()
    totals = Counter()
    listening_keys = []
    offered_options, used_options = defaultdict(Counter), defaultdict(Counter)
    duplicate_words = 0

    def flag(code, severity='blocking', **where):
        # Fixed codes and numeric source ordinals only. Never expose any source
        # ID, content, template, answer, filename, or vocabulary list.
        findings.append({'code': code, 'severity': severity, **where})

    if len(lessons) != expected_lessons:
        flag('lesson-count-mismatch')
    if grouped and (sum(module_expected) != expected_words
                    or per_lesson * expected_lessons != expected_words):
        flag('module-metadata-count-mismatch')
    if len(declared_ids) != expected_words or declared_ids != reference_ids:
        flag('declared-scope-mismatch')
    for li, entry in enumerate(lessons, 1):
        lesson = obj(entry)
        loc = {'lesson': li}
        module_number = assignment.get(li)
        if grouped and (module_number is None or lesson.get('sub_level') != 'HSK ' + str(module_number + 6)):
            flag('lesson-module-mismatch', **loc)
        if number(lesson.get('lesson_number')) != li:
            flag('lesson-order-mismatch', **loc)
        slug = word(lesson.get('slug'))
        if slug in slugs:
            flag('duplicate-lesson-slug', **loc)
        slugs.add(slug)
        for name in ('title_zh', 'title_pinyin', 'title_vi'):
            word(lesson.get(name))
        check_reading_coverage(lesson['title_zh'], lesson['title_pinyin'],
                               {**loc, 'field': 'title'}, flag, pinyin_coverage)
        words = rows(lesson.get('vocabulary'), 500)
        totals['vocabulary_rows'] += len(words)
        if grouped and len(words) != per_lesson:
            flag('lesson-vocabulary-count-mismatch', **loc)
        if module_number is not None:
            module_rows[module_number] += len(words)
        require(totals['vocabulary_rows'] <= MAX_ROWS)
        templates = defaultdict(list)
        for wi, entry in enumerate(words, 1):
            row = obj(entry)
            wloc = {**loc, 'word': wi}
            rid = number(row.get('word_id'))
            hanzi, pinyin, meaning, pos, row_level = fields(row)
            if rid in seen:
                duplicate_words += 1
                flag('repeated-word-id', 'review', **wloc)
            seen.add(rid)
            if grouped and (module_number is None or row.get('sub_level') != 'HSK ' + str(module_number + 6)):
                flag('word-module-mismatch', **wloc)
            if module_number is not None:
                module_ids[module_number - 1].add(rid)
                if rid in first_module and first_module[rid] != module_number:
                    flag('cross-module-word-id', **wloc)
                first_module.setdefault(rid, module_number)
            if rid not in reference_ids or rid not in declared_ids or row_level != level:
                flag('word-outside-declared-level', **wloc)
            ref = index.get(rid)
            if ref is None:
                flag('unknown-reference-id', **wloc)
            else:
                if nfc(hanzi) != nfc(ref[0]):
                    flag('hanzi-id-mismatch', **wloc)
                if reading(pinyin) != reading(ref[1]):
                    flag('pinyin-reference-difference', 'review', **wloc)
                if nfc(meaning).strip() != nfc(ref[2]).strip() or set(pos) != set(ref[3]):
                    flag('meaning-or-pos-reference-difference', 'review', **wloc)
            example = obj(row.get('example'))
            sentence = nfc(word(example.get('hanzi')))
            word(example.get('pinyin'))
            word(example.get('meaning_vi'))
            check_reading_coverage(sentence, example['pinyin'],
                                   {**wloc, 'field': 'example'}, flag, pinyin_coverage)
            target = nfc(hanzi)
            if target in sentence:
                templates[sentence.replace(target, '\0')].append(wi)
            else:
                # A separable word may be used correctly without a contiguous match.
                flag('example-target-not-contiguous', 'review', **wloc)
        for positions in templates.values():
            if len(positions) >= 5:
                flag('repeated-example-template', 'review', **loc,
                     words=positions)
        check_reading_passage(lesson, loc, flag)
        counts = {'vocabulary': len(words)}
        for kind, key in (('dialogues', 'dialogue_id'),
                          ('grammar_points', 'id'), ('exercises', 'id')):
            values = lesson.get(kind)
            require(isinstance(values, list) and len(values) <= 500)
            totals[kind] += len(values)
            require(totals[kind] <= MAX_ROWS)
            counts[kind] = len(values)
            for ii, value in enumerate(values, 1):
                item = obj(value)
                ident = (kind, word(item.get(key)))
                iloc = {**loc, 'group': kind, 'item': ii}
                if ident in item_ids:
                    flag('duplicate-content-id', **iloc)
                item_ids.add(ident)
                if kind == 'dialogues':
                    check_dialogue_readings(item, iloc, flag, pinyin_coverage)
                if kind == 'grammar_points':
                    check_grammar_examples(item, iloc, flag, pinyin_coverage)
                if kind == 'exercises':
                    skill = word(item.get('skill'))
                    if skill == 'listening' and ('audio_script_zh' in item
                                                 or 'audio_script_pinyin' in item):
                        check_reading_pair(item, 'audio_script_zh', 'audio_script_pinyin',
                                           {**iloc, 'field': 'audio_script'}, flag, pinyin_coverage)
                    exercise_type = word(item.get('type'))
                    if level in ('1', '2', '3'):
                        check_beginner_exercise(item, skill, exercise_type, iloc, flag,
                                                offered_options, used_options, level, pinyin_coverage)
                    elif level == '4':
                        check_hsk4_exercise(item, skill, exercise_type, iloc, flag)
                    elif level == '5':
                        check_hsk5_exercise(item, skill, exercise_type, iloc, flag)
                    if ((level == '6' and exercise_type == 'summary_or_essay')
                            or (level == '7-9' and exercise_type == 'academic_commentary')):
                        if skill != 'writing':
                            flag('advanced-writing-skill-mismatch', **iloc)
                        check_advanced_writing(item, iloc, flag, level)
                    if exercise_type == 'true_false':
                        answer = item.get('answer')
                        if type(answer) is not bool:
                            flag('invalid-boolean-key', **iloc)
                        elif skill == 'listening':
                            listening_keys.append(answer)
        if level in ('4', '5', '6', '7-9'):
            check_reused_assessment_material(lesson, loc, flag)
        summaries.append({'lesson': li, **counts})
    module_summaries = []
    for ordinal, ids in enumerate(module_ids, 1):
        present = len(ids & reference_ids)
        expected_count = module_expected[ordinal - 1]
        if present != expected_count or len(ids) != expected_count:
            flag('module-unique-word-count-mismatch', module=ordinal)
        module_summaries.append({'module': ordinal, 'expected_new_words': expected_count,
                                 'vocabulary_rows': module_rows[ordinal],
                                 'present_reference_ids': present, 'unique_ids': len(ids)})
    missing = reference_ids - seen
    unexpected = seen - reference_ids
    if missing or unexpected:
        flag('reference-coverage-mismatch')
    if len(seen) != expected_words:
        flag('unique-vocabulary-count-mismatch')
    for kind, count in expected.items():
        if totals[kind] != count:
            flag('content-count-mismatch', group=kind)
    if len(listening_keys) >= 5 and len(set(listening_keys)) == 1:
        flag('uniform-listening-boolean-keys', 'review', count=len(listening_keys))
    if level in ('1', '2', '3'):
        for skill in EXERCISE_SKILLS:
            used, offered = used_options[skill], offered_options[skill]
            count = sum(used.values())
            if count >= 5:
                if len(used) == 1:
                    flag('uniform-exercise-mcq-key', 'review', skill=skill, count=count)
                # Count only positions offered at least five times but never used.
                # Do not emit the actual answer labels or distribution.
                unused = sum(n >= 5 and used[key] == 0 for key, n in offered.items())
                if unused:
                    flag('unused-exercise-mcq-positions', 'review', skill=skill,
                         count=count, unused_positions=unused)
    report = {'format': 'pvt-hsk-lesson-intake-v1',
            'scope': 'reference-comparison-only-not-official-hsk',
            'import_status': 'NOT IMPORTED / NOT APPROVED',
            'lesson_sha256': hashlib.sha256(lesson_bytes).hexdigest(),
            'reference_sha256': hashlib.sha256(reference_bytes).hexdigest(),
            'level': level if grouped else int(level), 'lessons': summaries, 'totals': dict(totals),
            'coverage': {'expected_reference_ids': len(reference_ids),
                         'present_reference_ids': len(seen & reference_ids),
                         'unique_ids': len(seen), 'missing_ids': len(missing),
                         'unexpected_ids': len(unexpected), 'repeated_rows': duplicate_words},
            'pinyin_coverage_scope': 'pair-outcomes-only-not-pronunciation-validation',
            'pinyin_coverage': {field: {outcome: counts[outcome] for outcome in PINYIN_OUTCOMES}
                                for field, counts in pinyin_coverage.items()},
            'pinyin_hsk_literal_pairs_checked': {field: counts['hsk_literal_checked']
                                                 for field, counts in pinyin_coverage.items()},
            'findings': findings,
            'summary': dict(sorted(Counter(f['severity'] for f in findings).items()))}
    if level == '1':
        report['exercise_check_scope'] = 'observed-hsk1-reference-shapes-not-grading'
    elif level == '2':
        report['exercise_check_scope'] = 'observed-hsk2-exercise-shapes-not-grading'
    elif level == '3':
        report['exercise_check_scope'] = 'observed-hsk3-exercise-shapes-not-grading'
    elif level == '4':
        report['exercise_check_scope'] = 'observed-hsk4-exercise-shapes-and-sample-length-not-grading'
    elif level == '5':
        report['exercise_check_scope'] = 'observed-hsk5-exercise-shapes-not-grading'
    if level in ('5', '6', '7-9'):
        report['writing_check_scope'] = 'observed-bank-contiguous-strings-not-grading'
    if level in ('4', '5', '6', '7-9'):
        report['assessment_reuse_scope'] = 'exact-same-lesson-nfc-trim-editorial-review'
    if grouped:
        report.update(module_partition_scope='source-editorial-only-not-official-levels',
                      modules=module_summaries)
    return report


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--lessons', required=True, type=Path, help='Private lesson JSON outside repo')
    parser.add_argument('--reference', required=True, type=Path, help='Private vocabulary JSON outside repo')
    args = parser.parse_args(argv)
    try:
        with args.lessons.open('rb') as f:
            lesson_bytes = f.read(LIMIT + 1)
        with args.reference.open('rb') as f:
            reference_bytes = f.read(LIMIT + 1)
        report = audit(lesson_bytes, reference_bytes)
    except (OSError, ValueError, TypeError, UnicodeError, RecursionError):
        print('FAIL: unreadable or unsupported reference structure', file=sys.stderr)
        return 2
    print(json.dumps(report, ensure_ascii=True, sort_keys=True, indent=2))
    return 1 if report['summary'].get('blocking') else 0


if __name__ == '__main__':
    sys.exit(main())
