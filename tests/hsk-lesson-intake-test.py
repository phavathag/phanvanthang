"""Private lesson intake regression tests using only invented fixtures."""
import copy
import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

SCRIPT = Path(__file__).resolve().parents[1] / 'scripts/audit-hsk-lessons.py'
spec = importlib.util.spec_from_file_location('audit_hsk_lessons', SCRIPT)
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)


def fixture():
    ref = {'meta': {'count': 6, 'id_range': [1, 6], 'count_by_level': {'1': 5, '2': 1}},
           'words': [{'id': i, 'hanzi': 'secret-word-' + str(i), 'pinyin': 'p\u012bn',
                      'meaning_vi': 'private-meaning', 'pos': [], 'level': '1' if i < 6 else '2'}
                     for i in range(1, 7)]}
    vocab = []
    for i, row in enumerate(ref['words'][:5]):
        item = copy.deepcopy(row)
        item['word_id'] = item.pop('id')
        item['example'] = {'hanzi': f"context-{i}: {item['hanzi']}",
                           'pinyin': 'private-example', 'meaning_vi': 'private-translation'}
        vocab.append(item)
    lessons = {'metadata': {'level': 1, 'total_lessons': 1, 'total_vocabulary': 5,
                            'vocab_id_range': [1, 5], 'total_dialogues': 1,
                            'total_grammar_points': 1, 'total_exercises': 1},
               'lessons': [{'lesson_number': 1, 'slug': 'private-slug',
                            'title_zh': 'private-title', 'title_pinyin': 'p',
                            'title_vi': 'private-title', 'vocabulary': vocab,
                            'dialogues': [{'dialogue_id': 'private-dialogue'}],
                            'grammar_points': [{'id': 'private-grammar'}],
                            'exercises': [{'id': 'private-exercise', 'skill': 'listening',
                                           'type': 'true_false', 'answer': True}]}]}
    return lessons, ref


def grouped_fixture():
    lessons, ref = fixture()
    meta = lessons['metadata']
    meta.update(level='7-9', total_lessons=3, total_vocabulary=6,
                vocab_id_range=[1, 6], words_per_lesson=2,
                total_dialogues=3, total_grammar_points=3, total_exercises=3,
                modules=[{'module': 'HSK ' + str(i), 'lessons': f'{i - 6}\u2013{i - 6}',
                          'new_words': 2} for i in (7, 8, 9)])
    ref['meta']['count_by_level'] = {'7-9': 6}
    for row in ref['words']:
        row['level'] = '7-9'
    base = lessons['lessons'][0]
    result = []
    for i in range(3):
        lesson = copy.deepcopy(base)
        sub = 'HSK ' + str(i + 7)
        lesson.update(lesson_number=i + 1, slug=f'private-slug-{i}', sub_level=sub,
                      vocabulary=[])
        for row in ref['words'][i * 2:i * 2 + 2]:
            item = copy.deepcopy(row)
            item['word_id'] = item.pop('id')
            item['sub_level'] = sub
            item['example'] = {'hanzi': 'private-context: ' + item['hanzi'],
                               'pinyin': 'private-example', 'meaning_vi': 'private-meaning'}
            lesson['vocabulary'].append(item)
        lesson['dialogues'][0]['dialogue_id'] += str(i)
        lesson['grammar_points'][0]['id'] += str(i)
        lesson['exercises'][0]['id'] += str(i)
        result.append(lesson)
    lessons['lessons'] = result
    return lessons, ref


def encode(obj):
    return json.dumps(obj, ensure_ascii=False).encode('utf-8')


def report(lessons, ref):
    return module.audit(encode(lessons), encode(ref))


def codes(lessons, ref):
    return {f['code'] for f in report(lessons, ref)['findings']}


class TestLessonIntake(unittest.TestCase):
    def test_reading_coverage_only_flags_conservative_shortfalls(self):
        lessons, ref = fixture()
        lesson = lessons['lessons'][0]
        lesson.update(title_zh='甲乙丙丁', title_pinyin='jiǎ yǐ')
        example = lesson['vocabulary'][0]['example']
        example.update(hanzi='甲乙丙丁。', pinyin='jiǎ yǐ')
        result = report(lessons, ref)
        findings = [f for f in result['findings'] if f['code'] == 'pinyin-coverage-shortfall']
        self.assertEqual(len(findings), 2)
        self.assertEqual({f['field'] for f in findings}, {'title', 'example'})
        self.assertTrue(all(f['minimum_syllables'] == 4 and f['vowel_upper_bound'] == 3
                            and f['severity'] == 'review' for f in findings))
        self.assertNotIn('甲', json.dumps(result, ensure_ascii=False))
        lesson.update(title_zh='花儿', title_pinyin='huār')
        example.update(hanzi='甲乙A', pinyin='jiǎ')
        self.assertNotIn('pinyin-coverage-shortfall', codes(lessons, ref))
        lesson.update(title_zh='甲乙丙丁', title_pinyin='jiǎ yǐ bǐng dīng')
        self.assertNotIn('pinyin-coverage-shortfall', codes(lessons, ref))
        lesson.update(title_pinyin='m')
        self.assertNotIn('pinyin-coverage-shortfall', codes(lessons, ref))

    def test_matched_hsk_literal_narrow_exclusion_and_accounting(self):
        lessons, ref = fixture()
        lesson = lessons['lessons'][0]
        lesson.update(title_zh='甲HSK乙丙丁', title_pinyin='jiǎ HSK yǐ')
        result = report(lessons, ref)
        self.assertEqual(result['pinyin_coverage']['title']['checked_shortfall'], 1)
        self.assertEqual(result['pinyin_hsk_literal_pairs_checked']['title'], 1)
        self.assertIn({'code': 'pinyin-coverage-shortfall', 'severity': 'review',
                       'lesson': 1, 'field': 'title', 'minimum_syllables': 4,
                       'vowel_upper_bound': 3}, result['findings'])
        self.assertNotIn('甲', json.dumps(result, ensure_ascii=False))
        self.assertNotIn('private-', json.dumps(result))
        for zh, py in [('甲HSK乙', 'jiǎ HSK yǐ'),
                       ('HSK：甲乙，HSK。', 'HSK: jiǎ yǐ, HSK.'),
                       ('甲HSK乙', 'jiǎ HSK yǐ')]:
            with self.subTest(zh=zh, py=py):
                lesson.update(title_zh=zh, title_pinyin=py)
                result = report(lessons, ref)
                self.assertEqual(result['summary'], {})
                self.assertEqual(result['pinyin_hsk_literal_pairs_checked']['title'], 1)
                self.assertEqual(result['pinyin_coverage']['title']['checked_no_shortfall'], 1)
        for zh, py in [('甲HSK乙', 'jiǎ yǐ'),
                       ('甲HSK乙', 'jiǎ HSK HSK yǐ'),
                       ('甲HSK乙', 'jiǎ hsk yǐ'),
                       ('甲AHSK乙', 'jiǎ AHSK yǐ'),
                       ('甲HSK乙', 'jiǎHSK yǐ'),
                       ('甲HSK乙', 'jiǎ HSKyǐ'),
                       ('甲HSK4乙', 'jiǎ HSK4 yǐ'),
                       ('甲HSK乙A', 'jiǎ HSK yǐ A'),
                       ('HSK', 'HSK')]:
            with self.subTest(zh=zh, py=py):
                lesson.update(title_zh=zh, title_pinyin=py)
                result = report(lessons, ref)
                self.assertEqual(result['summary'], {})
                self.assertEqual(result['pinyin_hsk_literal_pairs_checked']['title'], 0)
                self.assertEqual(result['pinyin_coverage']['title']['skipped_hanzi'], 1)
        lesson.update(title_zh='甲HSK乙', title_pinyin='jiǎ2 HSK yǐ')
        result = report(lessons, ref)
        self.assertEqual(result['pinyin_hsk_literal_pairs_checked']['title'], 0)
        self.assertEqual(result['pinyin_coverage']['title']['skipped_pinyin'], 1)
        self.assertEqual(sum(sum(row.values()) for row in result['pinyin_coverage'].values()), 6)

    def test_dialogue_and_listening_reading_pairs(self):
        lessons, ref = fixture()
        lesson = lessons['lessons'][0]
        lesson['dialogues'][0]['lines'] = [
            {'hanzi': '甲乙丙丁。', 'pinyin': 'jiǎ yǐ'},
            {'hanzi': '花儿', 'pinyin': 'huār'}]
        item = lesson['exercises'][0]
        item.update(audio_script_zh='甲乙丙丁', audio_script_pinyin='jiǎ yǐ')
        result = report(lessons, ref)
        findings = [f for f in result['findings'] if f['code'] == 'pinyin-coverage-shortfall']
        self.assertEqual(len(findings), 2)
        self.assertEqual({f['field'] for f in findings}, {'dialogue', 'audio_script'})
        self.assertEqual(next(f for f in findings if f['field'] == 'dialogue')['line'], 1)
        self.assertEqual(result['summary'], {'review': 2})
        self.assertNotIn('甲', json.dumps(result, ensure_ascii=False))
        lesson['dialogues'][0]['lines'][0]['pinyin'] = 'jiǎ yǐ bǐng dīng'
        item['audio_script_pinyin'] = 'jiǎ yǐ bǐng dīng'
        self.assertEqual(report(lessons, ref)['summary'], {})

    def test_dialogue_and_audio_invalid_pairs_and_optional_shapes(self):
        lessons, ref = fixture()
        lesson = lessons['lessons'][0]
        dialogue = lesson['dialogues'][0]
        item = lesson['exercises'][0]
        dialogue['lines'] = []
        item['audio_script_zh'] = '甲乙'
        result = report(lessons, ref)
        self.assertEqual(result['summary'], {'blocking': 2})
        self.assertEqual({f['code'] for f in result['findings']},
                         {'invalid-dialogue-lines-shape', 'invalid-pinyin-pair-shape'})
        dialogue['lines'] = [None, {'hanzi': '甲', 'pinyin': ' '}]
        item['audio_script_pinyin'] = 1
        result = report(lessons, ref)
        self.assertEqual(result['summary'], {'blocking': 3})
        self.assertIn('invalid-dialogue-line-shape', {f['code'] for f in result['findings']})
        self.assertNotIn('甲', json.dumps(result, ensure_ascii=False))
        del dialogue['lines']
        del item['audio_script_zh']
        del item['audio_script_pinyin']
        self.assertEqual(report(lessons, ref)['summary'], {})

    def test_grammar_examples_coverage_and_duplicates_are_review_only(self):
        lessons, ref = fixture()
        point = lessons['lessons'][0]['grammar_points'][0]
        point['examples'] = [
            {'hanzi': '甲乙丙丁', 'pinyin': 'jiǎ yǐ', 'meaning_vi': 'private-translation'},
            {'hanzi': ' 甲乙丙丁 ', 'pinyin': 'jiǎ yǐ bǐng dīng', 'meaning_vi': 'private-translation'},
            {'hanzi': '花儿', 'pinyin': 'huār', 'meaning_vi': 'private-translation'}]
        result = report(lessons, ref)
        self.assertEqual(result['summary'], {'review': 2})
        self.assertEqual(result['findings'], [
            {'code': 'pinyin-coverage-shortfall', 'severity': 'review', 'lesson': 1,
             'group': 'grammar_points', 'item': 1, 'example': 1, 'field': 'grammar_example',
             'minimum_syllables': 4, 'vowel_upper_bound': 3},
            {'code': 'repeated-grammar-example', 'severity': 'review', 'lesson': 1,
             'group': 'grammar_points', 'item': 1, 'example': 2, 'field': 'grammar_example'}])
        self.assertNotIn('甲', json.dumps(result, ensure_ascii=False))
        self.assertNotIn('private-', json.dumps(result))
        point['examples'][0]['pinyin'] = 'jiǎ yǐ bǐng dīng'
        point['examples'].pop(1)
        second = copy.deepcopy(point)
        second['id'] = 'private-other-grammar'
        lessons['lessons'][0]['grammar_points'].append(second)
        lessons['metadata']['total_grammar_points'] = 2
        self.assertEqual(report(lessons, ref)['summary'], {})

    def test_grammar_examples_invalid_shapes_and_optional_formats(self):
        lessons, ref = fixture()
        point = lessons['lessons'][0]['grammar_points'][0]
        for value in (None, [], {}, [None] * 501):
            with self.subTest(value_type=type(value).__name__):
                point['examples'] = value
                result = report(lessons, ref)
                self.assertEqual(result['summary'], {'blocking': 1})
                self.assertEqual(result['findings'][0]['code'], 'invalid-grammar-examples-shape')
        point['examples'] = [None, {'hanzi': '甲', 'meaning_vi': ' '},
                             {'hanzi': '乙', 'pinyin': 'yǐ', 'meaning_vi': 1}]
        result = report(lessons, ref)
        self.assertEqual(result['summary'], {'blocking': 4})
        self.assertEqual({f['code'] for f in result['findings']},
                         {'invalid-grammar-example-shape', 'invalid-pinyin-pair-shape',
                          'invalid-grammar-example-meaning'})
        self.assertNotIn('甲', json.dumps(result, ensure_ascii=False))
        del point['examples']
        self.assertEqual(report(lessons, ref)['summary'], {})

    def test_reading_passage_open_answers_and_duplicate_questions(self):
        lessons, ref = fixture()
        lesson = lessons['lessons'][0]
        lesson['real_world_reading'] = {
            'type': 'private-type', 'title': 'private-title', 'content_zh': '甲乙',
            'questions': [{'question': 'private-question', 'answer': 'private-answer'}]}
        self.assertEqual(report(lessons, ref)['summary'], {})
        questions = lesson['real_world_reading']['questions']
        questions.extend([
            {'question': ' private-question ', 'answer': 'private-answer'},
            {'question': 'private-question', 'answer': 'private-alternative'},
            {'question': 'private-different-question', 'answer': 'private-answer'}])
        result = report(lessons, ref)
        self.assertEqual(result['summary'], {'review': 3})
        self.assertEqual(result['findings'], [
            {'code': 'repeated-reading-question', 'severity': 'review', 'lesson': 1,
             'group': 'real_world_reading', 'item': 2},
            {'code': 'repeated-reading-question', 'severity': 'review', 'lesson': 1,
             'group': 'real_world_reading', 'item': 3},
            {'code': 'different-repeated-reading-answer', 'severity': 'review', 'lesson': 1,
             'group': 'real_world_reading', 'item': 3}])
        self.assertNotIn('private-', json.dumps(result))
        self.assertNotIn('甲', json.dumps(result, ensure_ascii=False))

    def test_reading_passage_invalid_shapes_and_optional_format(self):
        lessons, ref = fixture()
        lesson = lessons['lessons'][0]
        for passage in (None, [], 'private-passage'):
            lesson['real_world_reading'] = passage
            self.assertEqual(report(lessons, ref)['summary'], {'blocking': 1})
            self.assertIn('invalid-reading-passage-shape', codes(lessons, ref))
        lesson['real_world_reading'] = {
            'type': 'private-type', 'title': 'private-title', 'content_zh': ' ',
            'questions': [None, {'question': ' ', 'answer': 1}]}
        result = report(lessons, ref)
        self.assertEqual(result['summary'], {'blocking': 4})
        self.assertEqual({f['code'] for f in result['findings']},
                         {'invalid-reading-passage-field', 'invalid-reading-question-shape',
                          'invalid-reading-question-text', 'invalid-reading-answer-text'})
        self.assertNotIn('private-', json.dumps(result))
        lesson['real_world_reading']['content_zh'] = '甲'
        for questions in (None, [], {}, [None] * 501):
            lesson['real_world_reading']['questions'] = questions
            self.assertEqual(report(lessons, ref)['summary'], {'blocking': 1})
            self.assertIn('invalid-reading-questions-shape', codes(lessons, ref))
        del lesson['real_world_reading']
        self.assertEqual(report(lessons, ref)['summary'], {})

    def test_pinyin_coverage_reports_checked_skipped_and_invalid_pairs(self):
        lessons, ref = fixture()
        lesson = lessons['lessons'][0]
        lesson.update(title_zh='甲乙丙丁', title_pinyin='jiǎ yǐ')
        lesson['dialogues'][0]['lines'] = [
            {'hanzi': '甲乙', 'pinyin': 'jiǎ yǐ'},
            {'hanzi': '甲乙A', 'pinyin': 'jiǎ yǐ'},
            {'hanzi': '甲乙', 'pinyin': 'jiǎ2 yǐ'},
            {'hanzi': '甲', 'pinyin': ' '},
            None]
        lesson['grammar_points'][0]['examples'] = [
            {'hanzi': '花儿', 'pinyin': 'huār', 'meaning_vi': 'private-translation'}]
        lesson['exercises'][0].update(audio_script_zh='甲乙丙丁',
                                      audio_script_pinyin='jiǎ yǐ')
        result = report(lessons, ref)
        self.assertEqual(result['pinyin_coverage_scope'],
                         'pair-outcomes-only-not-pronunciation-validation')
        counts = result['pinyin_coverage']
        self.assertEqual(set(counts), {'title', 'example', 'dialogue',
                                      'grammar_example', 'audio_script', 'roleplay_sample'})
        self.assertEqual(counts['dialogue'], {
            'checked_no_shortfall': 1, 'checked_shortfall': 0,
            'skipped_hanzi': 1, 'skipped_pinyin': 1, 'invalid_pair': 1})
        self.assertEqual(counts['example']['skipped_hanzi'], 5)
        self.assertEqual(counts['title']['checked_shortfall'], 1)
        self.assertEqual(counts['audio_script']['checked_shortfall'], 1)
        self.assertEqual(counts['grammar_example']['checked_no_shortfall'], 1)
        self.assertEqual(sum(sum(row.values()) for row in counts.values()), 12)
        self.assertEqual(result['summary'], {'review': 2, 'blocking': 2})
        self.assertNotIn('private-', json.dumps(result))
        self.assertNotIn('甲', json.dumps(result, ensure_ascii=False))

    def test_roleplay_sample_pinyin_coverage_and_privacy(self):
        lessons, ref = fixture()
        item = lessons['lessons'][0]['exercises'][0]
        item.pop('answer')
        item.update(skill='speaking', type='roleplay', prompt='private-prompt',
                    sample_answer_zh='甲乙丙丁', sample_answer_pinyin='jiǎ yǐ')
        result = report(lessons, ref)
        self.assertEqual(result['summary'], {'review': 2})
        self.assertIn({'code': 'pinyin-coverage-shortfall', 'severity': 'review',
                       'lesson': 1, 'group': 'exercises', 'item': 1,
                       'field': 'roleplay_sample', 'minimum_syllables': 4,
                       'vowel_upper_bound': 3}, result['findings'])
        self.assertEqual(result['pinyin_coverage']['roleplay_sample']['checked_shortfall'], 1)
        item['sample_answer_pinyin'] = 'jiǎ yǐ bǐng dīng'
        result = report(lessons, ref)
        self.assertEqual(result['summary'], {'review': 1})
        self.assertEqual(result['pinyin_coverage']['roleplay_sample']['checked_no_shortfall'], 1)
        item['sample_answer_pinyin'] = ''
        result = report(lessons, ref)
        self.assertEqual(result['summary'], {'review': 1, 'blocking': 1})
        self.assertEqual(result['pinyin_coverage']['roleplay_sample']['invalid_pair'], 1)
        self.assertIn('missing-open-exercise-sample', {f['code'] for f in result['findings']})
        self.assertNotIn('private-', json.dumps(result))
        self.assertNotIn('甲', json.dumps(result, ensure_ascii=False))

    def test_pinyin_vowel_group_shortfall_is_review_and_not_double_counted(self):
        lessons, ref = fixture()
        lesson = lessons['lessons'][0]
        # Invented text: three Hanzi versus two vowel groups and four vowels.
        lesson.update(title_zh='甲乙丙', title_pinyin='tiān xià')
        result = report(lessons, ref)
        self.assertEqual(result['findings'], [
            {'code': 'pinyin-vowel-group-shortfall', 'severity': 'review',
             'lesson': 1, 'field': 'title', 'minimum_syllables': 3, 'vowel_groups': 2}])
        self.assertEqual(result['pinyin_coverage']['title']['checked_shortfall'], 1)
        self.assertEqual(result['pinyin_coverage']['title']['checked_no_shortfall'], 0)
        lesson.update(title_zh='甲乙丙丁戊', title_pinyin='tiān xià')
        self.assertEqual({f['code'] for f in report(lessons, ref)['findings']},
                         {'pinyin-coverage-shortfall'})
        self.assertEqual(report(lessons, ref)['pinyin_coverage']['title']['checked_shortfall'], 1)
        # Apostrophe, neutral tone, joined syllables and erhua retain their
        # usual spelling; these cases must not introduce the new warning.
        for zh, py in [('西安', "Xī'ān"), ('妈妈', 'māma'),
                       ('出租车', 'chūzūchē'), ('花儿', 'huār'),
                       ('西安', 'Xi’ān'), ('甲乙', 'jiǎ yǐ')]:
            with self.subTest(py=py):
                lesson.update(title_zh=zh, title_pinyin=py)
                self.assertEqual(report(lessons, ref)['summary'], {})
        self.assertNotIn('甲', json.dumps(result, ensure_ascii=False))

    def test_valid_coverage_and_report_privacy(self):
        lessons, ref = fixture()
        result = report(lessons, ref)
        self.assertEqual(result['summary'], {})
        self.assertEqual(result['coverage'], {'expected_reference_ids': 5, 'present_reference_ids': 5,
                         'unique_ids': 5, 'missing_ids': 0, 'unexpected_ids': 0, 'repeated_rows': 0})
        self.assertEqual(result['import_status'], 'NOT IMPORTED / NOT APPROVED')
        self.assertNotIn('secret-word', json.dumps(result))
        self.assertNotIn('private-', json.dumps(result))

    def test_count_aliases_and_declared_scope(self):
        lessons, ref = fixture()
        meta = lessons['metadata']
        meta['total_new_vocabulary'] = meta.pop('total_vocabulary')
        self.assertEqual(report(lessons, ref)['summary'], {})
        meta['vocab_id_range'] = [2, 6]
        self.assertIn('declared-scope-mismatch', codes(lessons, ref))
        meta['total_vocabulary'] = 4
        with self.assertRaises(ValueError):
            report(lessons, ref)

    def test_duplicate_missing_and_unknown_ids(self):
        lessons, ref = fixture()
        words = lessons['lessons'][0]['vocabulary']
        words[1] = copy.deepcopy(words[0])
        words[2]['word_id'] = 17
        result = report(lessons, ref)
        self.assertEqual(result['coverage']['missing_ids'], 2)
        self.assertEqual(result['coverage']['repeated_rows'], 1)
        self.assertTrue({'repeated-word-id', 'unknown-reference-id',
                         'reference-coverage-mismatch', 'unique-vocabulary-count-mismatch'}
                        <= {f['code'] for f in result['findings']})

    def test_id_comparison_preserves_tones_and_meaning_difference(self):
        lessons, ref = fixture()
        words = lessons['lessons'][0]['vocabulary']
        words[0]['pinyin'] = 'p' + 'i\u0304' + 'n'
        self.assertNotIn('pinyin-reference-difference', codes(lessons, ref))
        words[0]['pinyin'] = 'p\u00edn'
        words[1]['hanzi'] = 'other'
        words[2]['meaning_vi'] = 'other'
        self.assertTrue({'pinyin-reference-difference', 'hanzi-id-mismatch',
                         'meaning-or-pos-reference-difference', 'example-target-not-contiguous'}
                        <= codes(lessons, ref))

    def test_templates_and_uniform_listening_are_review_only(self):
        lessons, ref = fixture()
        lesson = lessons['lessons'][0]
        for row in lesson['vocabulary']:
            row['example']['hanzi'] = 'private-template: ' + row['hanzi']
        for i in range(4):
            lesson['exercises'].append({'id': f'private-{i}', 'skill': 'listening',
                                        'type': 'true_false', 'answer': True})
        lessons['metadata']['total_exercises'] = 5
        result = report(lessons, ref)
        self.assertEqual(result['summary'], {'review': 2})
        self.assertEqual(result['findings'][0]['words'], [1, 2, 3, 4, 5])
        self.assertIn('uniform-listening-boolean-keys', codes(lessons, ref))
        lesson['exercises'][0]['answer'] = False
        self.assertNotIn('uniform-listening-boolean-keys', codes(lessons, ref))

    def test_content_counts_and_duplicate_ids(self):
        lessons, ref = fixture()
        lesson = lessons['lessons'][0]
        lesson['dialogues'].append(copy.deepcopy(lesson['dialogues'][0]))
        lesson['exercises'][0]['answer'] = 1
        self.assertTrue({'content-count-mismatch', 'duplicate-content-id',
                         'invalid-boolean-key'} <= codes(lessons, ref))

    def test_grouped_scope_is_editorial_and_counts_unique_words(self):
        lessons, ref = grouped_fixture()
        result = report(lessons, ref)
        self.assertEqual(result['summary'], {})
        self.assertEqual(result['level'], '7-9')
        self.assertEqual(result['module_partition_scope'], 'source-editorial-only-not-official-levels')
        self.assertEqual(result['coverage']['present_reference_ids'], 6)
        self.assertEqual(result['modules'], [
            {'module': i, 'expected_new_words': 2, 'vocabulary_rows': 2,
             'present_reference_ids': 2, 'unique_ids': 2} for i in (1, 2, 3)])
        self.assertNotIn('private-', json.dumps(result))

    def test_grouped_module_mismatch_and_repeated_id(self):
        lessons, ref = grouped_fixture()
        second = lessons['lessons'][1]
        second['sub_level'] = 'HSK 9'
        second['vocabulary'][0] = copy.deepcopy(lessons['lessons'][0]['vocabulary'][0])
        self.assertTrue({'lesson-module-mismatch', 'word-module-mismatch',
                         'cross-module-word-id', 'reference-coverage-mismatch'}
                        <= codes(lessons, ref))
        second['vocabulary'].pop()
        self.assertTrue({'lesson-vocabulary-count-mismatch', 'module-unique-word-count-mismatch'}
                        <= codes(lessons, ref))

    def test_grouped_partition_rejects_overlap_gap_and_metadata_counts(self):
        lessons, ref = grouped_fixture()
        lessons['metadata']['modules'][1]['lessons'] = '1-2'
        with self.assertRaises(ValueError):
            report(lessons, ref)
        lessons, ref = grouped_fixture()
        lessons['metadata']['modules'][1]['lessons'] = '3-3'
        with self.assertRaises(ValueError):
            report(lessons, ref)
        lessons, ref = grouped_fixture()
        lessons['metadata']['modules'][1]['new_words'] = 3
        self.assertTrue({'module-metadata-count-mismatch', 'module-unique-word-count-mismatch'}
                        <= codes(lessons, ref))

    def test_beginner_boolean_unknown_skill_is_blocking_and_private(self):
        lessons, ref = fixture()
        item = lessons['lessons'][0]['exercises'][0]
        item.update(skill='private-unsupported-skill', type='true_false', answer=True)
        result = report(lessons, ref)
        self.assertEqual(result['summary'], {'blocking': 1})
        self.assertIn('unsupported-exercise-skill', {f['code'] for f in result['findings']})
        self.assertNotIn('private-unsupported-skill', json.dumps(result))
        item['skill'] = 'listening'
        self.assertEqual(report(lessons, ref)['summary'], {})
        item['answer'] = 1
        self.assertIn('invalid-boolean-key', codes(lessons, ref))

    def test_beginner_mcq_valid_key_and_duplicate_options(self):
        lessons, ref = fixture()
        item = lessons['lessons'][0]['exercises'][0]
        item.update(type='mcq', options={'A': 'private-a', 'B': 'private-b'}, answer='B')
        self.assertEqual(report(lessons, ref)['summary'], {})
        item['answer'] = 'C'
        self.assertIn('invalid-exercise-mcq-key', codes(lessons, ref))
        item.update(options={'A': 'same', 'B': ' same '}, answer='A')
        self.assertIn('duplicate-exercise-option-text', codes(lessons, ref))
        item['options'] = ['a', 'b']
        self.assertIn('invalid-exercise-options', codes(lessons, ref))
        item['options'] = {'private-secret': 'text', 'B': 'b'}
        result = report(lessons, ref)
        self.assertIn('invalid-exercise-options', {f['code'] for f in result['findings']})
        self.assertNotIn('private-secret', json.dumps(result))

    def test_beginner_mcq_unused_positions_and_uniform_keys(self):
        lessons, ref = fixture()
        items = lessons['lessons'][0]['exercises']
        items[:] = [{'id': f'private-item-{i}', 'skill': 'reading', 'type': 'mcq',
                     'options': {'A': 'one', 'B': 'two', 'C': 'three'},
                     'answer': 'B' if i < 4 else 'C'} for i in range(5)]
        lessons['metadata']['total_exercises'] = 5
        result = report(lessons, ref)
        self.assertEqual(result['exercise_check_scope'], 'observed-hsk1-reference-shapes-not-grading')
        self.assertEqual(result['findings'], [
            {'code': 'unused-exercise-mcq-positions', 'severity': 'review',
             'skill': 'reading', 'count': 5, 'unused_positions': 1}])
        items[-1]['answer'] = 'B'
        self.assertIn('uniform-exercise-mcq-key', codes(lessons, ref))
        items[0]['answer'], items[1]['answer'] = 'A', 'C'
        self.assertNotIn('unused-exercise-mcq-positions', codes(lessons, ref))
        self.assertNotIn('uniform-exercise-mcq-key', codes(lessons, ref))

    def test_hsk2_mcq_checks_scope_shape_and_unused_positions(self):
        lessons, ref = fixture()
        lessons['metadata']['level'] = 2
        for item in ref['words']:
            item['level'] = '2' if item['level'] == '1' else '1'
        ref['meta']['count_by_level'] = {'1': 1, '2': 5}
        for item in lessons['lessons'][0]['vocabulary']:
            item['level'] = '2'
        items = lessons['lessons'][0]['exercises']
        items[:] = [{'id': f'private-item-{i}', 'skill': 'reading', 'type': 'mcq',
                     'options': {'A': 'one', 'B': 'two', 'C': 'three'},
                     'answer': 'B' if i < 4 else 'C'} for i in range(5)]
        items.append({'id': 'private-open', 'skill': 'writing', 'type': 'short_answer',
                      'prompt': 'private-prompt', 'answer': 'private-answer'})
        lessons['metadata']['total_exercises'] = 6
        result = report(lessons, ref)
        self.assertEqual(result['exercise_check_scope'],
                         'observed-hsk2-exercise-shapes-not-grading')
        self.assertEqual(result['findings'], [
            {'code': 'open-exercise-manual-review', 'severity': 'review',
             'lesson': 1, 'group': 'exercises', 'item': 6},
            {'code': 'unused-exercise-mcq-positions', 'severity': 'review',
             'skill': 'reading', 'count': 5, 'unused_positions': 1}])
        items[0]['answer'] = 'D'
        self.assertIn('invalid-exercise-mcq-key', codes(lessons, ref))
        items[0]['options']['A'] = ' two '
        self.assertIn('duplicate-exercise-option-text', codes(lessons, ref))
        items[0]['options'] = ['one', 'two']
        self.assertIn('invalid-exercise-options', codes(lessons, ref))
        self.assertNotIn('private-', json.dumps(report(lessons, ref)))

    def test_hsk2_fill_in_observed_prefixes_and_open_answers(self):
        lessons, ref = fixture()
        lessons['metadata']['level'] = 2
        for item in ref['words']:
            item['level'] = '2' if item['level'] == '1' else '1'
        ref['meta']['count_by_level'] = {'1': 1, '2': 5}
        for item in lessons['lessons'][0]['vocabulary']:
            item['level'] = '2'
        exercise = lessons['lessons'][0]['exercises'][0]
        exercise.update(skill='reading', type='fill_in', answer='甲 / 乙')
        for prefix in ('Điền từ', 'Điền động từ đúng', 'Điền lượng từ đúng',
                       'Điền bổ ngữ kết quả'):
            with self.subTest(prefix=prefix):
                exercise['prompt'] = prefix + ' (甲 / 乙 / 丙): ___ ___'
                self.assertEqual(codes(lessons, ref), {'fill-in-manual-review'})
        exercise['answer'] = '甲 / 丁'
        self.assertIn('fill-in-key-outside-bank', codes(lessons, ref))
        exercise['answer'] = '甲'
        self.assertIn('fill-in-key-count-mismatch', codes(lessons, ref))
        exercise['prompt'] = 'Other convention (甲 / 乙): ___'
        self.assertIn('fill-in-bank-shape-unchecked', codes(lessons, ref))
        exercise.update(skill='writing', type='short_answer', prompt='private-prompt',
                        answer='private-answer')
        self.assertEqual(codes(lessons, ref), {'open-exercise-manual-review'})
        exercise['answer'] = ''
        self.assertIn('invalid-open-exercise-text', codes(lessons, ref))
        exercise['skill'] = 'reading'
        self.assertIn('open-exercise-skill-mismatch', codes(lessons, ref))
        exercise.pop('answer')
        exercise.update(skill='speaking', type='roleplay', sample_answer_zh='你好',
                        sample_answer_pinyin='nǐ hǎo')
        self.assertEqual(codes(lessons, ref), {'open-exercise-manual-review'})
        exercise['answer'] = 'private-fixed-key'
        exercise['prompt'] = ''
        self.assertTrue({'open-exercise-has-fixed-key', 'invalid-open-exercise-text'}
                        <= codes(lessons, ref))
        self.assertNotIn('private-', json.dumps(report(lessons, ref)))

    def test_hsk3_observed_exercise_formats_and_scope(self):
        lessons, ref = fixture()
        lessons['metadata']['level'] = 3
        for row in ref['words']:
            row['level'] = '3' if row['level'] == '1' else '1'
        ref['meta']['count_by_level'] = {'1': 1, '3': 5}
        for row in lessons['lessons'][0]['vocabulary']:
            row['level'] = '3'
        item = lessons['lessons'][0]['exercises'][0]
        item.update(skill='reading', type='fill_in', prompt='Điền từ (甲 / 乙): ___ ___',
                    answer='甲 / 乙')
        result = report(lessons, ref)
        self.assertEqual(result['exercise_check_scope'],
                         'observed-hsk3-exercise-shapes-not-grading')
        self.assertEqual(codes(lessons, ref), {'fill-in-manual-review'})
        item['answer'] = '甲 / 丙'
        self.assertIn('fill-in-key-outside-bank', codes(lessons, ref))
        item['prompt'] = 'Điền lượng từ đúng (甲 / 乙): ___'
        self.assertIn('fill-in-bank-shape-unchecked', codes(lessons, ref))
        item.update(type='mcq', options={'A': 'one', 'B': 'two'}, answer='C')
        self.assertIn('invalid-exercise-mcq-key', codes(lessons, ref))
        item.update(skill='writing', type='short_answer', prompt='private-prompt',
                    answer='private-model')
        self.assertEqual(codes(lessons, ref), {'open-exercise-manual-review'})
        item['answer'] = ''
        self.assertIn('invalid-open-exercise-text', codes(lessons, ref))
        item.pop('answer')
        item.update(skill='speaking', type='roleplay', sample_answer_zh='你好',
                    sample_answer_pinyin='nǐ hǎo')
        self.assertEqual(codes(lessons, ref), {'open-exercise-manual-review'})
        item['sample_answer_pinyin'] = ''
        self.assertIn('missing-open-exercise-sample', codes(lessons, ref))
        item.update(skill='listening', type='true_false', answer=1)
        self.assertEqual(codes(lessons, ref), {'invalid-boolean-key'})
        self.assertNotIn('private-', json.dumps(report(lessons, ref)))

    def test_hsk4_exercise_shapes_and_explicit_sample_length(self):
        lessons, ref = fixture()
        lessons['metadata']['level'] = 4
        for row in ref['words']:
            row['level'] = '4' if row['level'] == '1' else '1'
        ref['meta']['count_by_level'] = {'1': 1, '4': 5}
        for row in lessons['lessons'][0]['vocabulary']:
            row['level'] = '4'
        item = lessons['lessons'][0]['exercises'][0]
        item.pop('answer')
        item.update(skill='writing', type='short_paragraph',
                    prompt='Viết 3–4 câu private-prompt',
                    sample_answer_zh='甲。乙。')
        result = report(lessons, ref)
        self.assertEqual(result['exercise_check_scope'],
                         'observed-hsk4-exercise-shapes-and-sample-length-not-grading')
        self.assertEqual(result['summary'], {'review': 2})
        self.assertIn({'code': 'writing-sample-length-review', 'severity': 'review',
                       'lesson': 1, 'group': 'exercises', 'item': 1,
                       'minimum': 3, 'maximum': 4, 'observed_segments': 2},
                      result['findings'])
        item['sample_answer_zh'] = '甲。乙！丙？'
        self.assertEqual(codes(lessons, ref), {'open-exercise-manual-review'})
        item['prompt'] = 'Viết đoạn ngắn 3-4 câu private-prompt'
        self.assertEqual(codes(lessons, ref), {'open-exercise-manual-review'})
        item['prompt'] = 'Viết 2 câu private-prompt'
        self.assertIn('writing-sample-length-review', codes(lessons, ref))
        item['prompt'] = 'Tổng ôn HSK 4: Viết 1 đoạn văn ngắn (4–5 câu) private-prompt'
        item['sample_answer_zh'] = '甲。乙。丙。丁。'
        self.assertEqual(codes(lessons, ref), {'open-exercise-manual-review'})
        item['prompt'] = 'private-unknown-length'
        self.assertIn('writing-sample-length-unchecked', codes(lessons, ref))
        item['sample_answer_zh'] = ''
        self.assertIn('invalid-open-exercise-text', codes(lessons, ref))
        item.update(skill='reading', type='comprehension', prompt='private-question',
                    answer='private-model')
        self.assertEqual(codes(lessons, ref), {'open-exercise-manual-review'})
        item['answer'] = 1
        self.assertIn('invalid-open-exercise-text', codes(lessons, ref))
        item['skill'] = 'writing'
        self.assertIn('open-exercise-skill-mismatch', codes(lessons, ref))
        item.update(skill='listening', type='true_false', answer=True)
        self.assertEqual(codes(lessons, ref), set())
        self.assertNotIn('private-', json.dumps(result))
        self.assertNotIn('甲', json.dumps(result, ensure_ascii=False))

    def test_beginner_fill_in_bank_count_and_membership(self):
        lessons, ref = fixture()
        item = lessons['lessons'][0]['exercises'][0]
        item.update(skill='reading', type='fill_in',
                    prompt='Điền từ thích hợp (alpha / beta / gamma): ___ ___',
                    answer='alpha / beta')
        self.assertEqual(report(lessons, ref)['summary'], {'review': 1})
        item['answer'] = 'alpha'
        self.assertIn('fill-in-key-count-mismatch', codes(lessons, ref))
        item['answer'] = 'alpha / outside'
        self.assertIn('fill-in-key-outside-bank', codes(lessons, ref))
        item['answer'] = 'alpha / '
        self.assertIn('invalid-fill-in-key-shape', codes(lessons, ref))
        item.update(prompt='other convention ___', answer='alpha')
        self.assertEqual(report(lessons, ref)['summary'], {'review': 2})
        self.assertIn('fill-in-bank-shape-unchecked', codes(lessons, ref))

    def test_beginner_roleplay_and_unknown_types_are_not_grading_keys(self):
        lessons, ref = fixture()
        item = lessons['lessons'][0]['exercises'][0]
        item.pop('answer')
        item.update(skill='speaking', type='roleplay',
                    sample_answer_zh='private-sample', sample_answer_pinyin='private-pinyin')
        result = report(lessons, ref)
        self.assertEqual(result['summary'], {'review': 1})
        self.assertNotIn('private-', json.dumps(result))
        item.update(answer='private-fixed', skill='reading', sample_answer_pinyin='')
        self.assertTrue({'open-exercise-has-fixed-key', 'open-exercise-skill-mismatch',
                         'missing-open-exercise-sample'} <= codes(lessons, ref))
        item.update(skill='private-skill', type='private-type')
        result = report(lessons, ref)
        self.assertIn('unsupported-exercise-skill', {f['code'] for f in result['findings']})
        self.assertNotIn('private-', json.dumps(result))
        item['skill'] = 'reading'
        self.assertIn('exercise-type-unchecked', codes(lessons, ref))

    def test_beginner_checks_do_not_claim_higher_level_coverage(self):
        lessons, ref = grouped_fixture()
        item = lessons['lessons'][0]['exercises'][0]
        item.update(type='roleplay', answer='private-key')
        result = report(lessons, ref)
        self.assertNotIn('exercise_check_scope', result)
        self.assertNotIn('open-exercise-has-fixed-key', {f['code'] for f in result['findings']})

    def test_hsk5_writing_bank_and_observed_exercise_shapes(self):
        lessons, ref = fixture()
        lessons['metadata']['level'] = 5
        ref['meta']['count_by_level'] = {'5': 5, '2': 1}
        for row in ref['words'][:5]:
            row['level'] = '5'
        for row in lessons['lessons'][0]['vocabulary']:
            row['level'] = '5'
        item = lessons['lessons'][0]['exercises'][0]
        item.pop('answer')
        item.update(skill='writing', type='essay_80_chars',
                    prompt='Viết khoảng 80 chữ private-topic, sử dụng ít nhất 3 trong 5 từ sau: 甲, 乙, 丙, 丁, 戊 và cấu trúc private-rule.',
                    sample_answer_zh='甲甲乙。')
        result = report(lessons, ref)
        self.assertEqual(result['exercise_check_scope'],
                         'observed-hsk5-exercise-shapes-not-grading')
        self.assertEqual(result['writing_check_scope'],
                         'observed-bank-contiguous-strings-not-grading')
        self.assertEqual(result['summary'], {'review': 2})
        self.assertIn({'code': 'advanced-writing-sample-bank-shortfall', 'severity': 'review',
                       'lesson': 1, 'group': 'exercises', 'item': 1, 'required': 3,
                       'matched': 2, 'bank_size': 5}, result['findings'])
        self.assertNotIn('private-', json.dumps(result))
        self.assertNotIn('甲', json.dumps(result, ensure_ascii=False))
        prompt = item['prompt']
        item['sample_answer_zh'] = '甲乙丙。'
        self.assertEqual(codes(lessons, ref), {'advanced-writing-manual-review'})
        for bad in (prompt.replace('trong 5', 'trong 4'),
                    prompt.replace('3 trong 5', '6 trong 5'),
                    prompt.replace('丁, 戊', '丁, 丁'),
                    prompt.replace('丁, 戊', '丁, A'),
                    'vận dụng ít nhất 3 từ trong nhóm: 甲, 乙, 丙 và cấu trúc x.',
                    prompt + ' ' + prompt):
            with self.subTest():
                item['prompt'] = bad
                self.assertEqual(codes(lessons, ref),
                                 {'advanced-writing-manual-review', 'advanced-writing-bank-unchecked'})
        item.update(prompt=prompt, sample_answer_zh='', skill='reading')
        self.assertTrue({'invalid-advanced-writing-sample-shape', 'advanced-writing-skill-mismatch'}
                        <= codes(lessons, ref))
        item.update(type='comprehension', skill='reading', prompt='private-question',
                    answer='private-model')
        self.assertEqual(codes(lessons, ref), {'open-exercise-manual-review'})
        item['answer'] = 1
        self.assertIn('invalid-open-exercise-text', codes(lessons, ref))
        item.update(type='true_false', skill='listening', answer=False)
        self.assertEqual(codes(lessons, ref), set())
        item['answer'] = 1
        self.assertEqual(codes(lessons, ref), {'invalid-boolean-key'})
        item.update(type='short_paragraph', skill='writing')
        self.assertEqual(codes(lessons, ref), {'exercise-type-unchecked'})

    def test_assessment_reuse_same_lesson_exact_matches_and_privacy(self):
        lessons, ref = grouped_fixture()
        lesson = lessons['lessons'][0]
        point = lesson['grammar_points'][0]
        point['examples'] = [
            {'hanzi': '甲乙。', 'pinyin': 'jiǎ yǐ', 'meaning_vi': 'private-gloss'},
            {'hanzi': ' 甲乙。 ', 'pinyin': 'jiǎ yǐ', 'meaning_vi': 'private-gloss'}]
        exercise = lesson['exercises'][0]
        exercise.update(audio_script_zh=' 甲乙。 ', audio_script_pinyin='jiǎ yǐ')
        lesson['exercises'].insert(0, {
            'id': 'private-translation', 'skill': 'translation',
            'type': 'vi_to_zh_translation', 'sample_answer_zh': '甲乙。'})
        lesson['exercises'].append({
            'id': 'private-other-audio', 'skill': 'listening', 'type': 'true_false',
            'answer': False, 'audio_script_zh': '甲乙。', 'audio_script_pinyin': 'jiǎ yǐ'})
        lesson['exercises'].append({
            'id': 'private-different-translation', 'skill': 'translation',
            'type': 'vi_to_zh_translation', 'sample_answer_zh': '甲乙！'})
        lesson['exercises'].append({
            'id': 'private-missing-sample', 'skill': 'translation',
            'type': 'vi_to_zh_translation', 'sample_answer_zh': None})
        lessons['lessons'][1]['exercises'].append({
            'id': 'private-cross-lesson-translation', 'skill': 'translation',
            'type': 'vi_to_zh_translation', 'sample_answer_zh': '甲乙。'})
        lessons['metadata']['total_exercises'] = 8
        result = report(lessons, ref)
        self.assertEqual(result['assessment_reuse_scope'],
                         'exact-same-lesson-nfc-trim-editorial-review')
        reuse = [f for f in result['findings'] if f['code'] in (
            'listening-reuses-grammar-example', 'translation-reuses-listening-script')]
        self.assertEqual(reuse, [
            {'code': 'listening-reuses-grammar-example', 'severity': 'review',
             'lesson': 1, 'group': 'exercises', 'item': 2, 'grammar_item': 1, 'example': 1},
            {'code': 'listening-reuses-grammar-example', 'severity': 'review',
             'lesson': 1, 'group': 'exercises', 'item': 3, 'grammar_item': 1, 'example': 1},
            {'code': 'translation-reuses-listening-script', 'severity': 'review',
             'lesson': 1, 'group': 'exercises', 'item': 1, 'listening_item': 2}])
        self.assertNotIn('private-', json.dumps(result))
        self.assertNotIn('甲', json.dumps(result, ensure_ascii=False))
        self.assertNotIn('blocking', result['summary'])
        # No punctuation stripping, cross-lesson matching or invalid-text match.
        exercise['audio_script_zh'] = '甲乙！'
        lesson['exercises'][2]['audio_script_zh'] = '甲乙？'
        reuse = [f for f in report(lessons, ref)['findings']
                 if f['code'].startswith('listening-reuses-')]
        self.assertEqual(reuse, [])
        # The observed advanced format does not change beginner audit scope.
        lessons, ref = fixture()
        lessons['lessons'][0]['grammar_points'][0]['examples'] = [
            {'hanzi': '甲乙。', 'pinyin': 'jiǎ yǐ', 'meaning_vi': 'private-gloss'}]
        lessons['lessons'][0]['exercises'][0].update(
            audio_script_zh='甲乙。', audio_script_pinyin='jiǎ yǐ')
        result = report(lessons, ref)
        self.assertNotIn('assessment_reuse_scope', result)
        self.assertNotIn('listening-reuses-grammar-example', codes(lessons, ref))

    def test_advanced_writing_counts_distinct_bank_terms_at_both_levels(self):
        for level, kind, phrase in (('6', 'summary_or_essay', 'vận dụng'),
                                    ('7-9', 'academic_commentary', 'lồng ghép')):
            with self.subTest(level=level):
                if level == '7-9':
                    lessons, ref = grouped_fixture()
                else:
                    lessons, ref = fixture()
                    lessons['metadata']['level'] = 6
                    ref['meta']['count_by_level'] = {'6': 5, '2': 1}
                    for row in ref['words'][:5]:
                        row['level'] = '6'
                    for row in lessons['lessons'][0]['vocabulary']:
                        row['level'] = '6'
                item = lessons['lessons'][0]['exercises'][0]
                item.pop('answer')
                item.update(skill='writing', type=kind,
                            prompt=f'private-prompt, {phrase} ít nhất 2 từ trong nhóm: 甲, 乙, 丙 và cấu trúc private-rule.',
                            sample_answer_zh='甲甲甲')
                result = report(lessons, ref)
                self.assertEqual(result['writing_check_scope'], 'observed-bank-contiguous-strings-not-grading')
                self.assertIn({'code': 'advanced-writing-sample-bank-shortfall', 'severity': 'review',
                               'lesson': 1, 'group': 'exercises', 'item': 1,
                               'required': 2, 'matched': 1, 'bank_size': 3}, result['findings'])
                self.assertNotIn('private-', json.dumps(result, ensure_ascii=False))
                self.assertNotIn('甲', json.dumps(result, ensure_ascii=False))
                item['sample_answer_zh'] = '甲乙'
                self.assertNotIn('advanced-writing-sample-bank-shortfall', codes(lessons, ref))
                self.assertIn('advanced-writing-manual-review', codes(lessons, ref))

    def test_advanced_writing_unsupported_bank_and_missing_sample(self):
        lessons, ref = grouped_fixture()
        item = lessons['lessons'][0]['exercises'][0]
        item.update(skill='writing', type='academic_commentary', sample_answer_zh='甲乙')
        for prompt in ('other convention',
                       'lồng ghép ít nhất 3 từ trong nhóm: 甲, 乙 và cấu trúc x.',
                       'lồng ghép ít nhất 2 từ trong nhóm: 甲, 甲 và cấu trúc x.',
                       'lồng ghép ít nhất 2 từ trong nhóm: 甲 / 乙 và cấu trúc x.'):
            item['prompt'] = prompt
            result = report(lessons, ref)
            self.assertIn('advanced-writing-bank-unchecked', {f['code'] for f in result['findings']})
            self.assertNotIn('advanced-writing-sample-bank-shortfall', {f['code'] for f in result['findings']})
            self.assertNotIn('blocking', result['summary'])
        item.update(sample_answer_zh='', skill='reading')
        result = report(lessons, ref)
        self.assertTrue({'invalid-advanced-writing-sample-shape', 'advanced-writing-skill-mismatch'}
                        <= {f['code'] for f in result['findings'] if f['severity'] == 'blocking'})

    def test_invalid_shapes_and_reference_metadata(self):
        lessons, ref = fixture()
        ref['meta']['count'] = True
        with self.assertRaises(ValueError):
            report(lessons, ref)
        lessons, ref = fixture()
        ref['words'][1]['id'] = 1
        with self.assertRaises(ValueError):
            report(lessons, ref)
        for raw in (b'{}', b'{"metadata": {}, "metadata": {}}', b'{"x":NaN}'):
            with self.subTest(raw=raw), self.assertRaises(ValueError):
                module.audit(raw, encode(ref))

    def test_cli_status_and_no_writes(self):
        lessons, ref = fixture()
        with tempfile.TemporaryDirectory() as folder:
            lp, rp = Path(folder) / 'lessons.json', Path(folder) / 'reference.json'
            lb, rb = encode(lessons), encode(ref)
            lp.write_bytes(lb)
            rp.write_bytes(rb)
            args = [sys.executable, str(SCRIPT), '--lessons', str(lp), '--reference', str(rp)]
            res = subprocess.run(args, capture_output=True, check=False)
            self.assertEqual(res.returncode, 0)
            self.assertEqual((lp.read_bytes(), rp.read_bytes()), (lb, rb))
            lessons['metadata']['total_lessons'] = 2
            lp.write_bytes(encode(lessons))
            self.assertEqual(subprocess.run(args, capture_output=True, check=False).returncode, 1)
            lp.write_text('{"private-secret": 1}')
            res = subprocess.run(args, capture_output=True, check=False)
            self.assertEqual(res.returncode, 2)
            self.assertNotIn(b'private-secret', res.stdout + res.stderr)
            self.assertEqual(set(Path(folder).iterdir()), {lp, rp})


if __name__ == '__main__':
    unittest.main()
