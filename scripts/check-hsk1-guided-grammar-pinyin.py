#!/usr/bin/env python3
"""Pinned, read-only author-side Pinyin audit; never a linguistic approval."""
import hashlib
import json
import re
import stat
import sys
import tempfile
import unicodedata
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DRAFT = ('HSK1_GUIDED_GRAMMAR_01.json', 8494, 'df7af821135d51d50217a2e868cbd84ccd537a6f86fda1c5b2ce8f6fb4c24acd')
CEDICT = ('cedict_1_0_ts_utf-8_mdbg.txt', 9884470, '0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c')
ENTRY = re.compile(r'^\S+ (\S+) \[([^\]]+)\] /')
KNOWN = {('G01', 248), ('G05', 248)}


def require(ok):
    if not ok:
        raise ValueError('Invalid pinned draft or source')


def read_pinned(root, pin):
    name, size, digest = pin
    path = root / name
    before = path.lstat()
    require(stat.S_ISREG(before.st_mode) and path.resolve(strict=True) == path and before.st_size == size)
    with path.open('rb') as stream:
        raw = stream.read(size + 1)
    require(len(raw) == size and hashlib.sha256(raw).hexdigest() == digest)
    return raw


def nfc(text):
    return unicodedata.normalize('NFC', text.lower())


def marked(syllable):
    match = re.fullmatch(r'([a-z]+(?:u:[a-z]*)?|[a-z]*u:[a-z]*)([1-5])', syllable.lower())
    require(match is not None)
    stem, tone = match.groups()
    stem = stem.replace('u:', '\u00fc')
    if tone == '5':
        return stem
    pos = next((stem.index(v) for v in ('a', 'e', 'ou') if v in stem), None)
    if pos is None:
        pos = max(stem.rfind(v) for v in 'aeiou\u00fc')
    require(pos >= 0)
    return nfc(stem[:pos+1] + '\u0304\u0301\u030c\u0300'[int(tone)-1] + stem[pos+1:])


def locators(ledger, lines):
    readings = {}
    for head, row in ledger.items():
        idx, line = row['id'], row['cedictLine']
        require(type(idx) is int and idx not in readings and type(line) is int and 1 <= line <= len(lines))
        match = ENTRY.match(lines[line-1])
        require(match is not None and match[1] == head)
        require(re.fullmatch(r'[a-zA-Z:]+[1-5](?: [a-zA-Z:]+[1-5])*', match[2]) is not None)
        readings[idx] = (head, match[2])
    return readings


def compare(items, readings):
    total = exact = 0
    distinct = set()
    exceptions = []
    for row in items:
        qid = row['id']
        key = row['candidateAnswer']
        options = row['optionIds']
        require(type(key) is int and 1 <= key <= len(options) and row['stemIds'].count(None) == 1)
        ids = [options[key-1] if i is None else i for i in row['stemIds']]
        require(all(type(i) is int and i in readings for i in ids))
        require(''.join(readings[i][0] for i in ids) == row['sentence'][:-1])
        pinyin = row['pinyin']
        require(row['sentence'][-1:] in ('\u3002', '\uff1f'))
        require(pinyin[-1:] == ('.' if row['sentence'][-1] == '\u3002' else '?'))
        tokens = pinyin[:-1].split(' ')
        require(len(tokens) == len(ids) and all(tokens))
        distinct.update(ids)
        for idx, token in zip(ids, tokens):
            total += 1
            head, numbered = readings[idx]
            proposed = nfc(token)
            dictionary = ''.join(marked(s) for s in numbered.split())
            if proposed == dictionary:
                exact += 1
            else:
                require((qid, idx) in KNOWN and head == '\u5b66\u751f' and numbered == 'xue2 sheng5' and proposed == 'xu\u00e9sh\u0113ng')
                exceptions.append((qid, idx))
    require(len(exceptions) == len(set(exceptions)))
    return {'candidate_tokens': total, 'candidate_distinct_ids': len(distinct),
            'exact_tokens': exact, 'known_difference_tokens': len(exceptions),
            'known_difference_items': sorted(q for q, _ in exceptions)}, set(exceptions)


def audit(draft, raw):
    ledger, items = draft['lexicalEvidence'], draft['items']
    require(len(ledger) == 36 and [r['id'] for r in items] == [f'G{i:02d}' for i in range(1,11)])
    readings = locators(ledger, raw.decode('utf-8').splitlines())
    counts, exceptions = compare(items, readings)
    require(exceptions == KNOWN)
    return {'headword_locators': len(readings), 'candidate_sentences': len(items),
            'sentences_without_selected_reading_difference': len(items)-len({q for q,_ in exceptions}), **counts}


class Checks(unittest.TestCase):
    def test_numbered_tones(self):
        for a,b in [('wo3','w\u01d2'),('xue2','xu\u00e9'),('shui3','shu\u01d0'),('liu2','li\u00fa'),('dou1','d\u014du'),('nu:3','n\u01da'),('me5','me'),('r5','r')]:
            self.assertEqual(marked(a),b)
        for bad in ('ma','ma6','x1','a::2','a1b2',''):
            with self.assertRaises(ValueError): marked(bad)

    def test_locator_exactness(self):
        ledger={'\u6211':{'id':221,'cedictLine':2}}
        lines=['# synthetic','\u6211 \u6211 [wo3] /PRIVATE-FIXTURE/']
        self.assertEqual(locators(ledger,lines),{221:('\u6211','wo3')})
        for line in (0,3,True,1):
            with self.assertRaises(ValueError): locators({'\u6211':{'id':221,'cedictLine':line}},lines)
        with self.assertRaises(ValueError): locators({'\u4f60':{'id':221,'cedictLine':2}},lines)
        with self.assertRaises(ValueError): locators(ledger,['# synthetic','\u6211 \u6211 [wo6] /PRIVATE-FIXTURE/'])

    def test_candidate_alignment_and_known_difference(self):
        item={'id':'G01','candidateAnswer':1,'optionIds':[248],'stemIds':[221,None],
              'sentence':'\u6211\u5b66\u751f\u3002','pinyin':'W\u01d2 xu\u00e9sh\u0113ng.'}
        readings={221:('\u6211','wo3'),248:('\u5b66\u751f','xue2 sheng5')}
        report,known=compare([item],readings)
        self.assertEqual(report,{'candidate_tokens':2,'candidate_distinct_ids':2,'exact_tokens':1,'known_difference_tokens':1,'known_difference_items':['G01']})
        self.assertEqual(known,{('G01',248)})
        self.assertNotIn('xue',json.dumps(report))
        for patch in ({'id':'G02'},{'candidateAnswer':True},{'pinyin':'W\u01d2xu\u00e9sh\u0113ng.'},
                      {'pinyin':'W\u01d2 xu\u00e9sh\u0113ng?'},{'pinyin':'W\u01d2 xu\u00e9sh\u00e9ng.'},
                      {'pinyin':'W\u01d2  xu\u00e9sh\u0113ng.'},{'sentence':'\u6211\u6211\u3002'}):
            with self.assertRaises(ValueError): compare([dict(item,**patch)],readings)
        report,known=compare([dict(item,pinyin='W\u01d2 xu\u00e9sheng.')],readings)
        self.assertEqual(report['exact_tokens'],2)
        self.assertEqual(known,set())

    def test_pin_read_only(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp).resolve(); p=root/'sample.txt'; p.write_bytes(b'abc')
            pin=(p.name,3,hashlib.sha256(b'abc').hexdigest())
            self.assertEqual(read_pinned(root,pin),b'abc')
            self.assertEqual(p.read_bytes(),b'abc')
            for value in (b'abd',b'ab',b'abcd'):
                p.write_bytes(value)
                with self.assertRaises(ValueError): read_pinned(root,pin)


def main(args):
    try:
        require(not args or len(args)==2 and args[0]=='--private-dir')
        draft=json.loads(read_pinned(ROOT/'docs',DRAFT))
        require(draft['status']=='draft-not-imported' and draft['approved'] is False and draft['scorePolicy']=='none')
        report={'status':'AUTHOR-SIDE CHECK / NOT IMPORTED / NOT APPROVED', 'approved':False,'private_source_checks':None}
        if args:
            root=Path(args[1]).resolve(strict=True)
            require(root.is_dir() and root!=ROOT and ROOT not in root.parents)
            report['private_source_checks']=audit(draft,read_pinned(root,CEDICT))
        print(json.dumps(report,sort_keys=True))
        return 0
    except (OSError, UnicodeError, ValueError, TypeError, KeyError, IndexError, RuntimeError):
        print('BLOCKED: invalid arguments, draft or pinned dictionary. No files changed.',file=sys.stderr)
        return 2


if __name__=='__main__':
    if sys.argv[1:]==['--self-test']:
        unittest.main(argv=[sys.argv[0]])
    else:
        sys.exit(main(sys.argv[1:]))
