"""Integrity gate regression tests; all fixtures are synthetic."""
import hashlib
import importlib.util
import tempfile
import unittest
import warnings
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location('pwa_release', ROOT / 'scripts/pwa-release.py')
release = importlib.util.module_from_spec(spec)
spec.loader.exec_module(release)
SHA = 'a' * 64


class ReleaseTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name) / 'build'
        for name in release.REQUIRED | {'dist-pwa/assets/index-abc.js'}:
            path = self.root / name
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(('synthetic:' + name).encode())
        self.meta = release.seal(self.root, SHA)
        self.zip = Path(self.tmp.name) / 'artifact.zip'

    def archive(self, extra=None):
        with zipfile.ZipFile(self.zip, 'w', compression=zipfile.ZIP_DEFLATED) as out:
            for name in self.meta['files'].keys() | {release.MANIFEST}:
                out.write(self.root / name, name)
            if extra:
                with warnings.catch_warnings():
                    warnings.simplefilter('ignore', UserWarning)
                    out.writestr(extra, b'bad')

    def test_valid_and_deterministic(self):
        initial = (self.root / release.MANIFEST).read_bytes()
        self.assertEqual(release.seal(self.root, SHA), self.meta)
        self.assertEqual((self.root / release.MANIFEST).read_bytes(), initial)
        self.assertEqual(release.verify(self.root, SHA), self.meta)
        self.archive()
        self.assertEqual(release.verify(self.zip, SHA), self.meta)

    def test_tampered_resource(self):
        (self.root / 'dist-pwa/index.html').write_bytes(b'tampered')
        self.archive()
        for path in (self.root, self.zip):
            with self.assertRaisesRegex(ValueError, 'hash mismatch'):
                release.verify(path, SHA)

    def test_extra_and_missing_resource(self):
        extra = self.root / 'dist-pwa/extra.js'
        extra.write_bytes(b'extra')
        with self.assertRaisesRegex(ValueError, 'hash mismatch'):
            release.verify(self.root, SHA)
        extra.unlink()
        (self.root / 'dist-pwa/assets/index-abc.js').unlink()
        with self.assertRaisesRegex(ValueError, 'hash mismatch'):
            release.verify(self.root, SHA)

    def test_missing_required(self):
        (self.root / 'dist-pwa/pvt-architecture-sw.js').unlink()
        with self.assertRaisesRegex(ValueError, 'Missing required'):
            release.verify(self.root, SHA)

    def test_hanzi_lock_required_and_sealed(self):
        for name in release.HANZI_REQUIRED - {release.HANZI_LOCK}:
            path = self.root / name
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(b'fixture')
        with self.assertRaises(ValueError):
            release.seal(self.root, SHA)
        lock = self.root / release.HANZI_LOCK
        lock.parent.mkdir()
        lock.write_bytes(b'fixture lock')
        self.meta = release.seal(self.root, SHA)
        self.archive()
        self.assertEqual(release.verify(self.zip, SHA), self.meta)
        (self.root / 'dist-pwa/hanzi/ARPHICPL.TXT').unlink()
        with self.assertRaisesRegex(ValueError, 'Missing required Hanzi'):
            release.verify(self.root, SHA)

    def test_wrong_commit(self):
        with self.assertRaisesRegex(ValueError, 'commit mismatch'):
            release.verify(self.root, 'b' * 64)

    def test_duplicate_or_traversal_zip(self):
        for name in ('dist-pwa/index.html', '../escape', 'dist-pwa/../escape', 'unexpected.txt'):
            self.archive(name)
            with self.assertRaises(ValueError):
                release.verify(self.zip, SHA)

    def test_symlink(self):
        target = self.root / 'dist-pwa/alias.js'
        target.symlink_to(self.root / 'dist-pwa/index.html')
        with self.assertRaisesRegex(ValueError, 'Symlink'):
            release.verify(self.root, SHA)

    def test_changed_lock_or_manifest(self):
        lock = self.root / release.LOCK
        lock.write_bytes(b'wrong lock')
        with self.assertRaisesRegex(ValueError, 'hash mismatch'):
            release.verify(self.root, SHA)
        lock.write_bytes(('synthetic:' + release.LOCK).encode())
        manifest = self.root / release.MANIFEST
        manifest.write_bytes(manifest.read_bytes() + b' ')
        with self.assertRaisesRegex(ValueError, 'hash mismatch'):
            release.verify(self.root, SHA)

    def test_pair_distinct_zip_packaging_same_inventory(self):
        self.archive()
        other = Path(self.tmp.name) / 'pr.zip'
        with zipfile.ZipFile(other, 'w', compression=zipfile.ZIP_STORED) as out:
            for name in sorted(self.meta['files'].keys() | {release.MANIFEST}, reverse=True):
                out.write(self.root / name, name)
        left = hashlib.sha256(self.zip.read_bytes()).hexdigest()
        right = hashlib.sha256(other.read_bytes()).hexdigest()
        self.assertNotEqual(left, right)
        self.assertEqual(release.verify_ci_pair(self.zip, other, SHA, self.meta['revision'],
                                               'sha256:' + left, right), self.meta)
        with self.assertRaisesRegex(ValueError, 'distinct ZIP'):
            release.verify_ci_pair(self.zip, self.zip, SHA, self.meta['revision'], left, left)
        with self.assertRaisesRegex(ValueError, 'Archive SHA-256 mismatch'):
            release.verify_ci_pair(self.zip, other, SHA, self.meta['revision'], right, left)

    def test_expected_archive_digest_and_revision(self):
        self.archive()
        digest = hashlib.sha256(self.zip.read_bytes()).hexdigest()
        self.assertEqual(release.verify(self.zip, SHA, archive_sha256=digest,
                                        expected_revision=self.meta['revision']), self.meta)
        with self.assertRaisesRegex(ValueError, 'Archive SHA-256 mismatch'):
            release.verify(self.zip, SHA, archive_sha256='0' * 64)
        with self.assertRaisesRegex(ValueError, 'Invalid archive SHA-256'):
            release.verify(self.zip, SHA, archive_sha256='bad')
        with self.assertRaisesRegex(ValueError, 'Manifest revision mismatch'):
            release.verify(self.zip, SHA, archive_sha256=digest, expected_revision='0' * 64)
        with self.assertRaisesRegex(ValueError, 'Archive digest requires a ZIP'):
            release.verify(self.root, SHA, archive_sha256=digest)

    def test_rehashed_tampered_archive_still_fails_manifest(self):
        (self.root / 'dist-pwa/index.html').write_bytes(b'tampered')
        self.archive()
        digest = hashlib.sha256(self.zip.read_bytes()).hexdigest()
        with self.assertRaisesRegex(ValueError, 'hash mismatch'):
            release.verify(self.zip, SHA, archive_sha256=digest, expected_revision=self.meta['revision'])

    def test_pair_requires_trusted_evidence(self):
        self.archive()
        other = Path(self.tmp.name) / 'other.zip'
        other.write_bytes(self.zip.read_bytes())
        digest = hashlib.sha256(self.zip.read_bytes()).hexdigest()
        with self.assertRaisesRegex(ValueError, 'Invalid source commit'):
            release.verify_ci_pair(self.zip, other, None, self.meta['revision'], digest, digest)
        with self.assertRaisesRegex(ValueError, 'Expected manifest revision'):
            release.verify_ci_pair(self.zip, other, SHA, None, digest, digest)
        with self.assertRaisesRegex(ValueError, 'Both archive digests'):
            release.verify_ci_pair(self.zip, other, SHA, self.meta['revision'], digest, None)
        with self.assertRaisesRegex(ValueError, 'Source commit mismatch'):
            release.verify_ci_pair(self.zip, other, 'b' * 64, self.meta['revision'], digest, digest)


if __name__ == '__main__':
    unittest.main()
