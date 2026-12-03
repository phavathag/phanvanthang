"""Synthetic non-PWA artifact readback contracts; no network."""
import hashlib
import importlib.util
import json
from pathlib import Path
import stat
import tempfile
import unittest
import warnings
import zipfile

SPEC = importlib.util.spec_from_file_location('ci_upload', Path(__file__).resolve().parents[1] / 'scripts/check-ci-upload.py')
module = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(module)
SHA = 'a' * 64


class UploadTest(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name) / 'local'
        self.archive = Path(temp.name) / 'upload.zip'
        self.metadata = Path(temp.name) / 'artifact.json'

    def fixture(self, name):
        self.name = name
        root = self.root / name
        paths = list(module.PROFILES[name][1])
        if name == 'pvt-architecture-preview':
            paths += ['dist/index.html', 'dist/assets/test.js', 'dist/hanzi/index.json']
        for path in paths:
            file = root / path
            file.parent.mkdir(parents=True, exist_ok=True)
            file.write_bytes(('fixture:' + path).encode())
        self.local = root
        self.files = module.local_inventory(root, name)
        self.pack()

    def pack(self, files=None, extra=None):
        with zipfile.ZipFile(self.archive, 'w', compression=zipfile.ZIP_DEFLATED) as out:
            for name, data in (self.files if files is None else files).items():
                out.writestr(name, data)
            if extra is not None:
                with warnings.catch_warnings():
                    warnings.simplefilter('ignore', UserWarning)
                    out.writestr(*extra)
        self.digest = hashlib.sha256(self.archive.read_bytes()).hexdigest()
        self.meta = {'id': 21, 'name': self.name, 'expired': False, 'digest': 'sha256:' + self.digest,
                     'size_in_bytes': self.archive.stat().st_size,
                     'workflow_run': {'id': 11, 'repository_id': 31, 'head_repository_id': 31, 'head_sha': SHA}}

    def verify(self):
        self.metadata.write_text(json.dumps(self.meta), encoding='utf-8')
        return module.verify(self.local, self.archive, self.metadata, SHA, 11, 21, 31, self.digest, self.name)

    def test_three_profiles(self):
        for name in module.PROFILES:
            with self.subTest(name=name):
                self.fixture(name)
                revision, count, size = self.verify()
                self.assertEqual(count, len(self.files))
                self.assertEqual(size, sum(map(len, self.files.values())))
                self.assertEqual(len(revision), 64)
                self.assertEqual(self.verify()[0], revision)

    def test_missing_extra_and_duplicate_entries(self):
        self.fixture('pvt-vitest-coverage')
        name = 'package-lock.json'
        self.pack({k: v for k, v in self.files.items() if k != name})
        with self.assertRaisesRegex(ValueError, 'Missing ZIP files'):
            self.verify()
        self.pack(extra=('unexpected.txt', b'bad'))
        with self.assertRaisesRegex(ValueError, 'Unexpected ZIP file'):
            self.verify()
        self.pack(extra=(name, self.files[name]))
        with self.assertRaisesRegex(ValueError, 'Duplicate ZIP entry'):
            self.verify()

    def test_modified_bytes_even_with_new_digest(self):
        self.fixture('pvt-vitest-coverage')
        name = 'package-lock.json'
        files = dict(self.files)
        files[name] = b'x' * len(files[name])
        self.pack(files)
        with self.assertRaisesRegex(ValueError, 'ZIP bytes mismatch'):
            self.verify()

    def test_traversal_and_symlink(self):
        self.fixture('pvt-architecture-preview')
        self.pack(extra=('../escape', b'bad'))
        with self.assertRaisesRegex(ValueError, 'Unsafe artifact path'):
            self.verify()
        member = zipfile.ZipInfo('dist/link')
        member.create_system = 3
        member.external_attr = (stat.S_IFLNK | 0o777) << 16
        self.pack(extra=(member, b'index.html'))
        with self.assertRaisesRegex(ValueError, 'Unsafe ZIP entry type'):
            self.verify()

    def test_wrong_metadata_and_archive_digest(self):
        self.fixture('pvt-v3-preview')
        self.meta['name'] = 'pvt-vitest-coverage'
        with self.assertRaisesRegex(ValueError, 'Artifact identity mismatch'):
            self.verify()
        self.pack()
        self.meta['digest'] = 'sha256:' + '0' * 64
        with self.assertRaisesRegex(ValueError, 'Upload/API digest mismatch'):
            self.verify()
        self.digest = '0' * 64
        with self.assertRaisesRegex(ValueError, 'Archive SHA-256 mismatch'):
            self.verify()

    def test_only_expected_coverage_files_and_dist(self):
        self.fixture('pvt-vitest-coverage')
        (self.local / 'private.json').write_bytes(b'not part of upload')
        self.assertEqual(module.local_inventory(self.local, self.name), self.files)
        self.fixture('pvt-architecture-preview')
        (self.local / 'dist/hidden.map').write_bytes(b'bad')
        with self.assertRaisesRegex(ValueError, 'Unexpected build material'):
            module.local_inventory(self.local, self.name)

    def test_allowed_directory_entry(self):
        self.fixture('pvt-vitest-coverage')
        self.pack(extra=('coverage/', b''))
        self.assertEqual(self.verify()[1], 3)


if __name__ == '__main__':
    unittest.main()
