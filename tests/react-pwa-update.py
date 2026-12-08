"""Two real generated PWA versions, no forced reload, and persisted FSRS parity.
All learner state is synthetic. Both releases are served at the same isolated path.
"""
import hashlib
import json
import shutil
from http.server import ThreadingHTTPServer
from pathlib import Path
from tempfile import TemporaryDirectory
from threading import Thread
from playwright.sync_api import sync_playwright, expect
from preview_http import PreviewHandler, stop_origin
from preview_build_id_qa import expected_preview_build_id
from pwa_draft_qa import start_unsubmitted_drafts, park_drafts, resume_drafts, assert_unsubmitted_drafts, assert_restored_without_drafts

ROOT=Path(__file__).resolve().parents[1]
PREVIEW_BUILD_ID=expected_preview_build_id(ROOT)
FIRST=ROOT/'architecture-preview/dist-pwa'
SECOND=ROOT/'architecture-preview/dist-pwa-update'
SW='pvt-architecture-sw.js'
assert (FIRST/SW).read_bytes()!=(SECOND/SW).read_bytes(),'Update must be a distinct generated worker'
assert (FIRST/'index.html').read_bytes()!=(SECOND/'index.html').read_bytes(),'Update must reference different application assets'
EXPECTED={
    p.relative_to(SECOND).as_posix():{'bytes':p.stat().st_size,'sha256':hashlib.sha256(p.read_bytes()).hexdigest()}
    for p in SECOND.rglob('*') if p.is_file() and p.name!=SW
}

def backup(page):
    with page.expect_download() as pending:
        page.get_by_role('button',name='Tải JSON phiên học').click()
    return json.loads(Path(pending.value.path()).read_text(encoding='utf-8'))

def contract(browser,engine):
    with TemporaryDirectory(prefix='pvt-update-qa-') as tmp:
        roots=[Path(tmp)/'first',Path(tmp)/'second']
        for root,source in zip(roots,[FIRST,SECOND]):
            shutil.copytree(source,root/'dist-pwa')
            (root/'observer.html').write_text('<!doctype html><title>Outside worker scope</title>',encoding='utf-8')
        current={'root':roots[0]}
        class Handler(PreviewHandler):
            def __init__(self,*args,**kwargs):
                super().__init__(*args,directory=current['root'],**kwargs)
        server=ThreadingHTTPServer(('127.0.0.1',0),Handler)
        Thread(target=server.serve_forever,daemon=True).start()
        origin=f'http://127.0.0.1:{server.server_port}'
        base=origin+'/dist-pwa/'
        context=browser.new_context(viewport={'width':375,'height':812},accept_downloads=True)
        errors=[]
        stopped=False
        def new_page():
            page=context.new_page()
            page.on('pageerror',lambda e:errors.append(str(e)))
            return page
        try:
            observer=new_page()
            observer.goto(origin+'/observer.html')
            observer.evaluate("""async()=>{const c=await caches.open('unrelated-pvt-update-qa');await c.put('/sentinel',new Response('preserve'))}""")
            page=new_page()
            page.goto(base+'#/study')
            expect(page.get_by_test_id('pwa-build-id')).to_have_text(f'PWA build: {PREVIEW_BUILD_ID}')
            expect(page.get_by_test_id('pwa-state')).to_contain_text('Service Worker đang điều khiển',timeout=30000)
            page.get_by_role('button',name='Bắt đầu phiên trống').click()
            page.get_by_role('button',name='Học bài được đề xuất').click()
            page.get_by_role('button',name='Đánh dấu đã học',exact=True).first.click()
            page.get_by_role('button',name='Ôn FSRS',exact=True).click()
            page.get_by_role('button',name='Ôn đến hạn',exact=True).click()
            page.get_by_role('button',name='Hiện đáp án').click()
            page.get_by_role('region',name='Thẻ ôn').get_by_role('button',name='Tốt',exact=False).click()
            expect(page.get_by_test_id('study-summary')).to_contain_text('1 lượt ôn FSRS')
            before=backup(page)
            draft=start_unsubmitted_drafts(page)
            assert backup(page)==before, 'Unfinished drafts entered backup before update'
            park_drafts(page)
            page.evaluate("""()=>{window.qaControllerChanges=0;window.qaOldController=navigator.serviceWorker.controller;
                navigator.serviceWorker.addEventListener('controllerchange',()=>window.qaControllerChanges++);}""")
            # The first version remains open with unsaved data when the new one is served.
            current['root']=roots[1]
            page.get_by_role('button',name='Kiểm tra cập nhật').click()
            expect(page.get_by_test_id('pwa-state')).to_contain_text('Có bản cập nhật đang chờ',timeout=30000)
            assert page.evaluate("""async base=>{
                const r=await navigator.serviceWorker.getRegistration(base);
                return r.waiting?.state==='installed'&&r.active?.state==='activated'&&
                    navigator.serviceWorker.controller===window.qaOldController&&window.qaControllerChanges===0;
            }""",base)
            expect(page.get_by_test_id('pwa-build-id')).to_have_text(f'PWA build: {PREVIEW_BUILD_ID}')
            assert backup(page)==before,'Update lost unsaved RAM data'
            resume_drafts(page,draft)
            assert backup(page)==before, 'Resuming drafts during update changed committed progress'
            # A second controlled tab must still load the old shell while the new worker waits.
            sibling=new_page()
            sibling.goto(base+'#/profile')
            expect(sibling.get_by_test_id('pwa-build-id')).to_have_text(f'PWA build: {PREVIEW_BUILD_ID}')
            expect(sibling.get_by_test_id('pwa-state')).to_contain_text('Có bản cập nhật đang chờ',timeout=15000)
            page.get_by_role('button',name='Lưu tiến độ trên thiết bị',exact=True).click()
            expect(page.get_by_test_id('checkpoint-state')).to_have_text('Revision đã lưu: 1 · Phiên đã được lưu')
            assert backup(page)==before
            assert_unsubmitted_drafts(page,draft)
            page.close()
            # Closing only one of two tabs must not activate the new worker.
            assert sibling.evaluate("""async base=>!!(await navigator.serviceWorker.getRegistration(base)).waiting""",base)
            sibling.close()
            observer.wait_for_function("""async base=>{
                const r=await navigator.serviceWorker.getRegistration(base);
                return r?.active?.state==='activated'&&!r.waiting&&!r.installing;
            }""",arg=base,timeout=30000)
            assert observer.evaluate('navigator.serviceWorker.controller===null'),'Worker escaped scope'
            # After activation, kill the server. The new release and lazy Dexie must come from cache.
            stop_origin(server);stopped=True
            new=new_page()
            new.goto(base+'?after-update=1#/study')
            expect(new.get_by_test_id('pwa-build-id')).to_have_text(f'PWA build: {PREVIEW_BUILD_ID}-update-qa')
            expect(new.get_by_test_id('pwa-state')).to_contain_text('Service Worker đang điều khiển',timeout=15000)
            new.get_by_role('button',name='Mở tiến độ đã lưu').click()
            expect(new.get_by_test_id('checkpoint-state')).to_have_text('Revision đã lưu: 1 · Phiên đã được lưu')
            assert backup(new)==before,'Persisted V3 state changed across update'
            assert_restored_without_drafts(new)
            assert backup(new)==before, 'Opening restored lesson changed persisted progress'
            actual=new.evaluate("""async base=>{
                const names=(await caches.keys()).filter(n=>n.startsWith('pvt-react-preview-'));
                if(names.length!==1)throw Error('Wrong precache count');
                const cache=await caches.open(names[0]);const out={};
                for(const request of await cache.keys()){
                    const u=new URL(request.url);if(!u.href.startsWith(base))throw Error('Cache out of scope');
                    const res=await cache.match(request);const bytes=await res.arrayBuffer();
                    out[u.pathname.slice(new URL(base).pathname.length)]={bytes:bytes.byteLength,
                    sha256:Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('')};
                }
                return out;
            }""",base)
            assert actual==EXPECTED,'New cache differs from generated build or old entries retained'
            assert observer.evaluate("""async()=>await (await (await caches.open('unrelated-pvt-update-qa')).match('/sentinel')).text()==='preserve'""")
            assert not errors,errors
            print('PASS',engine,'two-version waiting update, retained unfinished drafts, draft-free restore, no forced reload, all tabs close, offline new build, SHA-256 precache, V3/FSRS unchanged',flush=True)
        finally:
            context.close()
            if not stopped:
                server.shutdown();server.server_close()

with sync_playwright() as p:
    for engine in ('chromium','webkit'):
        browser=getattr(p,engine).launch()
        try:contract(browser,engine)
        finally:browser.close()
