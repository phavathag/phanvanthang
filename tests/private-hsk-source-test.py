import hashlib
import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

SCRIPT = Path(__file__).resolve().parents[1] / 'scripts' / 'verify-private-hsk-sources.py'
spec = importlib.util.spec_from_file_location('private_sources', SCRIPT)
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)


class PrivateSourceTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name) / 'secret-root'
        self.root.mkdir()
        self.repo = Path(self.tmp.name) / 'repo'
        self.repo.mkdir()
        self.file = self.root / 'secret.json'
        self.payload = b'PRIVATE synthetic bytes'
        self.file.write_bytes(self.payload)
        self.pins = (('fixture', self.file.name, len(self.payload), hashlib.sha256(self.payload).hexdigest()),)

    def verify(self):
        return mod.verify(self.root, self.repo, self.pins)

    def test_manifest_has_unique_codes_and_names(self):
        self.assertEqual(len(mod.PINS), 21)
        self.assertEqual(len({p[0] for p in mod.PINS}), 21)
        self.assertEqual(len({p[1] for p in mod.PINS}), 21)
        for _, name, size, digest in mod.PINS:
            self.assertEqual(Path(name).name, name)
            self.assertGreater(size, 0)
            self.assertRegex(digest, r'^[0-9a-f]{64}$')

    def test_match_is_read_only_and_never_approval(self):
        (self.root / 'unlisted.zip').write_bytes(b'ignore')
        before = self.file.stat().st_mtime_ns
        result = self.verify()
        self.assertEqual(result['matched'], 1)
        self.assertEqual(result['status'], 'MATCH')
        for flag in ('approved', 'officialLatestVerified', 'archiveVerified'):
            self.assertIs(result[flag], False)
        self.assertEqual(self.file.read_bytes(), self.payload)
        self.assertEqual(self.file.stat().st_mtime_ns, before)
        self.assertNotIn('secret', json.dumps(result))
        self.assertNotIn('PRIVATE synthetic', json.dumps(result))

    def test_same_size_change_and_size_change(self):
        for data in (b'X' * len(self.payload), b'X'):
            self.file.write_bytes(data)
            result = self.verify()
            self.assertEqual(result['status'], 'BLOCKED')
            self.assertEqual(result['matched'], 0)
            self.assertEqual(result['sources'][0]['status'], 'MISMATCH')

    def test_missing_and_directory(self):
        self.file.unlink()
        self.assertEqual(self.verify()['sources'][0]['status'], 'MISSING')
        self.file.mkdir()
        self.assertEqual(self.verify()['sources'][0]['status'], 'UNSAFE')

    def test_symlink_not_followed(self):
        target = self.repo / 'alias-target'
        target.write_bytes(self.payload)
        self.file.unlink()
        try:
            self.file.symlink_to(target)
        except (OSError, NotImplementedError):
            self.skipTest('Symlink unavailable')
        self.assertEqual(self.verify()['sources'][0]['status'], 'UNSAFE')

    def test_checkout_rejected(self):
        child = self.repo / 'private'
        child.mkdir()
        for root in (self.repo, child, self.file):
            with self.assertRaises(ValueError):
                mod.verify(root, self.repo, self.pins)

    def test_cli_missing_sources_is_blocked(self):
        run = subprocess.run([sys.executable, '-I', '-B', '-S', str(SCRIPT), str(self.root)], capture_output=True, text=True)
        self.assertEqual(run.returncode, 1)
        result = json.loads(run.stdout)
        self.assertEqual(result['expected'], 21)
        self.assertEqual(result['matched'], 0)
        self.assertEqual(result['status'], 'BLOCKED')
        self.assertEqual(run.stderr, '')
        self.assertNotIn(str(self.root), run.stdout)
        self.assertNotIn(self.file.name, run.stdout)

    def test_cli_invalid_root_is_sanitized(self):
        run = subprocess.run([sys.executable, '-I', '-B', '-S', str(SCRIPT), str(self.root / 'missing-private')], capture_output=True, text=True)
        self.assertEqual(run.returncode, 2)
        self.assertEqual(run.stdout, '')
        self.assertNotIn('missing-private', run.stderr)


if __name__ == '__main__':
    unittest.main()
