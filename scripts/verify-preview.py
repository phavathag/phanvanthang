"""Verify a preview directory or ZIP without extracting untrusted paths."""
import argparse
import base64
import hashlib
import json
from pathlib import Path
import stat
import zipfile

ASSETS = ('index.html', 'review-runtime.js', 'manifest.webmanifest', 'assets/app-icon.svg')
FILES = set(ASSETS) | {'sw.js', 'release.json'}


def require(condition, message):
    if not condition:
        raise ValueError(message)


def read_package(path):
    path = Path(path)
    if path.is_dir():
        data = {}
        for entry in path.rglob('*'):
            require(not entry.is_symlink(), 'Symlink forbidden')
            if entry.is_file():
                data[entry.relative_to(path).as_posix()] = entry.read_bytes()
        return data
    with zipfile.ZipFile(path) as archive:
        data = {}
        for entry in archive.infolist():
            require(not stat.S_ISLNK(entry.external_attr >> 16), 'ZIP symlink forbidden')
            if entry.is_dir():
                require(entry.filename == 'assets/', 'Unexpected directory')
                continue
            require(entry.filename in FILES and entry.filename not in data, 'Unexpected or duplicate ZIP member')
            require(entry.file_size <= 10_000_000, 'Oversized ZIP member')
            data[entry.filename] = archive.read(entry)
        return data


def verify(data):
    require(set(data) == FILES, 'Unexpected or missing files')
    meta = json.loads(data['release.json'])
    require(set(meta) == {'version', 'revision', 'assets', 'serviceWorker'}, 'Invalid release fields')
    require(isinstance(meta['version'], str) and meta['version'].endswith('-preview'), 'Invalid preview version')
    rev = meta['revision']
    require(isinstance(rev, str) and len(rev) == 64 and all(c in '0123456789abcdef' for c in rev), 'Invalid revision')
    require([item['path'] for item in meta['assets']] == list(ASSETS), 'Invalid asset list')
    require(meta['serviceWorker']['path'] == 'sw.js', 'Invalid worker path')
    for item in meta['assets'] + [meta['serviceWorker']]:
        content = data[item['path']]
        digest = hashlib.sha256(content)
        require(len(content) > 0 and type(item['bytes']) is int and len(content) == item['bytes'], 'Size mismatch: ' + item['path'])
        require(digest.hexdigest() == item['sha256'], 'Hash mismatch: ' + item['path'])
        if item['path'] != 'sw.js':
            require(item['integrity'] == 'sha256-' + base64.b64encode(digest.digest()).decode(), 'SRI mismatch')
    require(rev.encode() in data['sw.js'], 'Worker revision mismatch')
    runtime = meta['assets'][1]['integrity'].encode()
    require(b'integrity="' + runtime + b'"' in data['index.html'], 'HTML runtime SRI mismatch')
    return meta


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('package', type=Path)
    parser.add_argument('--compare', type=Path)
    args = parser.parse_args()
    data = read_package(args.package)
    meta = verify(data)
    print('PASS verified six files:', meta['version'], meta['revision'])
    if args.compare:
        other = read_package(args.compare)
        verify(other)
        require(data == other, 'Build contents differ')
        print('PASS all six files byte-identical')


if __name__ == '__main__':
    main()
