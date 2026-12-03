"""Explicit checkpoint QA in Chromium and WebKit. Only synthetic learner data."""
import json
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright, expect

ROOT=Path(__file__).resolve().parents[1]
DB='pvt-study-preview-v3'
LEGACY=['pvt-learning-v1','pvt-learning-v2','pvt-learning-v3']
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
        a.get_by_role('button',name='Học bài được đề xuất').click()
        a.get_by_role('button',name='Đánh dấu đã học',exact=True).first.click()
        a.get_by_role('button',name='Ôn FSRS',exact=True).click()
        a.get_by_role('button',name='Ôn đến hạn',exact=True).click()
        a.get_by_role('button',name='Hiện đáp án').click()
        a.get_by_role('region',name='Thẻ ôn').get_by_role('button',name='Tốt',exact=False).click()
        expect(a.get_by_test_id('study-summary')).to_contain_text('1 lượt ôn FSRS')
        before=export_state(a)
        assert len(before['reviewLog'])==1
        assert raw(a,DB) is None,'Implicit checkpoint write'
        save(a)
        expect(a.get_by_test_id('checkpoint-state')).to_have_text('Revision đã lưu: 1 · Phiên đã được lưu')
        assert raw(a,DB)['state']==before
        a.reload()
        resume(a)
        assert export_state(a)==before,'Checkpoint reload lost data'
        b=new_page()
        resume(b)
        minutes(a,25)
        expect(a.get_by_test_id('checkpoint-state')).to_contain_text('Có dữ liệu phiên chưa lưu')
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
        for name,value in legacy.items():assert raw(b,name)==value
        end(b)
        assert not errors,errors
        assert all(u.startswith(base) or u.startswith('blob:'+base.split('/architecture-preview/')[0]) for u in requests),requests
        assert b.evaluate('document.documentElement.scrollWidth <= innerWidth')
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
            finally:browser.close()
finally:
    server.shutdown();server.server_close()
