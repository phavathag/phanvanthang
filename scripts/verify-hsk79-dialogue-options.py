#!/usr/bin/env python3
"""Verify private MCQ draft structure and export a blind review packet."""
import hashlib
import json
from pathlib import Path
import sys
import unicodedata

SOURCE_PIN = (123919, '7db783ff0dfead67e84ecbf5e1c25d310092781ae5d81ac787b9e21e53d5b157')
REVIEW_PIN = (15860, 'e4a8b19d60e31eab137af08c9d4279e956bbb4d2f4f2251304593cd6ed4043d3')
STATUS = 'DRAFT_NOT_APPROVED_NOT_IMPORTED'
LABELS = 'ABC'


def require(ok):
    if not ok:
        raise ValueError('Invalid private dialogue options draft')


def unique(pairs):
    result = {}
    for key, value in pairs:
        require(key not in result)
        result[key] = value
    return result


def keys(obj, fields):
    require(isinstance(obj, dict) and set(obj) == set(fields.split()))


def digest(obj):
    return hashlib.sha256(json.dumps(obj, ensure_ascii=False, sort_keys=True,
                                    separators=(',', ':')).encode('utf-8')).hexdigest()


def clean(s):
    require(isinstance(s, str) and bool(s) and s == s.strip())
    require(unicodedata.normalize('NFC', s) == s)
    require(not any(unicodedata.category(c).startswith('C') for c in s))


def normalized(s):
    return ' '.join(s.casefold().split())


def candidates(source):
    require(source['metadata']['level'] == '7-9')
    exams = source['exams']
    require(isinstance(exams, list) and len(exams) == 3)
    result = {}
    for i, exam in enumerate(exams, 1):
        require(type(exam['exam_number']) is int and exam['exam_number'] == i)
        sections = [s for s in exam['sections'] if s['section_id'] == 'listening']
        require(len(sections) == 1)
        parts = [p for p in sections[0]['parts'] if type(p['part_number']) is int and p['part_number'] == 2]
        require(len(parts) == 1 and len(parts[0]['questions']) == 3)
        for q in parts[0]['questions']:
            qid = q['id']
            require(q['type'] == 'mcq' and isinstance(qid, str) and bool(qid) and qid not in result)
            require(set(q['options']) == set(LABELS) and q['answer'] in LABELS and len(q['answer']) == 1)
            result[qid] = q
    return result


def index(obj, expected):
    entries = obj['entries']
    require(isinstance(entries, list) and len(entries) == len(expected))
    out = {e['questionId']: e for e in entries}
    require(len(out) == len(expected) and set(out) == set(expected))
    return out


def verify(source, review, draft):
    keys(draft, 'sourceSha256 reviewSha256 status entries')
    require(draft['sourceSha256'] == SOURCE_PIN[1] and draft['reviewSha256'] == REVIEW_PIN[1])
    require(draft['status'] == STATUS)
    expected = candidates(source)
    previous, proposed = index(review, expected), index(draft, expected)
    old_dist = dict.fromkeys(LABELS, 0)
    new_dist = dict.fromkeys(LABELS, 0)
    moved = distractors = correct_reworded = evidence_count = 0
    blind = []
    for number, (qid, q) in enumerate(expected.items(), 1):
        item = proposed[qid]
        keys(item, 'questionId originalQuestionSha256 originalAnswer newToOld proposedOptions proposedAnswer rationalesVi evidenceZh')
        require(item['originalQuestionSha256'] == digest(q) and item['originalAnswer'] == q['answer'])
        prior = previous[qid]['answerReview']
        require(prior['proposedKey'] == q['answer'])
        mapping, options, rationales = (item[k] for k in ('newToOld', 'proposedOptions', 'rationalesVi'))
        for obj in (mapping, options, rationales):
            keys(obj, 'A B C')
        require(set(mapping.values()) == set(LABELS))
        new_key = item['proposedAnswer']
        require(new_key in options and mapping[new_key] == q['answer'])
        for k in LABELS:
            clean(options[k])
            clean(rationales[k])
            if k != new_key:
                require(normalized(options[k]) not in {normalized(v) for v in q['options'].values()})
                distractors += 1
        require(len({normalized(v) for v in options.values()}) == 3)
        correct_reworded += options[new_key] != q['options'][q['answer']]
        evidence = item['evidenceZh']
        require(evidence == prior['evidenceZh'] and isinstance(evidence, list) and bool(evidence))
        for span in evidence:
            clean(span)
            require(any(span in turn for turn in q['audio_script_zh'].split('\n')))
            evidence_count += 1
        old_dist[q['answer']] += 1
        new_dist[new_key] += 1
        moved += new_key != q['answer']
        blind.append({'itemId': f'D{number:02}', 'scriptZh': q['audio_script_zh'],
                      'questionVi': q['question_vi'], 'optionsVi': dict(options)})
    require(new_dist == dict.fromkeys(LABELS, 3))
    report = {'status': STATUS, 'dialogues': len(blind), 'newDistractors': distractors,
              'correctWordingChanged': correct_reworded, 'proposedPositionChanges': moved,
              'evidenceSpans': evidence_count, 'originalDistribution': old_dist, 'proposedDistribution': new_dist}
    packet = {'status': 'BLIND_REVIEW_NOT_APPROVED', 'items': blind}
    return report, packet


def read_json(path, pin=None):
    require(path.is_file() and not path.is_symlink())
    limit = pin[0] if pin else 131072
    with path.open('rb') as stream:
        raw = stream.read(limit + 1)
    require(0 < len(raw) <= limit)
    if pin:
        require(len(raw) == limit and hashlib.sha256(raw).hexdigest() == pin[1])
    return json.loads(raw, object_pairs_hook=unique)


def main(argv):
    try:
        blind = len(argv) == 4 and argv[-1] == '--blind'
        require(len(argv) == 3 or blind)
        src, prior, draft = map(Path, argv[:3])
        report, packet = verify(read_json(src, SOURCE_PIN), read_json(prior, REVIEW_PIN), read_json(draft))
    except (OSError, ValueError, KeyError, TypeError, AttributeError, RecursionError):
        print('BLOCKED: invalid private dialogue options inputs', file=sys.stderr)
        return 2
    print(json.dumps(packet if blind else report, ensure_ascii=False, sort_keys=True, indent=2 if blind else None))
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
