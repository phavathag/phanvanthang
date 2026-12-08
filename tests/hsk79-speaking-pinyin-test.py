"""Synthetic-only tests; no private source or reviewer data in CI."""
import copy
import importlib.util
import json
from pathlib import Path
import unittest

SCRIPT = Path(__file__).resolve().parents[1] / 'scripts/verify-hsk79-speaking-pinyin.py'
spec = importlib.util.spec_from_file_location('verify', SCRIPT)
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)


def fixture():
    segments = [['\u4f60', 'ni3'], ['\u597d', 'hao3'], ['\uff1f', '']]
    questions = [{'id': 'fixture-' + str(i), 'type': 'qa_speaking',
                  'prompt_zh': '\u4f60\u597d\uff1f', 'prompt_pinyin': 'old'} for i in range(6)]
    source = {'metadata': {'level': '7-9'}, 'exams': [{'sections': [
        {'section_id': 'speaking', 'questions': questions}]}]}
    overlay = {'sourceSha256': module.SOURCE_SHA, 'dictionarySha256': module.DICT_SHA,
               'status': module.STATUS, 'convention': 'lexical-tone-draft',
               'entries': [{'questionId': q['id'], 'originalPinyinSha256': module.digest(b'old'),
                            'segments': copy.deepcopy(segments), 'replacementPinyin': module.render(segments)}
                           for q in questions]}
    return source, overlay, {('\u4f60', 'ni3'), ('\u597d', 'hao3')}


class Tests(unittest.TestCase):
    def test_tone_marks_and_punctuation(self):
        self.assertEqual(module.marked('hao3'), 'h\u01ceo')
        self.assertEqual(module.marked('liu2'), 'li\u00fa')
        self.assertEqual(module.marked('nv3'), 'n\u01da')
        self.assertEqual(module.marked('de5'), 'de')
        self.assertEqual(module.render([['\u4f60', 'ni3'], ['\uff1f', ''], ['\u597d', 'hao3']]), 'N\u01d0? H\u01ceo')
        with self.assertRaises(ValueError):
            module.marked('ni6')

    def test_complete_alignment_and_immutability(self):
        source, overlay, db = fixture()
        before = copy.deepcopy((source, overlay, db))
        result = module.verify(source, overlay, db)
        self.assertEqual(result, {'status': module.STATUS, 'alignedPrompts': 6, 'dictionaryTokenMatches': 12})
        self.assertNotIn('fixture-', json.dumps(result))
        self.assertEqual((source, overlay, db), before)

    def test_reject_malformed_or_stale_overlay(self):
        mutations = [lambda o: o.update(sourceSha256='wrong'),
                     lambda o: o.update(dictionarySha256='wrong'),
                     lambda o: o.update(status='approved'),
                     lambda o: o['entries'].pop(),
                     lambda o: o['entries'][1].update(questionId='fixture-0'),
                     lambda o: o['entries'][0].update(originalPinyinSha256='wrong'),
                     lambda o: o['entries'][0]['segments'].pop(1),
                     lambda o: o['entries'][0]['segments'][0].__setitem__(1, 'ni2'),
                     lambda o: o['entries'][0]['segments'][-1].__setitem__(1, 'ma5'),
                     lambda o: o['entries'][0].update(replacementPinyin='wrong'),
                     lambda o: o['entries'][0].update(approved=True)]
        for mutate in mutations:
            source, overlay, db = fixture()
            mutate(overlay)
            with self.assertRaises(ValueError):
                module.verify(source, overlay, db)
        with self.assertRaises(ValueError):
            json.loads('{"a":1,"a":2}', object_pairs_hook=module.unique)


if __name__ == '__main__':
    unittest.main()
