"""Validate Dev.20.19 desktop kit components without trusting the outer ZIP."""
import hashlib
import io
from pathlib import Path
import stat
import zipfile

MAX_KIT_BYTES = 1024 * 1024
MAX_TEXT_BYTES = 64 * 1024
ZIP_SIZE = 332857
PINS = {
    'dev2019-pr.zip': '90666e77bfabd08bab3663f64ce780818a4e844a5564a87fc6c688fd44ed8127',
    'dev2019-push.zip': '0f8728f8ebc07775ef83529aa12be7d68a0edf1b34b0221c12ddab0618abfa1c',
    'scripts/check-device-qa.py': '1c9380c3d09fc918c63a8d751ffee674e885668d0d46f95922f3e8e684a527c3',
    'scripts/pwa-release.py': 'dd7ea981f3debded13d4e24f3aac99c9c21eadcb2016c6bdc555f965796e1601',
    'scripts/serve-verified-pwa.py': '7d44cf6ed7243c25e87d2fd6ca59cff6d9b63b61e67cd306a16547afaccbbca1',
    'tests/fixtures/device-qa/reject-duplicate-key.json': '4ca7c79e30b7133bec98385dd3495677409ef835a6e3c30832b370ab1544f7dd',
    'tests/fixtures/device-qa/reject-unknown-field.json': 'bda68a383cdab998c9fd6699d82ea2a0e9c0b9db47cbfdd9cc4e8bd59f4d8c3e',
    'tests/fixtures/device-qa/reject-unknown-id.json': '04be29e4ca7cc664655ba224478a6d291ec0451a4349a1e0166461ef75cd14c8',
    'tests/fixtures/device-qa/synthetic-v1.json': '6f35e44a4713c9b1698148d38127182bdebdffcc81f5c5fc57016a6908da1904',
    'tests/fixtures/device-qa/synthetic-v2.json': 'bed3ddc07f84dfb2f3402f77bb7d4b535ca0618b269269713f422cb45972e1b3',
    'tests/fixtures/device-qa/synthetic-v3.json': '406946b4cd6b21207bf892f4948b30c41e0d4f1dde71b34552c89dc469bfd749',
    'QA-REPORT-BLANK.json': '0286dcdd2ed0d0e03713f7bf3ac84711bbf6c974b40887c262d79f4308fba730',
}
TEXT = {'README-VI.md', 'VERIFY_RESULT.txt', 'SHA256SUMS.txt'}
FILES = frozenset(PINS) | TEXT


def require(ok, message):
    if not ok:
        raise ValueError(message)


def sha(data):
    return hashlib.sha256(data).hexdigest()


def read_components(raw, pins=PINS):
    # The optional pins argument is for synthetic unit tests only; CLI uses PINS.
    require(isinstance(raw, bytes) and 0 < len(raw) <= MAX_KIT_BYTES, 'Invalid kit size')
    require(set(pins) == set(PINS), 'Invalid pin inventory')
    with zipfile.ZipFile(io.BytesIO(raw)) as archive:
        infos = archive.infolist()
        require(len(infos) == len(FILES) and {i.filename for i in infos} == FILES,
                'Invalid kit inventory')
        require(sum(i.file_size for i in infos) <= MAX_KIT_BYTES, 'Expanded kit too large')
        components = {}
        for info in infos:
            name = info.filename
            require(info.orig_filename == name and not info.is_dir() and not (info.flag_bits & 1),
                    'Invalid ZIP entry')
            require(info.compress_type in (zipfile.ZIP_STORED, zipfile.ZIP_DEFLATED),
                    'Unsupported compression')
            mode = stat.S_IFMT(info.external_attr >> 16)
            require(info.create_system != 3 or mode in (0, stat.S_IFREG), 'Nonregular ZIP entry')
            limit = ZIP_SIZE if name in ('dev2019-push.zip', 'dev2019-pr.zip') else MAX_TEXT_BYTES
            require(0 < info.file_size <= limit, 'Invalid component size')
            if limit == ZIP_SIZE:
                require(info.file_size == ZIP_SIZE, 'Wrong candidate ZIP size')
            # Read to EOF to check CRC; the declared size was bounded above.
            with archive.open(info) as stream:
                data = stream.read(limit + 1)
            require(len(data) == info.file_size, 'Component size mismatch')
            if name in pins:
                require(sha(data) == pins[name], 'Pinned component mismatch')
            components[name] = data
    expected = ''.join(f'{sha(components[name])}  {name}\n'
                       for name in sorted(FILES - {'SHA256SUMS.txt'})).encode('ascii')
    require(components['SHA256SUMS.txt'] == expected, 'Checksum inventory mismatch')
    # README and evidence are not authenticated and are never copied or interpreted.
    # A checksum file alone cannot establish authenticity of any component.
    return {name: components[name] for name in PINS}


def load_components(path):
    path = Path(path)
    require(not path.is_symlink() and path.is_file(), 'Expected regular kit')
    with path.open('rb') as stream:
        raw = stream.read(MAX_KIT_BYTES + 1)
    return read_components(raw)


def write_snapshot(components, root):
    require(set(components) == set(PINS), 'Invalid snapshot inventory')
    require(all(sha(raw) == PINS[name] for name, raw in components.items()),
            'Unverified snapshot')
    root = Path(root)
    require(root.is_dir() and not root.is_symlink() and not any(root.iterdir()),
            'Expected empty temporary directory')
    for name, raw in components.items():
        dest = root / name
        dest.parent.mkdir(parents=True, exist_ok=True)
        with dest.open('xb') as stream:
            stream.write(raw)
