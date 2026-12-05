"""Exercise the real readback shell with fake commands; no network or secrets."""
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

SCRIPT = Path(__file__).resolve().parents[1] / 'scripts/readback-ci-upload.sh'
SHA = 'a' * 64
MOCK = r'''
import json, os, sys
from pathlib import Path
name = Path(sys.argv[0]).name
args = sys.argv[1:]
log = Path(os.environ['MOCK_LOG'])
events = [json.loads(line) for line in log.read_text().splitlines()] if log.exists() else []
event = {'name': name}
if name == 'curl':
    kind = 'zip' if args[-1].endswith('/zip') else 'metadata'
    event['kind'] = kind
    event['output'] = args[args.index('-o')+1]
    event['clean'] = not Path(event['output']).exists()
    assert args[0] == '-q' and '--fail' in args and '--location-trusted' not in args
    assert args[args.index('--proto')+1] == '=https' and args[args.index('--proto-redir')+1] == '=https'
    assert args[args.index('--write-out')+1] == '%{http_code}'
    assert args[-1] == 'https://api.github.com/repos/example/repo/actions/artifacts/21' + ('/zip' if kind == 'zip' else '')
    assert ('--location' in args) == (kind == 'zip')
    assert args[args.index('--max-filesize')+1] == ('67108864' if kind == 'zip' else '1048576')
    plan = json.loads(os.environ['MOCK_PLAN'])
    index = sum(e['name'] == 'curl' for e in events)
    rc, status = plan[index]
    Path(event['output']).write_bytes(b'mock response')
    print(status, end='')
elif name == 'sleep':
    event['seconds'] = int(args[0])
    rc = 0
elif name == 'git':
    assert args == ['rev-parse', 'HEAD']
    print('a' * 64)
    rc = 0
elif name == 'python3':
    event['args'] = args
    event['token_present'] = 'GH_TOKEN' in os.environ
    assert not event['token_present']
    assert Path(args[args.index('--archive')+1]).read_bytes() == b'mock response'
    assert Path(args[args.index('--metadata')+1]).read_bytes() == b'mock response'
    assert args[args.index('--commit')+1] == 'a' * 64
    assert args[args.index('--artifact-id')+1] == '21'
    assert args[args.index('--upload-digest')+1] == 'b' * 64
    rc = int(os.environ.get('MOCK_VERIFY_RC', '0'))
else:
    raise AssertionError(name)
with log.open('a') as out:
    out.write(json.dumps(event)+'\n')
sys.exit(rc)
'''


class ReadbackTest(unittest.TestCase):
    def run_readback(self, plan, profile='pvt-vitest-coverage', verify_rc=0, **overrides):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            log = root / 'events.jsonl'
            for name in ('curl', 'sleep', 'git', 'python3'):
                path = root / name
                path.write_text('#!' + sys.executable + '\n' + MOCK, encoding='utf-8')
                path.chmod(0o700)
            env = dict(os.environ, PATH=str(root) + os.pathsep + os.environ['PATH'],
                       GH_TOKEN='synthetic-not-a-secret', GITHUB_API_URL='https://api.github.com',
                       GITHUB_REPOSITORY='example/repo', GITHUB_RUN_ID='11', GITHUB_REPOSITORY_ID='31',
                       ARTIFACT_ID='21', UPLOAD_DIGEST='b' * 64, MOCK_LOG=str(log),
                       MOCK_PLAN=json.dumps(plan), MOCK_VERIFY_RC=str(verify_rc))
            env.update(overrides)
            result = subprocess.run(['bash', str(SCRIPT), profile], env=env, capture_output=True,
                                    text=True, timeout=10, cwd=root)
            events = [json.loads(line) for line in log.read_text().splitlines()] if log.exists() else []
            self.assertNotIn('synthetic-not-a-secret', result.stdout + result.stderr)
            for event in events:
                if event['name'] == 'curl':
                    self.assertTrue(event['clean'])
                    self.assertFalse(Path(event['output']).exists(), 'temporary download not cleaned')
            return result, events

    def test_immediate_success_all_four_profiles(self):
        for profile in ('pvt-vitest-coverage', 'pvt-v3-preview', 'pvt-architecture-preview', 'pvt-react-pwa-preview'):
            with self.subTest(profile=profile):
                r, events = self.run_readback([(0, '200'), (0, '200')], profile)
                self.assertEqual(r.returncode, 0, r.stderr)
                self.assertEqual([e['name'] for e in events], ['curl', 'curl', 'git', 'python3'])
                args = events[-1]['args']
                if profile == 'pvt-react-pwa-preview':
                    self.assertEqual(args[:3], ['scripts/check-pwa-upload.py', '--root', 'architecture-preview'])
                else:
                    self.assertEqual(args[:3], ['scripts/check-ci-upload.py', '--name', profile])

    def test_404_metadata_and_zip_recover(self):
        r, events = self.run_readback([(22, '404'), (0, '200'), (22, '404'), (22, '404'), (0, '200')])
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertEqual([e['seconds'] for e in events if e['name'] == 'sleep'], [2, 2, 4])
        self.assertEqual([e['kind'] for e in events if e['name'] == 'curl'], ['metadata', 'metadata', 'zip', 'zip', 'zip'])
        self.assertEqual(r.stderr.count('HTTP 404, retry'), 3)

    def test_404_exhaustion_fails_closed(self):
        r, events = self.run_readback([(22, '404')] * 4)
        self.assertNotEqual(r.returncode, 0)
        self.assertEqual([e['seconds'] for e in events if e['name'] == 'sleep'], [2, 4, 8])
        self.assertEqual([e['kind'] for e in events if e['name'] == 'curl'], ['metadata'] * 4)
        self.assertNotIn('python3', [e['name'] for e in events])
        self.assertIn('attempt 4', r.stderr)

    def test_no_custom_retry_for_other_failures(self):
        for rc, status in ((22, '401'), (22, '403'), (22, '410'), (28, '000'), (0, '302'), (63, '200')):
            with self.subTest(rc=rc, status=status):
                r, events = self.run_readback([(0, '200'), (rc, status)])
                self.assertNotEqual(r.returncode, 0)
                self.assertEqual([e['name'] for e in events], ['curl', 'curl'])

    def test_verification_failure_is_not_retried(self):
        r, events = self.run_readback([(0, '200'), (0, '200')], verify_rc=9)
        self.assertEqual(r.returncode, 9)
        self.assertEqual([e['name'] for e in events], ['curl', 'curl', 'git', 'python3'])

    def test_invalid_input_does_not_download(self):
        for overrides in ({'ARTIFACT_ID': '../bad'}, {'GITHUB_API_URL': 'http://api.github.com'}):
            r, events = self.run_readback([], **overrides)
            self.assertNotEqual(r.returncode, 0)
            self.assertFalse(events)
        r, events = self.run_readback([], profile='other')
        self.assertNotEqual(r.returncode, 0)
        self.assertFalse(events)


if __name__ == '__main__':
    unittest.main()
