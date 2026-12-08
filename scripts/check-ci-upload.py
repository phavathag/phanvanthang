#!/usr/bin/env python3
"""Verify non-PWA CI artifact uploads without extracting ZIP members."""
import argparse
import hashlib
import importlib.util
import io
from pathlib import Path
import stat
import sys
import zipfile

SPEC = importlib.util.spec_from_file_location('pwa_upload', Path(__file__).with_name('check-pwa-upload.py'))
upload = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(upload)
release = upload.release
check = release.check

# Paths are relative to the least common ancestor of each upload's fixed inputs.
PROFILES = {
    'pvt-v3-preview': ('preview-v3', (
        'index.html', 'review-runtime.js', 'manifest.webmanifest', 'assets/app-icon.svg', 'sw.js', 'release.json'
    )),
    'pvt-architecture-preview': ('architecture-preview', (
        'package-lock.json', 'data-layer/package-lock.json', 'hanzi/package-lock.json'
    )),
    'pvt-vitest-coverage': ('architecture-preview/unit-tests', (
        'coverage/coverage-summary.json', 'coverage/lcov.info', 'package-lock.json'
    )),
}


def local_inventory(root, name):
    check(name in PROFILES, 'Unknown artifact profile')
    check(root.is_dir() and not root.is_symlink(), 'Invalid local artifact root')
    paths = list(PROFILES[name][1])
    if name == 'pvt-architecture-preview':
        dist = root / 'dist'
        check(dist.is_dir() and not dist.is_symlink(), 'Missing architecture dist')
        for path in sorted(dist.rglob('*')):
            check(not path.is_symlink(), 'Symlink in local dist')
            if not path.is_dir():
                paths.append(path.relative_to(root).as_posix())
        check('dist/index.html' in paths, 'Missing architecture index')
    check(len(paths) == len(set(paths)) and len(paths) <= release.MAX_FILES, 'Invalid local inventory')
    total, files = 0, {}
    for name in sorted(paths):
        release.safe_path(name)
        check(not any(part.startswith('.') or part == 'node_modules' for part in name.split('/'))
              and not name.endswith('.map'), 'Unexpected build material')
        path = root / name
        check(all(not parent.is_symlink() for parent in path.parents if parent != root.parent),
              'Symlink in local path')
        check(not path.is_symlink() and path.is_file(), 'Missing regular local file: ' + name)
        size = path.stat().st_size
        check(0 < size <= release.MAX_FILE, 'Invalid local size: ' + name)
        total += size
        check(total <= release.MAX_TOTAL, 'Local artifact too large')
        with path.open('rb') as stream:
            data = stream.read(size + 1)
        check(len(data) == size, 'Local file changed during read')
        files[name] = data
    return files


def compare_zip(archive, expected, expected_digest):
    check(archive.is_file() and not archive.is_symlink(), 'Expected regular ZIP file')
    with archive.open('rb') as stream:
        raw = stream.read(release.MAX_TOTAL + 1)
    check(len(raw) <= release.MAX_TOTAL, 'ZIP too large')
    check(hashlib.sha256(raw).hexdigest() == upload.digest(expected_digest), 'Archive SHA-256 mismatch')
    directories = {str(parent) + '/' for name in expected for parent in Path(name).parents if str(parent) != '.'}
    seen, files = set(), set()
    with zipfile.ZipFile(io.BytesIO(raw)) as zipped:
        members = zipped.infolist()
        check(len(members) <= release.MAX_FILES + 100, 'Too many ZIP entries')
        for member in members:
            name = member.filename
            check(member.orig_filename == name, 'Truncated ZIP path')
            release.safe_path(name[:-1] if member.is_dir() else name)
            check(name not in seen, 'Duplicate ZIP entry: ' + name)
            seen.add(name)
            kind = stat.S_IFMT(member.external_attr >> 16)
            check(kind in (0, stat.S_IFREG, stat.S_IFDIR)
                  and (kind != stat.S_IFDIR or member.is_dir())
                  and (kind != stat.S_IFREG or not member.is_dir()), 'Unsafe ZIP entry type')
            check(not member.flag_bits & 1, 'Encrypted ZIP member')
            if member.is_dir():
                check(name in directories and member.file_size == 0, 'Unexpected ZIP directory')
                continue
            check(name in expected, 'Unexpected ZIP file: ' + name)
            check(member.file_size == len(expected[name]), 'ZIP size mismatch: ' + name)
            check(zipped.read(member) == expected[name], 'ZIP bytes mismatch: ' + name)
            files.add(name)
        check(files == set(expected), 'Missing ZIP files')


def verify(root, archive, metadata, commit, run_id, artifact_id, repository_id, upload_digest, name):
    expected_digest = upload.verify_metadata(archive, metadata, commit, run_id, artifact_id,
                                             repository_id, upload_digest, name)
    files = local_inventory(root, name)
    compare_zip(archive, files, expected_digest)
    inventory = {'commit': commit, 'artifact': name, 'files': {
        path: {'bytes': len(data), 'sha256': hashlib.sha256(data).hexdigest()}
        for path, data in sorted(files.items())
    }}
    return hashlib.sha256(release.canonical(inventory)).hexdigest(), len(files), sum(map(len, files.values()))


def main(argv=None):
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--name', required=True, choices=sorted(PROFILES))
    p.add_argument('--archive', required=True, type=Path)
    p.add_argument('--metadata', required=True, type=Path)
    p.add_argument('--commit', required=True)
    p.add_argument('--run-id', required=True, type=int)
    p.add_argument('--artifact-id', required=True, type=int)
    p.add_argument('--repository-id', required=True, type=int)
    p.add_argument('--upload-digest', required=True)
    args = p.parse_args(argv)
    try:
        revision, count, size = verify(Path(PROFILES[args.name][0]), args.archive, args.metadata,
                                       args.commit, args.run_id, args.artifact_id, args.repository_id,
                                       args.upload_digest, args.name)
    except (OSError, ValueError, TypeError, KeyError, UnicodeError, zipfile.BadZipFile, RuntimeError) as exc:
        print('FAIL CI upload readback:', exc, file=sys.stderr)
        return 1
    print('PASS CI upload readback', args.name, args.commit, revision, 'run', args.run_id,
          'artifact', args.artifact_id, count, 'files', size, 'bytes')
    return 0


if __name__ == '__main__':
    sys.exit(main())
