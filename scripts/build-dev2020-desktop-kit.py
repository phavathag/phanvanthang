#!/usr/bin/env python3
"""Build a separate Dev.20.20 desktop kit from the exact #374/#375 pair."""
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
    'scripts/check-dev2020-device-qa.py': '8f8c91a157e4014f92a5a4e2ab87feb683bdb6e9c08bf62950fdf23a95ab0aa9',
    'scripts/check-device-qa.py': '223c03eef0acd7f78d494fa9defb7c44cd61817a5d904a914327dec0e4f4bd94',
    'scripts/pwa-release.py': '03ccd10729e32f5d0e69ebeb4e78fd0e7629d93363327285ef660c838ac86ef5',
    'scripts/serve-verified-pwa.py': 'b2c86b8bf54773fc47ff02f003c8110fb5c130c8a06cc3996de42f61347cbac7',
    'tests/fixtures/device-qa/synthetic-v1.json': 'a52eff62d62007ad9fc5556d62b6472be9efc36880ed03e65bcd7c2da678294b',
    'tests/fixtures/device-qa/synthetic-v2.json': '386fb5193d0fcacb6b14da4f05b134f1b62688eed37615a1c43395da2be88c49',
    'tests/fixtures/device-qa/synthetic-v3.json': '82a05975d600999d5ddff0264eb39953d2f37e558ac45e639752efcd32e03b60',
    'tests/fixtures/device-qa/reject-unknown-field.json': '47231e68963a6dc5b816b1e752ea60b3074e134ed09ff566f47c8187189fbb63',
    'tests/fixtures/device-qa/reject-unknown-id.json': '86028527d1d9b500ca213994661a757ba5245d15d150c0f36687dcaf90af9c15',
    'tests/fixtures/device-qa/reject-duplicate-key.json': '8c8dcab04a9d7f659946e914f2db9d74e950b2f4854800813f583dacc3f9236c',
}
COMMIT = '4ae1f416093f4865a96926637ab16349f438022622a08ecf488d070dbcb70adc'
REVISION = 'cf4af09f1644ca7edbd49fe8665444f8dc910acf5fd1a0a1b20965ae75eae725'
PUSH, PR = 'dev2020-374-push.zip', 'dev2020-375-pr.zip'
ZIP_PINS = {
    PUSH: 'c55bd2516831851a5173415eebd60136671d60a0fef7d8b452766e3c0b28e0fb',
    PR: '0c0640a1182bf17f74b901d6134c63a01bdf34e1cb797c5000b85aebdea2db9f',
}
ZIP_SIZE = 333344
BLANK_BLOCKERS = {*(f'D{i:02d}' for i in range(1, 11)), 'audio-online', 'audio-offline',
                  'timing-cold', 'timing-warm', 'timing-offline', 'isolated-synthetic-profile'}
EXTRA = {'QA-REPORT-BLANK.json', 'README-VI.md', 'VERIFY_RESULT.txt'}


def require(ok, why):
    if not ok:
        raise ValueError(why)


def sha(raw):
    return hashlib.sha256(raw).hexdigest()


def bounded(path, limit):
    require(path.is_file() and not path.is_symlink(), 'Expected regular file')
    with path.open('rb') as stream:
        raw = stream.read(limit + 1)
    require(0 < len(raw) <= limit, 'Invalid input size')
    return raw


def source_files(root):
    root = root.resolve(strict=True)
    files = {}
    for name, digest in SOURCE_PINS.items():
        path = root / name
        require(path.resolve(strict=True).is_relative_to(root), 'Source outside root')
        raw = bounded(path, 64 * 1024)
        require(sha(f'blob {len(raw)}\0'.encode('ascii') + raw) == digest, 'Source blob mismatch')
        files[name] = raw
    return files


def read_pair(push, pr):
    require(not push.samefile(pr), 'Distinct archives required')
    files = {}
    for name, path in ((PUSH, push), (PR, pr)):
        raw = bounded(path, ZIP_SIZE)
        require(len(raw) == ZIP_SIZE and sha(raw) == ZIP_PINS[name], 'Wrong candidate archive')
        files[name] = raw
    return files


def blank_report(files):
    with tempfile.TemporaryDirectory(prefix='pvt-dev2020-kit-') as folder:
        root = Path(folder)
        for name, raw in files.items():
            path = root / name
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(raw)
        def run(*args):
            return subprocess.run([sys.executable, '-I', '-B', '-S', 'scripts/check-dev2020-device-qa.py', *args],
                                  cwd=root, capture_output=True, timeout=60, check=False)
        template = run('--template')
        require(template.returncode == 0 and not template.stderr, 'Template failed')
        blank = (json.dumps(json.loads(template.stdout), indent=2, ensure_ascii=True) + '\n').encode('ascii')
        (root / 'QA-REPORT-BLANK.json').write_bytes(blank)
        result = run('--report', 'QA-REPORT-BLANK.json', '--push', PUSH, '--pr', PR)
        require(result.returncode == 1 and not result.stderr, 'Blank pair check failed')
        data = json.loads(result.stdout)
        require(data['candidate'] == {'build': 'dev.20.20', 'commit': COMMIT, 'revision': REVISION,
                'push_sha256': ZIP_PINS[PUSH], 'pr_sha256': ZIP_PINS[PR], 'files': 71, 'bytes': 1011722}
                and data['pair'] == 'VERIFIED IN THIS INVOCATION'
                and data['record_status'] == 'BLOCKED' and data['owner_approval'] == 'PENDING'
                and data['release_approved'] is False and set(data['blockers']) == BLANK_BLOCKERS
                and len(data['blockers']) == 16
                and set(data['manual_status']) == {f'D{i:02d}' for i in range(1, 11)}
                and set(data['audio_status']) == {'online', 'offline'}
                and all(v == 'NOT RUN' for v in (*data['manual_status'].values(), *data['audio_status'].values()))
                and set(data['timing']) == {'cold', 'warm', 'offline'}
                and all(v == {'count': 0, 'median_ms': None, 'min_ms': None, 'max_ms': None}
                        for v in data['timing'].values()), 'Unexpected blank result')
        return blank


def readme():
    pins = (f'--commit {COMMIT} --revision {REVISION} '
            f'--archive-sha256 {ZIP_PINS[PUSH]} --compare-sha256 {ZIP_PINS[PR]}')
    return f'''# Dev.20.20 - Bo nghiem thu desktop rieng (#374/#375)
NOT APPROVED. Dev.20.19 van la candidate da ghim; chi chay bo nay neu chu du an chon Dev.20.20 de thu.

## 1. Chuan bi
Giai nen ZIP ngoai vao thu muc moi. Giu nguyen hai ZIP ben trong, khong giai nen chung.
Python 3.9+, khong npm, tai khoan, mang hay backend. Dung profile browser QA moi, tat sync, chi du lieu tong hop.
PowerShell tai thu muc vua giai nen (macOS/Linux: thay py -3 bang python3):

```powershell
py -3 -I -B -S scripts/check-dev2020-device-qa.py --report QA-REPORT-BLANK.json --push {PUSH} --pr {PR}
```

Mau trong: exit 1, pair VERIFIED IN THIS INVOCATION, 16 blockers. Exit 2: dung, input sai.
Sao chep mau bao cao rieng cho moi profile; giu owner_approval PENDING. Khong upload report/backup.

## 2. Mo app localhost sau khi kiem cap ZIP

```powershell
py -3 -I -B -S scripts/serve-verified-pwa.py {PUSH} --compare {PR} {pins}
```

Chi mo URL 127.0.0.1 duoc in ra sau dong PASS both CI ZIP digests. Khong mo LAN, production, khong dung profile hoc that.
Khong khoi dong lai launcher giua mot luot: port moi la origin moi. Xuat/sao luu synthetic truoc reload.

## 3. Checklist (ghi quan sat that, khong tu dien PASS)
- D01: build dev.20.20, 5 man hinh, bai 06/deep link, back/forward.
- D02: keyboard, focus, skip, zoom native 200%, reflow; Enter nop bai va Lam lai, khong tu chon radio.
- D03: screen reader that, Hán/Pinyin, heading, pressed state, alert/status; khong tu ket luan WCAG.
- D04: luong hoc, grade, FSRS, free practice, TTS local, mistake recall. Lam lai doi seed, thu tu on dinh trong luot, chon bang keyboard va grade dung noi dung; export truoc nop bai khong ghi tien do. Ghi audio online rieng.
- D05: dung dung 6 fixture trong tests/fixtures/device-qa; V1/V2/V3 hop le va 3 reject. Mo V3 truoc khi thu reject; giu state khi loi; export, luu thu cong, reload checkpoint. Khong sua fixture.
- D06: hai tab, conflict revision; khong ghi de, RAM export duoc.
- D07: Hanzi Writer, glyph cuc bo, khong diem HSK.
- D09: install/launch PWA neu ho tro; ghi BLOCKED neu khong.
- D10: bao loi ID, privacy, keyboard, khong tu gui.
- D08 CUOI: worker ready, reload online, luu/export synthetic, Ctrl+C dung launcher, reload dung URL cu, thu offline/deep link/ID/TTS neu co voice local. Ghi audio offline rieng. Khong xoa du lieu browser toan cuc.

Timing: neu do that, ghi method va ms tung lan cold/warm/offline; toi thieu 3 moi nhom de records complete. Khong nhap so uoc tinh.
Observed_at co timezone; audio khong sau buoc chua no; D09/D10 truoc D08, D08 sau cung.
NOT RUN de notes/observed_at null. FAIL/BLOCKED ghi ly do. Khong ghi PII, voice names trong report chia se cong khai.
Huong dan day du khi co mang: https://github.com/phavathag/phanvanthang/blob/feature/core-learning-020/docs/DEVICE_QA.md
Rieng Dev.20.20: https://github.com/phavathag/phanvanthang/blob/feature/core-learning-020/docs/DEV2020_DEVICE_REPORT.md

## 4. Kiem bao cao sau khi thu
Thay QA-REPORT-BLANK.json trong lenh buoc 1 bang duong dan report rieng.
Exit 0 chi records complete, KHONG PHE DUYET. Exit 1 con blockers; exit 2 input sai.
VERIFY_RESULT.txt chi la bang chung tao kit. Khong phai physical/audio/timing PASS. Moi may phai verify lai.
'''.encode('utf-8')


def pack(files):
    require(set(files) == set(SOURCE_PINS) | set(ZIP_PINS) | EXTRA, 'Unexpected kit inventory')
    require(all(isinstance(raw, bytes) and raw for raw in files.values()), 'Empty component')
    files = dict(files)
    files['SHA256SUMS.txt'] = ''.join(f'{sha(files[name])}  {name}\n' for name in sorted(files)).encode('ascii')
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
    files = source_files(root)
    files.update(read_pair(push, pr))
    files['QA-REPORT-BLANK.json'] = blank_report(files)
    files['README-VI.md'] = readme()
    files['VERIFY_RESULT.txt'] = (f'Candidate {COMMIT}\nRevision {REVISION}\n'
        'Both original ZIP digests verified; 71 resources, 1011722 bytes.\n'
        'Blank report: pair VERIFIED IN THIS INVOCATION; 16 blockers.\n'
        'Physical/audio/timing NOT RUN. NOT APPROVED.\n').encode('ascii')
    return pack(files)


def target_path(root, output):
    require(output.suffix.lower() == '.zip', 'Expected .zip output')
    path = output.parent.resolve(strict=True) / output.name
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
        target = target_path(ROOT, args.output)
        raw = build(ROOT, args.push, args.pr)
        with target.open('xb') as stream:
            stream.write(raw)
        print(json.dumps({'status': 'KIT_BUILT / NOT APPROVED', 'bytes': len(raw), 'sha256': sha(raw),
                          'entries': 16, 'blankBlockers': 16}, sort_keys=True))
        return 0
    except (OSError, ValueError, TypeError, KeyError, RuntimeError, subprocess.TimeoutExpired, zipfile.BadZipFile):
        print('BLOCKED: invalid input or kit build; no release approval.', file=sys.stderr)
        return 1


if __name__ == '__main__':
    sys.exit(main())
