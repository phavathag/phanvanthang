"""QA the isolated React build at a nested static subpath. No storage access permitted."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
server = ThreadingHTTPServer(('127.0.0.1', 0), partial(SimpleHTTPRequestHandler, directory=ROOT))
Thread(target=server.serve_forever, daemon=True).start()
base = f'http://127.0.0.1:{server.server_port}/architecture-preview/dist/'
try:
    with sync_playwright() as p:
        for engine in ('chromium', 'webkit'):
            browser = getattr(p, engine).launch()
            context = browser.new_context(viewport={'width':375,'height':812})
            # Fail if the new application attempts to use learner persistence.
            context.add_init_script("""Object.defineProperty(window, 'indexedDB', {get(){throw Error('IndexedDB forbidden')}});
            Object.defineProperty(window, 'localStorage', {get(){throw Error('localStorage forbidden')}});
            Object.defineProperty(window, 'sessionStorage', {get(){throw Error('sessionStorage forbidden')}});""")
            page = context.new_page()
            errors = []
            requests = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.on('request', lambda req: requests.append(req.url))
            page.goto(base)
            expect(page.get_by_role('heading', name='Hôm nay', exact=True)).to_be_visible()
            for label in ('Lộ trình', 'Ôn tập', 'Kiểm tra', 'Cá nhân', 'Hôm nay'):
                page.get_by_role('navigation').get_by_role('link', name=label, exact=True).click()
                expect(page.get_by_role('heading', level=1, name=label, exact=True)).to_be_visible()
            page.goto(base+'#/lesson/foundation-01')
            expect(page.locator('[data-word-id]')).to_have_count(6)
            expect(page.locator('.pinyin')).to_have_count(6)
            page.get_by_label('Hiện Pinyin').uncheck()
            expect(page.locator('.pinyin')).to_have_count(0)
            page.reload()
            expect(page.locator('[data-word-id]')).to_have_count(6)
            page.get_by_role('link', name='Làm bài thử').click()
            expect(page.get_by_role('button', name='Chấm bài')).to_be_disabled()
            for i, answer in enumerate([1,0,2,0,1,2]):
                page.locator('fieldset').nth(i).get_by_role('radio').nth(answer).check()
            page.get_by_role('button', name='Chấm bài').click()
            expect(page.get_by_role('heading', name='Kết quả: 6/6')).to_be_visible()
            page.get_by_role('button', name='Làm lại').click()
            expect(page.get_by_role('button', name='Chấm bài')).to_be_disabled()
            page.goto(base+'#/lesson/unknown')
            expect(page.get_by_role('heading', name='Không tìm thấy trang')).to_be_visible()
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), 'Mobile overflow'
            assert not errors, errors
            assert all(u.startswith(base) for u in requests), requests
            print('PASS',engine,'five routes, catalog, Pinyin, core quiz, reset, deep link, invalid route, local requests, storage isolation')
            browser.close()
finally:
    server.shutdown()
    server.server_close()
