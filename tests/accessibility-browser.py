"""Focused keyboard, language and mobile reflow checks, not WCAG certification."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlsplit, parse_qs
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


def feedback(page, kind, lesson, item):
    name = 'Báo lỗi từ vựng / bài học' if kind == 'word' else 'Báo lỗi câu hỏi / bài học'
    label = 'Mục từ cần báo lỗi' if kind == 'word' else 'Câu hỏi cần báo lỗi'
    details = page.locator('details.content-feedback').filter(has=page.locator('summary', has_text=name))
    summary = details.locator('summary')
    summary.focus()
    page.keyboard.press('Enter')
    expect(details).to_have_attribute('open', '')
    select = details.get_by_label(label)
    select.select_option(item)
    link = details.get_by_role('link', name='Mở biểu mẫu GitHub (tab mới)')
    expect(link).to_be_visible()
    expect(link).to_have_attribute('target', '_blank')
    expect(link).to_have_attribute('rel', 'noopener noreferrer')
    expect(link).to_have_attribute('referrerpolicy', 'no-referrer')
    assert link.bounding_box()['height'] >= 44
    url = urlsplit(link.get_attribute('href'))
    assert (url.scheme, url.netloc, url.path, url.fragment) == ('https', 'github.com', '/phavathag/phanvanthang/issues/new', '')
    fields = parse_qs(url.query)
    assert set(fields) == {'title', 'body'}
    assert fields['title'] == ['[Giáo trình] ' + lesson + ' / ' + item]
    body = fields['body'][0]
    assert 'Phiên bản preview: dev.20.12' in body
    assert 'Bài: ' + lesson + '\n' in body
    assert 'ID: ' + item + '\n' in body
    assert 'Loại: ' + ('Từ vựng' if kind == 'word' else 'Câu hỏi') + '\n' in body
    assert 'Không đính kèm dữ liệu học, bản sao lưu hoặc thông tin cá nhân.' in body
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    return link.get_attribute('href')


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
        feedback(page, 'word', 'foundation-06', 'f06-nver')
        page.evaluate("document.documentElement.style.fontSize=''")
        page.get_by_role('link', name='Làm bài thử').click()
        screen(page, 'Gia đình và bạn học – bài thử')
        expect(main).to_be_focused()
        for question in page.locator('fieldset').all():
            expect(question.locator('legend')).not_to_be_empty()
        issue = feedback(page, 'question', 'foundation-06', 'f06-q1')
        page.get_by_role('radio').first.check()
        expect(page.locator('details.content-feedback a')).to_have_attribute('href', issue)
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
        group.get_by_role('button', name='Học bài').click()
        feedback(page, 'word', 'foundation-01', 'f01-nihao')
        feedback(page, 'question', 'foundation-01', 'q1')
        screen(page, 'Phiên học thử')
        print('PASS', engine, 'content feedback catalog IDs only; no external request or automatic submission', flush=True)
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
