"""Regression tests for the release artifact verifier."""
import base64
import hashlib
import importlib.util
import json
from pathlib import Path
import tempfile
import unittest
import zipfile

spec = importlib.util.spec_from_file_location('verify_preview', Path(__file__).resolve().parents[1] / 'scripts/verify-preview.py')
v = importlib.util.module_from_spec(spec)
spec.loader.exec_module(v)


def fixture():
    rev = 'a' * 64
    data = {p: b'fixture' for p in v.ASSETS}
    def entry(p):
        h = hashlib.sha256(data[p])
        return dict(path=p, bytes=len(data[p]), sha256=h.hexdigest(), integrity='sha256-' + base64.b64encode(h.digest()).decode())
    data['index.html'] = ('<script integrity="' + entry('review-runtime.js')['integrity'] + '"></script>').encode()
    data['sw.js'] = rev.encode()
    worker = entry('sw.js')
    del worker['integrity']
    data['release.json'] = json.dumps(dict(version='v0.2.0-dev.14-preview', revision=rev, assets=[entry(p) for p in v.ASSETS], serviceWorker=worker)).encode()
    return data


class VerificationTests(unittest.TestCase):
    def test_valid(self):
        self.assertEqual(v.verify(fixture())['revision'], 'a' * 64)

    def test_missing(self):
        data = fixture()
        del data['sw.js']
        with self.assertRaises(ValueError):
            v.verify(data)

    def test_extra(self):
        with self.assertRaises(ValueError):
            v.verify(dict(fixture(), unexpected=b'x'))

    def test_tampered(self):
        data = fixture()
        data['review-runtime.js'] = b'changed'
        with self.assertRaises(ValueError):
            v.verify(data)

    def test_sri(self):
        data = fixture()
        meta = json.loads(data['release.json'])
        meta['assets'][0]['integrity'] = 'invalid'
        data['release.json'] = json.dumps(meta).encode()
        with self.assertRaises(ValueError):
            v.verify(data)

    def test_zip(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / 'preview.zip'
            data = fixture()
            with zipfile.ZipFile(path, 'w') as z:
                for name, content in data.items():
                    z.writestr(name, content)
            self.assertEqual(v.read_package(path), data)
            with zipfile.ZipFile(path, 'a') as z:
                z.writestr('../escape.txt', b'x')
            with self.assertRaises(ValueError):
                v.read_package(path)

    def test_directory_symlink(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp)
            (path / 'link').symlink_to(path / 'nonexistent')
            with self.assertRaises(ValueError):
                v.read_package(path)


if __name__ == '__main__':
    unittest.main()
