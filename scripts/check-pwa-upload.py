#!/usr/bin/env python3
"""Check one CI upload against its API metadata and the sealed local build.

Offline verifier: no network, no extraction, no credential input. Metadata and
upload outputs must come from the current authenticated CI run, not the ZIP.
"""
import argparse
import importlib.util
import json
from pathlib import Path
import re
import sys
import zipfile

SPEC = importlib.util.spec_from_file_location('pwa_release', Path(__file__).with_name('pwa-release.py'))
release = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(release)
check = release.check
MAX_META = 1024 * 1024


def digest(value):
    check(isinstance(value, str) and re.fullmatch(r'(?:sha256:)?[a-f0-9]{64}', value),
          'Invalid artifact digest')
    return value.removeprefix('sha256:')


def positive(value):
    return type(value) is int and value > 0


def verify_metadata(archive, metadata_path, commit, run_id, artifact_id, repository_id, upload_digest, name):
    release.valid_commit(commit)
    check(all(positive(x) for x in (run_id, artifact_id, repository_id)), 'Invalid CI IDs')
    check(metadata_path.is_file() and not metadata_path.is_symlink(), 'Expected regular metadata file')
    with metadata_path.open('rb') as stream:
        raw = stream.read(MAX_META + 1)
    check(len(raw) <= MAX_META, 'Oversize artifact metadata')
    meta = json.loads(raw, object_pairs_hook=release.unique_object)
    check(isinstance(meta, dict), 'Invalid artifact metadata')
    check(positive(meta.get('id')) and meta['id'] == artifact_id
          and meta.get('name') == name
          and meta.get('expired') is False, 'Artifact identity mismatch')
    run = meta.get('workflow_run')
    check(isinstance(run, dict)
          and all(positive(run.get(k)) for k in ('id', 'repository_id', 'head_repository_id'))
          and run['id'] == run_id
          and run['repository_id'] == repository_id
          and run['head_repository_id'] == repository_id
          and run.get('head_sha') == commit, 'Artifact run/source mismatch')
    expected_digest = digest(meta.get('digest'))
    check(expected_digest == digest(upload_digest), 'Upload/API digest mismatch')
    size = meta.get('size_in_bytes')
    check(positive(size) and size <= release.MAX_TOTAL, 'Invalid artifact size')
    check(archive.is_file() and not archive.is_symlink()
          and archive.stat().st_size == size, 'Archive size mismatch')
    return expected_digest


def verify_upload(root, archive, metadata_path, commit, run_id, artifact_id, repository_id, upload_digest):
    expected_digest = verify_metadata(archive, metadata_path, commit, run_id, artifact_id,
                                      repository_id, upload_digest, 'pvt-react-pwa-preview')
    local = release.verify(root, commit)
    remote = release.verify(archive, commit, archive_sha256=expected_digest,
                            expected_revision=local['revision'])
    check(remote == local, 'Uploaded inventory differs from local build')
    return local


def main(argv=None):
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--root', required=True, type=Path)
    p.add_argument('--archive', required=True, type=Path)
    p.add_argument('--metadata', required=True, type=Path)
    p.add_argument('--commit', required=True)
    p.add_argument('--run-id', required=True, type=int)
    p.add_argument('--artifact-id', required=True, type=int)
    p.add_argument('--repository-id', required=True, type=int)
    p.add_argument('--upload-digest', required=True)
    args = p.parse_args(argv)
    try:
        result = verify_upload(args.root, args.archive, args.metadata, args.commit,
                               args.run_id, args.artifact_id, args.repository_id, args.upload_digest)
    except (OSError, ValueError, TypeError, KeyError, UnicodeError, zipfile.BadZipFile, RuntimeError) as exc:
        print('FAIL PWA upload readback:', exc, file=sys.stderr)
        return 1
    print('PASS PWA upload readback', args.commit, result['revision'],
          'run', args.run_id, 'artifact', args.artifact_id,
          len(result['files']), 'files', sum(x['bytes'] for x in result['files'].values()), 'bytes')
    return 0


if __name__ == '__main__':
    sys.exit(main())
