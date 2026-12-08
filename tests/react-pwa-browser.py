"""Actual HTTP-origin outage QA for the distinct React PWA build."""
import hashlib
import json
from functools import partial
from http.server import ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright, expect
from preview_http import PreviewHandler, stop_origin
from preview_build_id_qa import expected_preview_build_id
from pwa_foreign_qa import foreign_worker_contract
from pwa_draft_qa import start_unsubmitted_drafts, park_drafts, resume_drafts, assert_unsubmitted_drafts, assert_restored_without_drafts

ROOT=Path(__file__).resolve().parents[1]
PREVIEW_BUILD_ID=expected_preview_build_id(ROOT)
DIST=ROOT/'architecture-preview/dist-pwa'
WORKER='pvt-architecture-sw.js'
FIRST_LESSON=json.loads((ROOT/'content/foundation.json').read_text(encoding='utf-8'))['lessons'][0]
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

def offline_practice(page,saved):
    # Called only after the real HTTP origin is stopped and the SW controls the page.
    before=page.get_by_test_id('study-summary').inner_text()
    revision=page.locator('p').filter(has_text='Revision phiên ').inner_text()
    checkpoint=page.get_by_test_id('checkpoint-state').inner_text()
    page.get_by_role('button',name='Học bài',exact=True).click()
    menu=page.get_by_role('group',name='Đi nhanh trong bài học')
    url=page.url
    menu.get_by_role('button',name='Đến luyện tập',exact=True).click()
    expect(page.get_by_role('heading',name='Luyện tập không ghi điểm',exact=True)).to_be_focused()
    assert page.url==url
    panel=page.get_by_role('region',name='Luyện tập không ghi điểm')
    expect(panel.get_by_text('Bài này chưa có câu mẫu sắp xếp.',exact=True)).to_be_visible()
    panel.get_by_role('button',name='Bắt đầu luyện tập',exact=True).click()
    check=panel.get_by_role('button',name='Kiểm tra đáp án',exact=True)
    advance=panel.get_by_role('button',name='Câu tiếp theo',exact=True)
    feedback=panel.get_by_role('status')
    rows=panel.locator('.formative-match-row')
    expect(rows).to_have_count(3)
    clear_matching=panel.get_by_role('button',name='Xóa lựa chọn ghép nghĩa',exact=True)
    expect(clear_matching).to_be_disabled()
    for row in rows.all():
        word=next(w for w in FIRST_LESSON['words'] if w['hanzi']==row.locator('span').inner_text())
        row.get_by_role('combobox').select_option(label=word['meaning'])
    expect(clear_matching).to_be_enabled()
    clear_matching.click()
    expect(panel.get_by_role('combobox').first).to_be_focused()
    expect(clear_matching).to_be_disabled()
    expect(check).to_be_disabled()
    for row in rows.all():
        select=row.get_by_role('combobox')
        expect(select).to_have_value('-1')
        word=next(w for w in FIRST_LESSON['words'] if w['hanzi']==row.locator('span').inner_text())
        select.select_option(label=word['meaning'])
    check.click()
    expect(clear_matching).to_have_count(0)
    expect(feedback).to_contain_text('Đúng.')
    advance.click()
    prompt=panel.get_by_test_id('formative-prompt').inner_text()
    correct=next(w['pinyin'] for w in FIRST_LESSON['words'] if w['hanzi']==prompt)
    panel.get_by_role('radio',name=correct,exact=True).check()
    check.click()
    expect(feedback).to_contain_text('Đúng.')
    advance.click()
    prompt=panel.get_by_test_id('formative-prompt').inner_text()
    correct=next(w['hanzi'] for w in FIRST_LESSON['words'] if w['meaning']==prompt)
    textbox=panel.get_by_role('textbox',name='Chữ Hán của bạn')
    clear_typed=panel.get_by_role('button',name='Xóa chữ đã nhập',exact=True)
    expect(clear_typed).to_be_disabled()
    textbox.fill(correct)
    expect(clear_typed).to_be_enabled()
    clear_typed.click()
    expect(textbox).to_be_focused()
    expect(textbox).to_have_value('')
    expect(check).to_be_disabled()
    expect(clear_typed).to_be_disabled()
    textbox.fill(correct)
    check.click()
    expect(feedback).to_contain_text('Đúng.')
    expect(clear_typed).to_have_count(0)
    advance.click()
    expect(panel.get_by_test_id('formative-summary')).to_have_text('Hoàn thành lượt luyện: 3/3')
    panel.get_by_role('button',name='Kết thúc luyện tập',exact=True).click()
    menu.get_by_role('button',name='Đến luyện nghe',exact=True).click()
    expect(page.get_by_role('heading',name='Luyện nghe không ghi điểm',exact=True)).to_be_focused()
    assert page.url==url
    listening=page.get_by_role('region',name='Luyện nghe không ghi điểm')
    start=listening.get_by_role('button',name='Bắt đầu luyện nghe',exact=True)
    retry=listening.get_by_role('button',name='Luyện nghe lại',exact=True)
    play=listening.get_by_role('button',name='Nghe câu hỏi',exact=True)
    check=listening.get_by_role('button',name='Kiểm tra câu nghe',exact=True)
    clear=listening.get_by_role('button',name='Bỏ chọn nghĩa',exact=True)
    result=listening.get_by_test_id('listening-result')
    playback=listening.get_by_test_id('listening-playback')
    start.click()
    expect(check).to_be_disabled()
    assert page.evaluate('window.__pvtOfflineSpeech.calls.length')==0
    play.click()
    expect(playback).to_contain_text('Không dùng giọng từ xa')
    expect(check).to_be_disabled()
    assert page.evaluate('window.__pvtOfflineSpeech.calls.length')==0
    listening.get_by_role('button',name='Bỏ qua câu nghe',exact=True).click()
    expect(result).to_contain_text('Không tính sai')
    retry.click()
    page.evaluate("() => { window.__pvtOfflineSpeech.voices=[{lang:'zh-CN',localService:true,name:'synthetic Mandarin'}]; }")
    play.click()
    expect(check).to_be_disabled()
    audio=page.evaluate('window.__pvtOfflineSpeech.calls.at(-1)')
    assert audio['local'] is True and audio['rate']==1
    word=next(w for w in FIRST_LESSON['words'] if w['hanzi']==audio['text'])
    page.evaluate('window.__pvtOfflineSpeech.last.onend()')
    radio=listening.get_by_role('radio',name=word['meaning'],exact=True)
    radio.check()
    expect(clear).to_be_enabled()
    calls_before_clear=page.evaluate('window.__pvtOfflineSpeech.calls.length')
    clear.click()
    expect(listening.get_by_role('radio').first).to_be_focused()
    expect(radio).not_to_be_checked()
    expect(check).to_be_disabled()
    expect(clear).to_be_disabled()
    expect(radio).to_be_enabled()
    assert page.evaluate('window.__pvtOfflineSpeech.calls.length')==calls_before_clear
    radio.check()
    check.click()
    expect(clear).to_have_count(0)
    expect(result).to_contain_text('Đúng.')
    expect(result).to_contain_text(word['hanzi'])
    listening.get_by_role('button',name='Kết thúc luyện nghe',exact=True).click()
    expect(start).to_be_visible()
    expect(page.get_by_test_id('study-summary')).to_have_text(before)
    expect(page.locator('p').filter(has_text='Revision phiên ')).to_have_text(revision)
    expect(page.get_by_test_id('checkpoint-state')).to_have_text(checkpoint)
    assert backup(page)==saved, 'Offline formative/listening changed persisted-study projection'
    assert page.evaluate('navigator.serviceWorker.controller !== null')
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    print('PASS offline formative 3/3 with matching clear/reselect, mocked listening remote refusal/skip/completion/clear/reselect, unchanged revision/checkpoint/backup; actual audio NOT RUN',flush=True)


def active_worker_readiness(page,base,engine):
    # Keep the real controller and registration. Simulate only the exposed
    # registration slots during a transition; never alter the native worker.
    status=page.get_by_test_id('pwa-state')
    update=page.get_by_role('button',name='Kiểm tra cập nhật',exact=True)
    unrelated=page.get_by_role('navigation',name='Điều hướng chính').get_by_role('link',name='Hôm nay',exact=True)
    unrelated.focus()
    page.evaluate("""async base=>{
        const sw=navigator.serviceWorker;
        const reg=await sw.getRegistration(base);
        if(!reg?.active||reg.waiting||reg.installing||!sw.controller)throw Error('Expected stable active registration');
        const proto=Object.getPrototypeOf(reg);
        const active=Object.getOwnPropertyDescriptor(proto,'active');
        const installing=Object.getOwnPropertyDescriptor(proto,'installing');
        if(!active?.configurable||!active.get||!installing?.configurable||!installing.get)
            throw Error('Missing configurable worker getters');
        const savedActive=reg.active;
        const restore=()=>{
            Object.defineProperty(proto,'active',active);
            Object.defineProperty(proto,'installing',installing);
            delete window.__pvtActiveWorkerQA;
            sw.dispatchEvent(new Event('controllerchange'));
        };
        try{
            Object.defineProperty(proto,'active',{...active,get(){
                return this.scope===base?null:active.get.call(this);
            }});
            Object.defineProperty(proto,'installing',{...installing,get(){
                return this.scope===base?savedActive:installing.get.call(this);
            }});
            window.__pvtActiveWorkerQA={restore};
            sw.dispatchEvent(new Event('controllerchange'));
        }catch(error){restore();throw error}
    }""",base)
    try:
        expect(status).to_contain_text('Đang chuẩn bị Service Worker')
        expect(update).to_have_count(0)
        expect(unrelated).to_be_focused()
        assert page.evaluate('navigator.serviceWorker.controller !== null')
    finally:
        page.evaluate('window.__pvtActiveWorkerQA.restore()')
    expect(status).to_contain_text('Service Worker đang điều khiển')
    expect(update).to_be_enabled()
    expect(unrelated).to_be_focused()
    print('PASS',engine,'PWA readiness requires active registration worker; synthetic slots and actual controller',flush=True)


def manual_update_focus(page,base,engine):
    # Delay only the update() result; keep the actual registration, controller
    # and ownership checks. This is focus/feedback QA, not a native update.
    page.evaluate("""async base=>{
        const reg=await navigator.serviceWorker.getRegistration(base);
        const proto=Object.getPrototypeOf(reg);
        const original=Object.getOwnPropertyDescriptor(proto,'update');
        if(!original||typeof original.value!=='function')throw Error('Missing update method');
        const qa={calls:0,settle:null,restore:()=>Object.defineProperty(proto,'update',original)};
        Object.defineProperty(proto,'update',{...original,value:function(){
            qa.calls++;
            const current=this;
            return new Promise((resolve,reject)=>{
                qa.settle=ok=>{qa.settle=null;ok?resolve(current):reject(Error('Synthetic update rejection'))};
            });
        }});
        window.__pvtUpdateFocusQA=qa;
    }""",base)
    status=page.get_by_test_id('pwa-state')
    update=page.get_by_role('button',name='Kiểm tra cập nhật',exact=True)
    unrelated=page.get_by_role('navigation',name='Điều hướng chính').get_by_role('link',name='Hôm nay',exact=True)
    url=page.url
    try:
        expect(status).to_have_attribute('role','status')
        expect(status).to_have_attribute('tabindex','-1')
        unrelated.focus()
        update.evaluate('el=>el.click()')
        page.wait_for_function('window.__pvtUpdateFocusQA.calls===1')
        expect(update).to_be_disabled()
        expect(status).to_contain_text('Đang kiểm tra cập nhật')
        expect(unrelated).to_be_focused()
        update.evaluate('el=>el.click()')
        assert page.evaluate('window.__pvtUpdateFocusQA.calls')==1
        page.evaluate('window.__pvtUpdateFocusQA.settle(true)')
        expect(update).to_be_enabled()
        expect(unrelated).to_be_focused()
        expect(status).to_contain_text('Service Worker đang điều khiển')
        expect(page.get_by_text('Đã kiểm tra. Nếu có phiên bản mới',exact=False)).to_be_visible()
        # A focus listener can reenter the click handler before React commits
        # checking=true. The synchronous gate must prevent duplicate requests.
        status.evaluate("""el=>{
            const qa=window.__pvtUpdateFocusQA;
            qa.reentries=0;
            el.addEventListener('focus',()=>{
                qa.reentries++;
                el.closest('aside').querySelector('button').click();
            },{once:true});
        }""")
        update.focus()
        page.keyboard.press('Enter')
        page.wait_for_function('window.__pvtUpdateFocusQA.calls>=2')
        expect(update).to_be_disabled()
        assert page.evaluate('window.__pvtUpdateFocusQA.reentries')==1
        assert page.evaluate('window.__pvtUpdateFocusQA.calls')==2
        expect(status).to_be_focused()
        expect(status).to_contain_text('Đang kiểm tra cập nhật')
        unrelated.focus()
        page.evaluate('window.__pvtUpdateFocusQA.settle(false)')
        expect(update).to_be_enabled()
        expect(status).to_contain_text('Service Worker đang điều khiển')
        expect(page.get_by_text('Không kiểm tra được cập nhật.',exact=False)).to_be_visible()
        expect(unrelated).to_be_focused()
        assert page.url==url
        assert page.evaluate('window.__pvtUpdateFocusQA.calls')==2
        print('PASS',engine,'manual PWA update focus, unrelated focus, busy and rejection feedback; mocked update result',flush=True)
        print('PASS',engine,'manual PWA update reentrant focus click blocked; mocked update result',flush=True)
    finally:
        page.evaluate("""()=>{
            window.__pvtUpdateFocusQA.restore();
            delete window.__pvtUpdateFocusQA;
        }""")


def contract(browser,engine):
    server=ThreadingHTTPServer(('127.0.0.1',0),partial(PreviewHandler,directory=ROOT))
    Thread(target=server.serve_forever,daemon=True).start()
    origin=f'http://127.0.0.1:{server.server_port}'
    base=origin+'/architecture-preview/dist-pwa/'
    context=browser.new_context(viewport={'width':375,'height':812},accept_downloads=True)
    context.add_init_script("""(() => {
        const qa={voices:[{lang:'zh-CN',localService:false,name:'remote'}],calls:[],last:null};
        window.__pvtOfflineSpeech=qa;
        class Utterance {constructor(text){this.text=text;this.voice=null;this.lang='';this.rate=1}}
        Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,writable:true,value:Utterance});
        Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{
            getVoices:()=>qa.voices.slice(),
            speak(u){qa.last=u;qa.calls.push({text:u.text,local:u.voice?.localService,rate:u.rate})},
            cancel(){qa.last?.onerror?.()}
        }});
    })()""")
    stopped=False
    try:
        page=context.new_page()
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.goto(base)
        expect(page.get_by_test_id('pwa-build-id')).to_have_text(f'PWA build: {PREVIEW_BUILD_ID}')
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
        active_worker_readiness(page,base,engine)
        manual_update_focus(page,base,engine)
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
        expect(page.get_by_test_id('pwa-build-id')).to_have_text(f'PWA build: {PREVIEW_BUILD_ID}')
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
        expect(review.get_by_test_id('review-progress')).to_have_text('Đã hoàn tất 0/1 thẻ.')
        before_stop=backup(page)
        review.get_by_role('button',name='Kết thúc lượt ôn',exact=True).click()
        expect(review.get_by_text('Đã kết thúc lượt ôn.',exact=True)).to_be_focused()
        assert backup(page)==before_stop
        page.get_by_role('button',name='Ôn đến hạn',exact=True).click()
        reveal.click()
        expect(review.get_by_role('group',name='Đáp án thẻ ôn',exact=True)).to_be_focused()
        # Offline UI availability only. Do not request real device audio in CI.
        expect(speech.get_by_role('button',name='Nghe mẫu',exact=True)).to_be_enabled()
        expect(speech.get_by_role('button',name='Nghe chậm',exact=True)).to_be_enabled()
        review.get_by_role('button',name='Tốt',exact=False).click()
        expect(speech).to_have_count(0)
        expect(review.get_by_test_id('review-progress')).to_have_text('Đã hoàn tất 1/1 thẻ.')
        expect(review.get_by_test_id('review-outcome')).to_contain_text('Đã ghi 1 lượt đánh giá vào phiên thử')
        expect(review.get_by_test_id('review-rating-summary').get_by_role('listitem')).to_have_text(['Quên: 0 lượt','Khó: 0 lượt','Tốt: 1 lượt','Dễ: 0 lượt'])
        expect(page.get_by_test_id('study-summary')).to_contain_text('1 lượt ôn FSRS')
        page.get_by_role('button',name='Lưu tiến độ trên thiết bị',exact=True).click()
        expect(page.get_by_test_id('checkpoint-state')).to_have_text('Revision đã lưu: 1 · Phiên đã được lưu',timeout=15000)
        original=backup(page)
        assert original['state']['schema']==3 and len(original['state']['reviewLog'])==1
        page.get_by_label('Tự động lưu trong phiên này').check()
        offline_practice(page,original)
        draft=start_unsubmitted_drafts(page)
        park_drafts(page)
        resume_drafts(page,draft)
        expect(page.get_by_test_id('checkpoint-state')).to_have_text('Revision đã lưu: 1 · Phiên đã được lưu')
        assert backup(page)==original, 'Offline unfinished drafts entered backup'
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
        assert_restored_without_drafts(page)
        assert backup(page)==updated, 'Opening lesson after reload changed persisted progress'
        expect(page.get_by_label('Tự động lưu trong phiên này')).not_to_be_checked()
        assert page.evaluate('navigator.serviceWorker.controller !== null')
        assert page.evaluate("""async()=>await (await (await caches.open('pvt-unrelated-qa')).match('/unrelated-sentinel')).text()==='keep'""")
        assert not errors,errors
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        print('PASS',engine,'origin refused; offline learning, unfinished draft tab resume, draft-free restore, real FSRS, lazy Dexie, autosave and backup parity',flush=True)
    finally:
        context.close()
        if not stopped:
            server.shutdown();server.server_close()

with sync_playwright() as p:
    for engine in ('chromium','webkit'):
        browser=getattr(p,engine).launch()
        try:
            foreign_worker_contract(browser,DIST,PreviewHandler)
            contract(browser,engine)
        finally:browser.close()
