#!/usr/bin/env python3
"""Create/verify deterministic integrity metadata for an isolated React PWA artifact.

This is not a signature or approval to deploy. Obtain the expected commit/manifest
from a trusted CI run. Never extract an unverified ZIP to the learner origin.
"""
import argparse
import hashlib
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


def zip_files(path):
    check(not path.is_symlink() and path.is_file(), 'Expected ZIP file')
    check(path.stat().st_size <= MAX_TOTAL, 'ZIP too large')
    with zipfile.ZipFile(path) as archive:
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


def verify(path, commit=None):
    if path.is_dir():
        files = directory_files(path)
        raw = read_regular(path / MANIFEST)
    else:
        files, raw = zip_files(path)
    parsed = json.loads(raw, object_pairs_hook=unique_object)
    check(isinstance(parsed, dict), 'Invalid release manifest')
    source = parsed.get('commit')
    valid_commit(source)
    if commit is not None:
        valid_commit(commit)
        check(source == commit, 'Source commit mismatch')
    actual = metadata(files, source)
    check(raw == canonical(actual), 'Manifest/inventory/hash mismatch')
    return actual


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('action', choices=['seal', 'verify'])
    parser.add_argument('path', type=Path)
    parser.add_argument('--commit', help='Exact checked-out Git SHA')
    args = parser.parse_args()
    try:
        if args.action == 'seal':
            check(args.commit is not None, 'seal requires --commit')
            result = seal(args.path, args.commit)
        else:
            result = verify(args.path, args.commit)
        print('PASS PWA release', result['commit'], result['revision'], len(result['files']),
              'files', sum(x['bytes'] for x in result['files'].values()), 'bytes')
    except (OSError, ValueError, TypeError, UnicodeError, zipfile.BadZipFile, RuntimeError) as exc:
        print('FAIL PWA release:', exc, file=sys.stderr)
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
