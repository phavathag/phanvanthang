#!/usr/bin/env python3
"""Verify a private local HSK sample archive. Never extract or publish contents."""
import argparse
import hashlib
import json
import stat
import tempfile
import zipfile
from pathlib import Path

SIZE = 395322335
SHA256 = 'eac959efb3ac4d16f15585e7a955a414252e5a8ed89392b5fe7607fb3d8a946a'
# Observed from the complete 2026-12-05 project snapshot, not publisher signature.
COUNTS = (33, 3, 18, 12, 400624547, 395314065)


def require(ok, why):
    if not ok:
        raise ValueError(why)


def digest(stream):
    stream.seek(0)
    h, total = hashlib.sha256(), 0
    while chunk := stream.read(4 * 1024 * 1024):
        h.update(chunk)
        total += len(chunk)
    return total, h.hexdigest()


def verify(path, size=SIZE, sha256=SHA256, counts=COUNTS):
    require(path.is_file() and not path.is_symlink(), 'Expected local regular ZIP')
    with path.open('rb') as stream:
        require(digest(stream) == (size, sha256), 'Size/SHA-256 mismatch; stop')
        stream.seek(0)
        with zipfile.ZipFile(stream) as archive:
            entries = archive.infolist()
            require(len(entries) == counts[0], 'Member count mismatch')
            seen = set()
            dirs = pdf = mp3 = unpacked = compressed = 0
            for item in entries:
                name = item.filename
                parts = name.rstrip('/').split('/')
                require(name not in seen and all(p not in ('', '.', '..') for p in parts)
                        and '\\' not in name and ':' not in name
                        and not any(ord(c) < 32 or ord(c) == 127 for c in name),
                        'Unsafe or duplicate member')
                seen.add(name)
                require(not item.flag_bits & 1 and not stat.S_ISLNK(item.external_attr >> 16),
                        'Encrypted or symbolic-link member')
                unpacked += item.file_size
                compressed += item.compress_size
                require(unpacked <= counts[4] and compressed <= counts[5], 'Size limit exceeded')
                if item.is_dir():
                    dirs += 1
                    require(item.file_size == 0, 'Directory contains bytes')
                elif name.endswith('.pdf'):
                    pdf += 1
                elif name.endswith('.mp3'):
                    mp3 += 1
                else:
                    raise ValueError('Unexpected member type')
            require((len(entries), dirs, pdf, mp3, unpacked, compressed) == counts,
                    'Inventory mismatch')
            require(archive.testzip() is None, 'Member CRC failed')
        require(digest(stream) == (size, sha256), 'Source changed during verification')
    return {'status': 'BYTE_SNAPSHOT_VERIFIED', 'bytes': size, 'sha256': sha256,
            'members': counts[0], 'directories': dirs, 'pdf': pdf, 'mp3': mp3,
            'unpackedBytes': unpacked, 'compressedMemberBytes': compressed,
            'fullSample': 'pending', 'rights': 'pending', 'approval': 'NOT APPROVED'}


def self_test():
    with tempfile.TemporaryDirectory() as tmp:
        root = Path(tmp)
        p = root / 'synthetic.zip'
        with zipfile.ZipFile(p, 'w', compression=zipfile.ZIP_STORED) as z:
            z.writestr('HSK/', b'')
            z.writestr('HSK/a.pdf', b'synthetic-pdf')
            z.writestr('HSK/a.mp3', b'synthetic-mp3')
        def pins(path):
            with path.open('rb') as f:
                return digest(f)
        size, sha = pins(p)
        counts = (3, 1, 1, 1, 26, 26)
        require(verify(p, size, sha, counts)['status'] == 'BYTE_SNAPSHOT_VERIFIED',
                'Synthetic positive failed')
        corrupt = root / 'crc.zip'
        raw = p.read_bytes()
        require(raw.count(b'synthetic-pdf') == 1, 'Unexpected fixture layout')
        corrupt.write_bytes(raw.replace(b'synthetic-pdf', b'synthetic-bad', 1))
        csize, csha = pins(corrupt)
        unsafe = root / 'unsafe.zip'
        with zipfile.ZipFile(unsafe, 'w', compression=zipfile.ZIP_STORED) as z:
            z.writestr('HSK/', b'')
            z.writestr('../a.pdf', b'synthetic-pdf')
            z.writestr('HSK/a.mp3', b'synthetic-mp3')
        usize, usha = pins(unsafe)
        invalid = [(p, size-1, sha, counts), (p, size, '0'*64, counts),
                   (p, size, sha, (4, 1, 1, 1, 26, 26)),
                   (unsafe, usize, usha, counts), (corrupt, csize, csha, counts)]
        for args in invalid:
            try:
                verify(*args)
            except (ValueError, OSError, zipfile.BadZipFile):
                continue
            raise RuntimeError('Invalid synthetic source accepted')
    print('PASS synthetic archive verification; 5/5 invalid controls rejected')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('archive', type=Path, nargs='?')
    parser.add_argument('--self-test', action='store_true')
    args = parser.parse_args()
    if args.self_test and args.archive is None:
        self_test()
        return 0
    if args.self_test or args.archive is None:
        parser.error('provide a local ZIP or --self-test')
    try:
        print(json.dumps(verify(args.archive), sort_keys=True))
        return 0
    except (OSError, ValueError, zipfile.BadZipFile, RuntimeError) as exc:
        print('BLOCKED: ' + str(exc))
        return 1


if __name__ == '__main__':
    raise SystemExit(main())
