#!/usr/bin/env python3
"""Create/verify deterministic integrity metadata for an isolated React PWA artifact.

This is not a signature or approval to deploy. Obtain the expected commit/manifest
from a trusted CI run. Never extract an unverified ZIP to the learner origin.
"""
import argparse
import hashlib
import io
import json
import re
import stat
import sys
import zipfile
from pathlib import Path

MANIFEST = 'pwa-release.json'
LOCK = 'pwa/package-lock.json'
HANZI_LOCK = 'hanzi/package-lock.json'
HANZI_REQUIRED = {HANZI_LOCK, *('dist-pwa/hanzi/'+name for name in (
    'practice.html', 'practice.js', 'practice.css', 'hanzi-writer.min.js',
    'index.json', 'MIT.txt', 'ARPHICPL.TXT', 'NOTICE.txt'))}
FORMAT = 'pvt-react-pwa-release-v1'
REQUIRED = {LOCK, 'dist-pwa/index.html', 'dist-pwa/manifest.webmanifest',
            'dist-pwa/pvt-architecture-sw.js', 'dist-pwa/pvt-icon.svg'}
MAX_FILE = 16 * 1024 * 1024
MAX_TOTAL = 64 * 1024 * 1024
MAX_FILES = 2000


def check(ok, message):
    if not ok:
        raise ValueError(message)


def safe_path(name):
    check(isinstance(name, str) and name and len(name) <= 512 and
          '\\' not in name and ':' not in name and
          not any(ord(c) < 32 for c in name) and
          all(p not in ('', '.', '..') for p in name.split('/')),
          'Unsafe artifact path')


def resource_path(name):
    safe_path(name)
    check(name in (LOCK, HANZI_LOCK) or name.startswith('dist-pwa/'), 'Unexpected resource: ' + name)
    check(not name.endswith('.map') and 'node_modules' not in name.split('/'),
          'Unexpected build material: ' + name)


def read_regular(path):
    check(not path.is_symlink() and path.is_file(), 'Expected regular file: ' + str(path))
    check(path.stat().st_size <= MAX_FILE, 'Oversize file: ' + str(path))
    return path.read_bytes()


def check_inventory(files):
    check(REQUIRED.issubset(files), 'Missing required resources')
    if HANZI_LOCK in files or any(name.startswith('dist-pwa/hanzi/') for name in files):
        check(HANZI_REQUIRED.issubset(files), 'Missing required Hanzi resources')
    check(len(files) <= MAX_FILES, 'Too many resources')
    check(sum(len(data) for data in files.values()) <= MAX_TOTAL, 'Artifact too large')
    for name, data in files.items():
        resource_path(name)
        check(0 < len(data) <= MAX_FILE, 'Invalid resource size: ' + name)


def directory_files(root):
    check(root.is_dir() and not root.is_symlink(), 'Invalid artifact root')
    dist = root / 'dist-pwa'
    check(dist.is_dir() and not dist.is_symlink(), 'Invalid dist-pwa directory')
    check((root / 'pwa').is_dir() and not (root / 'pwa').is_symlink(), 'Invalid lockfile directory')
    files = {LOCK: read_regular(root / LOCK)}
    if (dist / 'hanzi').exists():
        check((root / 'hanzi').is_dir() and not (root / 'hanzi').is_symlink(), 'Invalid Hanzi lock directory')
        files[HANZI_LOCK] = read_regular(root / HANZI_LOCK)
    total = sum(map(len, files.values()))
    for path in sorted(dist.rglob('*')):
        check(not path.is_symlink(), 'Symlink in build')
        if path.is_dir():
            continue
        name = path.relative_to(root).as_posix()
        resource_path(name)
        check(len(files) < MAX_FILES, 'Too many resources')
        data = read_regular(path)
        total += len(data)
        check(total <= MAX_TOTAL, 'Artifact too large')
        files[name] = data
    check_inventory(files)
    return files


def zip_files(path, archive_sha256=None):
    check(not path.is_symlink() and path.is_file(), 'Expected ZIP file')
    check(path.stat().st_size <= MAX_TOTAL, 'ZIP too large')
    source = path
    if archive_sha256 is not None:
        check(isinstance(archive_sha256, str) and
              re.fullmatch(r'(?:sha256:)?[0-9a-f]{64}', archive_sha256), 'Invalid archive SHA-256')
        # Hash and parse the very same bounded byte sequence; do not extract.
        with path.open('rb') as stream:
            raw = stream.read(MAX_TOTAL + 1)
        check(len(raw) <= MAX_TOTAL, 'ZIP too large')
        check(hashlib.sha256(raw).hexdigest() == archive_sha256.removeprefix('sha256:'),
              'Archive SHA-256 mismatch')
        source = io.BytesIO(raw)
    with zipfile.ZipFile(source) as archive:
        members = archive.infolist()
        check(len(members) <= MAX_FILES + 100, 'Too many ZIP entries')
        names = set()
        total = 0
        for member in members:
            name = member.filename
            safe_path(name.rstrip('/') if member.is_dir() else name)
            check(name not in names, 'Duplicate ZIP entry: ' + name)
            names.add(name)
            kind = stat.S_IFMT(member.external_attr >> 16)
            check(kind in (0, stat.S_IFREG, stat.S_IFDIR) and
                  (kind != stat.S_IFDIR or member.is_dir()) and
                  (kind != stat.S_IFREG or not member.is_dir()), 'Unsafe ZIP entry type')
            if member.is_dir():
                check(name in ('pwa/', 'hanzi/', 'dist-pwa/') or name.startswith('dist-pwa/'),
                      'Unexpected ZIP directory')
                continue
            if name != MANIFEST:
                resource_path(name)
            check(0 < member.file_size <= MAX_FILE, 'Invalid ZIP member size')
            total += member.file_size
            check(total <= MAX_TOTAL, 'ZIP expands beyond limit')
        check(MANIFEST in names, 'Missing release manifest')
        # ZipFile.read validates CRC while reading each entry.
        files = {m.filename: archive.read(m) for m in members if not m.is_dir()}
    manifest = files.pop(MANIFEST)
    check_inventory(files)
    return files, manifest


def canonical(value):
    return (json.dumps(value, ensure_ascii=True, sort_keys=True, separators=(',', ':')) + '\n').encode('ascii')


def valid_commit(commit):
    check(isinstance(commit, str) and re.fullmatch(r'(?:[0-9a-f]{40}|[0-9a-f]{64})', commit),
          'Invalid source commit')


def metadata(files, commit):
    valid_commit(commit)
    check_inventory(files)
    body = {'format': FORMAT, 'commit': commit,
            'files': {name: {'bytes': len(data), 'sha256': hashlib.sha256(data).hexdigest()}
                      for name, data in sorted(files.items())}}
    body['revision'] = hashlib.sha256(canonical(body)).hexdigest()
    return body


def unique_object(pairs):
    result = {}
    for key, value in pairs:
        check(key not in result, 'Duplicate JSON key')
        result[key] = value
    return result


def seal(root, commit):
    result = metadata(directory_files(root), commit)
    target = root / MANIFEST
    check(not target.is_symlink() and (not target.exists() or target.is_file()), 'Unsafe manifest output')
    target.write_bytes(canonical(result))
    return result


def verify(path, commit=None, *, archive_sha256=None, expected_revision=None):
    if expected_revision is not None:
        check(isinstance(expected_revision, str) and re.fullmatch(r'[0-9a-f]{64}', expected_revision),
              'Invalid expected manifest revision')
    if path.is_dir():
        check(archive_sha256 is None, 'Archive digest requires a ZIP file')
        files = directory_files(path)
        raw = read_regular(path / MANIFEST)
    else:
        files, raw = zip_files(path, archive_sha256)
    parsed = json.loads(raw, object_pairs_hook=unique_object)
    check(isinstance(parsed, dict), 'Invalid release manifest')
    source = parsed.get('commit')
    valid_commit(source)
    if commit is not None:
        valid_commit(commit)
        check(source == commit, 'Source commit mismatch')
    actual = metadata(files, source)
    check(raw == canonical(actual), 'Manifest/inventory/hash mismatch')
    if expected_revision is not None:
        check(actual['revision'] == expected_revision, 'Manifest revision mismatch')
    return actual


def verify_ci_pair(first, second, commit, revision, first_digest, second_digest):
    """Compare downloaded push and PR ZIPs using separately obtained CI evidence."""
    valid_commit(commit)
    check(isinstance(revision, str) and re.fullmatch(r'[0-9a-f]{64}', revision),
          'Expected manifest revision required')
    check(first_digest is not None and second_digest is not None, 'Both archive digests required')
    check(not first.samefile(second), 'Provide two distinct ZIP files')
    left = verify(first, commit, archive_sha256=first_digest, expected_revision=revision)
    right = verify(second, commit, archive_sha256=second_digest, expected_revision=revision)
    check(left == right, 'CI release inventories differ')
    return left


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('action', choices=['seal', 'verify', 'verify-pair'])
    parser.add_argument('path', type=Path)
    parser.add_argument('--commit', help='Exact checked-out Git SHA')
    parser.add_argument('--revision', help='Expected manifest revision from trusted CI logs')
    parser.add_argument('--archive-sha256', help='Expected ZIP digest from GitHub artifact metadata')
    parser.add_argument('--compare', type=Path, help='Second CI ZIP (verify-pair only)')
    parser.add_argument('--compare-sha256', help='Second ZIP digest (verify-pair only)')
    args = parser.parse_args()
    try:
        if args.action == 'verify-pair':
            check(args.compare is not None, 'verify-pair requires --compare')
            result = verify_ci_pair(args.path, args.compare, args.commit, args.revision,
                                    args.archive_sha256, args.compare_sha256)
            print('PASS both CI ZIP digests, exact source commit and identical sealed inventory')
        else:
            check(args.compare is None and args.compare_sha256 is None, 'Comparison requires verify-pair')
            if args.action == 'seal':
                check(args.commit is not None, 'seal requires --commit')
                check(args.revision is None and args.archive_sha256 is None, 'Verification options require verify')
                result = seal(args.path, args.commit)
            else:
                result = verify(args.path, args.commit, archive_sha256=args.archive_sha256,
                                expected_revision=args.revision)
        print('PASS PWA release', result['commit'], result['revision'], len(result['files']),
              'files', sum(x['bytes'] for x in result['files'].values()), 'bytes')
    except (OSError, ValueError, TypeError, UnicodeError, zipfile.BadZipFile, RuntimeError) as exc:
        print('FAIL PWA release:', exc, file=sys.stderr)
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
