#!/usr/bin/env python3
"""Generate a blank response or validate its structure, never certify a reviewer."""
import hashlib
import json
from pathlib import Path
import sys
import unicodedata

PACKET_PIN = (8412, '1c0f3b867b0b99c5a9dcdf9cde29c66e357596aeda2f0fafcb4d7ee92732dd0e')
TEMPLATE = 'TEMPLATE_NOT_SUBMITTED'
RESPONSE = 'RESPONSE_UNVERIFIED_NOT_APPROVED'
LABELS = ('A', 'B', 'C')
IDS = tuple(f'D{i:02}' for i in range(1, 10))
LIMIT = 131072


def require(ok):
    if not ok:
        raise ValueError('Invalid private dialogue review receipt')


def keys(obj, expected):
    require(isinstance(obj, dict) and set(obj) == set(expected.split()))


def unique(pairs):
    result = {}
    for key, value in pairs:
        require(key not in result)
        result[key] = value
    return result


def clean(value):
    require(isinstance(value, str) and 0 < len(value) <= 4000 and value == value.strip())
    require(unicodedata.normalize('NFC', value) == value)
    require(not any(unicodedata.category(c).startswith('C') for c in value))


def packet_items(packet):
    keys(packet, 'status items')
    require(packet['status'] == 'BLIND_REVIEW_NOT_APPROVED')
    require(isinstance(packet['items'], list) and len(packet['items']) == len(IDS))
    out = {}
    for expected, item in zip(IDS, packet['items']):
        keys(item, 'itemId scriptZh questionVi optionsVi')
        require(item['itemId'] == expected)
        script = item['scriptZh']
        require(isinstance(script, str) and len(script.split('\n')) == 2)
        for line in script.split('\n'):
            clean(line)
        clean(item['questionVi'])
        keys(item['optionsVi'], 'A B C')
        for value in item['optionsVi'].values():
            clean(value)
        out[expected] = item
    return out


def template(packet, packet_hash):
    return {'status': TEMPLATE, 'packetSha256': packet_hash, 'responses': [
        {'itemId': qid, 'selectedOption': None, 'plausibleAlternatives': [],
         'evidenceZh': [], 'optionNotesVi': dict.fromkeys(LABELS, ''), 'ambiguityNoteVi': ''}
        for qid in packet_items(packet)]}


def verify(packet, packet_hash, receipt):
    items = packet_items(packet)
    keys(receipt, 'status packetSha256 responses')
    require(receipt['status'] == RESPONSE and receipt['packetSha256'] == packet_hash)
    require(isinstance(receipt['responses'], list) and len(receipt['responses']) == len(items))
    seen = set()
    counts = {'status': 'STRUCTURE_ONLY_NOT_APPROVED', 'items': len(items), 'selected': 0,
              'uncertain': 0, 'itemsWithAlternatives': 0, 'evidenceSpans': 0}
    for row in receipt['responses']:
        keys(row, 'itemId selectedOption plausibleAlternatives evidenceZh optionNotesVi ambiguityNoteVi')
        qid = row['itemId']
        require(isinstance(qid, str) and qid in items and qid not in seen)
        seen.add(qid)
        selected = row['selectedOption']
        require(selected is None or selected in LABELS)
        alternatives = row['plausibleAlternatives']
        require(isinstance(alternatives, list) and len(alternatives) <= len(LABELS))
        require(all(a in LABELS and a != selected for a in alternatives))
        require(len(set(alternatives)) == len(alternatives))
        evidence = row['evidenceZh']
        require(isinstance(evidence, list) and len(evidence) <= 12)
        require(selected is None or bool(evidence))
        for span in evidence:
            clean(span)
            require(any(span in line for line in items[qid]['scriptZh'].split('\n')))
        require(len(set(evidence)) == len(evidence))
        keys(row['optionNotesVi'], 'A B C')
        for note in row['optionNotesVi'].values():
            clean(note)
        clean(row['ambiguityNoteVi'])
        counts['selected'] += selected is not None
        counts['uncertain'] += selected is None
        counts['itemsWithAlternatives'] += bool(alternatives)
        counts['evidenceSpans'] += len(evidence)
    require(seen == set(items))
    return counts


def read_json(path, pin=None):
    require(path.is_file() and not path.is_symlink())
    limit = pin[0] if pin else LIMIT
    with path.open('rb') as stream:
        raw = stream.read(limit + 1)
    require(0 < len(raw) <= limit)
    sha = hashlib.sha256(raw).hexdigest()
    if pin:
        require(len(raw) == limit and sha == pin[1])
    return json.loads(raw, object_pairs_hook=unique), sha


def main(argv):
    try:
        require(len(argv) == 2)
        packet, sha = read_json(Path(argv[0]), PACKET_PIN)
        if argv[1] == '--template':
            result = template(packet, sha)
        else:
            receipt, _ = read_json(Path(argv[1]))
            result = verify(packet, sha, receipt)
    except (OSError, ValueError, KeyError, TypeError, AttributeError, RecursionError):
        print('BLOCKED: invalid private review packet or receipt', file=sys.stderr)
        return 2
    print(json.dumps(result, ensure_ascii=False, sort_keys=True, indent=2))
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
