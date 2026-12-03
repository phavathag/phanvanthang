"""Focused keyboard, language and mobile reflow checks, not WCAG certification."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
TITLE_SUFFIX = ' · PHAN VĂN THẮNG (Preview)'
ROUTES = ('Hôm nay', 'Lộ trình', 'Ôn tập', 'Kiểm tra', 'Cá nhân')


def screen(page, title):
    expect(page.get_by_role('heading', level=1, name=title, exact=True)).to_be_visible()
    expect(page.get_by_role('heading', level=1)).to_have_count(1)
    expect(page).to_have_title(title + TITLE_SUFFIX)
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), 'Horizontal overflow: ' + title
    assert page.evaluate("""() => [...document.querySelectorAll('nav a, main button, main .primary')]
        .filter(el => el.getClientRects().length)
        .every(el => el.getBoundingClientRect().height >= 44)"""), 'Touch target under 44 CSS px: ' + title


def run(browser, engine, base):
    context = browser.new_context(viewport={'width': 320, 'height': 720})
    context.add_init_script("""for (const key of ['indexedDB', 'localStorage', 'sessionStorage']) {
        Object.defineProperty(window,key,{get(){throw Error(key+' forbidden')}});
    }""")
    try:
        page = context.new_page()
        errors = []
        requests = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('request', lambda req: requests.append(req.url))
        page.goto(base)
        screen(page, 'Hôm nay')
        expect(page.locator('html')).to_have_attribute('lang', 'vi')
        expect(page.get_by_role('main', name='Nội dung chính')).to_have_count(1)
        main = page.get_by_role('main', name='Nội dung chính')
        skip = page.get_by_role('button', name='Bỏ qua điều hướng, tới nội dung chính')
        original_url = page.url
        page.keyboard.press('Tab')
        expect(skip).to_be_focused()
        box = skip.bounding_box()
        assert box and box['y'] >= 0 and box['y'] + box['height'] <= 720, 'Focused skip control clipped'
        page.keyboard.press('Enter')
        expect(main).to_be_focused()
        assert page.url == original_url, 'Skip control changed HashRouter route'
        nav = page.get_by_role('navigation', name='Điều hướng chính')
        for label in (*ROUTES[1:], ROUTES[0]):
            link = nav.get_by_role('link', name=label, exact=True)
            link.focus()
            page.keyboard.press('Enter')
            screen(page, label)
            expect(main).to_be_focused()
            expect(link).to_have_attribute('aria-current', 'page')
        page.go_back()
        screen(page, 'Cá nhân')
        expect(main).to_be_focused()
        page.go_forward()
        screen(page, 'Hôm nay')
        expect(main).to_be_focused()
        page.goto(base+'#/lesson/foundation-06')
        screen(page, 'Gia đình và bạn học')
        expect(page.locator('.hanzi[lang="zh-Hans"]')).to_have_count(6)
        expect(page.locator('.pinyin[lang="zh-Latn-pinyin"]')).to_have_count(6)
        # Text enlargement simulation; not native browser zoom or screen-reader QA.
        page.evaluate("document.documentElement.style.fontSize='200%'")
        screen(page, 'Gia đình và bạn học')
        page.evaluate("document.documentElement.style.fontSize=''")
        page.get_by_role('link', name='Làm bài thử').click()
        screen(page, 'Gia đình và bạn học – bài thử')
        expect(main).to_be_focused()
        for question in page.locator('fieldset').all():
            expect(question.locator('legend')).not_to_be_empty()
        page.goto(base+'#/study')
        screen(page, 'Phiên học thử')
        start = page.get_by_role('button', name='Bắt đầu phiên trống')
        start.focus()
        page.keyboard.press('Enter')
        screen(page, 'Phiên học thử')
        group = page.get_by_role('group', name='Chức năng phiên học')
        active = group.get_by_role('button', name='Kế hoạch')
        expect(active).to_have_attribute('aria-pressed', 'true')
        active.focus()
        page.keyboard.press('Tab')
        page.keyboard.press('Shift+Tab')
        expect(active).to_be_focused()
        assert active.evaluate("(el) => getComputedStyle(el).outlineStyle === 'solid'"), 'Selected state obscures focus'
        settings = group.get_by_role('button', name='Cài đặt')
        settings.focus()
        page.keyboard.press('Enter')
        expect(settings).to_have_attribute('aria-pressed', 'true')
        expect(active).to_have_attribute('aria-pressed', 'false')
        expect(page.get_by_label('Phút mỗi buổi')).to_be_visible()
        screen(page, 'Phiên học thử')
        assert not errors, errors
        assert all(url.startswith(base) for url in requests), requests
        print('PASS', engine, '320px reflow, keyboard skip and navigation, focus, history, titles, language and pressed-state checks', flush=True)
    finally:
        context.close()


if __name__ == '__main__':
    server = ThreadingHTTPServer(('127.0.0.1', 0), partial(SimpleHTTPRequestHandler, directory=ROOT))
    Thread(target=server.serve_forever, daemon=True).start()
    base = f'http://127.0.0.1:{server.server_port}/architecture-preview/dist/'
    try:
        with sync_playwright() as p:
            for engine in ('chromium', 'webkit'):
                browser = getattr(p, engine).launch()
                try:
                    run(browser, engine, base)
                finally:
                    browser.close()
    finally:
        server.shutdown()
        server.server_close()
