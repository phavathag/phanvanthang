#!/usr/bin/env python3
"""Pinned, read-only cumulative audit of the five HSK6 lesson 1 draft batches."""
import argparse
import copy
import hashlib
import json
import re
import unicodedata as ud
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DRAFT_PINS = (
    '0f848c3a4bfaf0ef0ddf4247bceb54553a154acf86e5cbc41fd3000a4ea77f1a',
    'b1049317d137307b4b61d75e2d3084b715685a099406eab0dd9276a5e841889a',
    'a36629f3d7ca92737209f34683a2cc7092f674194be2a39a7278de4ed53fdfc5',
    'd26df6f5c1d826fadce7b77104345d4e68514e2ad3a602eed5f43a045dd17aad',
    '095aa407938a820681c1785cad8c689cdc06a1373461c73ef66bd70bb5997482',
)
SOURCE_PINS = (
    '219036b22680c53fc982343e796963a6da74c75cedaf2617612b6e32a7fd796a',
    '87af84023a5c1373646483a1e799bc9f35f477049654d86b64a44bb9012bb6d1',
    '0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c',
)
# Exact observed dictionary/reference pairs only. Different reasons, not blanket normalization.
VARIANTS = {3667: ('bù nàifán', 'bú nàifán', 'sandhi'),
            3772: ('chǐcun', 'chǐcùn', 'neutral_tone_variant')}


def require(ok):
    if not ok:
        raise ValueError('invalid draft or source')


def sha(data):
    return hashlib.sha256(data).hexdigest()


def blob(data):
    return sha(b'blob '+str(len(data)).encode()+b'\0'+data)


def pairs(items):
    result = {}
    for k, v in items:
        require(k not in result)
        result[k] = v
    return result


def load(data):
    return json.loads(data.decode('utf-8'), object_pairs_hook=pairs)


def norm(s):
    return ''.join(c for c in ud.normalize('NFC', s).lower()
                   if not c.isspace() and not ud.category(c).startswith('P'))


def read_batches(raw):
    require(len(raw) == len(DRAFT_PINS))
    require(tuple(map(blob, raw)) == DRAFT_PINS)
    return [load(b) for b in raw]


def shape(batches):
    require(len(batches) == 5)
    ids, numbers, sentences = set(), set(), set()
    results, combined = [], []
    for n, d in enumerate(batches, 1):
        require(set(d) == {'status','approved','scorePolicy','sourceLesson','idPolicy','examples'})
        require(d['status'] == 'draft-not-imported' and d['approved'] is False and
                d['scorePolicy'] == 'none' and type(d['sourceLesson']) is int and d['sourceLesson'] == 1)
        require(d['idPolicy'] == 'reference IDs only; project PDF numbers separate; no learner IDs')
        rows = d['examples']
        require(isinstance(rows, list) and len(rows) == 10)
        for r in rows:
            require(set(r) == {'referenceId','pdfNumber','pdfPage','cedictLine','target','hanzi',
                               'pinyin','meaningVi','usageVi','refs'})
            require(all(type(r[k]) is int for k in ('referenceId','pdfNumber','pdfPage','cedictLine')))
            rid, number = r['referenceId'], r['pdfNumber']
            require(3601 <= rid <= 5400 and 3601 <= number <= 5400 and
                    170 <= r['pdfPage'] <= 206 and 1 <= r['cedictLine'] <= 125528)
            require(rid not in ids and number not in numbers)
            require(all(isinstance(r[k], str) and 0 < len(r[k].strip()) <= 1000
                        for k in ('target','hanzi','pinyin','meaningVi','usageVi')))
            h = norm(r['hanzi'])
            require(h not in sentences and r['target'] in h and
                    re.fullmatch(r'[\u4e00-\u9fff]+', h) is not None)
            require(re.fullmatch(r'[\u4e00-\u9fff]+', r['target']) is not None)
            refs = r['refs']
            require(isinstance(refs, list) and 1 <= len(refs) <= 30 and
                    all(type(i) is int and 1 <= i <= 5400 for i in refs) and refs.count(rid) == 1)
            ids.add(rid); numbers.add(number); sentences.add(h)
        combined.extend(rows)
        results.append({'batch': n, 'examples': len(rows),
                        'reference_occurrences': sum(len(r['refs']) for r in rows),
                        'number_differences': sum(r['referenceId'] != r['pdfNumber'] for r in rows)})
    return combined, {'examples': len(combined), 'batches': results,
                      'reference_occurrences': sum(r['reference_occurrences'] for r in results),
                      'number_differences': sum(r['number_differences'] for r in results)}


def marked(syllable):
    m = re.fullmatch(r'([a-z:]+)([1-5])', syllable.lower())
    require(m is not None)
    s, tone = m.groups(); s = s.replace('u:', 'ü')
    if tone == '5': return s
    pos = next((s.index(v) for v in ('a','e','ou') if v in s), None)
    if pos is None: pos = max(s.rfind(v) for v in 'aeiouü')
    require(pos >= 0)
    return ud.normalize('NFC', s[:pos+1]+'\u0304\u0301\u030c\u0300'[int(tone)-1]+s[pos+1:])


def reading(rid, dictionary, reference):
    if rid in VARIANTS:
        a, b, kind = VARIANTS[rid]
        require((norm(dictionary), norm(reference)) == (norm(a), norm(b)))
        return kind
    require(norm(dictionary) == norm(reference))
    return 'exact'


def private(rows, raw):
    require(tuple(map(sha, raw)) == SOURCE_PINS)
    lessons = load(raw[0])['lessons']; words = load(raw[1])['words']; vocab = {w['id']:w for w in words}
    require(len(lessons) == 36 and lessons[0]['lesson_number'] == 1 and len(vocab) == len(words))
    source = lessons[0]['vocabulary']
    require(len(source) == len(rows) == 50)
    originals = {norm(w['example']['hanzi']) for lesson in lessons for w in lesson['vocabulary']}
    lines = raw[2].decode('utf-8').splitlines()
    readings, counts, last_counts = Counter(), Counter(), Counter()
    ids, last_ids = set(), set()
    for n, (r, w) in enumerate(zip(rows, source)):
        ref = vocab[r['referenceId']]
        require(w['word_id'] == ref['id'] and w['hanzi'] == ref['hanzi'] == r['target'] and ref['level'] == '6')
        require(all(w[k] == ref[k] for k in ('pinyin','pos','meaning_vi')))
        tokens = [vocab[i] for i in r['refs']]
        require(all(t['level'] in ('1','2','3','4','5','6') for t in tokens))
        require(norm(''.join(t['hanzi'] for t in tokens)) == norm(r['hanzi']) and
                norm(''.join(t['pinyin'] for t in tokens)) == norm(r['pinyin']) and norm(r['hanzi']) not in originals)
        m = re.match(r'^\S+ (\S+) \[([^\]]+)\] /', lines[r['cedictLine']-1]); require(m and m[1] == r['target'])
        readings[reading(r['referenceId'], ''.join(marked(s) for s in m[2].split()), ref['pinyin'])] += 1
        counts.update(t['level'] for t in tokens); ids.update(r['refs'])
        if n >= 40:
            last_counts.update(t['level'] for t in tokens); last_ids.update(r['refs'])
    return {'private_projection_checked': len(rows), 'target_reading_counts': dict(sorted(readings.items())),
            'distinct_reference_ids': len(ids), 'reference_level_counts': dict(sorted(counts.items())),
            'batch05_distinct_reference_ids': len(last_ids), 'batch05_reference_level_counts': dict(sorted(last_counts.items())),
            'distinct_source_examples': len(originals)}


def controls(batches, raw):
    def edit(k, v): return lambda b: b[4]['examples'][0].__setitem__(k, v)
    mutations = (lambda b:b[0].update(approved=True), lambda b:b[4].update(scorePolicy='graded'),
                 lambda b:b[2]['examples'].pop(), lambda b:b[4].update(sourceLesson=True),
                 edit('referenceId',4124), edit('pdfNumber',4122), edit('pdfPage',1), edit('cedictLine',0),
                 edit('target','电影外'), edit('learnerId','fake'), edit('refs',[1]), edit('refs',[3730,3730]),
                 edit('refs',[3730,5401]), edit('refs',[3730,True]), edit('meaningVi',' '), edit('hanzi','abc'),
                 lambda b:b[0]['examples'][0].update(hanzi=b[4]['examples'][0]['hanzi'],target=b[4]['examples'][0]['target']),
                 lambda b:b[4]['examples'][1].update(referenceId=b[4]['examples'][0]['referenceId']))
    def reject(fn):
        try: fn()
        except ValueError: return
        raise AssertionError('invalid control accepted')
    for mutate in mutations:
        bad=copy.deepcopy(batches); mutate(bad); reject(lambda:shape(bad))
    for i in range(5):
        bad=list(raw); bad[i]+=b'\n'; reject(lambda:read_batches(bad))
    for fn in (lambda:read_batches(raw[:-1]), lambda:load(b'{"approved":true,"approved":false}'),
               lambda:reading(3667,'bù nàifán','bù nàifán'), lambda:reading(3772,'chǐcùn','chǐcùn'),
               lambda:reading(3772,'chǐcun','chǐcun'), lambda:reading(3666,'bózǐ','bózi')):
        reject(fn)
    require(reading(3667,'bù nàifán','bú nàifán') == 'sandhi')
    require(reading(3772,'chǐcun','chǐcùn') == 'neutral_tone_variant')
    require(reading(3666,'bózi','bózi') == 'exact')
    return {'negative_controls': len(mutations)+11, 'positive_reading_controls': 3}


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--lesson-source',type=Path); p.add_argument('--vocab',type=Path); p.add_argument('--cedict',type=Path)
    a=p.parse_args()
    try:
        raw=[(ROOT/f'docs/HSK6_CONTEXT_EXAMPLES_{i:02d}.json').read_bytes() for i in range(1,6)]
        batches=read_batches(raw); rows, report=shape(batches)
        report.update(controls(batches,raw)); report['private_projection_checked']=0
        paths=(a.lesson_source,a.vocab,a.cedict)
        if any(paths):
            require(all(paths)); report.update(private(rows,[x.read_bytes() for x in paths]))
        print(json.dumps({**report,'status':'DRAFT ONLY / NOT IMPORTED / NOT APPROVED'},sort_keys=True)); return 0
    except (OSError,UnicodeError,ValueError,TypeError,KeyError,IndexError,AssertionError):
        print('BLOCKED: invalid draft, arguments or source; no files changed.'); return 2


if __name__=='__main__':
    raise SystemExit(main())
