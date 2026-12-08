"""Pinned authored draft structure only; never a linguistic approval or importer."""
import copy
import hashlib
import json
from collections import Counter
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]
DRAFT = ROOT / 'docs/HSK1_GUIDED_GRAMMAR_01.json'
PIN = 'df7af821135d51d50217a2e868cbd84ccd537a6f86fda1c5b2ce8f6fb4c24acd'


def require(condition):
    if not condition:
        raise ValueError('Invalid guided grammar draft')


def validate(data):
    require(set(data) == {'status', 'approved', 'scorePolicy', 'candidateLevel', 'kind',
                          'idPolicy', 'pinyinPolicy', 'items', 'lexicalEvidence'})
    require(data['status'] == 'draft-not-imported' and data['approved'] is False
            and data['scorePolicy'] == 'none' and type(data['candidateLevel']) is int
            and data['candidateLevel'] == 1 and data['kind'] == 'guided-meaning-cloze-not-official-exam')
    ledger = data['lexicalEvidence']
    require(len(ledger) == 36)
    words = {}
    for word, evidence in ledger.items():
        require(isinstance(word, str) and bool(word) and set(evidence) == {'id', 'page', 'cedictLine', 'readingMatch'})
        idx = evidence['id']
        require(type(idx) is int and 1 <= idx <= 300 and idx not in words)
        require(type(evidence['page']) is int and 80 <= evidence['page'] <= 87)
        require(type(evidence['cedictLine']) is int and evidence['cedictLine'] > 0)
        require(type(evidence['readingMatch']) is bool)
        words[idx] = word
    require({w for w, e in ledger.items() if not e['readingMatch']} == {'\u5b66\u751f'})
    items = data['items']
    require([item['id'] for item in items] == [f'G{i:02d}' for i in range(1, 11)])
    used = Counter()
    answers = Counter()
    clozes = set()
    for item in items:
        require(set(item) == {'id', 'grammarPage', 'target', 'instructionVi', 'cloze', 'options',
                               'candidateAnswer', 'sentence', 'pinyin', 'meaningVi', 'explanationVi',
                               'stemIds', 'optionIds'})
        require(item['grammarPage'] in (386, 387))
        for field in ('target', 'instructionVi', 'cloze', 'sentence', 'pinyin', 'meaningVi', 'explanationVi'):
            require(isinstance(item[field], str) and bool(item[field].strip()))
        cloze = item['cloze']
        require(cloze not in clozes and cloze.count('_') == 1 and cloze[-1] in '\u3002\uff1f')
        clozes.add(cloze)
        stem, options, refs, key = item['stemIds'], item['options'], item['optionIds'], item['candidateAnswer']
        require(stem.count(None) == 1 and all(i is None or (type(i) is int and i in words) for i in stem))
        require(len(refs) == len(options) == len(set(options)) == 3)
        require(all(type(i) is int and i in words for i in refs))
        require([words[i] for i in refs] == options)
        require(''.join('_' if i is None else words[i] for i in stem) == cloze[:-1])
        require(type(key) is int and 1 <= key <= 3)
        require(cloze.replace('_', options[key - 1]) == item['sentence'])
        used.update(i for i in stem if i is not None)
        used.update(refs)
        answers[key] += 1
    require(set(used) == set(words) and sum(used.values()) == 61)
    require(answers == {1: 3, 2: 4, 3: 3})


class GuidedGrammar01(unittest.TestCase):
    def setUp(self):
        self.raw = DRAFT.read_bytes()
        self.data = json.loads(self.raw)

    def test_pin_and_structure(self):
        self.assertEqual(hashlib.sha256(self.raw).hexdigest(), PIN)
        before = copy.deepcopy(self.data)
        validate(self.data)
        self.assertEqual(self.data, before)

    def reject(self, change):
        data = copy.deepcopy(self.data)
        change(data)
        with self.assertRaises(ValueError):
            validate(data)

    def test_no_gate_promotion(self):
        for change in (lambda d: d.update(approved=True), lambda d: d.update(scorePolicy='graded'),
                       lambda d: d.update(status='approved'), lambda d: d.update(candidateLevel=True)):
            self.reject(change)

    def test_missing_or_reordered_items(self):
        self.reject(lambda d: d['items'].pop())
        self.reject(lambda d: d['items'].reverse())

    def test_candidate_key_and_option_binding(self):
        self.reject(lambda d: d['items'][0].update(candidateAnswer=1))
        self.reject(lambda d: d['items'][0].update(candidateAnswer=True))
        self.reject(lambda d: d['items'][0]['optionIds'].reverse())
        self.reject(lambda d: d['items'][0].update(options=['a', 'a', 'b']))

    def test_stem_reconstruction(self):
        self.reject(lambda d: d['items'][0].update(stemIds=[221, None, 35]))
        self.reject(lambda d: d['items'][0].update(stemIds=[True, None, 248]))
        self.reject(lambda d: d['items'][0].update(cloze='__'))

    def test_lexical_locators_and_reading_difference(self):
        self.reject(lambda d: d['lexicalEvidence']['\u5b66\u751f'].update(readingMatch=True))
        self.reject(lambda d: d['lexicalEvidence']['\u6211'].update(id=301))
        self.reject(lambda d: d['lexicalEvidence']['\u6211'].update(page=88))
        self.reject(lambda d: d['lexicalEvidence']['\u6211'].update(cedictLine=0))


if __name__ == '__main__':
    unittest.main()
