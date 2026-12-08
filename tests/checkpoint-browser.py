"""Explicit checkpoint QA in Chromium and WebKit. Only synthetic learner data."""
import json
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright, expect
from checkpoint_host_qa import nonlocal_contract
from checkpoint_history_qa import prepare_history, verify_restored_history

ROOT=Path(__file__).resolve().parents[1]
DB='pvt-study-preview-v3'
LEGACY=['pvt-learning-alpha-v1','pvt-learning-v1','pvt-learning-v2','pvt-learning-v3']
RAW="""({name,write,value})=>new Promise((resolve,reject)=>{
  const request=indexedDB.open(name);
  request.onupgradeneeded=()=>request.result.createObjectStore('data');
  request.onerror=()=>reject(request.error);
  request.onsuccess=()=>{
    const db=request.result,tx=db.transaction('data',write?'readwrite':'readonly');
    const table=tx.objectStore('data'),r=write?table.put(value,'state'):table.get('state');
    tx.oncomplete=()=>{db.close();resolve(write?value:r.result)};
    tx.onabort=()=>{db.close();reject(tx.error)};
  };
})"""
def raw(page,name,value=None,write=False):
    return page.evaluate(RAW,{'name':name,'value':value,'write':write})

def save(page):
    page.get_by_role('button',name='Lưu tiến độ trên thiết bị',exact=True).click()
    expect(page.get_by_text('Đã lưu tiến độ trên thiết bị.',exact=True)).to_be_visible()

def resume(page):
    page.get_by_role('button',name='Mở tiến độ đã lưu',exact=True).click()
    expect(page.get_by_test_id('study-summary')).to_be_visible()

def end(page):
    page.once('dialog',lambda d:d.accept())
    page.get_by_role('button',name='Kết thúc phiên học').click()
    expect(page.get_by_role('button',name='Bắt đầu phiên trống')).to_be_visible()

def minutes(page,value):
    page.get_by_role('button',name='Cài đặt',exact=True).click()
    page.get_by_label('Phút mỗi buổi').select_option(str(value))

def export_state(page):
    with page.expect_download() as result:
        page.get_by_role('button',name='Tải JSON phiên học').click()
    return json.loads(Path(result.value.path()).read_text(encoding='utf-8'))['state']

def contract(browser,base):
    context=browser.new_context(viewport={'width':375,'height':812},accept_downloads=True)
    errors=[]
    requests=[]
    def new_page():
        page=context.new_page()
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('request',lambda r:requests.append(r.url))
        page.goto(base+'#/study')
        return page
    try:
        a=new_page()
        legacy={name:{'synthetic':name,'guard':'must remain untouched'} for name in LEGACY}
        for name,value in legacy.items():raw(a,name,value,True)
        a.get_by_role('button',name='Mở tiến độ đã lưu',exact=True).click()
        expect(a.get_by_text('Chưa có tiến độ lưu trên thiết bị.',exact=True)).to_be_visible()
        # Opening an empty checkpoint does not create a state snapshot.
        assert raw(a,DB) is None
        a.get_by_role('button',name='Bắt đầu phiên trống').click()
        expect(a.get_by_test_id('global-save-state')).to_contain_text('Phiên chưa được lưu trên thiết bị.')
        url=a.url
        a.get_by_role('button',name='Đến lưu tiến độ',exact=True).click()
        expect(a.get_by_role('heading',name='Lưu tiến độ trên thiết bị',exact=True)).to_be_focused()
        a.get_by_role('button',name='Đến sao lưu JSON',exact=True).click()
        expect(a.get_by_role('heading',name='Sao lưu phiên thử',exact=True)).to_be_focused()
        assert a.url==url and raw(a,DB) is None
        a.get_by_role('button',name='Học bài được đề xuất').click()
        radio=a.locator('input[type=radio][name^="study-"]').first
        radio.check()
        expect(a.get_by_test_id('assessment-progress')).to_contain_text('Đã trả lời 1/')
        before_jump=export_state(a)
        status_link=a.get_by_role('link',name='Kiểm tra trạng thái lưu',exact=True)
        status_link.focus()
        a.keyboard.press('Enter')
        expect(a.get_by_role('heading',name='Lưu tiến độ trên thiết bị',exact=True)).to_be_focused()
        expect(radio).to_be_checked()
        expect(a.get_by_test_id('assessment-progress')).to_contain_text('Đã trả lời 1/')
        assert a.url==url and export_state(a)==before_jump and raw(a,DB) is None
        a.get_by_role('button',name='Đánh dấu đã học',exact=True).first.click()
        a.get_by_role('button',name='Ôn FSRS',exact=True).click()
        a.get_by_role('button',name='Ôn đến hạn',exact=True).click()
        a.get_by_role('button',name='Hiện đáp án').click()
        a.get_by_role('region',name='Thẻ ôn').get_by_role('button',name='Tốt',exact=False).click()
        expect(a.get_by_test_id('study-summary')).to_contain_text('1 lượt ôn FSRS')
        lesson=json.loads((ROOT/'content/foundation.json').read_text(encoding='utf-8'))['lessons'][0]
        scores=prepare_history(a,lesson)
        before=export_state(a)
        assert len(before['reviewLog'])==1
        assert before['completed']==[] and len(before['seen'])==1
        assert [(x['lessonId'],x['score'],x['total'],x['mistakes']) for x in before['attempts']]==[
            (lesson['id'],score,len(lesson['questions']),
             [] if score else [q['id'] for q in lesson['questions']]) for score in scores]
        assert raw(a,DB) is None,'Implicit checkpoint write'
        save(a)
        expect(a.get_by_test_id('checkpoint-state')).to_have_text('Revision đã lưu: 1 · Phiên đã được lưu')
        saved_history=raw(a,DB)
        assert saved_history['state']==before
        expect(a.get_by_test_id('global-save-state')).to_contain_text('Đã lưu tiến độ.')
        a.get_by_role('link',name='Về Hôm nay (giữ phiên trong bộ nhớ)').click()
        expect(a).to_have_url(base+'#/')
        expect(a.get_by_role('heading',level=1,name='Hôm nay',exact=True)).to_be_visible()
        expect(a.locator('#main')).to_be_focused()
        a.get_by_role('link',name='Kiểm tra trạng thái lưu',exact=True).press('Enter')
        expect(a).to_have_url(url)
        expect(a.get_by_role('heading',name='Lưu tiến độ trên thiết bị',exact=True)).to_be_focused()
        assert a.url==url and export_state(a)==before and raw(a,DB)['state']==before
        a.reload()
        resume(a)
        verify_restored_history(a,lesson,scores)
        assert raw(a,DB)==saved_history,'History navigation modified saved checkpoint'
        assert export_state(a)==before,'Checkpoint reload lost data'
        print('PASS checkpoint recorded history, draft-free restore, page reset, UI-only navigation and FSRS parity',flush=True)
        b=new_page()
        resume(b)
        minutes(a,25)
        expect(a.get_by_test_id('checkpoint-state')).to_contain_text('Có dữ liệu phiên chưa lưu')
        expect(a.get_by_test_id('global-save-state')).to_contain_text('Có thay đổi chưa lưu.')
        save(a)
        winner=raw(a,DB)
        assert winner['revision']==2 and winner['state']['minutes']==25
        minutes(b,30)
        b.get_by_role('button',name='Lưu tiến độ trên thiết bị',exact=True).click()
        expect(b.get_by_role('alert')).to_contain_text('Xung đột tiến độ')
        assert raw(b,DB)==winner
        assert export_state(b)['minutes']==30,'Conflict lost unsaved memory copy'
        end(b)
        b.get_by_role('button',name='Bắt đầu phiên trống').click()
        b.get_by_role('button',name='Lưu tiến độ trên thiết bị',exact=True).click()
        expect(b.get_by_role('alert')).to_contain_text('Xung đột tiến độ')
        assert raw(b,DB)==winner,'Fresh session overwrote existing checkpoint'
        end(b)
        resume(b)
        assert export_state(b)==winner['state']
        assert winner['state']['cards']==before['cards'] and winner['state']['reviewLog']==before['reviewLog']
        end(b)
        bad={**winner,'state':{**winner['state'],'minutes':999}}
        raw(b,DB,bad,True)
        b.get_by_role('button',name='Mở tiến độ đã lưu',exact=True).click()
        expect(b.get_by_role('alert')).to_contain_text('Không đọc được kho thử nghiệm')
        assert b.get_by_test_id('study-summary').count()==0
        assert raw(b,DB)==bad,'Corrupt snapshot silently changed'
        b.get_by_role('button',name='Bắt đầu phiên trống').click()
        b.get_by_role('button',name='Lưu tiến độ trên thiết bị',exact=True).click()
        expect(b.get_by_role('alert')).to_contain_text('Không lưu được tiến độ')
        assert raw(b,DB)==bad
        # A newer/unsupported checkpoint must never be normalized or overwritten.
        end(b)
        unknown={**winner,'futureField':'retain'}
        raw(b,DB,unknown,True)
        b.get_by_role('button',name='Mở tiến độ đã lưu',exact=True).click()
        expect(b.get_by_role('alert')).to_contain_text('Không đọc được kho thử nghiệm')
        assert b.get_by_test_id('study-summary').count()==0
        b.get_by_role('button',name='Bắt đầu phiên trống').click()
        b.get_by_role('button',name='Lưu tiến độ trên thiết bị',exact=True).click()
        expect(b.get_by_role('alert')).to_contain_text('Không lưu được tiến độ')
        assert raw(b,DB)==unknown
        end(b)
        # Same revision, but an unsupported nested field appeared since resume.
        raw(b,DB,winner,True)
        resume(b)
        nested=json.loads(json.dumps(winner))
        nested['state']['reviewLog'][0]['futureField']='retain'
        raw(b,DB,nested,True)
        minutes(b,30)
        b.get_by_role('button',name='Lưu tiến độ trên thiết bị',exact=True).click()
        expect(b.get_by_role('alert')).to_contain_text('Không lưu được tiến độ')
        assert raw(b,DB)==nested,'Unsupported same-revision record overwritten'
        assert export_state(b)=={**winner['state'],'minutes':30}
        print('PASS strict checkpoint rejects unknown fields before read/write and inside CAS; RAM retained',flush=True)
        for name,value in legacy.items():assert raw(b,name)==value
        end(b)
        assert not errors,errors
        assert all(u.startswith(base) or u.startswith('blob:'+base.split('/architecture-preview/')[0]) for u in requests),requests
        assert b.evaluate('document.documentElement.scrollWidth <= innerWidth')
    finally:
        context.close()

def autosave_contract(browser,base):
    context=browser.new_context(viewport={'width':375,'height':812},accept_downloads=True)
    errors=[]
    requests=[]
    def new_page():
        p=context.new_page()
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.on('request',lambda r:requests.append(r.url))
        p.goto(base+'#/study')
        return p
    def toggle(p):
        return p.get_by_label('Tự động lưu trong phiên này')
    def saved(p,revision):
        expect(p.get_by_test_id('checkpoint-state')).to_have_text(
            f'Revision đã lưu: {revision} · Phiên đã được lưu',timeout=12000)
    def unchanged(p,expected):
        # Wait past the debounce interval to demonstrate no background save.
        p.wait_for_timeout(1350)
        assert raw(p,DB)==expected
    try:
        a=new_page()
        a.get_by_role('button',name='Mở tiến độ đã lưu',exact=True).click()
        expect(a.get_by_text('Chưa có tiến độ lưu trên thiết bị.',exact=True)).to_be_visible()
        a.get_by_role('button',name='Bắt đầu phiên trống').click()
        expect(toggle(a)).not_to_be_checked()
        expect(toggle(a)).to_be_disabled()
        a.get_by_role('button',name='Học bài được đề xuất').click()
        a.get_by_role('button',name='Đánh dấu đã học',exact=True).first.click()
        a.get_by_role('button',name='Ôn FSRS',exact=True).click()
        a.get_by_role('button',name='Ôn đến hạn',exact=True).click()
        a.get_by_role('button',name='Hiện đáp án').click()
        a.get_by_role('region',name='Thẻ ôn').get_by_role('button',name='Tốt',exact=False).click()
        expect(a.get_by_test_id('study-summary')).to_contain_text('1 lượt ôn FSRS')
        save(a)
        saved(a,1)
        initial=raw(a,DB)
        assert len(initial['state']['reviewLog'])==1
        expect(toggle(a)).to_be_enabled()
        minutes(a,20)
        unchanged(a,initial)
        toggle(a).check()
        saved(a,2)
        assert raw(a,DB)['state']['minutes']==20
        # The autosave guard remains mounted across the five main routes.
        minutes(a,25)
        a.get_by_role('link',name='Về Hôm nay (giữ phiên trong bộ nhớ)').click()
        expect(a.get_by_test_id('global-save-state')).to_contain_text('Đã lưu tiến độ.',timeout=12000)
        assert raw(a,DB)['revision']==3
        a.get_by_role('link',name='Tiếp tục phiên học',exact=True).click()
        saved(a,3)
        toggle(a).uncheck()
        last_auto=raw(a,DB)
        minutes(a,30)
        unchanged(a,last_auto)
        expect(a.get_by_test_id('checkpoint-state')).to_contain_text('Có dữ liệu phiên chưa lưu')
        save(a)
        saved(a,4)
        latest=raw(a,DB)
        a.reload()
        resume(a)
        saved(a,4)
        expect(toggle(a)).not_to_be_checked()
        assert export_state(a)==latest['state']
        b=new_page()
        resume(b)
        toggle(b).check()
        a.bring_to_front()
        minutes(a,15)
        save(a)
        saved(a,5)
        winner=raw(a,DB)
        b.bring_to_front()
        minutes(b,20)
        expect(b.get_by_role('alert')).to_contain_text('Xung đột tiến độ',timeout=12000)
        expect(toggle(b)).not_to_be_checked()
        expect(toggle(b)).to_be_disabled()
        expect(b.get_by_test_id('global-save-state')).to_contain_text('Lưu lỗi')
        assert export_state(b)['minutes']==20
        minutes(b,10)
        unchanged(b,winner)
        assert export_state(b)['minutes']==10
        end(b)
        resume(b)
        saved(b,5)
        expect(toggle(b)).not_to_be_checked()
        assert export_state(b)==winner['state']
        # Corrupt the saved state only in this disposable browser fixture.
        toggle(b).check()
        bad={**winner,'state':{**winner['state'],'minutes':999}}
        raw(b,DB,bad,True)
        minutes(b,25)
        expect(b.get_by_role('alert')).to_contain_text('Không lưu được tiến độ',timeout=12000)
        expect(toggle(b)).not_to_be_checked()
        unchanged(b,bad)
        copy=export_state(b)
        assert copy['minutes']==25
        assert copy['cards']==initial['state']['cards']
        assert copy['reviewLog']==initial['state']['reviewLog']
        end(b)
        assert not errors,errors
        assert all(u.startswith(base) or u.startswith('blob:'+base.split('/architecture-preview/')[0]) for u in requests),requests
    finally:
        context.close()

server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=ROOT))
Thread(target=server.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{server.server_port}/architecture-preview/dist/'
try:
    with sync_playwright() as p:
        for engine in ('chromium','webkit'):
            browser=getattr(p,engine).launch()
            try:
                contract(browser,base)
                print('PASS',engine,'explicit Dexie checkpoint, FSRS reload, stale/fresh write rejection, RAM recovery, corrupt fail closed, legacy unchanged',flush=True)
                nonlocal_contract(browser,ROOT,export_state,minutes,end)
                autosave_contract(browser,base)
                print('PASS',engine,'autosave opt-in, cross-route save, off/reload, conflict and corrupt pause, retained RAM and FSRS',flush=True)
            finally:browser.close()
finally:
    server.shutdown();server.server_close()
