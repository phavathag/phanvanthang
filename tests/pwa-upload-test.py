"""Synthetic upload readback checks; no network or actual learner files."""
import hashlib
import importlib.util
import json
from pathlib import Path
import tempfile
import unittest
import zipfile

SCRIPT = Path(__file__).resolve().parents[1] / 'scripts/check-pwa-upload.py'
SPEC = importlib.util.spec_from_file_location('check_pwa_upload', SCRIPT)
module = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(module)
release = module.release
SHA = 'a' * 64


class UploadTest(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name) / 'local'
        self.archive = Path(tmp.name) / 'upload.zip'
        self.meta_path = Path(tmp.name) / 'artifact.json'
        for name in release.REQUIRED:
            path = self.root / name
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(('fixture:' + name).encode())
        self.local = release.seal(self.root, SHA)
        self.pack()
        self.meta = {
            'id': 21, 'name': 'pvt-react-pwa-preview', 'expired': False,
            'workflow_run': {'id': 11, 'repository_id': 31, 'head_repository_id': 31, 'head_sha': SHA}
        }
        self.sync_digest()

    def pack(self, root=None):
        root = root or self.root
        with zipfile.ZipFile(self.archive, 'w', compression=zipfile.ZIP_DEFLATED) as out:
            for name in sorted(release.REQUIRED | {release.MANIFEST}):
                out.write(root / name, name)

    def sync_digest(self):
        self.upload_digest = hashlib.sha256(self.archive.read_bytes()).hexdigest()
        self.meta['digest'] = 'sha256:' + self.upload_digest
        self.meta['size_in_bytes'] = self.archive.stat().st_size

    def verify(self, **kwargs):
        self.meta_path.write_text(json.dumps(self.meta), encoding='utf-8')
        return module.verify_upload(self.root, self.archive, self.meta_path,
                                    kwargs.get('commit', SHA), kwargs.get('run_id', 11),
                                    kwargs.get('artifact_id', 21), kwargs.get('repository_id', 31),
                                    kwargs.get('upload_digest', self.upload_digest))

    def test_valid_readback(self):
        self.assertEqual(self.verify(), self.local)

    def test_wrong_artifact_or_run_rejected(self):
        for key, value in [('artifact_id', 22), ('run_id', 12), ('repository_id', 32), ('commit', 'b' * 64)]:
            with self.subTest(key=key), self.assertRaisesRegex(ValueError, 'mismatch'):
                self.verify(**{key: value})
        self.meta['expired'] = True
        with self.assertRaisesRegex(ValueError, 'identity mismatch'):
            self.verify()
        self.meta['expired'] = False
        self.meta['workflow_run']['head_repository_id'] = 32
        with self.assertRaisesRegex(ValueError, 'run/source mismatch'):
            self.verify()

    def test_digest_and_size_checks(self):
        with self.assertRaisesRegex(ValueError, 'Upload/API digest mismatch'):
            self.verify(upload_digest='0' * 64)
        self.meta['size_in_bytes'] += 1
        with self.assertRaisesRegex(ValueError, 'Archive size mismatch'):
            self.verify()
        self.meta['size_in_bytes'] -= 1
        self.meta['digest'] = self.upload_digest = '0' * 64
        with self.assertRaisesRegex(ValueError, 'Archive SHA-256 mismatch'):
            self.verify()

    def test_valid_resealed_different_build_is_rejected(self):
        original = self.root / 'dist-pwa/index.html'
        data = original.read_bytes()
        original.write_bytes(b'different build')
        release.seal(self.root, SHA)
        self.pack()
        self.sync_digest()
        original.write_bytes(data)
        release.seal(self.root, SHA)
        with self.assertRaisesRegex(ValueError, 'Manifest revision mismatch'):
            self.verify()

    def test_tampered_archive_with_matching_api_digest_rejected(self):
        target = self.root / 'dist-pwa/index.html'
        data = target.read_bytes()
        target.write_bytes(b'tampered')
        self.pack()
        self.sync_digest()
        target.write_bytes(data)
        with self.assertRaisesRegex(ValueError, 'hash mismatch'):
            self.verify()

    def test_invalid_metadata_rejected(self):
        self.meta_path.write_text('{"id":21,"id":22}', encoding='utf-8')
        with self.assertRaisesRegex(ValueError, 'Duplicate JSON key'):
            module.verify_upload(self.root, self.archive, self.meta_path, SHA, 11, 21, 31, self.upload_digest)
        self.meta['size_in_bytes'] = True
        with self.assertRaisesRegex(ValueError, 'Invalid artifact size'):
            self.verify()


if __name__ == '__main__':
    unittest.main()
