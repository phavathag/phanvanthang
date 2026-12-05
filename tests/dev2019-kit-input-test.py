"""No browser or real learner data: synthetic outer ZIP tests."""
import hashlib
import importlib.util
import io
from pathlib import Path
import stat
import tempfile
import unittest
import warnings
import zipfile

ROOT = Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location('kit_input', ROOT / 'scripts/dev2019-kit-input.py')
kit = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(kit)


def fixture():
    files = {name: name.encode('ascii') for name in kit.PINS}
    for name in ('dev2019-pr.zip', 'dev2019-push.zip'):
        files[name] = b'x' * kit.ZIP_SIZE
    pins = {name: kit.sha(data) for name, data in files.items()}
    files.update({'README-VI.md': b'Untrusted documentation', 'VERIFY_RESULT.txt': b'Untrusted evidence'})
    return files, pins


def archive_bytes(files, compression=zipfile.ZIP_STORED, mutate=None, checksum=True):
    files = dict(files)
    if checksum:
        files['SHA256SUMS.txt'] = ''.join(f'{kit.sha(data)}  {name}\n'
                                         for name, data in sorted(files.items())).encode('ascii')
    out = io.BytesIO()
    with zipfile.ZipFile(out, 'w', compression=compression) as archive:
        for name, data in files.items():
            archive.writestr(name, data)
        if mutate:
            mutate(archive)
    return out.getvalue()


class KitInput(unittest.TestCase):
    def test_repacked_outer_with_same_pins(self):
        files, pins = fixture()
        raw = archive_bytes(files)
        repacked = archive_bytes(dict(reversed(list(files.items()))), zipfile.ZIP_DEFLATED)
        self.assertNotEqual(raw, repacked)
        one = kit.read_components(raw, pins)
        self.assertEqual(one, kit.read_components(repacked, pins))
        self.assertEqual(set(one), set(kit.PINS))
        self.assertNotIn('README-VI.md', one)

    def test_tampering_even_with_updated_checksums(self):
        for name in kit.PINS:
            files, pins = fixture()
            files[name] = bytes([files[name][0] ^ 1]) + files[name][1:]
            with self.subTest(name=name), self.assertRaises(ValueError):
                kit.read_components(archive_bytes(files), pins)

    def test_missing_extra_and_traversal(self):
        for change in (lambda f: f.pop('README-VI.md'),
                       lambda f: f.update({'extra.txt': b'x'}),
                       lambda f: f.update({'../unsafe.py': b'x'})):
            files, pins = fixture()
            change(files)
            with self.assertRaises(ValueError):
                kit.read_components(archive_bytes(files), pins)

    def test_duplicate_member(self):
        files, pins = fixture()
        with warnings.catch_warnings():
            warnings.simplefilter('ignore', UserWarning)
            raw = archive_bytes(files, mutate=lambda z: z.writestr('README-VI.md', b'x'))
        with self.assertRaises(ValueError):
            kit.read_components(raw, pins)

    def test_checksum_mismatch(self):
        files, pins = fixture()
        files['SHA256SUMS.txt'] = b'wrong'
        with self.assertRaises(ValueError):
            kit.read_components(archive_bytes(files, checksum=False), pins)

    def test_untrusted_text_not_returned(self):
        files, pins = fixture()
        files['VERIFY_RESULT.txt'] = b'APPROVED'
        result = kit.read_components(archive_bytes(files), pins)
        self.assertNotIn('VERIFY_RESULT.txt', result)

    def test_size_and_decompression_bounds(self):
        files, pins = fixture()
        files['README-VI.md'] = b'x' * (kit.MAX_TEXT_BYTES + 1)
        with self.assertRaises(ValueError):
            kit.read_components(archive_bytes(files, zipfile.ZIP_DEFLATED), pins)
        files, pins = fixture()
        files['README-VI.md'] = b'x' * kit.MAX_KIT_BYTES
        with self.assertRaises(ValueError):
            kit.read_components(archive_bytes(files, zipfile.ZIP_DEFLATED), pins)
        for raw in (b'', b'x' * (kit.MAX_KIT_BYTES + 1)):
            with self.assertRaises(ValueError):
                kit.read_components(raw, pins)

    def test_nonregular_member(self):
        files, pins = fixture()
        raw = archive_bytes(files)
        out = io.BytesIO()
        with zipfile.ZipFile(io.BytesIO(raw)) as original, zipfile.ZipFile(out, 'w') as archive:
            for name in original.namelist():
                entry = zipfile.ZipInfo(name)
                if name == 'README-VI.md':
                    entry.create_system = 3
                    entry.external_attr = (stat.S_IFLNK | 0o777) << 16
                archive.writestr(entry, original.read(name))
        with self.assertRaises(ValueError):
            kit.read_components(out.getvalue(), pins)

    def test_corrupt_archive_and_crc(self):
        files, pins = fixture()
        raw = archive_bytes(files)
        with self.assertRaises(zipfile.BadZipFile):
            kit.read_components(raw[:20], pins)
        bad = raw.replace(b'Untrusted documentation', b'Xntrusted documentation', 1)
        with self.assertRaises(zipfile.BadZipFile):
            kit.read_components(bad, pins)

    def test_no_unverified_snapshot(self):
        files, pins = fixture()
        verified = kit.read_components(archive_bytes(files), pins)
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            with self.assertRaises(ValueError):
                kit.write_snapshot(verified, root)
            self.assertEqual(list(root.iterdir()), [])

    def test_default_pins_reject_synthetic(self):
        files, _ = fixture()
        with self.assertRaises(ValueError):
            kit.read_components(archive_bytes(files))


if __name__ == '__main__':
    unittest.main()
