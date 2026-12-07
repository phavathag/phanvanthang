import copy
import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

SCRIPT = Path(__file__).resolve().parents[1] / 'scripts/audit-hsk79-reuse.py'
spec = importlib.util.spec_from_file_location('reuse', SCRIPT)
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)


def lesson(number, text):
    return {'lesson_number': number,
            'exercises': [{'skill': 'listening', 'audio_script_zh': text, 'prompt': 'Q'},
                          {'skill': 'translation', 'prompt': text, 'sample_answer_zh': 'A'},
                          {'skill': 'writing', 'prompt': str(number), 'sample_answer_zh': str(number)}],
            'real_world_reading': {'content_zh': text, 'questions': [{'question': 'R', 'answer': 'S'}]},
            'grammar_points': [{'examples': [{'hanzi': text}]}],
            'dialogues': [{'lines': [{'hanzi': str(number)}, {'hanzi': text}]}],
            'vocabulary': [{'example': {'hanzi': text}}]}


def fixture():
    return {'metadata': {'level': '7-9', 'total_lessons': 3},
            'lessons': [lesson(1, ' PRIVATE e\u0301 '), lesson(2, 'PRIVATE \u00e9'), lesson(3, 'PRIVATE other')]}


class ReuseTests(unittest.TestCase):
    def test_exact_cross_lesson_and_no_mutation_or_text(self):
        data = fixture()
        before = copy.deepcopy(data)
        report = mod.audit(data, True)
        self.assertEqual(data, before)
        self.assertEqual(report['fields']['listening.audio_script_zh'],
                         {'rows': 3, 'distinct': 2, 'crossLessonGroups': 1,
                          'crossLessonRows': 2, 'maxCrossGroup': 2, 'locations': [[[1, 1], [2, 1]]]})
        self.assertEqual(report['fields']['reading.question']['crossLessonRows'], 3)
        self.assertEqual(report['fields']['writing.prompt']['crossLessonRows'], 0)
        self.assertFalse(report['approved'])
        self.assertFalse(report['officialScopeVerified'])
        self.assertNotIn('PRIVATE', json.dumps(report))
        stripped = copy.deepcopy(report)
        for field in stripped['fields'].values():
            field.pop('locations')
        self.assertEqual(stripped, mod.audit(data))

    def test_within_lesson_repeat_not_cross_lesson(self):
        data = fixture()
        data['lessons'][2]['dialogues'][0]['lines'].append({'hanzi': '3'})
        result = mod.audit(data)['fields']['dialogue.hanzi']
        self.assertEqual(result['rows'], 7)
        self.assertEqual(result['distinct'], 5)
        self.assertEqual(result['crossLessonRows'], 2)

    def test_preserve_interior_space_case_and_punctuation(self):
        data = fixture()
        for row, text in zip(data['lessons'], ['A B', 'A  B', 'a B.']):
            row['exercises'][0]['audio_script_zh'] = text
        self.assertEqual(mod.audit(data)['fields']['listening.audio_script_zh']['distinct'], 3)

    def test_invalid_structure_fails(self):
        for change in (lambda d: d['metadata'].update(level='7'),
                       lambda d: d['metadata'].update(total_lessons=4),
                       lambda d: d['lessons'][1].update(lesson_number=1),
                       lambda d: d['lessons'][0]['exercises'][0].update(prompt=' '),
                       lambda d: d['lessons'][0]['exercises'].pop()):
            data = fixture()
            change(data)
            with self.assertRaises(ValueError):
                mod.audit(data)
        with self.assertRaises(ValueError):
            mod.pairs([('x', 1), ('x', 2)])

    def test_cli_requires_exact_pin_and_does_not_print_path(self):
        with tempfile.TemporaryDirectory() as root:
            path = Path(root)/'private-name.json'
            path.write_text(json.dumps(fixture()), encoding='utf8')
            for args in ([str(path)], [str(path), '--locations'], [str(path), '--unknown']):
                run = subprocess.run([sys.executable, '-I', '-B', '-S', str(SCRIPT), *args],
                                     capture_output=True, text=True)
                self.assertEqual(run.returncode, 2)
                self.assertEqual(run.stdout, '')
                self.assertNotIn(str(path), run.stderr)


if __name__ == '__main__':
    unittest.main()
