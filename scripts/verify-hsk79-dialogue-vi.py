#!/usr/bin/env python3
"""Check private translation alignment; never apply or approve content."""
import hashlib
import json
from pathlib import Path
import re
import sys

SOURCE_SHA = '7db783ff0dfead67e84ecbf5e1c25d310092781ae5d81ac787b9e21e53d5b157'
STATUS = 'DRAFT_NOT_APPROVED_NOT_IMPORTED'
CONVENTION = 'vi-clause-aligned-dialogue-draft'
ROLES = {'\u7537': 'Nam', '\u5973': 'N\u1eef', '\u4e3b\u6301\u4eba': 'MC', '\u5b66\u8005': 'H\u1ecdc gi\u1ea3'}
COLON = '\uff1a'


def require(ok):
    if not ok:
        raise ValueError('Invalid private translation draft')


def digest(raw):
    return hashlib.sha256(raw).hexdigest()


def unique(pairs):
    result = {}
    for key, value in pairs:
        require(key not in result)
        result[key] = value
    return result


def exact_keys(obj, keys):
    require(isinstance(obj, dict) and set(obj) == set(keys.split()))


def candidates(source):
    require(source['metadata']['level'] == '7-9')
    exams = source['exams']
    require(isinstance(exams, list) and len(exams) == 3)
    result = {}
    for number, exam in enumerate(exams, 1):
        require(type(exam['exam_number']) is int and exam['exam_number'] == number)
        sections = [s for s in exam['sections'] if s['section_id'] == 'listening']
        require(len(sections) == 1)
        parts = [p for p in sections[0]['parts'] if type(p['part_number']) is int and p['part_number'] == 2]
        require(len(parts) == 1)
        questions = parts[0]['questions']
        require(isinstance(questions, list) and len(questions) == 3)
        for q in questions:
            qid = q['id']
            require(q['type'] == 'mcq' and isinstance(qid, str) and bool(qid.strip()) and qid not in result)
            result[qid] = q
    return result


def vi_text(value):
    require(isinstance(value, str) and bool(value) and value == value.strip())
    require(not re.search(r'[\x00-\x1f\x7f\u3400-\u4dbf\u4e00-\u9fff]', value))
    require(bool(re.search(r'[A-Za-z]', value)))


def numbers(text):
    return re.findall(r'[0-9]+(?:[.,][0-9]+)?\s*%|[0-9]+(?:[.,][0-9]+)?', text)


def verify(source, draft):
    exact_keys(draft, 'sourceSha256 status convention entries')
    require(draft['sourceSha256'] == SOURCE_SHA and draft['status'] == STATUS and draft['convention'] == CONVENTION)
    expected = candidates(source)
    require(isinstance(draft['entries'], list) and len(draft['entries']) == len(expected))
    seen = set()
    turns = chunks = numeric = 0
    for entry in draft['entries']:
        exact_keys(entry, 'questionId sourceScriptSha256 originalTranslationSha256 turns replacementTranslationVi editorialNoteVi')
        qid = entry['questionId']
        require(isinstance(qid, str) and qid in expected and qid not in seen)
        seen.add(qid)
        q = expected[qid]
        raw = q['audio_script_zh']
        require(entry['sourceScriptSha256'] == digest(raw.encode('utf-8')))
        require(entry['originalTranslationSha256'] == digest(q['audio_translation_vi'].encode('utf-8')))
        vi_text(entry['editorialNoteVi'])
        source_turns = raw.split('\n')
        require(len(source_turns) == 2 and isinstance(entry['turns'], list) and len(entry['turns']) == 2)
        rendered = []
        for line, turn in zip(source_turns, entry['turns']):
            role, sep, body = line.partition(COLON)
            require(sep == COLON and role in ROLES and bool(body))
            exact_keys(turn, 'sourceRole clauses')
            require(turn['sourceRole'] == role and isinstance(turn['clauses'], list) and bool(turn['clauses']))
            zh, vi = [], []
            for clause in turn['clauses']:
                exact_keys(clause, 'zh vi')
                require(isinstance(clause['zh'], str) and bool(clause['zh'].strip()))
                vi_text(clause['vi'])
                a = [re.sub(r'\s+', '', n) for n in numbers(clause['zh'])]
                b = [re.sub(r'\s+', '', n) for n in numbers(clause['vi'])]
                require(a == b)
                numeric += len(a)
                zh.append(clause['zh'])
                vi.append(clause['vi'])
                chunks += 1
            require(''.join(zh) == body)
            rendered.append(ROLES[role] + ': ' + ' '.join(vi))
            turns += 1
        require(entry['replacementTranslationVi'] == '\n'.join(rendered))
    require(seen == set(expected))
    return {'status': STATUS, 'alignedDialogues': len(seen), 'alignedTurns': turns,
            'alignedChunks': chunks, 'numericTokensPreserved': numeric}


def main(argv):
    if len(argv) != 2:
        print('Usage: verify-hsk79-dialogue-vi.py PRIVATE_SOURCE PRIVATE_DRAFT', file=sys.stderr)
        return 2
    try:
        src, draft = (Path(p) for p in argv)
        require(src.is_file() and not src.is_symlink() and src.stat().st_size == 123919)
        with src.open('rb') as stream:
            raw = stream.read(123920)
        require(len(raw) == 123919 and digest(raw) == SOURCE_SHA)
        require(draft.is_file() and not draft.is_symlink() and 0 < draft.stat().st_size <= 131072)
        with draft.open('rb') as stream:
            data = stream.read(131073)
        require(0 < len(data) <= 131072)
        result = verify(json.loads(raw, object_pairs_hook=unique), json.loads(data, object_pairs_hook=unique))
    except (OSError, ValueError, KeyError, TypeError, AttributeError, RecursionError):
        print('BLOCKED: invalid private source or translation draft', file=sys.stderr)
        return 2
    print(json.dumps(result, sort_keys=True))
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
