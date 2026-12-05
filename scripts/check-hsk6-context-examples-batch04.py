#!/usr/bin/env python3
"""Read-only editorial draft checks, batch04 plus cumulative cross-batch isolation."""
import argparse
import copy
import hashlib
import json
import re
import unicodedata as ud
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PRIORS = ('0f848c3a4bfaf0ef0ddf4247bceb54553a154acf86e5cbc41fd3000a4ea77f1a',
          'b1049317d137307b4b61d75e2d3084b715685a099406eab0dd9276a5e841889a',
          'a36629f3d7ca92737209f34683a2cc7092f674194be2a39a7278de4ed53fdfc5')
PINS = ('219036b22680c53fc982343e796963a6da74c75cedaf2617612b6e32a7fd796a',
        '87af84023a5c1373646483a1e799bc9f35f477049654d86b64a44bb9012bb6d1',
        '0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c')
TARGETS = [(3700, 3696, 172, 56232, '材质'), (3706, 3705, 172, 39814, '彩票'), (3708, 3708, 172, 61312, '残疾'), (3709, 3709, 172, 8569, '仓库'), (3715, 3715, 172, 35628, '层次'), (3716, 3716, 172, 35639, '层面'), (3718, 3718, 172, 36809, '差异'), (3724, 3726, 173, 91321, '肠'), (3725, 3724, 173, 113457, '长短'), (3729, 3729, 173, 37620, '常温')]
# One explicit source convention difference: no blanket tone normalization.
SANDHI = {3667: ('bù nàifán', 'bú nàifán')}


def require(ok):
    if not ok:
        raise ValueError('invalid draft or source')


def sha(b):
    return hashlib.sha256(b).hexdigest()


def blob(b):
    return sha(b'blob '+str(len(b)).encode()+b'\0'+b)


def pairs(items):
    result = {}
    for k,v in items:
        require(k not in result)
        result[k] = v
    return result


def load(b):
    return json.loads(b.decode('utf-8'), object_pairs_hook=pairs)


def norm(s):
    return ''.join(c for c in ud.normalize('NFC',s).lower()
                   if not c.isspace() and not ud.category(c).startswith('P'))


def prior_rows(b):
    require(len(b)==len(PRIORS))
    result=[]
    for raw,pin in zip(b,PRIORS):
        require(blob(raw)==pin)
        rows=load(raw)['examples']; require(len(rows)==10)
        result.extend(rows)
    return result


def validate(d, prior):
    require(set(d)=={'status','approved','scorePolicy','sourceLesson','idPolicy','examples'})
    require(d['status']=='draft-not-imported' and d['approved'] is False and
            d['scorePolicy']=='none' and type(d['sourceLesson']) is int and d['sourceLesson']==1)
    require(d['idPolicy']=='reference IDs only; project PDF numbers separate; no learner IDs')
    require(len(prior)==30)
    ids={r['referenceId'] for r in prior}; sentences={norm(r['hanzi']) for r in prior}
    numbers={r['pdfNumber'] for r in prior}
    require(len(ids)==len(sentences)==len(numbers)==30)
    rows=d['examples']; require(isinstance(rows,list) and len(rows)==len(TARGETS))
    for r,pin in zip(rows,TARGETS):
        require(set(r)=={'referenceId','pdfNumber','pdfPage','cedictLine','target','hanzi',
                         'pinyin','meaningVi','usageVi','refs'})
        keys=('referenceId','pdfNumber','pdfPage','cedictLine')
        require(all(type(r[k]) is int for k in keys) and tuple(r[k] for k in (*keys,'target'))==pin)
        require(pin[0] not in ids and pin[1] not in numbers)
        for k in ('hanzi','pinyin','meaningVi','usageVi'):
            require(isinstance(r[k],str) and 0<len(r[k].strip())<=1000)
        h=norm(r['hanzi']); require(h not in sentences and pin[4] in h and
                                   re.fullmatch(r'[\u4e00-\u9fff]+',h) is not None)
        refs=r['refs']; require(isinstance(refs,list) and 1<=len(refs)<=30 and
                                all(type(i) is int and 1<=i<=5400 for i in refs) and refs.count(pin[0])==1)
        ids.add(pin[0]); numbers.add(pin[1]); sentences.add(h)
    return {'batch04_examples':len(rows),'combined_examples':len(sentences),
            'reference_occurrences':sum(len(r['refs']) for r in rows),
            'pdf_reference_number_differences':sum(a!=b for a,b,_,_,_ in TARGETS)}


def marked(syllable):
    m=re.fullmatch(r'([a-z:]+)([1-5])',syllable.lower()); require(m is not None)
    s,t=m.groups(); s=s.replace('u:','ü')
    if t=='5':return s
    pos=next((s.index(v) for v in ('a','e','ou') if v in s),None)
    if pos is None:pos=max(s.rfind(v) for v in 'aeiouü')
    require(pos>=0)
    return ud.normalize('NFC',s[:pos+1]+'\u0304\u0301\u030c\u0300'[int(t)-1]+s[pos+1:])


def check_reading(ref_id, dictionary, reference):
    if ref_id in SANDHI:
        expected=SANDHI[ref_id]
        require((norm(dictionary),norm(reference))==tuple(map(norm,expected)))
    else:
        require(norm(dictionary)==norm(reference))


def private(d, prior, raw):
    require(tuple(map(sha,raw))==PINS)
    lessons=load(raw[0])['lessons']; words=load(raw[1])['words']; v={w['id']:w for w in words}
    require(len(v)==len(words) and len(lessons)==36 and lessons[0]['lesson_number']==1)
    originals={norm(w['example']['hanzi']) for l in lessons for w in l['vocabulary']}
    lines=raw[2].decode('utf-8').splitlines(); counts=Counter(); refs=set(); readings=Counter()
    combined=prior+d['examples']; source=lessons[0]['vocabulary'][:40]
    require(len(source)==len(combined)==40)
    for i,(r,w) in enumerate(zip(combined,source)):
        ref=v[r['referenceId']]
        require(w['word_id']==ref['id'] and w['hanzi']==ref['hanzi']==r['target'] and ref['level']=='6')
        require(all(w[k]==ref[k] for k in ('pinyin','pos','meaning_vi')))
        tokens=[v[n] for n in r['refs']]
        require(all(t['level'] in ('1','2','3','4','5','6') for t in tokens))
        require(norm(''.join(t['hanzi'] for t in tokens))==norm(r['hanzi']) and
                norm(''.join(t['pinyin'] for t in tokens))==norm(r['pinyin']) and norm(r['hanzi']) not in originals)
        m=re.match(r'^\S+ (\S+) \[([^\]]+)\] /',lines[r['cedictLine']-1]); require(m and m[1]==r['target'])
        dictionary_reading=''.join(marked(s) for s in m[2].split())
        check_reading(r['referenceId'], dictionary_reading, ref['pinyin'])
        readings['explicit_sandhi' if r['referenceId'] in SANDHI else 'exact']+=1
        if i>=30:
            counts.update(t['level'] for t in tokens);refs.update(r['refs'])
    return {'private_projection_checked':len(combined),'cumulative_cedict_exact_readings':readings['exact'], 'cumulative_explicit_sandhi_pairs':readings['explicit_sandhi'],
            'batch04_distinct_reference_ids':len(refs),'batch04_reference_level_counts':dict(sorted(counts.items())),
            'distinct_source_examples':len(originals)}


def controls(d, prior, b):
    def edit(k,v):return lambda x:x['examples'][0].__setitem__(k,v)
    mutations=(lambda x:x.update(approved=True),lambda x:x.update(scorePolicy='graded'),
               lambda x:x['examples'].pop(),edit('referenceId',4124),edit('pdfNumber',999),
               edit('target','彩票'),edit('learnerId','fake'),edit('refs',[1]),edit('refs',[3700,3700]),
               edit('refs',[3700,5401]),edit('refs',[3700,True]),edit('meaningVi',' '),
               edit('hanzi','abc'),lambda x:x['examples'][1].update(hanzi=x['examples'][0]['hanzi']))
    for mutation in mutations:
        bad=copy.deepcopy(d); mutation(bad)
        try:validate(bad,prior)
        except ValueError:continue
        raise AssertionError('invalid draft accepted')
    # Force cross-batch collisions independently of the fixed target tuple guard.
    for key in ('referenceId','pdfNumber','hanzi'):
        bad=copy.deepcopy(prior);bad[0][key]=d['examples'][0][key]
        try:validate(d,bad)
        except ValueError:continue
        raise AssertionError('cross-batch collision accepted')
    for fn in (lambda:prior_rows([b[0]+b'\n',b[1],b[2]]), lambda:prior_rows([b[0],b[1]+b'\n',b[2]]),
               lambda:prior_rows([b[0],b[1],b[2]+b'\n']),
               lambda:load(b'{"approved":true,"approved":false}'),
               lambda:check_reading(3667,'bù nàifán','bù nàifán'),
               lambda:check_reading(3667,'bú nàifán','bú nàifán'),
               lambda:check_reading(3666,'bózǐ','bózi')):
        try:fn()
        except ValueError:continue
        raise AssertionError('invalid input accepted')
    check_reading(3667,'bù nàifán','bú nàifán')
    check_reading(3666,'bózi','bózi')
    return {'negative_controls':len(mutations)+10, 'reading_positive_controls':2}


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--lesson-source',type=Path);p.add_argument('--vocab',type=Path);p.add_argument('--cedict',type=Path)
    a=p.parse_args()
    try:
        b=[(ROOT/f'docs/HSK6_CONTEXT_EXAMPLES_{i:02d}.json').read_bytes() for i in (1,2,3)];prior=prior_rows(b)
        d=load((ROOT/'docs/HSK6_CONTEXT_EXAMPLES_04.json').read_bytes())
        report={**validate(d,prior),**controls(d,prior,b),'private_projection_checked':0}
        paths=(a.lesson_source,a.vocab,a.cedict)
        if any(paths):require(all(paths));report.update(private(d,prior,[x.read_bytes() for x in paths]))
        print(json.dumps({**report,'status':'DRAFT ONLY / NOT IMPORTED / NOT APPROVED'},sort_keys=True));return 0
    except (OSError,UnicodeError,ValueError,TypeError,KeyError,IndexError,AssertionError):
        print('BLOCKED: invalid draft, arguments or source; no files changed.');return 2


if __name__=='__main__':
    raise SystemExit(main())
