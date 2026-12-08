"""Mobile RAM-only guard QA on a synthetic HTTPS host; no live site or learner data."""
from mimetypes import guess_type
from urllib.parse import unquote, urlsplit
from playwright.sync_api import expect

HOST = 'checkpoint-qa.invalid'
PREFIX = '/architecture-preview/dist/'
ORIGIN = 'https://' + HOST


def nonlocal_contract(browser, root, export_state, minutes, end):
    dist = (root / 'architecture-preview/dist').resolve()
    assert (dist / 'index.html').is_file(), 'Build architecture preview before QA'
    context = browser.new_context(viewport={'width': 320, 'height': 720}, accept_downloads=True)
    unexpected = []
    errors = []

    def serve(route):
        url = urlsplit(route.request.url)
        if url.scheme == 'https' and url.netloc == HOST and route.request.method == 'GET':
            if url.path == '/favicon.ico':
                route.fulfill(status=404, body='')
                return
            if url.path.startswith(PREFIX):
                relative = unquote(url.path[len(PREFIX):]) or 'index.html'
                asset = (dist / relative).resolve()
                if asset.is_relative_to(dist) and asset.is_file():
                    route.fulfill(path=asset, content_type=guess_type(asset.name)[0] or 'application/octet-stream')
                    return
        unexpected.append(route.request.url)
        route.abort()

    try:
        # Fulfill every request from the existing build; never connect to the
        # reserved .invalid domain, localhost or production from this context.
        context.route('**/*', serve)
        context.add_init_script("""(() => {
          const calls = window.__pvtCheckpointIO = [];
          for (const method of ['open','deleteDatabase']) {
            const original = IDBFactory.prototype[method];
            IDBFactory.prototype[method] = function(...args) {
              calls.push('idb.' + method); return Reflect.apply(original,this,args);
            };
          }
          for (const method of ['setItem','removeItem','clear']) {
            const original = Storage.prototype[method];
            Storage.prototype[method] = function(...args) {
              calls.push('storage.' + method); return Reflect.apply(original,this,args);
            };
          }
        })()""")
        page = context.new_page()
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.goto(ORIGIN + PREFIX + '#/study')
        assert page.evaluate("location.hostname === 'checkpoint-qa.invalid' && isSecureContext && Array.isArray(window.__pvtCheckpointIO)")
        expect(page.get_by_text('Lưu trên thiết bị chỉ khả dụng trong preview localhost.', exact=True)).to_be_visible()
        expect(page.get_by_role('button', name='Mở tiến độ đã lưu', exact=True)).to_have_count(0)
        page.get_by_role('button', name='Bắt đầu phiên trống').click()
        status = page.get_by_test_id('global-save-state')
        link = page.get_by_role('link', name='Kiểm tra trạng thái lưu', exact=True)

        def ram_only():
            expect(status).to_contain_text('Chỉ lưu trong bộ nhớ')
            expect(status).to_contain_text('Không hỗ trợ lưu thiết bị tại địa chỉ này.')
            expect(status).to_have_attribute('role', 'status')
            expect(status).to_have_attribute('aria-atomic', 'true')
            expect(status.get_by_role('link')).to_have_count(0)
            expect(link).to_be_visible()
            assert link.bounding_box()['height'] >= 44
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')

        def unavailable():
            expect(page.get_by_text('Chỉ khả dụng trong preview localhost. Hãy dùng JSON để lưu phiên.', exact=True)).to_be_visible()
            expect(page.get_by_role('button', name='Lưu tiến độ trên thiết bị', exact=True)).to_have_count(0)
            expect(page.get_by_label('Tự động lưu trong phiên này')).to_have_count(0)
            expect(page.get_by_test_id('checkpoint-state')).to_have_count(0)

        ram_only()
        unavailable()
        before = export_state(page)
        url = page.url
        group = page.get_by_role('group', name='Đi nhanh tới lưu và sao lưu')
        first = group.get_by_role('button', name='Đến lưu tiến độ', exact=True)
        second = group.get_by_role('button', name='Đến sao lưu JSON', exact=True)
        a, b = first.bounding_box(), second.bounding_box()
        assert a['height'] >= 44 and b['height'] >= 44 and b['x'] > a['x'] and abs(a['y'] - b['y']) <= 1
        for button, label in ((first, 'Lưu tiến độ trên thiết bị'), (second, 'Sao lưu phiên thử')):
            button.focus()
            page.keyboard.press('Enter')
            heading = page.get_by_role('heading', name=label, exact=True)
            expect(heading).to_be_focused()
            box = heading.bounding_box()
            assert box and box['y'] >= -1 and box['y'] + box['height'] <= 721, box
            assert page.url == url
        link.focus()
        page.keyboard.press('Enter')
        expect(page.get_by_role('heading', name='Sao lưu phiên thử', exact=True)).to_be_focused()
        assert page.url == url
        assert export_state(page) == before, 'Quick navigation changed RAM state'
        changed = 30 if before['minutes'] != 30 else 25
        minutes(page, changed)
        ram_only()
        # RouteFocus runs after the router commits the new screen. Wait for
        # that focus before pressing the status link, rather than racing it.
        page.get_by_role('link', name='Về Hôm nay (giữ phiên trong bộ nhớ)', exact=True).click()
        expect(page).to_have_url(ORIGIN + PREFIX + '#/')
        expect(page.get_by_role('heading', level=1, name='Hôm nay', exact=True)).to_be_visible()
        expect(page.locator('#main')).to_be_focused()
        ram_only()
        link.press('Enter')
        expect(page).to_have_url(url)
        expect(page.get_by_role('heading', level=1, name='Phiên học thử', exact=True)).to_be_visible()
        expect(page.get_by_role('heading', name='Sao lưu phiên thử', exact=True)).to_be_focused()
        assert page.url == url
        ram_only()
        unavailable()
        page.wait_for_timeout(1350)  # beyond the opted-in autosave debounce
        assert export_state(page) == {**before, 'minutes': changed}
        assert page.evaluate('window.__pvtCheckpointIO') == [], 'Unexpected persistent storage call'
        end(page)
        expect(status).to_have_count(0)
        assert page.evaluate('window.__pvtCheckpointIO') == []
        assert not unexpected, unexpected
        assert not errors, errors
        print('PASS synthetic non-local HTTPS, RAM-only, 320px controls, focus, JSON parity, no storage API calls or external requests', flush=True)
    finally:
        context.close()
