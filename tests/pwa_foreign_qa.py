"""Disposable-origin regression: a foreign worker must never be replaced."""
import shutil
from functools import partial
from http.server import ThreadingHTTPServer
from pathlib import Path
from tempfile import TemporaryDirectory
from threading import Thread
from playwright.sync_api import expect


def foreign_worker_contract(browser, dist, handler):
    with TemporaryDirectory(prefix='pvt-foreign-qa-') as tmp:
        root = Path(tmp)
        shutil.copytree(dist, root / 'dist-pwa')
        (root / 'setup.html').write_text('<!doctype html><title>QA setup</title>', encoding='utf-8')
        (root / 'dist-pwa/foreign-qa.js').write_text(
            "self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));", encoding='utf-8')
        server = ThreadingHTTPServer(('127.0.0.1', 0), partial(handler, directory=root))
        Thread(target=server.serve_forever, daemon=True).start()
        origin = f'http://127.0.0.1:{server.server_port}'
        base = origin + '/dist-pwa/'
        foreign = base + 'foreign-qa.js'
        context = browser.new_context(viewport={'width': 320, 'height': 720})
        try:
            setup = context.new_page()
            setup.goto(origin + '/setup.html')
            setup.evaluate('async ({script,scope})=>{await navigator.serviceWorker.register(script,{scope})}', {'script': foreign, 'scope': base})
            setup.wait_for_function('async scope=>(await navigator.serviceWorker.getRegistration(scope))?.active?.state===\'activated\'', arg=base, timeout=30000)
            page = context.new_page()
            errors = []
            page.on('pageerror', lambda error: errors.append(str(error)))
            page.goto(base + '#/study')
            expect(page.get_by_test_id('pwa-state')).to_contain_text('Ch\u01b0a thi\u1ebft l\u1eadp \u0111\u01b0\u1ee3c Service Worker', timeout=15000)
            expect(page.get_by_role('button', name='Ki\u1ec3m tra c\u1eadp nh\u1eadt')).to_have_count(0)
            assert page.evaluate('async ({scope,script})=>{const r=await navigator.serviceWorker.getRegistration(scope);return r?.scope===scope&&r.active?.scriptURL===script&&!r.waiting&&!r.installing&&navigator.serviceWorker.controller?.scriptURL===script}', {'scope': base, 'script': foreign})
            assert page.evaluate("async()=>!(await caches.keys()).some(n=>n.startsWith('pvt-react-preview-'))")
            assert not errors, errors
            print('PASS foreign same-scope worker retained; no owned precache or update control', flush=True)
        finally:
            context.close()
            server.shutdown()
            server.server_close()
