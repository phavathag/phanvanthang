#!/usr/bin/env python3
"""Read-only validation of the isolated HSK6 contextual example draft."""
import argparse
import copy
import hashlib
import json
import re
import unicodedata as ud
from collections import Counter
from pathlib import Path

PINS = ('219036b22680c53fc982343e796963a6da74c75cedaf2617612b6e32a7fd796a',
        '87af84023a5c1373646483a1e799bc9f35f477049654d86b64a44bb9012bb6d1',
        '0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c')
# (reference ID, Project PDF number, physical PDF page, CEDICT line)
TARGETS = [(4124,4122,183,20610),(4549,4549,193,11202),(4793,4792,199,33553),
           (5074,5074,206,8336),(3607,3607,170,77040),(3610,3608,170,77137),
           (3611,3609,170,77262),(3616,3616,170,71652),(3617,3617,170,71658),
           (3620,3620,170,58896)]
ROOT = Path(__file__).resolve().parent.parent


def require(ok):
    if not ok:
        raise ValueError('invalid draft or source')


def norm(s):
    return ''.join(c for c in ud.normalize('NFC',s).lower()
                   if not c.isspace() and not ud.category(c).startswith('P'))


def shape(d):
    require(set(d) == {'status','approved','scorePolicy','sourceLesson','idPolicy','examples'})
    require(d['status']=='draft-not-imported' and d['approved'] is False and
            d['scorePolicy']=='none' and type(d['sourceLesson']) is int and d['sourceLesson']==1)
    require(d['idPolicy']=='reference IDs only; project PDF numbers separate; no learner IDs')
    rows=d['examples'];require(isinstance(rows,list) and len(rows)==len(TARGETS))
    seen=set()
    for r,pin in zip(rows,TARGETS):
        require(set(r)=={'referenceId','pdfNumber','pdfPage','cedictLine','target','hanzi',
                         'pinyin','meaningVi','usageVi','refs'})
        require(tuple(r[k] for k in ('referenceId','pdfNumber','pdfPage','cedictLine'))==pin)
        for k in ('target','hanzi','pinyin','meaningVi','usageVi'):
            require(isinstance(r[k],str) and 0<len(r[k].strip())<=1000)
        h=norm(r['hanzi']);require(h not in seen and r['target'] in h and
                                   re.fullmatch(r'[\u4e00-\u9fff]+',h) is not None)
        seen.add(h)
        refs=r['refs'];require(isinstance(refs,list) and 1<=len(refs)<=30 and
                              all(type(i) is int and 1<=i<=5400 for i in refs) and refs.count(pin[0])==1)
    return {'draft_examples':len(rows),'reference_occurrences':sum(len(r['refs']) for r in rows),
            'pdf_reference_number_differences':sum(a!=b for a,b,_,_ in TARGETS)}


def verify_sources(d, raw):
    require(tuple(hashlib.sha256(b).hexdigest() for b in raw)==PINS)
    lesson=json.loads(raw[0]);words=json.loads(raw[1])['words'];v={w['id']:w for w in words}
    require(len(v)==len(words) and len(lesson['lessons'])==36)
    prior={norm(w['example']['hanzi']) for l in lesson['lessons'] for w in l['vocabulary']}
    lines=raw[2].decode('utf-8').splitlines();counts=Counter();ids=set()
    for r,w in zip(d['examples'],lesson['lessons'][0]['vocabulary'][:10]):
        ref=v[r['referenceId']]
        require(w['word_id']==ref['id'] and w['hanzi']==ref['hanzi']==r['target'] and ref['level']=='6')
        require(all(w[k]==ref[k] for k in ('pinyin','pos','meaning_vi')))
        toks=[v[i] for i in r['refs']]
        require(all(x['level'] in ('1','2','3','4','5','6') for x in toks))
        require(norm(''.join(x['hanzi'] for x in toks))==norm(r['hanzi']) and
                norm(''.join(x['pinyin'] for x in toks))==norm(r['pinyin']) and norm(r['hanzi']) not in prior)
        m=re.match(r'^\S+ (\S+) \[([^\]]+)\] /',lines[r['cedictLine']-1]);require(m and m[1]==r['target'])
        counts.update(x['level'] for x in toks);ids.update(r['refs'])
    return {'private_projection_checked':len(d['examples']),'distinct_reference_ids':len(ids),
            'reference_level_counts':dict(sorted(counts.items())),'distinct_prior_examples':len(prior)}


def self_test(d):
    def change(k,v):
        return lambda x:x['examples'][0].__setitem__(k,v)
    for mutate in (lambda x:x.update(approved=True),lambda x:x.update(scorePolicy='graded'),
                   lambda x:x['examples'].pop(),change('pdfNumber',4124),change('learnerId','fake'),
                   change('refs',[1]),change('refs',[4124,4124]),change('refs',[4124,5401]),
                   change('meaningVi',' '),change('hanzi','abc')):
        bad=copy.deepcopy(d);mutate(bad)
        try:shape(bad)
        except ValueError:continue
        raise AssertionError('invalid draft accepted')
    return {'negative_shape_controls':10}


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--lesson-source',type=Path);p.add_argument('--vocab',type=Path);p.add_argument('--cedict',type=Path)
    a=p.parse_args()
    try:
        d=json.loads((ROOT/'docs/HSK6_CONTEXT_EXAMPLES_01.json').read_bytes())
        report={**shape(d),**self_test(d),'private_projection_checked':0}
        paths=(a.lesson_source,a.vocab,a.cedict)
        if any(paths):
            require(all(paths));report.update(verify_sources(d,[x.read_bytes() for x in paths]))
        print(json.dumps({**report,'status':'DRAFT ONLY / NOT IMPORTED / NOT APPROVED'},sort_keys=True))
        return 0
    except (OSError,UnicodeError,ValueError,TypeError,KeyError,IndexError,AssertionError):
        print('BLOCKED: invalid draft, arguments or source; no files changed.')
        return 2


if __name__=='__main__':
    raise SystemExit(main())
