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
