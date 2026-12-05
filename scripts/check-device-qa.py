#!/usr/bin/env python3
"""Read-only report check for the pinned Dev.20.19 desktop QA candidate."""
import argparse
from datetime import datetime
import importlib.util
import json
import math
from pathlib import Path
import re
from statistics import median
import sys
import zipfile

SPEC = importlib.util.spec_from_file_location('pwa_release', Path(__file__).with_name('pwa-release.py'))
release = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(release)

# Exact trusted CI evidence in DEVICE_QA.md section 1, not the current tooling HEAD.
PIN = {
    'build': 'dev.20.19',
    'commit': 'bd5690f953054e71bcec79bb420efb2410510edc0abdea2209fc70479f4c626f',
    'revision': '5463d683c90a44597569637daf2ea262d36bcfe2dbad3a46e2a38849ead14841',
    'push_sha256': '0f8728f8ebc07775ef83529aa12be7d68a0edf1b34b0221c12ddab0618abfa1c',
    'pr_sha256': '90666e77bfabd08bab3663f64ce780818a4e844a5564a87fc6c688fd44ed8127',
    'files': 71, 'bytes': 1010528,
}
STEP_IDS = ('D01', 'D02', 'D03', 'D04', 'D05', 'D06', 'D07', 'D09', 'D10', 'D08')
AUDIO_IDS = ('online', 'offline')
TIMING_IDS = ('cold', 'warm', 'offline')
TEXT_ENV = ('device', 'os', 'browser', 'version', 'viewport', 'reader',
            'os_text_size', 'local_voice', 'network', 'cache')
LIMIT = 256 * 1024
STATES = ('NOT RUN', 'PASS', 'FAIL', 'BLOCKED')


def require(ok, message):
    if not ok:
        raise ValueError(message)


def fields(obj, keys):
    require(isinstance(obj, dict) and set(obj) == set(keys), 'Invalid report fields')


def text(value):
    return isinstance(value, str) and 0 < len(value.strip()) <= 1000 and len(value) <= 1000


def pending():
    return {'status': 'NOT RUN', 'observed_at': None, 'notes': None}


def template(pin=PIN):
    return {
        'format': 'pvt-desktop-qa-v1', 'candidate': dict(pin),
        'scope': 'desktop-loopback-synthetic-only',
        'environment': {**dict.fromkeys(TEXT_ENV), 'native_zoom_percent': None,
                        'isolated_profile': None, 'synthetic_only': None},
        'steps': {key: pending() for key in STEP_IDS},
        'audio': {key: pending() for key in AUDIO_IDS},
        'timing': {'method': None, **{key: [] for key in TIMING_IDS}},
        'owner_approval': 'PENDING',
    }


def timestamp(value):
    require(isinstance(value, str) and re.fullmatch(
        r'\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)', value),
        'Expected timestamp with explicit offset')
    result = datetime.fromisoformat(value.replace('Z', '+00:00'))
    require(result.utcoffset() is not None, 'Timezone required')
    return result


def check_records(rows, keys):
    fields(rows, keys)
    times = {}
    for key in keys:
        row = rows[key]
        fields(row, ('status', 'observed_at', 'notes'))
        require(isinstance(row['status'], str) and row['status'] in STATES, 'Invalid status')
        if row['status'] == 'NOT RUN':
            require(row['observed_at'] is None and row['notes'] is None, 'NOT RUN must be empty')
        else:
            require(text(row['notes']), 'Actual observation or blocker required')
            times[key] = timestamp(row['observed_at'])
    return times


def validate_report(data, pin=PIN):
    fields(data, template(pin))
    require(data['format'] == 'pvt-desktop-qa-v1'
            and data['scope'] == 'desktop-loopback-synthetic-only'
            and data['owner_approval'] == 'PENDING', 'Unsupported report or approval')
    fields(data['candidate'], pin)
    require(all(type(data['candidate'][k]) is type(v) and data['candidate'][k] == v
                for k, v in pin.items()), 'Wrong candidate')
    env = data['environment']
    fields(env, (*TEXT_ENV, 'native_zoom_percent', 'isolated_profile', 'synthetic_only'))
    require(all(env[k] is None or text(env[k]) for k in TEXT_ENV), 'Invalid environment')
    require(all(env[k] is None or type(env[k]) is bool for k in ('isolated_profile', 'synthetic_only')),
            'Invalid isolation declaration')
    zoom = env['native_zoom_percent']
    require(zoom is None or (type(zoom) is int and 25 <= zoom <= 1000), 'Invalid zoom')

    step_times = check_records(data['steps'], STEP_IDS)
    audio_times = check_records(data['audio'], AUDIO_IDS)
    steps, audio = data['steps'], data['audio']
    if step_times or audio_times:
        require(all(text(env[k]) for k in ('device', 'os', 'browser', 'version',
                                           'viewport', 'network', 'cache')),
                'Record the actual test environment')
    if steps['D08']['status'] in ('PASS', 'FAIL'):
        require(all(k in step_times for k in ('D09', 'D10')), 'Record D09/D10 before offline')
        require(all(at < step_times['D08'] for k, at in step_times.items() if k != 'D08'),
                'D08 must be last (distinct completion timestamps)')
    if steps['D02']['status'] == 'PASS':
        require(zoom == 200, 'Record actual native 200% zoom')
    if steps['D03']['status'] == 'PASS':
        require(text(env['reader']), 'Record actual screen reader')
    if any(audio[key]['status'] == 'PASS' for key in AUDIO_IDS):
        require(text(env['local_voice']), 'Record actual local voice')
    if audio['offline']['status'] == 'PASS':
        require(steps['D08']['status'] == 'PASS', 'Offline audio PASS needs offline step PASS')
    if audio['online']['status'] == 'PASS':
        require(steps['D04']['status'] in ('PASS', 'FAIL'), 'Online audio needs observed D04')
    # Audio records belong to the corresponding step, not merely to this report.
    # Equal timestamps are allowed for an audio check and its enclosing step.
    for audio_id, step_id in (('online', 'D04'), ('offline', 'D08')):
        if audio_id not in audio_times:
            continue
        require(step_id in step_times, 'Audio record needs its enclosing step')
        require(audio_times[audio_id] <= step_times[step_id], 'Audio after step completion')
        if audio[audio_id]['status'] in ('PASS', 'FAIL'):
            require(steps[step_id]['status'] in ('PASS', 'FAIL'), 'Audio needs observed step')
    if 'offline' in audio_times and steps['D08']['status'] in ('PASS', 'FAIL'):
        require(all(at < audio_times['offline'] for k, at in step_times.items() if k != 'D08'),
                'Offline audio must follow recorded online steps')
    if audio_times.keys() >= {'online', 'offline'}:
        require(audio_times['online'] < audio_times['offline'], 'Audio order mismatch')

    timing = data['timing']
    fields(timing, ('method', *TIMING_IDS))
    metrics = {}
    for key in TIMING_IDS:
        values = timing[key]
        require(isinstance(values, list) and len(values) <= 100 and all(
            type(v) in (int, float) and 0 < v <= 3600000 and math.isfinite(v) for v in values),
            'Invalid measured milliseconds')
        metrics[key] = {'count': len(values), 'median_ms': median(values) if values else None,
                        'min_ms': min(values) if values else None, 'max_ms': max(values) if values else None}
    measured = any(metrics[k]['count'] for k in TIMING_IDS)
    require(text(timing['method']) if measured else timing['method'] is None, 'Record measurement method')
    if measured:
        require(all(text(env[k]) for k in ('device', 'os', 'browser', 'version',
                                           'viewport', 'network', 'cache')), 'Record measurement environment')
    if timing['offline']:
        require(steps['D08']['status'] in ('PASS', 'FAIL'), 'Offline measurement needs observed D08')
    if any(row['status'] == 'PASS' for row in (*steps.values(), *audio.values())) or measured:
        require(env['isolated_profile'] is True and env['synthetic_only'] is True,
                'PASS or timing requires isolated synthetic QA')
    blockers = [k for k in STEP_IDS if steps[k]['status'] != 'PASS']
    blockers += ['audio-' + k for k in AUDIO_IDS if audio[k]['status'] != 'PASS']
    blockers += ['timing-' + k for k in TIMING_IDS if metrics[k]['count'] < 3]
    if env['isolated_profile'] is not True or env['synthetic_only'] is not True:
        blockers.append('isolated-synthetic-profile')
    return blockers, metrics


def verify_pair(push, pr, pin=PIN):
    meta = release.verify_ci_pair(push, pr, pin['commit'], pin['revision'],
                                  pin['push_sha256'], pin['pr_sha256'])
    require(len(meta['files']) == pin['files'] and
            sum(v['bytes'] for v in meta['files'].values()) == pin['bytes'], 'Wrong pinned inventory')


def inspect(data, push=None, pr=None, pin=PIN):
    blockers, metrics = validate_report(data, pin)
    require((push is None) == (pr is None), 'Both ZIPs required together')
    pair = 'NOT VERIFIED'
    if push is not None:
        verify_pair(push, pr, pin)
        pair = 'VERIFIED IN THIS INVOCATION'
    else:
        blockers.append('external-verify-pair')
    # Never echo report paths, notes, voice names, machine info or measurement method.
    return {'format': 'pvt-desktop-qa-check-v1', 'candidate': dict(pin),
            'pair': pair, 'manual_status': {k: data['steps'][k]['status'] for k in STEP_IDS},
            'audio_status': {k: data['audio'][k]['status'] for k in AUDIO_IDS},
            'timing': metrics, 'blockers': blockers,
            'record_status': 'BLOCKED' if blockers else 'RECORDS COMPLETE / NOT APPROVAL',
            'owner_approval': 'PENDING', 'release_approved': False}


def read_report(path):
    require(not path.is_symlink() and path.is_file(), 'Expected regular report')
    with path.open('rb') as stream:
        raw = stream.read(LIMIT + 1)
    require(0 < len(raw) <= LIMIT, 'Invalid report size')

    def reject_constant(_):
        raise ValueError('Invalid numeric value')
    return json.loads(raw.decode('utf-8'), object_pairs_hook=release.unique_object,
                      parse_constant=reject_constant)


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument('--template', action='store_true', help='Print blank report JSON, no file write')
    group.add_argument('--report', type=Path, help='Local manual report')
    parser.add_argument('--push', type=Path, help='Pinned push ZIP')
    parser.add_argument('--pr', type=Path, help='Pinned PR ZIP')
    args = parser.parse_args(argv)
    try:
        if args.template:
            require(args.push is None and args.pr is None, 'Template does not verify archives')
            print(json.dumps(template(), indent=2, ensure_ascii=True))
            return 0
        result = inspect(read_report(args.report), args.push, args.pr)
    except (OSError, ValueError, TypeError, OverflowError, RecursionError, RuntimeError, zipfile.BadZipFile):
        print('FAIL: invalid report or pinned artifact verification failed; no release approval.', file=sys.stderr)
        return 2
    print(json.dumps(result, indent=2, ensure_ascii=True))
    return 1 if result['blockers'] else 0


if __name__ == '__main__':
    sys.exit(main())
