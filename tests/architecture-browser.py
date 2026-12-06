"""QA the isolated React build at a nested static subpath. No storage access permitted."""
import json
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright, expect
from backup_preview_cancel_qa import backup_preview_cancel_contract

ROOT = Path(__file__).resolve().parents[1]
server = ThreadingHTTPServer(('127.0.0.1', 0), partial(SimpleHTTPRequestHandler, directory=ROOT))
Thread(target=server.serve_forever, daemon=True).start()
base = f'http://127.0.0.1:{server.server_port}/architecture-preview/dist/'
try:
    with sync_playwright() as p:
        for engine in ('chromium', 'webkit'):
            browser = getattr(p, engine).launch()
            context = browser.new_context(viewport={'width':375,'height':812})
            # Fail if the new application attempts to use learner persistence.
            context.add_init_script("""Object.defineProperty(window, 'indexedDB', {get(){throw Error('IndexedDB forbidden')}});
            Object.defineProperty(window, 'localStorage', {get(){throw Error('localStorage forbidden')}});
            Object.defineProperty(window, 'sessionStorage', {get(){throw Error('sessionStorage forbidden')}});""")
            page = context.new_page()
            errors = []
            requests = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.on('request', lambda req: requests.append(req.url))
            page.goto(base)
            expect(page.get_by_role('heading', name='Hôm nay', exact=True)).to_be_visible()
            for label in ('Lộ trình', 'Ôn tập', 'Kiểm tra', 'Cá nhân', 'Hôm nay'):
                page.get_by_role('navigation').get_by_role('link', name=label, exact=True).click()
                expect(page.get_by_role('heading', level=1, name=label, exact=True)).to_be_visible()
            page.goto(base+'#/lesson/foundation-01')
            expect(page.locator('[data-word-id]')).to_have_count(6)
            expect(page.locator('.pinyin')).to_have_count(6)
            page.get_by_label('Hiện Pinyin').uncheck()
            expect(page.locator('.pinyin')).to_have_count(0)
            page.reload()
            expect(page.locator('[data-word-id]')).to_have_count(6)
            page.get_by_role('link', name='Làm bài thử').click()
            expect(page.get_by_role('button', name='Chấm bài')).to_be_disabled()
            for i, answer in enumerate([1,0,2,0,1,2]):
                page.locator('fieldset').nth(i).locator(f'input[type=radio][value="{answer}"]').check()
            page.get_by_role('button', name='Chấm bài').click()
            expect(page.get_by_role('heading', name='Kết quả: 6/6')).to_be_visible()
            page.get_by_role('button', name='Làm lại').click()
            expect(page.get_by_role('button', name='Chấm bài')).to_be_disabled()
            # Backup viewer: validated V1/V2/V3 imports are memory-only.
            page.get_by_role('navigation').get_by_role('link', name='Cá nhân', exact=True).click()
            field = page.get_by_label('Chọn tệp JSON')
            catalog = json.loads((ROOT / 'content/foundation.json').read_text())
            word = catalog['lessons'][0]['words'][0]
            wid = word['id']
            common = {'seen':[wid], 'cards':{wid:{'stage':3,'due':123}},
                      'attempts':[], 'pinyin':True, 'minutes':15}
            def select(payload):
                field.set_input_files({'name':'synthetic.json','mimeType':'application/json',
                                       'buffer':json.dumps(payload).encode('utf-8')})
            for schema in (1,2):
                select({'app':'phanvanthang','state':{**common,'schema':schema,
                       'completed':False if schema==1 else []}})
                expect(page.get_by_text('Bản sao hợp lệ. Chỉ xem trong bộ nhớ.',exact=True)).to_be_visible()
                expect(page.get_by_text('Đã gặp 1 mẫu từ · 0 lượt ôn FSRS.',exact=True)).to_be_visible()
            # Obtain a genuine FSRS history from the already-verified V3 runtime.
            page.add_script_tag(path=str(ROOT / 'preview-v3/review-runtime.js'))
            v3 = page.evaluate("""({catalog,common,wid})=>{
                const api=globalThis.PVTReviewRuntime;
                const cat=api.readCatalog(catalog);
                const state=api.readV3Backup({app:'phanvanthang',state:{...common,schema:2,completed:[]}},cat);
                return {app:'phanvanthang',state:api.applyDueReview(cat,state,wid,3,Date.parse('2026-01-01T00:00:00Z'))};
            }""", {'catalog':catalog,'common':common,'wid':wid})
            select(v3)
            expect(page.get_by_text('Đã gặp 1 mẫu từ · 1 lượt ôn FSRS.',exact=True)).to_be_visible()
            # Strict import: preserve the last good preview on every rejected input.
            good = json.dumps(v3).encode('utf-8')
            duplicate = good.replace(b'"schema": 3', b'"schema": 3, "\\u0073chema": 3', 1)
            assert duplicate != good
            extra_state = json.loads(good)
            extra_state['state']['unknown'] = 42
            extra_card = json.loads(good)
            extra_card['state']['cards'][wid]['unknown'] = 42
            extra_log = json.loads(good)
            extra_log['state']['reviewLog'][0]['unknown'] = 42
            extra_envelope = {**v3, 'unknown': 'private fixture'}
            invalid_utf8 = good[:-1] + b', "unknown": "\xff"}'
            for bad in (duplicate, json.dumps(extra_state).encode(), json.dumps(extra_card).encode(),
                        json.dumps(extra_log).encode(), json.dumps(extra_envelope).encode(), invalid_utf8):
                select(v3)
                expect(page.get_by_text('Bản sao hợp lệ. Chỉ xem trong bộ nhớ.',exact=True)).to_be_visible()
                expect(page.get_by_role('alert')).to_have_count(0)
                field.set_input_files({'name':'strict-reject.json','mimeType':'application/json','buffer':bad})
                expect(page.get_by_role('alert')).to_contain_text('Tệp không hợp lệ')
                expect(page.get_by_text('Đã gặp 1 mẫu từ · 1 lượt ôn FSRS.',exact=True)).to_be_visible()
            print('PASS',engine,'strict backup input rejects duplicate keys, invalid UTF-8 and unsupported fields; previous preview retained')
            select({'app':'phanvanthang','state':{'schema':3}})
            expect(page.get_by_role('alert')).to_contain_text('Tệp không hợp lệ')
            expect(page.get_by_text('Đã gặp 1 mẫu từ · 1 lượt ôn FSRS.',exact=True)).to_be_visible()
            # A valid V3 payload at the inclusive byte boundary is accepted;
            # the same JSON plus one whitespace byte is refused before any read.
            limit = 5*1024*1024
            assert len(good) < limit
            exact = good + b' ' * (limit-len(good))
            page.evaluate("""() => {
                const proto=File.prototype, native=proto.arrayBuffer;
                const descriptor=Object.getOwnPropertyDescriptor(proto,'arrayBuffer');
                const qa={reads:0,restore(){
                    if(descriptor)Object.defineProperty(proto,'arrayBuffer',descriptor);
                    else delete proto.arrayBuffer;
                }};
                window.__pvtBackupFileReadQA=qa;
                Object.defineProperty(proto,'arrayBuffer',{configurable:true,writable:true,
                    value:function(){
                        if(this.name==='limit-exact.json'||this.name==='too-large.json')qa.reads++;
                        return native.call(this);
                    }});
            }""")
            try:
                field.set_input_files({'name':'limit-exact.json','mimeType':'application/json',
                                       'buffer':exact})
                expect(page.get_by_text('Bản sao hợp lệ. Chỉ xem trong bộ nhớ.',exact=True)).to_be_visible()
                expect(page.get_by_role('alert')).to_have_count(0)
                expect(page.get_by_text('Đã gặp 1 mẫu từ · 1 lượt ôn FSRS.',exact=True)).to_be_visible()
                assert page.evaluate('window.__pvtBackupFileReadQA.reads') == 1
                field.set_input_files({'name':'too-large.json','mimeType':'application/json',
                                       'buffer':exact+b' '})
                expect(page.get_by_role('alert')).to_contain_text('quá 5 MiB')
                expect(page.get_by_role('alert')).to_contain_text('Chưa kiểm tra nội dung')
                expect(page.get_by_role('alert')).not_to_contain_text('Tệp không hợp lệ')
                expect(page.get_by_text('Bản sao hợp lệ. Chỉ xem trong bộ nhớ.',exact=True)).to_have_count(0)
                expect(page.get_by_text('Đã gặp 1 mẫu từ · 1 lượt ôn FSRS.',exact=True)).to_be_visible()
                expect(field).to_be_enabled()
                assert page.evaluate('window.__pvtBackupFileReadQA.reads') == 1
                # A subsequent valid file clears the size error normally.
                select(v3)
                expect(page.get_by_text('Bản sao hợp lệ. Chỉ xem trong bộ nhớ.',exact=True)).to_be_visible()
                expect(page.get_by_role('alert')).to_have_count(0)
            finally:
                page.evaluate("""() => {
                    window.__pvtBackupFileReadQA.restore();delete window.__pvtBackupFileReadQA;
                }""")
            print('PASS',engine,'inclusive 5 MiB V3 file, oversize no read, distinct message, retained preview and valid recovery',flush=True)
            backup_preview_cancel_contract(page,field,{'app':'phanvanthang','state':{**common,'schema':2,'completed':[]}},v3)
            page.get_by_role('link',name='Xem lịch ôn',exact=True).click()
            expect(page.get_by_text('Thẻ FSRS: 1 · Thẻ cũ: 0 · Lượt ôn: 1',exact=True)).to_be_visible()
            page.get_by_role('navigation').get_by_role('link',name='Hôm nay',exact=True).click()
            expect(page.get_by_role('heading',name='Bản sao đang xem')).to_be_visible()
            page.get_by_role('navigation').get_by_role('link',name='Cá nhân',exact=True).click()
            page.get_by_role('button',name='Xóa bản xem').click()
            expect(page.get_by_role('link',name='Xem lịch ôn',exact=True)).to_have_count(0)
            select(v3)
            expect(page.get_by_text('Đã gặp 1 mẫu từ · 1 lượt ôn FSRS.',exact=True)).to_be_visible()
            page.reload()
            expect(page.get_by_role('link',name='Xem lịch ôn',exact=True)).to_have_count(0)
            print('PASS',engine,'V1/V2/V3 backup viewer, invalid/oversize rejection, route state, clear and reload')
            page.goto(base+'#/lesson/unknown')
            expect(page.get_by_role('heading', name='Không tìm thấy trang')).to_be_visible()
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), 'Mobile overflow'
            assert not errors, errors
            assert all(u.startswith(base) for u in requests), requests
            print('PASS',engine,'five routes, catalog, Pinyin, core quiz, reset, deep link, invalid route, local requests, storage isolation')
            browser.close()
finally:
    server.shutdown()
    server.server_close()
