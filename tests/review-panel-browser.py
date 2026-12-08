"""Test the bundled panel with real FSRS and an isolated in-memory transaction fixture."""
import json
import os
import subprocess
from pathlib import Path
from tempfile import TemporaryDirectory
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parents[1]
INIT='''catalogInput => {
 const api=globalThis.PVTReviewRuntime, catalog=api.readCatalog(catalogInput);
 const id=catalog.lessons[0].words[0].id, now=Date.parse('2026-12-03T00:00:00Z');
 const legacy={app:'phanvanthang',state:{schema:2,seen:[id],cards:{[id]:{stage:4,due:now}},completed:[],attempts:[],pinyin:true,minutes:15}};
 let raw,writes=0,fail=false;
 const backend={read:async()=>structuredClone(raw),async change(fn){await new Promise(r=>setTimeout(r,100));const next=fn(structuredClone(raw));if(fail){fail=false;throw Error('quota');}raw=structuredClone(next);writes++;return structuredClone(raw);},close(){}};
 const store=api.createReviewStore(catalog,backend), readLegacy=async()=>legacy;
 globalThis.qa={id,now,catalog,store,readLegacy,writes:()=>writes,fail:()=>{fail=true;},legacy,exit:0};
 qa.mount=async(mode,base)=>{qa.panel?.destroy();qa.base=base??await store.load(readLegacy);qa.session=api.createReviewSession(catalog,qa.base,store,mode,()=>now);qa.panel=api.mountReviewPanel(document.querySelector('#panel'),qa.session,()=>qa.exit++,()=>now);};
}'''

def main():
    with TemporaryDirectory() as tmp:
        bundle=Path(tmp)/'review-runtime.js'
        subprocess.run(['node','scripts/test-fsrs.mjs','--bundle',str(bundle)],cwd=ROOT,check=True)
        with sync_playwright() as p:
            browser=p.chromium.launch(headless=True,executable_path=os.environ.get("PVT_CHROMIUM"))
            context=browser.new_context(offline=True)
            page=context.new_page(); errors=[]; page.on('pageerror',lambda e:errors.append(str(e)))
            page.set_content('<html lang="vi"><main id="panel"></main></html>')
            page.add_script_tag(content=bundle.read_text())
            page.evaluate(INIT,json.loads((ROOT/'content/foundation.json').read_text()))
            page.evaluate("async()=>await qa.mount('due')")
            assert page.locator('[data-rating]').count()==0
            page.get_by_role('button',name='M\u1edf \u0111\u00e1p \u00e1n').click()
            assert page.locator('[data-rating]').count()==4
            assert page.evaluate('qa.writes()')==0
            print('PASS reveal and four actual FSRS previews')
            page.evaluate('qa.fail()');page.locator('[data-rating="3"]').click()
            page.get_by_role('status').filter(has_text='Kh\u00f4ng l\u01b0u \u0111\u01b0\u1ee3c').wait_for()
            assert page.locator('[data-rating]').count()==4 and page.evaluate('qa.writes()')==0
            print('PASS write failure keeps revealed card')
            page.locator('[data-rating="3"]').click()
            page.get_by_role('button',name='K\u1ebft th\u00fac').wait_for()
            assert page.evaluate('qa.writes()===1 && qa.session.snapshot().state.reviewLog.length===1')
            print('PASS actual FSRS save and completion')
            page.evaluate("async()=>await qa.mount('free')")
            page.get_by_role('button',name='M\u1edf \u0111\u00e1p \u00e1n').click()
            assert page.locator('[data-rating]').count()==0
            page.get_by_role('button',name='Ti\u1ebfp t\u1ee5c').click()
            assert page.evaluate('qa.writes()')==1
            print('PASS free practice does not reschedule')
            page.evaluate("async()=>{const old=PVTReviewRuntime.readV3Backup(qa.legacy,qa.catalog);await qa.mount('due',{revision:0,state:old});}")
            page.get_by_role('button',name='M\u1edf \u0111\u00e1p \u00e1n').click();page.locator('[data-rating="4"]').click()
            page.get_by_role('button',name='T\u1ea3i l\u1ea1i ti\u1ebfn \u0111\u1ed9').wait_for()
            assert page.evaluate('qa.writes()')==1
            print('PASS stale session blocked')
            assert not errors,errors
            browser.close()
    print('5/5 panel browser checks passed (offline, memory fixture)')

if __name__=='__main__':main()
