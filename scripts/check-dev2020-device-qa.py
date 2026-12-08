#!/usr/bin/env python3
"""Read-only Dev.20.20 desktop report check for the exact #374/#375 pair."""
import argparse
import hashlib
import json
from pathlib import Path
import sys
import tempfile
import types
import zipfile

# Separate from the historical Dev.20.19 candidate. No runtime-selected pins.
PIN = {
    'build': 'dev.20.20',
    'commit': '4ae1f416093f4865a96926637ab16349f438022622a08ecf488d070dbcb70adc',
    'revision': 'cf4af09f1644ca7edbd49fe8665444f8dc910acf5fd1a0a1b20965ae75eae725',
    'push_sha256': 'c55bd2516831851a5173415eebd60136671d60a0fef7d8b452766e3c0b28e0fb',
    'pr_sha256': '0c0640a1182bf17f74b901d6134c63a01bdf34e1cb797c5000b85aebdea2db9f',
    'files': 71, 'bytes': 1011722,
}
SOURCE_PINS = {
    'check-device-qa.py': '223c03eef0acd7f78d494fa9defb7c44cd61817a5d904a914327dec0e4f4bd94',
    'pwa-release.py': '03ccd10729e32f5d0e69ebeb4e78fd0e7629d93363327285ef660c838ac86ef5',
}


def snapshot(root):
    """Validate both dependencies before executing either; use fresh exact bytes."""
    for name, expected in SOURCE_PINS.items():
        path = Path(__file__).with_name(name)
        if not path.is_file() or path.is_symlink():
            raise ValueError('Expected regular pinned dependency')
        with path.open('rb') as stream:
            raw = stream.read(64 * 1024 + 1)
        if not 0 < len(raw) <= 64 * 1024 or hashlib.sha256(
                f'blob {len(raw)}\0'.encode('ascii') + raw).hexdigest() != expected:
            raise ValueError('Pinned dependency mismatch')
        (root / name).write_bytes(raw)
    path = root / 'check-device-qa.py'
    module = types.ModuleType('pvt_pinned_device_qa')
    module.__file__ = str(path)
    exec(compile(path.read_bytes(), str(path), 'exec'), module.__dict__)
    return module


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument('--template', action='store_true', help='Print blank report JSON')
    group.add_argument('--report', type=Path, help='Local manual report')
    parser.add_argument('--push', type=Path, help='Exact #374 push ZIP')
    parser.add_argument('--pr', type=Path, help='Exact #375 PR ZIP')
    args = parser.parse_args(argv)
    try:
        with tempfile.TemporaryDirectory(prefix='pvt-dev2020-report-') as directory:
            checker = snapshot(Path(directory))
            if args.template:
                checker.require(args.push is None and args.pr is None,
                                'Template does not verify archives')
                print(json.dumps(checker.template(PIN), indent=2, ensure_ascii=True))
                return 0
            result = checker.inspect(checker.read_report(args.report), args.push, args.pr, pin=PIN)
    except (OSError, ValueError, TypeError, OverflowError, RecursionError, RuntimeError, zipfile.BadZipFile):
        # Do not print paths, report values or dependency exception details.
        print('FAIL: invalid report, dependency or pinned artifact; no release approval.', file=sys.stderr)
        return 2
    print(json.dumps(result, indent=2, ensure_ascii=True))
    return 1 if result['blockers'] else 0


if __name__ == '__main__':
    sys.exit(main())
