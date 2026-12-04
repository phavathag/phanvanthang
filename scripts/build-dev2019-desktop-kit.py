#!/usr/bin/env python3
"""Rebuild the pinned Dev.20.19 desktop QA kit, without network or release approval."""
import argparse
import hashlib
import io
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import zipfile

ROOT = Path(__file__).resolve().parents[1]
SOURCE_PINS = {
    'scripts/pwa-release.py': '03ccd10729e32f5d0e69ebeb4e78fd0e7629d93363327285ef660c838ac86ef5',
    'scripts/serve-verified-pwa.py': 'b2c86b8bf54773fc47ff02f003c8110fb5c130c8a06cc3996de42f61347cbac7',
    'scripts/check-device-qa.py': '223c03eef0acd7f78d494fa9defb7c44cd61817a5d904a914327dec0e4f4bd94',
    'tests/fixtures/device-qa/synthetic-v1.json': 'a52eff62d62007ad9fc5556d62b6472be9efc36880ed03e65bcd7c2da678294b',
    'tests/fixtures/device-qa/synthetic-v2.json': '386fb5193d0fcacb6b14da4f05b134f1b62688eed37615a1c43395da2be88c49',
    'tests/fixtures/device-qa/synthetic-v3.json': '82a05975d600999d5ddff0264eb39953d2f37e558ac45e639752efcd32e03b60',
    'tests/fixtures/device-qa/reject-unknown-field.json': '47231e68963a6dc5b816b1e752ea60b3074e134ed09ff566f47c8187189fbb63',
    'tests/fixtures/device-qa/reject-unknown-id.json': '86028527d1d9b500ca213994661a757ba5245d15d150c0f36687dcaf90af9c15',
    'tests/fixtures/device-qa/reject-duplicate-key.json': '8c8dcab04a9d7f659946e914f2db9d74e950b2f4854800813f583dacc3f9236c',
}
COMMIT = 'bd5690f953054e71bcec79bb420efb2410510edc0abdea2209fc70479f4c626f'
REVISION = '5463d683c90a44597569637daf2ea262d36bcfe2dbad3a46e2a38849ead14841'
ZIP_PINS = {
    'dev2019-push.zip': '0f8728f8ebc07775ef83529aa12be7d68a0edf1b34b0221c12ddab0618abfa1c',
    'dev2019-pr.zip': '90666e77bfabd08bab3663f64ce780818a4e844a5564a87fc6c688fd44ed8127',
}
ZIP_SIZE = 332857
BLANK_BLOCKERS = {*(f'D{i:02d}' for i in range(1, 11)), 'audio-online', 'audio-offline',
                  'timing-cold', 'timing-warm', 'timing-offline', 'isolated-synthetic-profile'}
EXTRA = {'QA-REPORT-BLANK.json', 'README-VI.md', 'VERIFY_RESULT.txt'}


def require(ok, message):
    if not ok:
        raise ValueError(message)


def sha(data):
    return hashlib.sha256(data).hexdigest()


def read_bounded(path, limit):
    require(not path.is_symlink() and path.is_file(), 'Expected regular file')
    with path.open('rb') as stream:
        raw = stream.read(limit + 1)
    require(0 < len(raw) <= limit, 'Invalid input size')
    return raw


def read_sources(root):
    root = root.resolve(strict=True)
    result = {}
    for name, digest in SOURCE_PINS.items():
        path = root / name
        require(path.resolve(strict=True).is_relative_to(root), 'Source outside root')
        raw = read_bounded(path, 256 * 1024)
        require(sha(f'blob {len(raw)}\0'.encode('ascii') + raw) == digest, 'Source blob mismatch')
        result[name] = raw
    return result


def read_candidate(path, name):
    raw = read_bounded(path, ZIP_SIZE)
    require(len(raw) == ZIP_SIZE and sha(raw) == ZIP_PINS[name], 'Candidate ZIP mismatch')
    return raw


def validate_blank(report):
    require(report['pair'] == 'VERIFIED IN THIS INVOCATION'
            and report['candidate']['commit'] == COMMIT and report['candidate']['revision'] == REVISION
            and report['candidate']['files'] == 71 and report['candidate']['bytes'] == 1010528
            and report['record_status'] == 'BLOCKED' and report['owner_approval'] == 'PENDING'
            and report['release_approved'] is False
            and len(report['blockers']) == 16 and set(report['blockers']) == BLANK_BLOCKERS
            and set(report['manual_status']) == {f'D{i:02d}' for i in range(1, 11)}
            and set(report['audio_status']) == {'online', 'offline'}
            and all(x == 'NOT RUN' for x in report['manual_status'].values())
            and all(x == 'NOT RUN' for x in report['audio_status'].values())
            and set(report['timing']) == {'cold', 'warm', 'offline'}
            and all(x == {'count': 0, 'median_ms': None, 'min_ms': None, 'max_ms': None}
                    for x in report['timing'].values()), 'Unexpected blank report')


def verify_and_template(files):
    # Execute only the exact pinned bytes, in a temporary isolated snapshot.
    with tempfile.TemporaryDirectory(prefix='pvt-kit-') as directory:
        root = Path(directory)
        for name, raw in files.items():
            path = root / name
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(raw)
        def run(args):
            return subprocess.run(
                [sys.executable, '-I', '-B', '-S', 'scripts/check-device-qa.py', *args],
                cwd=root, capture_output=True, timeout=60, check=False)
        template = run(['--template'])
        require(template.returncode == 0 and not template.stderr, 'Template failed')
        # Canonical JSON serialization avoids platform newline differences.
        blank = (json.dumps(json.loads(template.stdout), indent=2, ensure_ascii=True) + '\n').encode('ascii')
        (root / 'QA-REPORT-BLANK.json').write_bytes(blank)
        checked = run(['--report', 'QA-REPORT-BLANK.json', '--push', 'dev2019-push.zip',
                       '--pr', 'dev2019-pr.zip'])
        require(checked.returncode == 1 and not checked.stderr, 'Blank pair check failed')
        validate_blank(json.loads(checked.stdout))
        return blank


def readme():
    pair = (f'--commit {COMMIT} --revision {REVISION} '
            f'--archive-sha256 {ZIP_PINS["dev2019-push.zip"]} '
            f'--compare-sha256 {ZIP_PINS["dev2019-pr.zip"]}')
    return f"""# Dev.20.19 - bộ nghiệm thu desktop (chưa phê duyệt)

Giải nén ZIP ngoài vào thư mục mới. Giữ nguyên hai ZIP bên trong.
Python 3.9+, không cần npm, tài khoản học hay kết nối mạng.
PowerShell tại thư mục vừa giải nén (macOS/Linux dùng python3 thay py -3):

```powershell
py -3 scripts/pwa-release.py verify-pair dev2019-push.zip --compare dev2019-pr.zip {pair}
py -3 scripts/serve-verified-pwa.py dev2019-push.zip --compare dev2019-pr.zip {pair}
```

Dừng nếu xác minh lỗi. Chỉ mở URL 127.0.0.1 được in ra trong profile
trình duyệt mới, không sync, không dùng dữ liệu người học thật.
Không mở LAN/production. D08 offline thực hiện cuối, sau khi dừng server.
Thực hiện D01-D10, audio, timing theo docs/DEVICE_QA.md của dự án:
https://github.com/phavathag/phanvanthang/blob/feature/core-learning-020/docs/DEVICE_QA.md
D05 dùng đúng 6 fixture trong tests/fixtures/device-qa; không sửa fixture reject.
Sao chép QA-REPORT-BLANK.json ra file riêng ngoài kit, ghi quan sát thật.
Giữ owner_approval PENDING. Mẫu trống không phải kết quả kiểm thử.

```powershell
py -3 scripts/check-device-qa.py --report QA-REPORT-BLANK.json --push dev2019-push.zip --pr dev2019-pr.zip
```

Mẫu trống phải exit 1, pair VERIFIED IN THIS INVOCATION, 16 blockers.
Exit 0 chỉ là hồ sơ đủ cấu trúc, không phải phê duyệt release.
Exit 2: input hoặc artifact không hợp lệ. Không commit report hay backup.
VERIFY_RESULT.txt chỉ nói về lần tạo kit. Mỗi máy phải verify lại.
""".encode('utf-8')


def pack(files):
    require(set(files) == set(SOURCE_PINS) | set(ZIP_PINS) | EXTRA, 'Unexpected kit inventory')
    require(all(isinstance(raw, bytes) and raw for raw in files.values()), 'Empty kit component')
    files = dict(files)
    files['SHA256SUMS.txt'] = ''.join(f'{sha(files[name])}  {name}\n'
                                    for name in sorted(files)).encode('ascii')
    out = io.BytesIO()
    with zipfile.ZipFile(out, 'w', compression=zipfile.ZIP_STORED, allowZip64=False) as archive:
        for name in sorted(files):
            entry = zipfile.ZipInfo(name, (1980, 1, 1, 0, 0, 0))
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            archive.writestr(entry, files[name])
    raw = out.getvalue()
    with zipfile.ZipFile(io.BytesIO(raw)) as archive:
        require(archive.namelist() == sorted(files) and archive.testzip() is None
                and all(archive.read(name) == data for name, data in files.items()), 'Kit readback failed')
    return raw


def build(root, push, pr):
    require(not push.samefile(pr), 'Distinct archives required')
    files = read_sources(root)
    files['dev2019-push.zip'] = read_candidate(push, 'dev2019-push.zip')
    files['dev2019-pr.zip'] = read_candidate(pr, 'dev2019-pr.zip')
    files['QA-REPORT-BLANK.json'] = verify_and_template(files)
    files['README-VI.md'] = readme()
    files['VERIFY_RESULT.txt'] = (
        f'Candidate {COMMIT}\nRevision {REVISION}\n'
        'Both original ZIP digests verified; 71 files, 1010528 bytes.\n'
        'Blank report: pair VERIFIED IN THIS INVOCATION; 16 blockers.\n'
        'Physical/audio/timing NOT RUN. NOT APPROVED.\n').encode('ascii')
    return pack(files)


def output_path(root, target):
    require(target.suffix.lower() == '.zip', 'Expected .zip output')
    path = target.parent.resolve(strict=True) / target.name
    require(not path.is_relative_to(root.resolve(strict=True)), 'Output must be outside checkout')
    require(not path.exists() and not path.is_symlink(), 'Output already exists')
    return path


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--push', type=Path, required=True)
    parser.add_argument('--pr', type=Path, required=True)
    parser.add_argument('--output', type=Path, required=True)
    args = parser.parse_args(argv)
    try:
        target = output_path(ROOT, args.output)
        raw = build(ROOT, args.push, args.pr)
        with target.open('xb') as stream:
            stream.write(raw)
        print(f'PASS desktop QA kit: 15 files, {len(raw)} bytes, SHA-256 {sha(raw)}')
        print('Physical/audio/timing NOT RUN. NOT APPROVED.')
        return 0
    except (OSError, ValueError, KeyError, TypeError, RuntimeError, subprocess.SubprocessError, zipfile.BadZipFile):
        print('FAIL: invalid source, candidate or output; no release approval.', file=sys.stderr)
        return 2


if __name__ == '__main__':
    sys.exit(main())
