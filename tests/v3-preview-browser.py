"""Full generated V3 app QA. Default: real HTTP/IndexedDB/PWA; --memory: isolated fixture."""
import argparse
import hashlib
import re
import json
import os
import subprocess
from functools import partial
from http.server import ThreadingHTTPServer
from pathlib import Path
from tempfile import TemporaryDirectory
from threading import Thread
from playwright.sync_api import sync_playwright, expect
from preview_http import PreviewHandler, stop_origin

ROOT=Path(__file__).resolve().parents[1]
LEGACY={'schema':2,'seen':['f01-nihao'],'cards':{'f01-nihao':{'stage':3,'due':123}},'completed':[],'attempts':[],'pinyin':True,'minutes':15}
READ_DB='''async key=>{return await new Promise((resolve,reject)=>{const r=indexedDB.open(key);r.onerror=()=>reject(r.error);r.onsuccess=()=>{const db=r.result,tx=db.transaction('data','readonly'),g=tx.objectStore('data').get('state');tx.oncomplete=()=>{db.close();resolve(g.result)};tx.onabort=()=>{db.close();reject(tx.error)}}})}'''
SEED='''async fixture=>{await new Promise((resolve,reject)=>{const r=indexedDB.open('pvt-learning-v2',1);r.onupgradeneeded=()=>r.result.createObjectStore('data');r.onerror=()=>reject(r.error);r.onsuccess=()=>{const db=r.result,tx=db.transaction('data','readwrite');tx.objectStore('data').put(fixture,'state');tx.oncomplete=()=>{db.close();resolve()};tx.onabort=()=>{db.close();reject(tx.error)}}})}'''

def run(page,context,out,url,server=None,engine='chromium'):
    errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    if url:
        page.goto(url+'seed.html');page.evaluate(SEED,LEGACY);page.goto(url)
        saved=lambda:page.evaluate(READ_DB,'pvt-learning-v3')
    else:
        # Keep the actual FSRS runtime and DOM. Substitute only persistence and legacy reader.
        bundle=(out/'review-runtime.js').read_text()
        page_html=(out/'index.html').read_text()
        runtime_tag=re.search(r'<script src="\./review-runtime\.js" integrity="sha256-[A-Za-z0-9+/=]+"></script>',page_html)
        assert runtime_tag, 'Missing runtime integrity attribute'
        html=page_html.replace(runtime_tag.group(0),'<script>'+bundle.replace('</script','<\\/script')+'''\nlet fixtureRaw,fixtureQueue=Promise.resolve();const api=globalThis.PVTReviewRuntime;
        globalThis.PVTReviewRuntime={...api,openReviewBackend:async()=>({read:async()=>structuredClone(fixtureRaw),change(fn){const p=fixtureQueue.then(()=>{fixtureRaw=structuredClone(fn(structuredClone(fixtureRaw)));return structuredClone(fixtureRaw)});fixtureQueue=p.catch(()=>{});return p},close(){}})};
        globalThis.qaStored=()=>structuredClone(fixtureRaw);</script>''')
        html=html.replace('async function readLegacy(){','async function readLegacy(){return {app:"phanvanthang",state:'+json.dumps(LEGACY)+'}}\nasync function unusedLegacy(){',1)
        page.set_content(html,wait_until='domcontentloaded');saved=lambda:page.evaluate('qaStored()')
    expect(page.locator('main h1')).to_contain_text('Xin chào')
    expect(page.locator('.stats')).to_contain_text('1')
    assert saved() is None
    print('PASS V2 migration without initial V3 write')
    page.locator('#nav a[href="#/review"]').click();page.locator('[data-action=start-review]').click()
    expect(page.locator('[data-rating]')).to_have_count(0)
    page.get_by_role('button',name='Mở đáp án').click();expect(page.locator('[data-rating]')).to_have_count(4)
    page.locator('[data-rating="3"]').click();expect(page.get_by_role('heading',name='Hoàn thành lượt ôn')).to_be_visible()
    first=saved();assert first['state']['cards']['f01-nihao']['engine']=='fsrs-6' and len(first['state']['reviewLog'])==1
    print('PASS actual FSRS rating saved in V3 snapshot')
    page.get_by_role('button',name='Kết thúc').click();page.locator('[data-action=free-review]').click();page.get_by_role('button',name='Mở đáp án').click();page.get_by_role('button',name='Tiếp tục').click();assert saved()==first
    print('PASS free review leaves saved schedule unchanged')
    page.locator('#nav a[href="#/path"]').click();page.locator('main a[href="#/lesson/foundation-01"]').click();page.locator('[data-action=start-learn]').click()
    for i in range(6):
        page.locator('[data-action=next-word]').click()
        if i<5:expect(page.locator('main')).to_contain_text(f'{i+2}/6')
    expect(page.locator('main h1')).to_contain_text('Câu 1 / 6')
    for correct in [1,0,2,0,1,2]:
        page.locator(f'[data-action=answer][data-index="{correct}"]').click();page.locator('[data-action=next-question]').click()
    expect(page.locator('.score')).to_have_text('6/6')
    learned=saved()['state'];assert len(learned['seen'])==6 and learned['completed']==['foundation-01'];assert learned['reviewLog']==first['state']['reviewLog'];assert learned['cards']['f01-nihao']==first['state']['cards']['f01-nihao']
    print('PASS learning, quiz and unlock preserve FSRS history')
    page.locator('#nav a[href="#/profile"]').click();page.locator('#minutes').select_option('30');expect(page.locator('#minutes')).to_have_value('30');page.wait_for_function("document.querySelector('main').getAttribute('aria-busy')==='false'");assert saved()['state']['minutes']==30
    with page.expect_download() as d:page.locator('[data-action=backup]').click()
    exported=json.loads(d.value.path().read_text());assert exported['state']==saved()['state'] and exported['state']['schema']==3
    print('PASS profile and exported V3 backup')
    dialogs=[]
    def accept_dialog(dialog):
        dialogs.append(dialog.message)
        dialog.accept()
    page.on('dialog',accept_dialog);page.locator('[data-action=reset]').click();expect(page.locator('#notice')).to_contain_text('Đã đặt lại');assert not saved()['state']['seen']
    before_invalid=saved()
    before_dialogs=len(dialogs)
    raw=json.dumps(exported).encode()
    invalid_inputs=[
        raw.replace(b'"schema": 3',b'"schema": 3,"schema": 3',1),
        json.dumps({**exported,'futureField':True}).encode(),
        b'{"app":"phanvanthang","state":'+json.dumps(exported['state']).encode()+b',"exportedAt":"'+bytes([255])+b'"}'
    ]
    assert invalid_inputs[0]!=raw
    for invalid in invalid_inputs:
        page.locator('#notice').evaluate("el=>el.textContent=''")
        page.locator('#import-file').set_input_files({'name':'invalid.json','mimeType':'application/json','buffer':invalid})
        expect(page.locator('#notice')).to_contain_text('Tệp sao lưu không hợp lệ')
        assert saved()==before_invalid and len(dialogs)==before_dialogs
    print('PASS strict import rejects invalid bytes before confirmation or write')
    page.locator('#import-file').set_input_files({'name':'backup.json','mimeType':'application/json','buffer':json.dumps(exported).encode()});expect(page.locator('#notice')).to_contain_text('Đã khôi phục');assert saved()['state']==exported['state']
    print('PASS reset and JSON restore')
    if url:
        assert page.evaluate(READ_DB,'pvt-learning-v2')==LEGACY
        page.reload();expect(page.locator('#minutes')).to_have_value('30');assert saved()['state']==exported['state']
        page.wait_for_function('!!navigator.serviceWorker.controller',timeout=20000)
        # Verify the actual browser cache, not only the generated files on disk.
        release=json.loads((out/'release.json').read_text())
        assert page.evaluate("""async release=>{
            const scope=new URL((await navigator.serviceWorker.ready).scope);
            const name='pvt-v3-preview:'+scope.pathname+':'+release.revision;
            if(!await caches.has(name))return false;
            const cache=await caches.open(name);
            for(const asset of release.assets){
                const response=await cache.match(new URL(asset.path,scope).href);
                if(!response)return false;
                const bytes=await response.arrayBuffer();
                const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),
                    b=>b.toString(16).padStart(2,'0')).join('');
                if(bytes.byteLength!==asset.bytes||digest!==asset.sha256)return false;
            }
            return true;
        }""",release), 'Browser precache does not match release.json'
        print('PASS real browser precache hashes',flush=True)
        # WebKit raised an internal navigation error under Playwright offline
        # emulation. Test actual origin unavailability on both engines instead
        # of suppressing a failed navigation. HTTP caching is disabled.
        stop_origin(server)
        print('PASS origin stopped; connection refused',flush=True)
        page.reload()
        expect(page.locator('#minutes')).to_have_value('30')
        assert saved()['state']==exported['state']
        # A fresh query URL cannot be satisfied by a cached navigation URL.
        page.goto(url+'?offline-qa=1#/profile')
        expect(page.locator('#minutes')).to_have_value('30')
        assert page.evaluate('!!navigator.serviceWorker.controller')
        assert saved()['state']==exported['state']
        print('PASS reload and fresh navigation with origin unavailable',flush=True)
        if engine=='chromium':
            # Retain the existing simulated offline regression as well.
            context.set_offline(True)
            page.reload()
            expect(page.locator('#minutes')).to_have_value('30')
            print('PASS Chromium offline emulation',flush=True)
        page.locator('#nav a[href="#/review"]').click()
        expect(page.locator('main')).to_contain_text('FSRS')
        assert saved()['state']==exported['state']
        assert page.evaluate(READ_DB,'pvt-learning-v2')==LEGACY
        print('PASS V2 untouched; V3 state and FSRS available without origin')
    assert not errors,errors

def main():
    parser=argparse.ArgumentParser();parser.add_argument('--memory',action='store_true');parser.add_argument('--engine',choices=['chromium','webkit'],default='chromium');args=parser.parse_args()
    with TemporaryDirectory() as tmp:
        out=Path(tmp)/'preview'
        subprocess.run(['node','scripts/build-v3-preview.mjs',str(out)],cwd=ROOT,check=True)
        release=json.loads((out/'release.json').read_text())
        for item in [*release['assets'],release['serviceWorker']]:
            data=(out/item['path']).read_bytes();assert len(data)==item['bytes'] and hashlib.sha256(data).hexdigest()==item['sha256']
        (out/'seed.html').write_text('<!doctype html><title>Legacy fixture</title>')
        server=None;url=None
        if not args.memory:
            server=ThreadingHTTPServer(('127.0.0.1',0),partial(PreviewHandler,directory=out));Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/'
        try:
            with sync_playwright() as p:
                browser=getattr(p,args.engine).launch(headless=True,executable_path=os.environ.get('PVT_CHROMIUM') if args.engine=='chromium' else None);context=browser.new_context(offline=args.memory,accept_downloads=True);run(context.new_page(),context,out,url,server,args.engine);browser.close()
        finally:
            if server:server.shutdown();server.server_close()
    print('V3 preview passed ('+('memory fixture' if args.memory else 'real HTTP/IndexedDB/PWA')+')')

if __name__=='__main__':main()
