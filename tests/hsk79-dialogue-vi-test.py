#!/usr/bin/env python3
import copy
import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

PATH = Path(__file__).resolve().parents[1] / 'scripts' / 'verify-hsk79-dialogue-vi.py'
spec = importlib.util.spec_from_file_location('dialogue_vi', PATH)
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)


def fixture():
    roles = list(mod.ROLES)
    source = {'metadata': {'level': '7-9'}, 'exams': []}
    entries = []
    for i in range(1, 4):
        questions = []
        for j in range(3):
            qid = f'synthetic-{i}-{j}'
            turns = [{'sourceRole': role, 'clauses': [{'zh': '\u597d 27%\uff0c', 'vi': 'Tot 27%,'},
                        {'zh': '\u597d\u3002', 'vi': 'tot.'}]} for role in roles[2:] if j == 1]
            if not turns:
                turns = [{'sourceRole': role, 'clauses': [{'zh': '\u597d\u3002', 'vi': 'Tot.'}]} for role in roles[:2]]
            zh = '\n'.join(t['sourceRole'] + mod.COLON + ''.join(c['zh'] for c in t['clauses']) for t in turns)
            vi = '\n'.join(mod.ROLES[t['sourceRole']] + ': ' + ' '.join(c['vi'] for c in t['clauses']) for t in turns)
            questions.append({'id': qid, 'type': 'mcq', 'audio_script_zh': zh, 'audio_translation_vi': 'old'})
            entries.append({'questionId': qid, 'sourceScriptSha256': mod.digest(zh.encode()),
                            'originalTranslationSha256': mod.digest(b'old'), 'turns': turns,
                            'replacementTranslationVi': vi, 'editorialNoteVi': 'Draft note'})
        source['exams'].append({'exam_number': i, 'sections': [{'section_id': 'listening',
                                'parts': [{'part_number': 2, 'questions': questions}]}]})
    return source, {'sourceSha256': mod.SOURCE_SHA, 'status': mod.STATUS, 'convention': mod.CONVENTION, 'entries': entries}


class DialogueViTests(unittest.TestCase):
    def test_full_and_nonmutation(self):
        source, draft = fixture()
        before = copy.deepcopy((source, draft))
        self.assertEqual(mod.verify(source, draft), {'status': mod.STATUS, 'alignedDialogues': 9,
                         'alignedTurns': 18, 'alignedChunks': 24, 'numericTokensPreserved': 6})
        self.assertEqual((source, draft), before)

    def test_reject_loss_or_wrong_order(self):
        for change in (lambda e: e['turns'].pop(), lambda e: e['turns'].reverse(),
                       lambda e: e['turns'][0]['clauses'].pop(),
                       lambda e: e['turns'][0]['clauses'].reverse(),
                       lambda e: e['turns'][0]['clauses'][0].__setitem__('zh', '\u597d')):
            source, draft = fixture()
            change(draft['entries'][1])
            with self.assertRaises(ValueError):
                mod.verify(source, draft)

    def test_reject_numbers_even_with_updated_render(self):
        for value in ('Tot 28%,', 'Tot 27,', 'Tot 27% 7%,', 'Tot,'):
            source, draft = fixture()
            e = draft['entries'][1]
            e['turns'][0]['clauses'][0]['vi'] = value
            e['replacementTranslationVi'] = '\n'.join(mod.ROLES[t['sourceRole']] + ': ' + ' '.join(c['vi'] for c in t['clauses']) for t in e['turns'])
            with self.assertRaises(ValueError):
                mod.verify(source, draft)

    def test_reject_invalid_text_and_render(self):
        for value in ('', ' ', '\u597d', 'Tot\nTot', ' Tot'):
            source, draft = fixture()
            draft['entries'][0]['turns'][0]['clauses'][0]['vi'] = value
            with self.assertRaises(ValueError):
                mod.verify(source, draft)
        source, draft = fixture()
        draft['entries'][0]['replacementTranslationVi'] = 'different'
        with self.assertRaises(ValueError):
            mod.verify(source, draft)

    def test_reject_hash_scope_and_duplicate_keys(self):
        for change in (lambda d: d['entries'].pop(), lambda d: d['entries'].__setitem__(1, d['entries'][0]),
                       lambda d: d.__setitem__('status', 'APPROVED'), lambda d: d.__setitem__('sourceSha256', 'wrong'),
                       lambda d: d['entries'][0].__setitem__('sourceScriptSha256', 'wrong'),
                       lambda d: d['entries'][0].__setitem__('originalTranslationSha256', 'wrong')):
            source, draft = fixture()
            change(draft)
            with self.assertRaises(ValueError):
                mod.verify(source, draft)
        with self.assertRaises(ValueError):
            json.loads('{"x":1,"x":2}', object_pairs_hook=mod.unique)

    def test_cli_rejects_unpinned_missing_and_symlink(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / 'wrong.json'
            path.write_bytes(b'x' * 123919)
            link = Path(tmp) / 'link.json'
            link.symlink_to(path)
            for candidate in (path, link, Path(tmp) / 'missing.json'):
                run = subprocess.run([sys.executable, '-I', '-B', '-S', str(PATH), str(candidate), str(path)],
                                     capture_output=True, text=True)
                self.assertEqual(run.returncode, 2)
                self.assertEqual(run.stdout, '')
                self.assertNotIn(str(candidate), run.stderr)
            self.assertEqual(path.read_bytes(), b'x' * 123919)


if __name__ == '__main__':
    unittest.main()
