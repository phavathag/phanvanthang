"""Real DEV.17 React study workspace on both engines; storage forbidden."""
import json
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
CAT = json.loads((ROOT/'content/foundation.json').read_text(encoding='utf-8'))
FIRST = CAT['lessons'][0]
SECOND = CAT['lessons'][1]
server = ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=ROOT))
Thread(target=server.serve_forever,daemon=True).start()
base = f'http://127.0.0.1:{server.server_port}/architecture-preview/dist/'
try:
    with sync_playwright() as p:
        for engine in ('chromium','webkit'):
            browser=getattr(p,engine).launch()
            context=browser.new_context(viewport={'width':375,'height':812},accept_downloads=True)
            context.add_init_script("""for(const name of ['indexedDB','localStorage','sessionStorage']){
                Object.defineProperty(window,name,{get(){throw Error(name+' forbidden')}});
            }""")
            page=context.new_page()
            errors=[]
            requests=[]
            page.on('pageerror',lambda e:errors.append(str(e)))
            page.on('request',lambda r:requests.append(r.url))
            page.goto(base+'#/study')
            page.get_by_role('button',name='Bắt đầu phiên trống').click()
            expect(page.get_by_text('15 phút · 0 thẻ ôn · 6 từ mới',exact=True)).to_be_visible()
            page.get_by_role('button',name='Học bài được đề xuất').click()
            expect(page.get_by_role('button',name=SECOND['title']+' · Đang khóa',exact=True)).to_be_disabled()
            for _ in FIRST['words']:
                page.get_by_role('button',name='Đánh dấu đã học',exact=True).first.click()
            expect(page.get_by_test_id('study-summary')).to_contain_text('Đã gặp 6 mẫu từ')
            def answer(correct):
                for i,q in enumerate(FIRST['questions']):
                    choice=q['answer'] if correct else (q['answer']+1)%len(q['options'])
                    page.locator('fieldset').nth(i).get_by_role('radio').nth(choice).check()
                page.get_by_role('button',name='Ghi kết quả bài thử').click()
            def export_state():
                with page.expect_download() as pending:
                    page.get_by_role('button',name='Tải JSON phiên học').click()
                download=pending.value
                assert download.suggested_filename=='pvt-study-v3.json'
                return json.loads(Path(download.path()).read_text(encoding='utf-8'))
            answer(False)
            expect(page.get_by_text('Kết quả phiên: 0/6 · Chưa hoàn thành bài',exact=True)).to_be_visible()
            page.get_by_role('button',name='Lỗi sai',exact=True).click()
            expect(page.get_by_text('6 câu cần luyện lại từ lần kiểm tra gần nhất có dữ liệu chi tiết.',exact=True)).to_be_visible()
            notebook=page.get_by_role('region',name='Sổ tay lỗi sai')
            cards=notebook.locator('article[data-question-id]')
            expect(cards).to_have_count(len(FIRST['questions']))
            before=export_state()
            before_summary=page.get_by_test_id('study-summary').inner_text()
            # Each card hides the marked answer and explanation until explicitly opened.
            for i,q in enumerate(FIRST['questions']):
                mistake=cards.nth(i)
                expect(mistake).to_have_attribute('data-question-id',q['id'])
                expect(mistake.get_by_text(q['prompt'],exact=True)).to_be_visible()
                expect(mistake.locator('ol li')).to_have_text(q['options'])
                expect(mistake.get_by_role('button',name='Hiện đáp án và giải thích')).to_have_attribute('aria-expanded','false')
                expect(mistake.get_by_text('Đáp án: '+q['options'][q['answer']],exact=True)).to_have_count(0)
                expect(mistake.get_by_text(q['explanation'],exact=True)).to_have_count(0)
            first=cards.first
            q=FIRST['questions'][0]
            reveal=first.get_by_role('button',name='Hiện đáp án và giải thích',exact=True)
            reveal.focus()
            page.keyboard.press('Enter')
            hide=first.get_by_role('button',name='Ẩn đáp án và giải thích',exact=True)
            expect(hide).to_have_attribute('aria-expanded','true')
            expect(hide).to_be_focused()
            expect(first.get_by_text('Đáp án: '+q['options'][q['answer']],exact=True)).to_be_visible()
            expect(first.get_by_text(q['explanation'],exact=True)).to_be_visible()
            expect(cards.nth(1).get_by_role('button',name='Hiện đáp án và giải thích')).to_have_attribute('aria-expanded','false')
            hide.click()
            expect(reveal).to_have_attribute('aria-expanded','false')
            expect(first.get_by_text('Đáp án: '+q['options'][q['answer']],exact=True)).to_have_count(0)
            reveal.click()
            page.get_by_role('button',name='Kế hoạch',exact=True).click()
            page.get_by_role('button',name='Lỗi sai',exact=True).click()
            expect(reveal).to_have_attribute('aria-expanded','false')
            expect(first.get_by_text('Đáp án: '+q['options'][q['answer']],exact=True)).to_have_count(0)
            expect(page.get_by_test_id('study-summary')).to_have_text(before_summary)
            assert export_state()==before, 'Mistake recall changed progress'
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),'Mistake notebook mobile overflow'
            page.get_by_role('button',name='Luyện lại bài').first.click()
            answer(True)
            expect(page.get_by_text('Kết quả phiên: 6/6 · Đã hoàn thành bài',exact=True)).to_be_visible()
            expect(page.get_by_role('button',name=SECOND['title'],exact=True)).to_be_enabled()
            page.get_by_role('button',name='Lỗi sai',exact=True).click()
            expect(page.get_by_text('0 câu cần luyện lại từ lần kiểm tra gần nhất có dữ liệu chi tiết.',exact=True)).to_be_visible()
            expect(notebook.locator('article[data-question-id]')).to_have_count(0)
            page.get_by_role('button',name='Kế hoạch',exact=True).click()
            expect(page.get_by_text('15 phút · 6 thẻ ôn · 6 từ mới',exact=True)).to_be_visible()
            page.get_by_role('button',name='Ôn trước',exact=True).click()
            page.get_by_role('button',name='Ôn đến hạn',exact=True).click()
            card=page.get_by_role('region',name='Thẻ ôn')
            expect(card.get_by_role('button',name='Hiện đáp án')).to_be_visible()
            expect(card.get_by_role('button',name='Quên')).to_have_count(0)
            for label in ['Quên','Khó','Tốt','Dễ','Tốt','Dễ']:
                card.get_by_role('button',name='Hiện đáp án').click()
                card.get_by_role('button',name=label,exact=False).click()
            expect(card.get_by_text('Đã hoàn thành phiên ôn.')).to_be_visible()
            expect(page.get_by_test_id('study-summary')).to_contain_text('6 lượt ôn FSRS')
            saved=export_state()
            state=saved['state']
            assert state['schema']==3 and len(state['reviewLog'])==6
            assert [x['rating'] for x in state['reviewLog']]==[1,2,3,4,3,4]
            assert len(state['attempts'])==2 and state['completed']==[FIRST['id']]
            assert all(c['engine']=='fsrs-6' and c['version']=='5.4.2' for c in state['cards'].values())
            # Actual bundled runtime must validate the exported state.
            assert page.evaluate("""({saved,catalog})=>{
                const api=globalThis.PVTReviewRuntime;
                const copy=api.readV3Backup(saved,api.readCatalog(catalog));
                return JSON.stringify(copy)===JSON.stringify(saved.state);
            }""",{'saved':saved,'catalog':CAT})
            page.get_by_role('button',name='Luyện tự do',exact=True).click()
            card.get_by_role('button',name='Hiện đáp án').click()
            card.get_by_role('button',name='Thẻ tiếp theo').click()
            assert export_state()==saved, 'Free practice changed progress'
            page.get_by_role('link',name='Về Hôm nay (giữ phiên trong bộ nhớ)').click()
            page.get_by_role('link',name='Tiếp tục phiên học',exact=True).click()
            expect(page.get_by_test_id('study-summary')).to_contain_text('6 lượt ôn FSRS')
            page.once('dialog',lambda d:d.accept())
            page.get_by_role('button',name='Kết thúc phiên học').click()
            expect(page.get_by_role('button',name='Bắt đầu phiên trống')).to_be_visible()
            page.get_by_role('link',name='Chọn bản sao lưu').click()
            page.get_by_label('Chọn tệp JSON').set_input_files({'name':'synthetic-v3.json','mimeType':'application/json','buffer':json.dumps(saved).encode()})
            expect(page.get_by_text('Bản sao hợp lệ. Chỉ xem trong bộ nhớ.',exact=True)).to_be_visible()
            page.get_by_role('link',name='Mở phiên học thử',exact=True).click()
            page.get_by_role('button',name='Học thử từ bản sao').click()
            page.get_by_role('button',name='Cài đặt',exact=True).click()
            page.get_by_label('Phút mỗi buổi').select_option('30')
            changed=export_state()
            assert changed['state']['minutes']==30 and changed['state']['reviewLog']==state['reviewLog']
            page.get_by_role('navigation').get_by_role('link',name='Hôm nay',exact=True).click()
            expect(page.get_by_text('Đã gặp 6 mẫu từ · 1 bài hoàn thành · 15 phút/buổi.',exact=True)).to_be_visible()
            page.get_by_role('link',name='Tiếp tục phiên học',exact=True).click()
            page.once('dialog',lambda d:d.accept())
            page.get_by_role('button',name='Kết thúc phiên học').click()
            assert not errors,errors
            assert all(u.startswith(base) or u.startswith('blob:'+base.split('/architecture-preview/')[0]) for u in requests),requests
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),'Mobile overflow'
            print('PASS',engine,'planner, enrollment, unlock, assessment, mistake recall with explicit reveal and backup parity, four FSRS ratings, free review, export/import, copy isolation and storage forbidden',flush=True)
            context.close();browser.close()
finally:
    server.shutdown();server.server_close()
