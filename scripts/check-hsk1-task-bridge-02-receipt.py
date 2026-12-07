#!/usr/bin/env python3
"""Read-only receipt intake. No semantic verification, approval or scoring."""
import copy
import hashlib
import json
import pathlib
import sys

PIN = '0c82bed18c1277726cf53e73254bb7b3b5c61f5ccc0acb16e80f2cac5217204d'
FMT = 'pvt-hsk1-task-bridge-02-receipt-v1'
MAX = 2 * 1024 * 1024
ROOT = pathlib.Path(__file__).resolve().parent.parent


def require(ok):
    if not ok:
        raise ValueError('invalid input or receipt')


def digest(b):
    return hashlib.sha256(b).hexdigest()


def keys(obj, fields):
    require(type(obj) is dict and set(obj) == set(fields.split()))


def string(x):
    return type(x) is str and bool(x.strip()) and '\x00' not in x


def parse(b):
    def unique(pairs):
        out = {}
        for k, v in pairs:
            require(k not in out)
            out[k] = v
        return out
    def invalid(_):
        raise ValueError('invalid JSON constant')
    return json.loads(b.decode('utf-8'), object_pairs_hook=unique, parse_constant=invalid)


def read(path):
    p = pathlib.Path(path).resolve(strict=True)
    require(p.is_file() and not p.is_relative_to(ROOT))
    with p.open('rb') as f:
        b = f.read(MAX + 1)
    require(0 < len(b) <= MAX)
    return p, b


def packet(b):
    require(digest(b) == PIN)
    p = parse(b)
    require(p['format'] == 'pvt-hsk1-task-bridge-02-neutral-review-v1')
    return p


def template(p):
    return dict(format=FMT, status='TEMPLATE_NOT_SUBMITTED', packetSha256=PIN,
                rawResponseSha256=None, separateConversation=None, exposure=None,
                exposureNote=None, cards=[
                    dict(activityId=a['activityId'], cardId=c['cardId'],
                         rowInterpretationsVi=[None, None], answers=[
                             dict(questionId=q['questionId'], outcome=None,
                                  answerZh=None, basisVi=None)
                             for q in a['questions']])
                    for a in p['activities'] for c in a['cards']], questions=[
                    dict(questionId=q['questionId'], naturalness=None,
                         context=None, beginnerFit=None, information=None,
                         commentVi=None, proposalVi=None)
                    for a in p['activities'] for q in a['questions']])


def validate(p, raw, r):
    base = template(p)
    keys(r, 'format status packetSha256 rawResponseSha256 separateConversation exposure exposureNote cards questions')
    require(r['format'] == FMT and r['status'] == 'SUBMITTED' and r['packetSha256'] == PIN)
    require(0 < len(raw) <= MAX and string(raw.decode('utf-8')) and digest(raw) != PIN)
    require(r['rawResponseSha256'] == digest(raw))
    require(type(r['separateConversation']) is bool or r['separateConversation'] == 'unknown')
    require(r['exposure'] in ('none', 'partial', 'full', 'unknown') and string(r['exposureNote']))
    require(type(r['cards']) is list and len(r['cards']) == 8)
    require(type(r['questions']) is list and len(r['questions']) == 8)
    cases = 0
    for c, expected in zip(r['cards'], base['cards']):
        keys(c, 'activityId cardId rowInterpretationsVi answers')
        require(c['activityId'] == expected['activityId'] and c['cardId'] == expected['cardId'])
        require(type(c['rowInterpretationsVi']) is list and len(c['rowInterpretationsVi']) == 2 and all(map(string, c['rowInterpretationsVi'])))
        require(type(c['answers']) is list and len(c['answers']) == 4)
        for a, e in zip(c['answers'], expected['answers']):
            keys(a, 'questionId outcome answerZh basisVi')
            require(a['questionId'] == e['questionId'] and a['outcome'] in ('answered', 'insufficient', 'ambiguous'))
            require(string(a['basisVi']))
            require(string(a['answerZh']) if a['outcome'] == 'answered' else a['answerZh'] is None or string(a['answerZh']))
            cases += 1
    for q, e in zip(r['questions'], base['questions']):
        keys(q, 'questionId naturalness context beginnerFit information commentVi proposalVi')
        require(q['questionId'] == e['questionId'])
        require(all(q[k] in ('ok', 'concern', 'uncertain') for k in ('naturalness', 'context', 'beginnerFit')))
        require(q['information'] in ('needed', 'shared', 'inferable', 'mixed', 'uncertain'))
        require(string(q['commentVi']) and (q['proposalVi'] is None or string(q['proposalVi'])))
    return dict(status='STRUCTURE_AND_HASH_ONLY', packetSha256=PIN, cards=8,
                rowInterpretations=16, cases=cases, questions=8,
                separateConversationDeclared=r['separateConversation'], exposureDeclared=r['exposure'],
                independenceVerified=False, semanticAgreementVerified=False, approved=False)


def self_test(p, b):
    # Synthetic in-memory controls only. Never output a fake receipt.
    raw = b'SYNTHETIC TEST ONLY - NOT A REVIEW'
    t = template(p)
    r = copy.deepcopy(t)
    r.update(status='SUBMITTED', rawResponseSha256=digest(raw), separateConversation='unknown', exposure='unknown', exposureNote='synthetic')
    for c in r['cards']:
        c['rowInterpretationsVi'] = ['synthetic', 'synthetic']
        for a in c['answers']:
            a.update(outcome='insufficient', basisVi='synthetic')
    for q in r['questions']:
        q.update(naturalness='uncertain', context='uncertain', beginnerFit='uncertain', information='uncertain', commentVi='synthetic')
    require(validate(p, raw, r)['cases'] == 32)
    alt = copy.deepcopy(r)
    alt['cards'][0]['answers'][0].update(outcome='answered', answerZh='测试')
    alt['cards'][0]['answers'][1].update(outcome='ambiguous', answerZh='测试')
    alt.update(separateConversation=True, exposure='partial')
    require(validate(p, raw, alt)['independenceVerified'] is False)
    def reject(f):
        try:
            f()
        except (ValueError, TypeError, KeyError):
            return
        raise AssertionError('negative control accepted')
    reject(lambda: validate(p, raw, t))
    reject(lambda: validate(p, raw + b'!', r))
    reject(lambda: packet(b + b'\n'))
    reject(lambda: parse(b'{"a":1,"a":2}'))
    reject(lambda: parse(b'{"a":NaN}'))
    reject(lambda: validate(p, b, dict(r, rawResponseSha256=PIN)))
    mutations = [
        lambda x: x.update(approved=True), lambda x: x.update(packetSha256='wrong'),
        lambda x: x.update(separateConversation=1), lambda x: x.update(exposure='verified'),
        lambda x: x.update(exposureNote=' '), lambda x: x['cards'].pop(),
        lambda x: x['cards'].reverse(), lambda x: x['cards'][0].update(cardId='B'),
        lambda x: x['cards'][0].update(rowInterpretationsVi=['synthetic']),
        lambda x: x['cards'][0]['answers'].pop(),
        lambda x: x['cards'][0]['answers'][0].update(questionId='CT04-Q1'),
        lambda x: x['cards'][0]['answers'][0].update(outcome='answered'),
        lambda x: x['cards'][0]['answers'][0].update(basisVi=''),
        lambda x: x['cards'][0]['answers'][0].update(score=1),
        lambda x: x['questions'].pop(), lambda x: x['questions'].reverse(),
        lambda x: x['questions'][0].update(information='approved'),
        lambda x: x['questions'][0].update(naturalness=None),
        lambda x: x['questions'][0].update(proposalVi=[]),
    ]
    for mut in mutations:
        c = copy.deepcopy(r)
        mut(c)
        reject(lambda: validate(p, raw, c))
    return dict(status='SYNTHETIC_SELF_TEST_ONLY', positiveControls=2, negativeControls=6+len(mutations), approved=False)


def main(args):
    require(len(args) in (2, 4))
    mode = args[0]
    pp, pb = read(args[1])
    p = packet(pb)
    if mode == '--template' and len(args) == 2:
        return template(p)
    if mode == '--self-test' and len(args) == 2:
        return self_test(p, pb)
    require(mode == '--check' and len(args) == 4)
    rp, raw = read(args[2])
    cp, rb = read(args[3])
    require(not pp.samefile(rp) and not pp.samefile(cp) and not rp.samefile(cp))
    require(raw != rb and raw != pb)
    return validate(p, raw, parse(rb))


if __name__ == '__main__':
    try:
        result = main(sys.argv[1:])
        print(json.dumps(result, ensure_ascii=False, indent=2))
    except (ValueError, TypeError, KeyError, OSError, RuntimeError, AssertionError):
        print('FAIL: invalid receipt, packet, path or bytes; no approval.', file=sys.stderr)
        sys.exit(2)
