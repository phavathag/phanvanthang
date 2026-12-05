"""Actual HTTP-origin outage QA for the distinct React PWA build."""
import hashlib
import json
from functools import partial
from http.server import ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright, expect
from preview_http import PreviewHandler, stop_origin

ROOT=Path(__file__).resolve().parents[1]
DIST=ROOT/'architecture-preview/dist-pwa'
WORKER='pvt-architecture-sw.js'
EXPECTED={
    p.relative_to(DIST).as_posix():{'bytes':p.stat().st_size,'sha256':hashlib.sha256(p.read_bytes()).hexdigest()}
    for p in DIST.rglob('*') if p.is_file() and p.name!=WORKER
}
assert {'index.html','manifest.webmanifest','pvt-icon.svg'}.issubset(EXPECTED)
assert (DIST/WORKER).is_file()
CACHE_CHECK="""async({base,expected})=>{
    const names=await caches.keys();
    const owned=names.filter(n=>n.startsWith('pvt-react-preview-'));
    if(owned.length!==1)return {error:'Wrong precache count',names};
    const cache=await caches.open(owned[0]);
    const actual={};
    for(const request of await cache.keys()){
        const url=new URL(request.url);
        if(!url.href.startsWith(base))return {error:'Out of scope',url:url.href};
        const path=url.pathname.slice(new URL(base).pathname.length);
        const response=await cache.match(request);
        if(!response)return {error:'Missing response',path};
        const bytes=await response.arrayBuffer();
        const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),
          b=>b.toString(16).padStart(2,'0')).join('');
        actual[path]={bytes:bytes.byteLength,sha256:digest};
    }
    return {actual,expected};
}"""

def backup(page):
    with page.expect_download() as pending:
        page.get_by_role('button',name='Tải JSON phiên học').click()
    return json.loads(Path(pending.value.path()).read_text(encoding='utf-8'))

def contract(browser,engine):
    server=ThreadingHTTPServer(('127.0.0.1',0),partial(PreviewHandler,directory=ROOT))
    Thread(target=server.serve_forever,daemon=True).start()
    origin=f'http://127.0.0.1:{server.server_port}'
    base=origin+'/architecture-preview/dist-pwa/'
    context=browser.new_context(viewport={'width':375,'height':812},accept_downloads=True)
    stopped=False
    try:
        page=context.new_page()
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.goto(base)
        # Cache sentinel outside our namespace must not be deleted.
        page.evaluate("""async()=>{const cache=await caches.open('pvt-unrelated-qa');
            await cache.put('/unrelated-sentinel',new Response('keep'));}""")
        expect(page.get_by_test_id('pwa-state')).to_contain_text('Service Worker đang điều khiển',timeout=30000)
        assert page.evaluate("""async({base,worker})=>{
            const reg=await navigator.serviceWorker.getRegistration(base);
            return reg?.scope===base && navigator.serviceWorker.controller?.scriptURL===base+worker;
        }""",{'base':base,'worker':WORKER})
        manifest=page.evaluate("""async()=>{
            const link=document.querySelector('link[rel=manifest]');
            const response=await fetch(link.href);
            return {url:link.href,manifest:await response.json()};
        }""")
        assert manifest['url']==base+'manifest.webmanifest'
        assert manifest['manifest']['scope']=='./' and manifest['manifest']['start_url']=='./#/'
        check=page.evaluate(CACHE_CHECK,{'base':base,'expected':EXPECTED})
        assert check.get('actual')==EXPECTED,check
        assert page.evaluate("""async()=>await (await (await caches.open('pvt-unrelated-qa')).match('/unrelated-sentinel')).text()==='keep'""")
        print('PASS',engine,'exact SW scope, relative manifest, SHA-256 of all precached build files',flush=True)
        sibling=context.new_page()
        sibling.goto(origin+'/architecture-preview/dist/')
        expect(sibling.get_by_role('heading',name='Hôm nay',exact=True)).to_be_visible()
        assert sibling.evaluate('navigator.serviceWorker.controller===null')
        assert sibling.get_by_test_id('pwa-state').count()==0
        sibling.close()
        # No checkpoint action has been taken; the lazy Dexie/Zod chunk must
        # be served by the SW when first requested after origin outage.
        stop_origin(server)
        stopped=True
        page.goto(base+'?offline-qa=1#/study')
        expect(page.get_by_test_id('pwa-state')).to_contain_text('Service Worker đang điều khiển',timeout=15000)
        page.get_by_role('button',name='Bắt đầu phiên trống').click()
        page.get_by_role('button',name='Học bài được đề xuất').click()
        page.get_by_role('button',name='Đánh dấu đã học',exact=True).first.click()
        page.get_by_role('button',name='Ôn FSRS',exact=True).click()
        page.get_by_role('button',name='Ôn đến hạn',exact=True).click()
        review=page.get_by_role('region',name='Thẻ ôn')
        speech=review.get_by_role('region',name='Nghe từ vựng')
        expect(speech).to_have_count(0)
        reveal=review.get_by_role('button',name='Hiện đáp án',exact=True)
        expect(reveal).to_be_focused()
        page.keyboard.press('Enter')
        expect(review.get_by_role('group',name='Đáp án thẻ ôn',exact=True)).to_be_focused()
        # Offline UI availability only. Do not request real device audio in CI.
        expect(speech.get_by_role('button',name='Nghe mẫu',exact=True)).to_be_enabled()
        expect(speech.get_by_role('button',name='Nghe chậm',exact=True)).to_be_enabled()
        review.get_by_role('button',name='Tốt',exact=False).click()
        expect(speech).to_have_count(0)
        expect(page.get_by_test_id('study-summary')).to_contain_text('1 lượt ôn FSRS')
        page.get_by_role('button',name='Lưu tiến độ trên thiết bị',exact=True).click()
        expect(page.get_by_test_id('checkpoint-state')).to_have_text('Revision đã lưu: 1 · Phiên đã được lưu',timeout=15000)
        original=backup(page)
        assert original['state']['schema']==3 and len(original['state']['reviewLog'])==1
        page.get_by_label('Tự động lưu trong phiên này').check()
        page.get_by_role('button',name='Cài đặt',exact=True).click()
        page.get_by_label('Phút mỗi buổi').select_option('25')
        expect(page.get_by_test_id('checkpoint-state')).to_have_text('Revision đã lưu: 2 · Phiên đã được lưu',timeout=15000)
        updated=backup(page)
        assert updated['state']['minutes']==25
        assert updated['state']['reviewLog']==original['state']['reviewLog']
        assert updated['state']['cards']==original['state']['cards']
        page.reload()
        page.get_by_role('button',name='Mở tiến độ đã lưu',exact=True).click()
        expect(page.get_by_test_id('checkpoint-state')).to_have_text('Revision đã lưu: 2 · Phiên đã được lưu')
        assert backup(page)==updated
        expect(page.get_by_label('Tự động lưu trong phiên này')).not_to_be_checked()
        assert page.evaluate('navigator.serviceWorker.controller !== null')
        assert page.evaluate("""async()=>await (await (await caches.open('pvt-unrelated-qa')).match('/unrelated-sentinel')).text()==='keep'""")
        assert not errors,errors
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        print('PASS',engine,'origin refused; offline new URL, learning, real FSRS, lazy Dexie, autosave, reload and backup parity',flush=True)
    finally:
        context.close()
        if not stopped:
            server.shutdown();server.server_close()

with sync_playwright() as p:
    for engine in ('chromium','webkit'):
        browser=getattr(p,engine).launch()
        try:contract(browser,engine)
        finally:browser.close()
