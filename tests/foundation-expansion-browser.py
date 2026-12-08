"""Existing learner with real FSRS history can continue with the appended lessons."""
import json
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright, expect

ROOT=Path(__file__).resolve().parents[1]
OLD=json.loads((ROOT/'tests/fixtures/foundation-dev19.1.json').read_text(encoding='utf-8'))
NEW=json.loads((ROOT/'content/foundation.json').read_text(encoding='utf-8'))
OLD_FOUR=json.loads((ROOT/'tests/fixtures/foundation-dev19.2.json').read_text(encoding='utf-8'))
server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=ROOT))
Thread(target=server.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{server.server_port}/architecture-preview/dist/'

def backup(page):
    with page.expect_download() as pending:
        page.get_by_role('button',name='Tải JSON phiên học').click()
    return json.loads(Path(pending.value.path()).read_text(encoding='utf-8'))

def contract(browser,old_catalog):
    pending_lessons=NEW['lessons'][len(old_catalog['lessons']):]
    assert pending_lessons
    ctx=browser.new_context(viewport={'width':375,'height':812},accept_downloads=True)
    ctx.add_init_script("""for(const name of ['indexedDB','localStorage','sessionStorage']){
      Object.defineProperty(window,name,{get(){throw Error(name+' forbidden')}});
    }""")
    try:
        page=ctx.new_page()
        errors=[];requests=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('request',lambda r:requests.append(r.url))
        page.goto(base+'#/profile')
        saved=page.evaluate("""({old,newCatalog})=>{
          const api=globalThis.PVTReviewRuntime;
          const catalog=api.readCatalog(old);
          const ids=catalog.lessons.flatMap(l=>l.words.map(w=>w.id));
          const time=Date.parse('2026-01-01T00:00:00Z');
          const legacy={app:'phanvanthang',state:{schema:2,seen:ids,
            completed:catalog.lessons.map(l=>l.id),attempts:catalog.lessons.map(l=>({lessonId:l.id,time,score:l.questions.length,total:l.questions.length,mistakes:[]})),
            pinyin:true,minutes:15,cards:{[ids[0]]:{stage:2,due:time}}}};
          const before=api.readV3Backup(legacy,catalog);
          const state=api.applyDueReview(catalog,before,ids[0],3,time);
          const saved={app:'phanvanthang',state};
          if(JSON.stringify(api.readV3Backup(saved,api.readCatalog(newCatalog)))!==JSON.stringify(state))throw Error('Old V3 changed after append');
          return saved;
        }""",{'old':old_catalog,'newCatalog':NEW})
        assert len(saved['state']['reviewLog'])==1
        page.get_by_label('Chọn tệp JSON').set_input_files({'name':'old-v3.json','mimeType':'application/json','buffer':json.dumps(saved).encode('utf-8')})
        expect(page.get_by_text('Bản sao hợp lệ. Chỉ xem trong bộ nhớ.',exact=True)).to_be_visible()
        page.get_by_role('link',name='Mở phiên học thử',exact=True).click()
        page.get_by_role('button',name='Học thử từ bản sao').click()
        old_count=sum(len(l['words']) for l in old_catalog['lessons'])
        expect(page.get_by_test_id('study-summary')).to_have_text(f"Đã gặp {old_count} mẫu từ · {len(old_catalog['lessons'])} bài hoàn thành · 1 lượt ôn FSRS")
        page.get_by_role('button',name='Học bài được đề xuất').click()
        def finish(lesson):
            for _ in lesson['words']:
                page.get_by_role('button',name='Đánh dấu đã học',exact=True).first.click()
            # With every word seen but the assessment still incomplete, the
            # planner must return to this lesson, not the old selected lesson.
            before=backup(page)
            page.get_by_role('button',name=old_catalog['lessons'][0]['title']+' · Hoàn thành',exact=True).click()
            group=page.get_by_role('group',name='Chức năng phiên học')
            group.get_by_role('button',name='Kế hoạch',exact=True).click()
            expect(page.get_by_text('Đã gặp đủ mẫu từ của '+lesson['title']+' nhưng chưa hoàn thành bài. Hãy ôn từ đến hạn trước khi kiểm tra.',exact=True)).to_be_visible()
            expect(page.get_by_role('button',name='Ôn trước',exact=True)).to_be_visible()
            expect(page.get_by_role('button',name='Học bài được đề xuất',exact=True)).to_have_count(0)
            page.get_by_role('button',name='Tiếp tục bài để kiểm tra',exact=True).click()
            expect(page.get_by_role('heading',name=lesson['title'],exact=True)).to_be_visible()
            assert backup(page)==before,'Continuing an incomplete assessment changed learner state'
            for i,q in enumerate(lesson['questions']):
                choice=q['answer']
                page.locator('fieldset').nth(i).locator(f'input[type=radio][value="{choice}"]').check()
            page.get_by_role('button',name='Ghi kết quả bài thử').click()
            expect(page.get_by_text('Kết quả phiên: 6/6 · Lần này đạt ngưỡng kiểm tra. Trạng thái bài đã ghi: Đã hoàn thành bài.',exact=True)).to_be_visible()
            group.get_by_role('button',name='Kế hoạch',exact=True).click()
            expect(page.get_by_role('button',name='Tiếp tục bài để kiểm tra',exact=True)).to_have_count(0)
            group.get_by_role('button',name='Học bài',exact=True).click()
        for i,lesson in enumerate(pending_lessons):
            if i:
                page.get_by_role('button',name=lesson['title'],exact=True).click()
            expect(page.get_by_role('heading',name=lesson['title'],exact=True)).to_be_visible()
            expect(page.get_by_text(lesson['intro'][0],exact=True)).to_be_visible()
            if i+1<len(pending_lessons):
                later=pending_lessons[i+1]
                expect(page.get_by_role('button',name=later['title']+' · Đang khóa',exact=True)).to_be_disabled()
            finish(lesson)
            if i+1<len(pending_lessons):
                expect(page.get_by_role('button',name=later['title'],exact=True)).to_be_enabled()
        expect(page.get_by_test_id('study-summary')).to_have_text('Đã gặp 36 mẫu từ · 6 bài hoàn thành · 1 lượt ôn FSRS')
        actual=backup(page)['state']
        old=saved['state']
        assert actual['completed']==[l['id'] for l in NEW['lessons']]
        assert actual['attempts'][:len(old['attempts'])]==old['attempts']
        assert actual['reviewLog']==old['reviewLog']
        for key,value in old['cards'].items():assert actual['cards'][key]==value
        assert set(actual['seen'])=={w['id'] for l in NEW['lessons'] for w in l['words']}
        assert all(actual['cards'][w['id']]['engine']=='legacy-v2' for l in pending_lessons for w in l['words'])
        assert not errors,errors
        assert all(u.startswith(base) or u.startswith('blob:'+base.split('/architecture-preview/')[0]) for u in requests),requests
    finally:ctx.close()

try:
    with sync_playwright() as p:
        for engine in ('chromium','webkit'):
            browser=getattr(p,engine).launch()
            try:
                for old_catalog in (OLD,OLD_FOUR):
                    contract(browser,old_catalog)
                    print('PASS',engine,len(old_catalog['lessons']),'lesson V3 with real FSRS history; continuation through all six units, sequential unlock, enrollment, pending assessment navigation, assessment, unchanged history and storage isolation',flush=True)
            finally:browser.close()
finally:server.shutdown();server.server_close()
