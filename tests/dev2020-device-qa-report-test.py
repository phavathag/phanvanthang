#!/usr/bin/env python3
"""Synthetic CLI regression. Optional real pair check is read-only, not physical QA."""
import argparse
import copy
from datetime import datetime, timedelta, timezone
import json
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parents[1]
SCRIPTS = ('check-dev2020-device-qa.py', 'check-device-qa.py', 'pwa-release.py')


def run(script, *args):
    return subprocess.run([sys.executable, '-I', '-B', '-S', str(script), *map(str, args)],
                          capture_output=True, text=True, timeout=60, check=False)


def expect(result, code):
    assert result.returncode == code, (result.returncode, result.stderr)
    if code == 2:
        assert not result.stdout and 'no release approval' in result.stderr
        return None
    assert not result.stderr
    return json.loads(result.stdout)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--push', type=Path)
    parser.add_argument('--pr', type=Path)
    args = parser.parse_args()
    assert (args.push is None) == (args.pr is None)
    script = ROOT / 'scripts' / SCRIPTS[0]
    old = ROOT / 'scripts' / SCRIPTS[1]
    with tempfile.TemporaryDirectory(prefix='pvt-dev2020-tests-') as directory:
        root = Path(directory)
        path = root / 'report.json'
        def report(data):
            path.write_text(json.dumps(data), encoding='utf-8')
            return path
        blank = expect(run(script, '--template'), 0)
        previous = expect(run(old, '--template'), 0)
        assert blank['candidate']['build'] == 'dev.20.20' and previous['candidate']['build'] == 'dev.20.19'
        assert blank['candidate']['commit'] == '4ae1f416093f4865a96926637ab16349f438022622a08ecf488d070dbcb70adc'
        assert blank['owner_approval'] == 'PENDING'
        assert all(r == {'status': 'NOT RUN', 'observed_at': None, 'notes': None}
                   for r in (*blank['steps'].values(), *blank['audio'].values()))
        pending = expect(run(script, '--report', report(blank)), 1)
        assert pending['pair'] == 'NOT VERIFIED' and len(pending['blockers']) == 17
        assert pending['record_status'] == 'BLOCKED' and pending['release_approved'] is False
        # Complete invented records exercise structure only, never physical observations.
        complete = copy.deepcopy(blank)
        complete['environment'] = {key: 'SYNTHETIC' for key in blank['environment']}
        complete['environment'].update(native_zoom_percent=200, isolated_profile=True, synthetic_only=True)
        start = datetime(2026, 1, 1, tzinfo=timezone.utc)
        for index, key in enumerate(complete['steps'], start=1):
            complete['steps'][key] = {'status': 'PASS', 'notes': 'SYNTHETIC only',
                                      'observed_at': (start+timedelta(seconds=index)).isoformat()}
        for audio, step in [('online', 'D04'), ('offline', 'D08')]:
            complete['audio'][audio] = dict(complete['steps'][step])
        complete['timing'] = {'method': 'SYNTHETIC only', 'cold': [1,2,3], 'warm': [1,2,3], 'offline': [1,2,3]}
        checked = expect(run(script, '--report', report(complete)), 1)
        assert checked['blockers'] == ['external-verify-pair'] and checked['release_approved'] is False
        assert 'SYNTHETIC' not in json.dumps(checked)
        invalid = []
        def changed(data, edit):
            value = copy.deepcopy(data)
            edit(value)
            invalid.append(value)
        invalid.append(previous)
        changed(blank, lambda d: d.update(owner_approval='APPROVED'))
        changed(blank, lambda d: d['candidate'].update(revision='0'*64))
        changed(blank, lambda d: d['steps']['D01'].update(notes='SYNTHETIC'))
        changed(complete, lambda d: d['environment'].update(native_zoom_percent=100))
        changed(complete, lambda d: d['steps']['D08'].update(observed_at=d['steps']['D09']['observed_at']))
        changed(complete, lambda d: d['timing'].update(offline=[-1]))
        changed(complete, lambda d: d['environment'].update(synthetic_only=False))
        for data in invalid:
            expect(run(script, '--report', report(data)), 2)
        path.write_text('{"format":"a","format":"b"}', encoding='utf-8')
        expect(run(script, '--report', path), 2)
        expect(run(script, '--report', report(blank), '--push', root/'missing.zip'), 2)
        expect(run(script, '--template', '--push', root/'missing.zip'), 2)
        expect(run(old, '--report', report(blank)), 2)
        for name in SCRIPTS[1:]:
            copied = root / name
            for source in SCRIPTS:
                shutil.copyfile(ROOT/'scripts'/source, root/source)
            copied.write_bytes(copied.read_bytes()+b'\nraise RuntimeError("MUTATED")\n')
            expect(run(root/SCRIPTS[0], '--template'), 2)
        print('PASS 3 synthetic positive cases; 14/14 invalid controls rejected; no approval')
        if args.push is not None:
            pair = ['--push', args.push, '--pr', args.pr]
            checked = expect(run(script, '--report', report(blank), *pair), 1)
            assert checked['pair'] == 'VERIFIED IN THIS INVOCATION' and len(checked['blockers']) == 16
            assert checked['release_approved'] is False
            checked = expect(run(script, '--report', report(complete), *pair), 0)
            assert checked['record_status'] == 'RECORDS COMPLETE / NOT APPROVAL'
            assert checked['owner_approval'] == 'PENDING' and checked['release_approved'] is False
            expect(run(script, '--report', report(blank), '--push', args.pr, '--pr', args.push), 2)
            expect(run(script, '--report', path, '--push', args.push, '--pr', args.push), 2)
            truncated = root/'truncated.zip'
            truncated.write_bytes(args.push.read_bytes()[:-1])
            expect(run(script, '--report', path, '--push', truncated, '--pr', args.pr), 2)
            print('PASS real pinned pair: blank BLOCKED 16; synthetic complete NOT APPROVAL; 3/3 wrong pair controls rejected')


if __name__ == '__main__':
    main()
