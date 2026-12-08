"""Synthetic tests: never claim a physical device or actual candidate ZIP was tested."""
import copy
import hashlib
import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest
import zipfile

ROOT = Path(__file__).resolve().parents[1]
SCRIPT = ROOT / 'scripts/check-device-qa.py'
spec = importlib.util.spec_from_file_location('device_qa', SCRIPT)
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)


def full(pin=module.PIN):
    data = module.template(pin)
    data['environment'].update({k: 'synthetic-test-only' for k in module.TEXT_ENV})
    data['environment'].update(native_zoom_percent=200, isolated_profile=True, synthetic_only=True)
    for i, row in enumerate(data['steps'].values(), 1):
        row.update(status='PASS', observed_at=f'2026-01-01T01:{i:02d}:00Z', notes='test-only-not-real')
    data['audio']['online'].update(status='PASS', observed_at='2026-01-01T01:04:00Z', notes='test-only')
    data['audio']['offline'].update(status='PASS', observed_at='2026-01-01T01:10:00Z', notes='test-only')
    data['timing'].update(method='synthetic-test-only', cold=[30, 10, 20],
                          warm=[9, 6, 3, 12], offline=[5, 8, 6])
    return data


class DeviceQA(unittest.TestCase):
    def test_blank_report_is_blocked_and_pin_matches_docs(self):
        result = module.inspect(module.template())
        self.assertEqual(result['record_status'], 'BLOCKED')
        self.assertEqual(result['pair'], 'NOT VERIFIED')
        self.assertEqual(len(result['blockers']), 17)
        self.assertFalse(result['release_approved'])
        docs = (ROOT / 'docs/DEVICE_QA.md').read_text(encoding='utf-8').split('## 1.00.')[0]
        for key in ('build', 'commit', 'revision', 'push_sha256', 'pr_sha256'):
            self.assertIn(module.PIN[key], docs)
        self.assertIn(str(module.PIN['files']) + ' files', docs)
        self.assertIn(str(module.PIN['bytes']) + ' bytes', docs)

    def test_pin_status_and_owner_approval_fail_closed(self):
        for key, value in (('build', 'dev.other'), ('commit', 'a'*64),
                           ('revision', 'b'*64), ('push_sha256', 'c'*64),
                           ('pr_sha256', 'd'*64), ('files', 70), ('bytes', 1010528.0)):
            data = module.template()
            data['candidate'][key] = value
            with self.subTest(key=key), self.assertRaises(ValueError):
                module.inspect(data)
        data = module.template()
        data['owner_approval'] = 'APPROVED'
        with self.assertRaises(ValueError):
            module.inspect(data)

    def test_records_require_notes_timezone_and_exact_ids(self):
        for change in (
            lambda d: d['steps']['D01'].update(status='PASS'),
            lambda d: d['steps']['D01'].update(notes='unrun note'),
            lambda d: d['steps'].pop('D10'),
            lambda d: d['steps']['D01'].update(status='SKIP'),
            lambda d: d['audio']['online'].update(status='BLOCKED', notes='blocked', observed_at='2026-01-01T00:00:00'),
        ):
            data = module.template()
            change(data)
            with self.assertRaises(ValueError):
                module.inspect(data)

    def test_offline_order_uses_actual_offset_aware_time(self):
        data = full()
        data['steps']['D10']['observed_at'] = '2026-01-01T08:09:00+07:00'
        self.assertEqual(module.inspect(data)['blockers'], ['external-verify-pair'])
        data['steps']['D10']['observed_at'] = '2026-01-01T08:11:00+07:00'
        with self.assertRaises(ValueError):
            module.inspect(data)
        data = full()
        data['steps']['D09'] = module.pending()
        with self.assertRaises(ValueError):
            module.inspect(data)
        data = full()
        data['steps']['D09']['status'] = 'BLOCKED'
        self.assertIn('D09', module.inspect(data)['blockers'])

    def test_audio_records_are_inside_enclosing_step_and_after_online_steps(self):
        # Valid: equivalent UTC timestamps with a different explicit offset.
        data = full()
        data['audio']['online']['observed_at'] = '2026-01-01T08:04:00+07:00'
        data['audio']['offline']['observed_at'] = '2026-01-01T08:09:30+07:00'
        self.assertEqual(module.inspect(data)['blockers'], ['external-verify-pair'])
        for change in (
            lambda d: d['audio']['online'].update(observed_at='2026-01-01T01:04:01Z'),
            lambda d: d['audio']['offline'].update(observed_at='2026-01-01T01:09:00Z'),
            lambda d: d['audio']['offline'].update(observed_at='2026-01-01T01:10:01Z'),
            lambda d: (d['steps'].update(D04=module.pending()), d['audio']['online'].update(status='FAIL')),
            lambda d: (d['steps'].update(D08=module.pending()), d['audio']['offline'].update(status='FAIL')),
            lambda d: (d['steps']['D08'].update(status='BLOCKED'), d['audio']['offline'].update(status='FAIL')),
        ):
            data = full()
            change(data)
            with self.assertRaises(ValueError):
                module.inspect(data)
        # An actual blocker is still a legitimate record, never a PASS.
        data = full()
        data['steps']['D08']['status'] = 'BLOCKED'
        data['audio']['offline']['status'] = 'BLOCKED'
        data['timing']['offline'] = []
        self.assertIn('audio-offline', module.inspect(data)['blockers'])

    def test_timestamp_rejects_noncanonical_offsets(self):
        for stamp in ('2026-01-01T01:04:00+00:60', '2026-01-01T01:04:00-01:99',
                      '2026-01-01T01:04:00+24:00'):
            with self.subTest(stamp=stamp), self.assertRaises(ValueError):
                module.timestamp(stamp)
        self.assertEqual(module.timestamp('2026-01-01T08:04:00+07:00'),
                         module.timestamp('2026-01-01T01:04:00Z'))

    def test_environment_and_actual_audio_fields(self):
        for key, value in (('isolated_profile', False), ('synthetic_only', False),
                           ('native_zoom_percent', 100), ('reader', None), ('local_voice', None),
                           ('version', None)):
            data = full()
            data['environment'][key] = value
            with self.subTest(key=key), self.assertRaises(ValueError):
                module.inspect(data)
        data = full()
        data['steps']['D08']['status'] = 'FAIL'
        with self.assertRaises(ValueError):
            module.inspect(data)
        data['audio']['offline']['status'] = 'BLOCKED'
        result = module.inspect(data)
        self.assertIn('audio-offline', result['blockers'])

    def test_timing_counts_median_and_no_note_disclosure(self):
        data = full()
        result = module.inspect(data)
        self.assertEqual(result['timing']['cold'], {'count': 3, 'median_ms': 20, 'min_ms': 10, 'max_ms': 30})
        self.assertEqual(result['timing']['warm']['median_ms'], 7.5)
        self.assertNotIn('synthetic-test-only', json.dumps(result))
        self.assertNotIn('test-only-not-real', json.dumps(result))
        for bad in (True, 0, -1, float('inf'), float('nan'), '12', 3600001):
            data = full()
            data['timing']['cold'] = [1, 2, bad]
            with self.subTest(bad=bad), self.assertRaises(ValueError):
                module.inspect(data)
        data = full()
        data['timing']['cold'] = [1, 2]
        self.assertIn('timing-cold', module.inspect(data)['blockers'])
        data['timing']['method'] = None
        with self.assertRaises(ValueError):
            module.inspect(data)

    def test_real_verifier_with_synthetic_zip_pair(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp) / 'build'
            for name in module.release.REQUIRED:
                p = root / name
                p.parent.mkdir(parents=True, exist_ok=True)
                p.write_bytes(('fixture:' + name).encode())
            meta = module.release.seal(root, 'a'*64)
            push, pr = Path(tmp)/'push.zip', Path(tmp)/'pr.zip'
            for path, compression in ((push, zipfile.ZIP_STORED), (pr, zipfile.ZIP_DEFLATED)):
                with zipfile.ZipFile(path, 'w', compression=compression) as archive:
                    for name in sorted(set(meta['files']) | {module.release.MANIFEST}):
                        archive.write(root/name, name)
            pin = {**module.PIN, 'commit': meta['commit'], 'revision': meta['revision'],
                   'files': len(meta['files']), 'bytes': sum(v['bytes'] for v in meta['files'].values()),
                   'push_sha256': hashlib.sha256(push.read_bytes()).hexdigest(),
                   'pr_sha256': hashlib.sha256(pr.read_bytes()).hexdigest()}
            before = (push.read_bytes(), pr.read_bytes())
            data = full(pin)
            result = module.inspect(data, push, pr, pin)
            self.assertEqual(result['pair'], 'VERIFIED IN THIS INVOCATION')
            self.assertEqual(result['record_status'], 'RECORDS COMPLETE / NOT APPROVAL')
            self.assertFalse(result['release_approved'])
            self.assertEqual(module.inspect(module.template(pin), push, pr, pin)['record_status'], 'BLOCKED')
            with self.assertRaises(ValueError):
                module.inspect(data, push, push, pin)
            with self.assertRaises(ValueError):
                module.inspect(data, push, None, pin)
            with self.assertRaises(ValueError):
                module.inspect(data, pr, push, pin)
            self.assertEqual((push.read_bytes(), pr.read_bytes()), before)

    def test_cli_template_pending_malformed_and_no_write(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / 'private-report.json'
            def run(*args):
                return subprocess.run([sys.executable, str(SCRIPT), *args], capture_output=True, check=False)
            result = run('--template')
            self.assertEqual(result.returncode, 0)
            self.assertEqual(json.loads(result.stdout), module.template())
            path.write_bytes(result.stdout)
            before = path.read_bytes()
            result = run('--report', str(path))
            self.assertEqual(result.returncode, 1)
            self.assertEqual(json.loads(result.stdout)['record_status'], 'BLOCKED')
            self.assertEqual(path.read_bytes(), before)
            self.assertEqual(list(Path(tmp).iterdir()), [path])
            for bad in (b'{"private-secret":1,"private-secret":2}', b'{"x":NaN}',
                        b'\xff', b' '* (module.LIMIT+1)):
                path.write_bytes(bad)
                result = run('--report', str(path))
                self.assertEqual(result.returncode, 2)
                self.assertNotIn(b'private-secret', result.stdout + result.stderr)
                self.assertNotIn(b'private-report', result.stdout + result.stderr)
                self.assertEqual(path.read_bytes(), bad)


if __name__ == '__main__':
    unittest.main()
