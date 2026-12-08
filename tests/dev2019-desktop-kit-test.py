"""Synthetic builder tests; actual pinned pair is exercised separately offline."""
import copy
import importlib.util
import io
from pathlib import Path
import tempfile
import unittest
import zipfile

ROOT = Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location('kit', ROOT / 'scripts/build-dev2019-desktop-kit.py')
kit = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(kit)


def fake_files():
    return {name: name.encode('ascii') for name in set(kit.SOURCE_PINS) | set(kit.ZIP_PINS) | kit.EXTRA}


def fake_blank():
    return {'pair': 'VERIFIED IN THIS INVOCATION',
            'candidate': {'commit': kit.COMMIT, 'revision': kit.REVISION, 'files': 71, 'bytes': 1010528},
            'record_status': 'BLOCKED', 'owner_approval': 'PENDING', 'release_approved': False,
            'blockers': sorted(kit.BLANK_BLOCKERS),
            'manual_status': {f'D{i:02d}': 'NOT RUN' for i in range(1, 11)},
            'audio_status': dict.fromkeys(('online', 'offline'), 'NOT RUN'),
            'timing': {k: {'count': 0, 'median_ms': None, 'min_ms': None, 'max_ms': None}
                       for k in ('cold', 'warm', 'offline')}}


class DesktopKit(unittest.TestCase):
    def test_exact_source_pins(self):
        self.assertEqual(set(kit.read_sources(ROOT)), set(kit.SOURCE_PINS))

    def test_tampered_source(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            for name, raw in kit.read_sources(ROOT).items():
                path = root / name
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_bytes(raw)
            path = root / 'tests/fixtures/device-qa/synthetic-v1.json'
            path.write_bytes(path.read_bytes() + b'\n')
            with self.assertRaises(ValueError):
                kit.read_sources(root)

    def test_deterministic_zip_and_checksums(self):
        files = fake_files()
        first = kit.pack(files)
        self.assertEqual(first, kit.pack(dict(reversed(list(files.items())))))
        with zipfile.ZipFile(io.BytesIO(first)) as archive:
            self.assertEqual(len(archive.namelist()), 15)
            self.assertIsNone(archive.testzip())
            self.assertEqual(archive.read('SHA256SUMS.txt').decode('ascii'),
                             ''.join(f'{kit.sha(files[n])}  {n}\n' for n in sorted(files)))
            for entry in archive.infolist():
                self.assertEqual(entry.date_time, (1980, 1, 1, 0, 0, 0))
                self.assertEqual(entry.compress_type, zipfile.ZIP_STORED)
        self.assertNotIn('SHA256SUMS.txt', files)

    def test_missing_extra_empty_component(self):
        for change in (lambda x: x.pop('README-VI.md'),
                       lambda x: x.update({'../private.json': b'x'}),
                       lambda x: x.update({'README-VI.md': b''})):
            files = fake_files()
            change(files)
            with self.assertRaises(ValueError):
                kit.pack(files)

    def test_wrong_archive_size_and_digest(self):
        with tempfile.TemporaryDirectory() as directory:
            p = Path(directory) / 'fake.zip'
            for size in (0, 4, kit.ZIP_SIZE, kit.ZIP_SIZE + 1):
                p.write_bytes(b'x' * size)
                with self.assertRaises(ValueError):
                    kit.read_candidate(p, 'dev2019-push.zip')

    def test_same_archive_rejected(self):
        with tempfile.TemporaryDirectory() as directory:
            p = Path(directory) / 'fake.zip'
            p.write_bytes(b'x')
            with self.assertRaises(ValueError):
                kit.build(ROOT, p, p)

    def test_blank_report_boundary(self):
        report = fake_blank()
        kit.validate_blank(report)
        changes = (
            lambda x: x.update(pair='NOT VERIFIED'),
            lambda x: x.update(release_approved=True),
            lambda x: x.update(record_status='RECORDS COMPLETE / NOT APPROVAL'),
            lambda x: x['blockers'].pop(),
            lambda x: x['manual_status'].update(D01='PASS'),
            lambda x: x['audio_status'].update(online='PASS'),
            lambda x: x['candidate'].update(revision='0' * 64),
            lambda x: x['timing']['cold'].update(count=1),
        )
        for change in changes:
            bad = copy.deepcopy(report)
            change(bad)
            with self.assertRaises(ValueError):
                kit.validate_blank(bad)

    def test_output_outside_checkout_and_no_overwrite(self):
        with tempfile.TemporaryDirectory() as directory:
            parent = Path(directory)
            root = parent / 'checkout'
            root.mkdir()
            out = parent / 'kit.zip'
            self.assertEqual(kit.output_path(root, out), out.resolve())
            out.write_bytes(b'existing')
            for path in (out, root / 'kit.zip', parent / 'wrong.txt'):
                with self.assertRaises(ValueError):
                    kit.output_path(root, path)
            self.assertEqual(out.read_bytes(), b'existing')

    def test_readme_contains_pair_and_no_approval(self):
        text = kit.readme().decode('utf-8')
        for digest in kit.ZIP_PINS.values():
            self.assertEqual(text.count(digest), 2)
        self.assertIn('owner_approval PENDING', text)
        self.assertIn('D08 offline thực hiện cuối', text)


if __name__ == '__main__':
    unittest.main()
