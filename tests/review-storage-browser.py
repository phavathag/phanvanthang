"""Real IndexedDB V3 regression on an isolated local HTTP origin; no FSRS mock claims."""
import json
import shutil
import subprocess
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from tempfile import TemporaryDirectory
from threading import Thread
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
INIT = '''async () => {
  const {readCatalog} = await import('/core/learning.js');
  const {createReviewStore,openReviewBackend} = await import('/review/storage.js');
  const catalog=readCatalog(await (await fetch('/catalog.json')).json());
  const id=catalog.lessons[0].words[0].id;
  const fixture={schema:2,seen:[id],cards:{[id]:{stage:3,due:123}},completed:[],attempts:[],pinyin:true,minutes:15};
  function v2(write=false) {return new Promise((resolve,reject)=>{
    const req=indexedDB.open('pvt-learning-v2',1);
    req.onupgradeneeded=()=>req.result.createObjectStore('data');
    req.onerror=()=>reject(req.error);
    req.onsuccess=()=>{
      const db=req.result,tx=db.transaction('data',write?'readwrite':'readonly');
      const store=tx.objectStore('data'), r=write?store.put(fixture,'state'):store.get('state');
      tx.oncomplete=()=>{db.close();resolve(write?fixture:r.result)};
      tx.onabort=()=>{db.close();reject(tx.error)};
    };
  });}
  const backend=await openReviewBackend(),store=createReviewStore(catalog,backend);
  globalThis.qa={backend,store,fixture,v2,legacy:async()=>({app:'phanvanthang',state:await v2()})};
}'''

def main():
    with TemporaryDirectory() as tmp:
        web = Path(tmp)
        subprocess.run(['tsc','--strict','--target','ES2022','--module','ES2022','--moduleResolution','bundler','--rewriteRelativeImportExtensions','--lib','ES2023,DOM','--rootDir','src','--outDir',str(web),'src/review/storage.ts'],cwd=ROOT,check=True)
        shutil.copy2(ROOT/'content/foundation.json',web/'catalog.json')
        (web/'index.html').write_text('<!doctype html><title>V3 isolated storage QA</title>')
        server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=web))
        Thread(target=server.serve_forever,daemon=True).start()
        url=f'http://127.0.0.1:{server.server_port}/'
        try:
            with sync_playwright() as p:
                browser=p.chromium.launch(headless=True)
                context=browser.new_context()
                def tab():
                    page=context.new_page();page.goto(url);page.evaluate(INIT);return page
                a=tab();a.evaluate('async()=>await qa.v2(true)');b=tab()
                a.evaluate('async()=>{qa.base=await qa.store.load(qa.legacy)}')
                b.evaluate('async()=>{qa.base=await qa.store.load(qa.legacy)}')
                assert a.evaluate('async()=>qa.base.revision===0 && qa.base.state.cards[qa.base.state.seen[0]].due===123 && (await qa.backend.read())===undefined')
                print('PASS real legacy migration without a V3 write')
                a.evaluate('async()=>{qa.saved=await qa.store.update(qa.base,s=>({...s,minutes:20}))}')
                assert b.evaluate("""async()=>{try{await qa.store.update(qa.base,s=>({...s,minutes:30}));return false}catch(e){return e.name==='RevisionConflict'}}""")
                assert a.evaluate('async()=>JSON.stringify(await qa.v2())===JSON.stringify(qa.fixture)')
                print('PASS two tabs conflict, V2 untouched')
                b.reload();b.evaluate(INIT)
                assert b.evaluate('async()=>{qa.base=await qa.store.load(qa.legacy);return qa.base.revision===1 && qa.base.state.minutes===20}')
                print('PASS real IndexedDB reload')
                assert b.evaluate("""async()=>{try{await qa.store.update(qa.base,s=>({...s,minutes:999}));return false}catch(e){const current=await qa.store.load(qa.legacy);return current.revision===1 && current.state.minutes===20}}""")
                print('PASS invalid update aborted')
                assert b.evaluate('async()=>{qa.base=await qa.store.restore(qa.base,await qa.legacy());return qa.base.revision===2 && qa.base.state.minutes===15}')
                print('PASS explicit legacy restore')
                assert b.evaluate("""async()=>{const bad={format:'pvt-review-v3',revision:3,state:{schema:3}};await qa.backend.change(()=>bad);let calls=0;try{await qa.store.load(async()=>{calls++;return qa.legacy()});return false}catch(e){return calls===0 && JSON.stringify(await qa.backend.read())===JSON.stringify(bad)}}""")
                print('PASS damaged V3 not overwritten or replaced silently')
                browser.close()
        finally:
            server.shutdown();server.server_close()
    print('6/6 real IndexedDB checks passed')

if __name__=='__main__':main()
