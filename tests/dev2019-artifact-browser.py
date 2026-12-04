#!/usr/bin/env python3
"""Opt-in browser smoke against the exact rebuilt Dev.20.19 kit; no device approval."""
import argparse
import hashlib
import importlib.util
import io
from http.server import ThreadingHTTPServer
from pathlib import Path
import sys
import tempfile
from threading import Thread
import zipfile

KIT_SHA = '730584d4daa6439486b437c0b7bc5aa04884a9e7ea74b4e25cc0094827d9f694'
KIT_SIZE = 707912
COMMIT = 'bd5690f953054e71bcec79bb420efb2410510edc0abdea2209fc70479f4c626f'
REVISION = '5463d683c90a44597569637daf2ea262d36bcfe2dbad3a46e2a38849ead14841'
PUSH = '0f8728f8ebc07775ef83529aa12be7d68a0edf1b34b0221c12ddab0618abfa1c'
PR = '90666e77bfabd08bab3663f64ce780818a4e844a5564a87fc6c688fd44ed8127'
FIXTURES = ('synthetic-v1.json', 'synthetic-v2.json', 'synthetic-v3.json',
            'reject-unknown-field.json', 'reject-unknown-id.json', 'reject-duplicate-key.json')
FILES = ('dev2019-push.zip', 'dev2019-pr.zip', 'scripts/pwa-release.py',
         'scripts/serve-verified-pwa.py', 'scripts/check-device-qa.py',
         'QA-REPORT-BLANK.json', 'README-VI.md', 'VERIFY_RESULT.txt', 'SHA256SUMS.txt',
         *('tests/fixtures/device-qa/' + name for name in FIXTURES))


def require(ok, message):
    if not ok:
        raise ValueError(message)


def load_kit(path, root):
    require(not path.is_symlink() and path.is_file(), 'Expected regular kit')
    with path.open('rb') as stream:
        raw = stream.read(KIT_SIZE + 1)
    require(len(raw) == KIT_SIZE and hashlib.sha256(raw).hexdigest() == KIT_SHA,
            'Exact rebuilt kit required')
    with zipfile.ZipFile(io.BytesIO(raw)) as archive:
        require(len(archive.namelist()) == 15 and set(archive.namelist()) == set(FILES)
                and archive.testzip() is None, 'Wrong kit inventory')
        for name in FILES:
            dest = root / name
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_bytes(archive.read(name))
    spec = importlib.util.spec_from_file_location('launcher', root / 'scripts/serve-verified-pwa.py')
    launcher = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(launcher)
    assets, meta = launcher.load_verified_pair(root / 'dev2019-push.zip',
                                               root / 'dev2019-pr.zip',
                                               COMMIT, REVISION, PUSH, PR)
    require(len(assets) == 69 and len(meta['files']) == 71 and
            sum(x['bytes'] for x in meta['files'].values()) == 1010528,
            'Wrong inventory')
    return launcher, assets


def smoke(browser, base, root, stop, expect):
    context = browser.new_context(viewport={'width': 375, 'height': 812})
    try:
        page = context.new_page()
        page.set_default_timeout(10000)
        errors = []
        page.on('pageerror', lambda _error: errors.append(True))
        page.goto(base, timeout=15000)
        expect(page.get_by_role('heading', name='Hôm nay', exact=True)).to_be_visible()
        expect(page.get_by_test_id('pwa-state')).to_contain_text(
            'Service Worker đang điều khiển', timeout=30000)
        require(page.evaluate("""async base=>{
            const reg=await navigator.serviceWorker.getRegistration(base);
            return reg?.scope===base &&
                   navigator.serviceWorker.controller?.scriptURL===base+'pvt-architecture-sw.js';
        }""", base), 'Wrong worker scope')
        for label in ('Lộ trình', 'Ôn tập', 'Kiểm tra', 'Hôm nay', 'Cá nhân'):
            page.get_by_role('navigation').get_by_role('link', name=label, exact=True).click()
            expect(page.get_by_role('heading', level=1, name=label, exact=True)).to_be_visible()
            require(page.evaluate('document.documentElement.scrollWidth <= innerWidth'),
                    'Horizontal overflow')
        print('PASS five routes, viewport 375px and worker scope', flush=True)

        field = page.get_by_label('Chọn tệp JSON')
        def select(name):
            field.set_input_files(root / 'tests/fixtures/device-qa' / name)
        for name, count in zip(FIXTURES[:3], (0, 0, 1)):
            select(name)
            expect(page.get_by_text('Bản sao hợp lệ. Chỉ xem trong bộ nhớ.', exact=True)).to_be_visible()
            expect(page.get_by_text(f'Đã gặp 6 mẫu từ · {count} lượt ôn FSRS.', exact=True)).to_be_visible()
            expect(page.get_by_role('alert')).to_have_count(0)
        for name in FIXTURES[3:]:
            select(FIXTURES[2])
            expect(page.get_by_role('alert')).to_have_count(0)
            select(name)
            expect(page.get_by_role('alert')).to_contain_text('Tệp không hợp lệ')
            expect(page.get_by_text('Đã gặp 6 mẫu từ · 1 lượt ôn FSRS.', exact=True)).to_be_visible()
        print('PASS six exact fixtures in backup viewer; previous preview retained', flush=True)
        stop()
        page.goto(base + '?offline-qa=1#/profile', timeout=15000)
        expect(page.get_by_role('heading', level=1, name='Cá nhân', exact=True)).to_be_visible()
        expect(page.get_by_test_id('pwa-state')).to_contain_text('Service Worker đang điều khiển')
        require(page.evaluate('navigator.serviceWorker.controller !== null'), 'No offline worker')
        require(not errors, 'Page errors')
        print('PASS server stopped, new offline URL and controlled page', flush=True)
    finally:
        context.close()


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--kit', type=Path, required=True)
    parser.add_argument('--engine', choices=('chromium', 'webkit'), default='chromium')
    parser.add_argument('--chromium-executable', type=Path)
    args = parser.parse_args(argv)
    server = None
    thread = None
    stopped = False

    def stop():
        nonlocal stopped
        if server is not None and not stopped:
            stopped = True
            server.shutdown()
            server.server_close()
            thread.join(timeout=5)

    try:
        require(args.engine == 'chromium' or args.chromium_executable is None,
                'Chromium executable requires chromium engine')
        with tempfile.TemporaryDirectory(prefix='pvt-artifact-smoke-') as directory:
            root = Path(directory)
            launcher, assets = load_kit(args.kit, root)
            print('PASS exact outer kit and original pair; no release approval', flush=True)
            try:
                from playwright.sync_api import sync_playwright, expect, Error
            except ImportError:
                print('BLOCKED: Playwright unavailable. No browser approval.', file=sys.stderr)
                return 3
            server = ThreadingHTTPServer(('127.0.0.1', 0), launcher.make_handler(assets))
            thread = Thread(target=server.serve_forever, daemon=True)
            thread.start()
            try:
                with sync_playwright() as p:
                    options = {'headless': True}
                    if args.chromium_executable is not None:
                        options['executable_path'] = str(args.chromium_executable)
                    browser = getattr(p, args.engine).launch(**options)
                    try:
                        print(f'Browser {args.engine} {browser.version}', flush=True)
                        smoke(browser, f'http://127.0.0.1:{server.server_port}/dist-pwa/',
                              root, stop, expect)
                    finally:
                        browser.close()
            except Error as error:
                if 'ERR_BLOCKED_BY_ADMINISTRATOR' in str(error):
                    print('BLOCKED: browser access denied by environment. No browser approval.',
                          file=sys.stderr)
                    return 3
                raise
            finally:
                stop()
        print('PASS automated subset only. Physical/audio/timing NOT RUN. NOT APPROVED.')
        return 0
    except Exception:
        print('FAIL: artifact or automated smoke failed; no release approval.', file=sys.stderr)
        return 2
    finally:
        stop()


if __name__ == '__main__':
    sys.exit(main())
