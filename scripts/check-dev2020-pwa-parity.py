#!/usr/bin/env python3
"""Compare two exact Dev.20.20 CI pairs, without extracting or repinning them."""
import argparse
import hashlib
import json
import types
import zipfile
from pathlib import Path

VERIFIER_BLOB = '03ccd10729e32f5d0e69ebeb4e78fd0e7629d93363327285ef660c838ac86ef5'
PINS = (
    ('a0a3f4efc1f9abcaa1521c601a7b5419b2c5b691049a6948ca54da540e06c865',
     '6f8e0f40dfd55dd8885b46ff6c1d8a647aadb5548990c469b9cb6736c855dfbf',
     'cf3719070799eb12c84ac3422f4e79c22e88b146c8c04bbf4d3db8fc5e04a6c4',
     'aef72fba21e8210fcfc46f41ee584c43b51165714982060b3a1e81b158baa11b'),
    ('4ae1f416093f4865a96926637ab16349f438022622a08ecf488d070dbcb70adc',
     'cf4af09f1644ca7edbd49fe8665444f8dc910acf5fd1a0a1b20965ae75eae725',
     'c55bd2516831851a5173415eebd60136671d60a0fef7d8b452766e3c0b28e0fb',
     '0c0640a1182bf17f74b901d6134c63a01bdf34e1cb797c5000b85aebdea2db9f'),
)


def require(ok, why):
    if not ok:
        raise ValueError(why)


def load_verifier():
    path = Path(__file__).with_name('pwa-release.py')
    require(path.is_file() and not path.is_symlink(), 'Expected exact local verifier')
    raw = path.read_bytes()
    require(hashlib.sha256(('blob %d\0' % len(raw)).encode() + raw).hexdigest()
            == VERIFIER_BLOB, 'Verifier blob mismatch; use exact source')
    module = types.ModuleType('pvt_pinned_release')
    exec(compile(raw, str(path), 'exec'), module.__dict__)
    return module


def verified(release, path, commit, revision, digest):
    # Existing verifier validates the same bounded archive bytes and reads CRC.
    files, manifest = release.zip_files(path, digest)
    meta = release.metadata(files, commit)
    require(manifest == release.canonical(meta), 'Manifest/inventory mismatch')
    require(meta['revision'] == revision, 'Revision mismatch')
    require(len(files) == 71 and sum(map(len, files.values())) == 1011722,
            'Unexpected inventory')
    return files, manifest


def compare(paths):
    require(len(paths) == 4 and all(p.is_file() and not p.is_symlink() for p in paths),
            'Provide four regular ZIP files')
    for i, left in enumerate(paths):
        require(not any(left.samefile(right) for right in paths[:i]),
                'Provide four distinct files')
    release = load_verifier()
    pairs = []
    for i, (commit, revision, push, pr) in enumerate(PINS):
        a = verified(release, paths[i*2], commit, revision, push)
        b = verified(release, paths[i*2+1], commit, revision, pr)
        require(a == b, 'Same-commit pair differs')
        pairs.append(a)
    require(pairs[0][0] == pairs[1][0], 'Resource bytes differ across commits')
    manifests = [json.loads(pair[1]) for pair in pairs]
    require({k for k in manifests[0] if manifests[0][k] != manifests[1][k]}
            == {'commit', 'revision'}, 'Unexpected manifest difference')
    return {'status': 'RESOURCE_BYTES_MATCH', 'archives': 4,
            'resourceFiles': 71, 'resourceBytes': 1011722,
            'sameCommitManifestMatch': True,
            'differentCommitManifestFields': ['commit', 'revision'],
            'physicalQA': 'NOT RUN', 'approval': 'NOT APPROVED'}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ('runtime_push', 'runtime_pr', 'qa_push', 'qa_pr'):
        parser.add_argument(name, type=Path)
    args = parser.parse_args()
    try:
        print(json.dumps(compare([args.runtime_push, args.runtime_pr,
                                  args.qa_push, args.qa_pr]), sort_keys=True))
        return 0
    except (OSError, ValueError, TypeError, zipfile.BadZipFile, RuntimeError) as exc:
        print('BLOCKED: ' + str(exc))
        return 1


if __name__ == '__main__':
    raise SystemExit(main())
