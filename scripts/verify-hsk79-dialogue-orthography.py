#!/usr/bin/env python3
"""Verify private display-only edits and review notes; not an approval gate."""
import hashlib
import json
from pathlib import Path
import re
import sys
import unicodedata

PINS = {
    'sourceSha256': (123919, '7db783ff0dfead67e84ecbf5e1c25d310092781ae5d81ac787b9e21e53d5b157'),
    'pinyinSha256': (42986, '8392ad26a87c2e36a4684cf30cf5fd5653913dc8be896773e49ece9ab757bbe1'),
    'translationSha256': (24128, '1107796b589ec2093e9fb1852e39244d7343986ef2fd8fe156b0061d33c4927f'),
}
STATUS = 'SAME_SESSION_EDITORIAL_DRAFT_NOT_APPROVED'
NUMBERS = {'35%': 'bǎifēnzhī sānshíwǔ', '10%': 'bǎifēnzhī shí'}


def require(ok):
    if not ok:
        raise ValueError('Invalid private orthography review')


def unique(pairs):
    out = {}
    for k, v in pairs:
        require(k not in out)
        out[k] = v
    return out


def keys(obj, expected):
    require(isinstance(obj, dict) and set(obj) == set(expected.split()))


def digest(text):
    return hashlib.sha256(text.encode('utf-8')).hexdigest()


def compact(text):
    return text.replace(' ', '').replace('-', '')


def clean(text):
    require(isinstance(text, str) and text.strip() == text and bool(text))
    require(not any(ord(c) < 32 or ord(c) == 127 for c in text))
    require(unicodedata.normalize('NFC', text) == text)


def candidates(source):
    require(source['metadata']['level'] == '7-9' and len(source['exams']) == 3)
    out = {}
    for i, exam in enumerate(source['exams'], 1):
        require(exam['exam_number'] == i)
        sections = [s for s in exam['sections'] if s['section_id'] == 'listening']
        require(len(sections) == 1)
        parts = [p for p in sections[0]['parts'] if p['part_number'] == 2]
        require(len(parts) == 1 and len(parts[0]['questions']) == 3)
        for q in parts[0]['questions']:
            qid = q['id']
            require(q['type'] == 'mcq' and isinstance(qid, str) and qid not in out)
            require(set(q['options']) == {'A', 'B', 'C'} and q['answer'] in q['options'])
            out[qid] = q
    return out


def index(overlay, expected):
    require(isinstance(overlay['entries'], list) and len(overlay['entries']) == len(expected))
    out = {e['questionId']: e for e in overlay['entries']}
    require(len(out) == len(expected) and set(out) == set(expected))
    return out


def verify(source, pinyin, vi, draft):
    keys(draft, 'sourceSha256 pinyinSha256 translationSha256 status convention entries')
    require(all(draft[k] == pin[1] for k, pin in PINS.items()))
    require(draft['status'] == STATUS and draft['convention'] == 'lexical-display-spacing-and-numerals-only')
    expected = candidates(source)
    py, tr, review = (index(o, expected) for o in (pinyin, vi, draft))
    counts = {'status': STATUS, 'dialogues': len(expected), 'turns': 0, 'spacingEdits': 0,
              'numericDisplayEdits': 0, 'evidenceSpans': 0, 'keyDistribution': {'A': 0, 'B': 0, 'C': 0}}
    for qid, q in expected.items():
        item = review[qid]
        keys(item, 'questionId originalPinyinSha256 translationTextSha256 edits displayPinyin answerReview translationReviewVi')
        old = py[qid]['replacementPinyin']
        require(item['originalPinyinSha256'] == digest(old))
        require(item['translationTextSha256'] == digest(tr[qid]['replacementTranslationVi']))
        zh, lines = q['audio_script_zh'].split('\n'), old.split('\n')
        require(len(zh) == len(lines) == 2 and isinstance(item['edits'], list))
        for edit in item['edits']:
            keys(edit, 'turn before after kind rule')
            i = edit['turn']
            require(type(i) is int and i in (1, 2))
            before, after = edit['before'], edit['after']
            for field in ('before', 'after', 'rule'):
                clean(edit[field])
            require(before != after and lines[i-1].count(before) == 1)
            if edit['kind'] == 'spacing':
                require(compact(before) == compact(after))
                counts['spacingEdits'] += 1
            else:
                require(edit['kind'] == 'numeric-display' and NUMBERS.get(after) == before)
                require(after in re.findall(r'[0-9]+%', zh[i-1]))
                counts['numericDisplayEdits'] += 1
            lines[i-1] = lines[i-1].replace(before, after, 1)
        require(item['displayPinyin'] == '\n'.join(lines))
        clean(item['translationReviewVi'])
        answer = item['answerReview']
        keys(answer, 'proposedKey evidenceZh noteVi')
        require(answer['proposedKey'] == q['answer'])
        clean(answer['noteVi'])
        require(isinstance(answer['evidenceZh'], list) and bool(answer['evidenceZh']))
        for evidence in answer['evidenceZh']:
            clean(evidence)
            require(any(evidence in turn for turn in zh))
            counts['evidenceSpans'] += 1
        counts['keyDistribution'][q['answer']] += 1
        counts['turns'] += 2
    return counts


def read_json(path, pin=None):
    require(path.is_file() and not path.is_symlink())
    size = pin[0] if pin else 131072
    with path.open('rb') as stream:
        raw = stream.read(size+1)
    require(0 < len(raw) <= size)
    if pin:
        require(len(raw) == size and hashlib.sha256(raw).hexdigest() == pin[1])
    return json.loads(raw, object_pairs_hook=unique)


def main(args):
    try:
        require(len(args) == 4)
        paths = list(map(Path, args))
        inputs = [read_json(p, pin) for p, pin in zip(paths[:3], PINS.values())]
        result = verify(*inputs, read_json(paths[3]))
    except (OSError, ValueError, KeyError, TypeError, AttributeError, RecursionError):
        print('BLOCKED: invalid private review inputs', file=sys.stderr)
        return 2
    print(json.dumps(result, sort_keys=True))
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
