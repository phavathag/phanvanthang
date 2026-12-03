"""Real local Hanzi Writer gestures, source parity and offline first use."""
import argparse
import hashlib
import json
from functools import partial
from http.server import ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright, expect
from preview_http import PreviewHandler, stop_origin

ROOT=Path(__file__).resolve().parents[1]
ARCH=ROOT/'architecture-preview'
CAT=json.loads((ROOT/'content/foundation.json').read_text(encoding='utf-8'))
WORDS=[w for lesson in CAT['lessons'] for w in lesson['words']]
CHARS=set(''.join(w['hanzi'] for w in WORDS))
DATA=ARCH/'hanzi/node_modules/hanzi-writer-data'
parser=argparse.ArgumentParser()
group=parser.add_mutually_exclusive_group(required=True)
group.add_argument('--normal',action='store_true')
group.add_argument('--pwa',action='store_true')
args=parser.parse_args()
DIST=ARCH/('dist-pwa' if args.pwa else 'dist')
INDEX_BYTES=(DIST/'hanzi/index.json').read_bytes()
INDEX=json.loads(INDEX_BYTES)
INDEX_HASH=hashlib.sha256(INDEX_BYTES).hexdigest()
script=(DIST/'hanzi/practice.js').read_text(encoding='utf-8')
assert "EXPECTED_INDEX_SHA256='"+INDEX_HASH+"'" in script
assert '__PVT_HANZI_INDEX_SHA256__' not in script
assert INDEX['format']=='pvt-hanzi-v1' and INDEX['library']=='3.7.3' and INDEX['data']=='2.0.1'
assert {r['character'] for r in INDEX['characters']}==CHARS
for r in INDEX['characters']:
    raw=(DIST/'hanzi'/(r['code']+'.json')).read_bytes()
    assert raw==(DATA/(r['character']+'.json')).read_bytes()
    assert len(raw)==r['bytes'] and hashlib.sha256(raw).hexdigest()==r['sha256']
    assert len(json.loads(raw)['strokes'])==r['strokes']
assert (DIST/'hanzi/ARPHICPL.TXT').read_bytes()==(DATA/'ARPHICPL.TXT').read_bytes()
assert (DIST/'hanzi/hanzi-writer.min.js').read_bytes()==(ARCH/'hanzi/node_modules/hanzi-writer/dist/hanzi-writer.min.js').read_bytes()
lib=ARCH/'hanzi/node_modules/hanzi-writer'
mit=next(lib/name for name in ('LICENSE','LICENSE.md','LICENSE.txt') if (lib/name).is_file())
assert (DIST/'hanzi/MIT.txt').read_bytes()==mit.read_bytes()
print('PASS Hanzi exact local assets and upstream licenses',len(CHARS),'glyphs',flush=True)

def frame(page,character):
    selector='iframe[title="Khung luyện viết chữ '+character+'"]'
    expect(page.locator(selector)).to_have_count(1)
    content=page.frame_locator(selector)
    expect(content.locator('#status')).to_contain_text('Sẵn sàng luyện',timeout=20000)
    return content

def trace(page,content,character):
    row=next(r for r in INDEX['characters'] if r['character']==character)
    svg=content.locator('#writing-target svg')
    expect(svg).to_be_visible()
    n=row['strokes']
    content.get_by_role('button',name='Xem thứ tự nét').click()
    expect(content.locator('#status')).to_have_text(f'Đã xem xong thứ tự {n} nét.',timeout=30000)
    content.get_by_role('button',name='Luyện theo nét').click()
    expect(content.get_by_role('button',name='Luyện theo nét')).to_be_enabled()
    expect(content.locator('#status')).to_contain_text(f'Đã đúng 0/{n} nét')
    svg.scroll_into_view_if_needed()
    # Real pointer gestures, never directly invoke grading callbacks.
    box=svg.bounding_box()
    page.mouse.move(box['x']+4,box['y']+4)
    page.mouse.down()
    page.mouse.move(box['x']+35,box['y']+4,steps=8)
    page.mouse.up()
    expect(content.locator('#status')).to_contain_text('Số lần sai: 1',timeout=10000)
    medians=json.loads((DIST/'hanzi'/(row['code']+'.json')).read_text(encoding='utf-8'))['medians']
    paths=svg.evaluate("""(svg,medians)=>{
      const g=document.createElementNS('http://www.w3.org/2000/svg','g');
      g.setAttribute('transform',HanziWriter.getScalingTransform(Number(svg.getAttribute('width')),Number(svg.getAttribute('height')),12).transform);
      svg.appendChild(g);
      const matrix=g.getScreenCTM(),rect=svg.getBoundingClientRect();
      const paths=medians.map(m=>m.map(([x,y])=>{
        const p=new DOMPoint(x,y).matrixTransform(matrix);
        return [p.x-rect.left,p.y-rect.top];
      }));
      g.remove();return paths;
    }""",medians)
    for i,path in enumerate(paths):
        box=svg.bounding_box()
        page.mouse.move(box['x']+path[0][0],box['y']+path[0][1])
        page.mouse.down()
        for x,y in path[1:]:
            page.mouse.move(box['x']+x,box['y']+y,steps=5)
        page.mouse.up()
        if i+1<n:
            expect(content.locator('#status')).to_contain_text(f'Đã đúng {i+1}/{n} nét',timeout=10000)
    expect(content.locator('#status')).to_have_text(f'Hoàn thành {n}/{n} nét · Số lần sai: 1',timeout=10000)
    content.get_by_role('button',name='Hiện chữ mẫu').click()
    expect(content.locator('#status')).to_have_text('Đang hiện chữ mẫu.')

def all_glyphs(page,base):
    seen=set()
    for word in WORDS:
        page.goto(base+'#/writing/'+word['id'])
        for character in dict.fromkeys(word['hanzi']):
            page.get_by_role('button',name='Chọn chữ '+character,exact=True).click()
            content=frame(page,character)
            row=next(r for r in INDEX['characters'] if r['character']==character)
            expect(content.locator('#character')).to_have_text(character)
            expect(content.locator('#count')).to_have_text(str(row['strokes'])+' nét')
            expect(content.locator('#writing-target svg')).to_be_visible()
            expect(content.get_by_role('button',name='Luyện theo nét')).to_be_enabled()
            seen.add(character)
    assert seen==CHARS
    print('PASS all',len(seen),'Hanzi glyphs render from verified local data',flush=True)


def corrupt_contract(page,base):
    page.goto(base+'#/writing/f01-nihao')
    frame(page,'你')
    selector='iframe[title="Khung luyện viết chữ 你"]'
    pattern_index='**/hanzi/index.json'
    pattern_glyph='**/hanzi/4f60.json'
    # Valid JSON, exact same size, different bytes: shape checking alone
    # would allow this index. Its expected digest is embedded at build time.
    changed_index=INDEX_BYTES[:-1]+b' '
    assert changed_index!=INDEX_BYTES and json.loads(changed_index)==INDEX
    original=(DIST/'hanzi/4f60.json').read_bytes()
    changed_glyph=original.replace(b'0',b'1',1)
    assert changed_glyph!=original and len(changed_glyph)==len(original)
    json.loads(changed_glyph)
    def reject(pattern,body=None,code=200):
        def handler(route):
            route.fulfill(status=code,content_type='application/json',body=body or b'')
        page.route(pattern,handler)
        try:
            page.get_by_role('button',name='Nạp lại khung luyện',exact=True).click()
            content=page.frame_locator(selector)
            expect(content.get_by_role('alert')).to_contain_text('Không có dữ liệu nét viết hợp lệ',timeout=15000)
            expect(content.locator('#writing-target svg')).to_have_count(0)
            expect(content.get_by_role('button',name='Luyện theo nét')).to_be_disabled()
        finally:
            page.unroute(pattern,handler)
        page.get_by_role('button',name='Nạp lại khung luyện',exact=True).click()
        frame(page,'你')
    reject(pattern_index,changed_index)
    reject(pattern_glyph,changed_glyph)
    reject(pattern_glyph,original+b' ')
    reject(pattern_glyph,code=404)
    print('PASS corrupt index, same-size modified glyph, wrong size, missing glyph, explicit reload recovery',flush=True)


def contract(browser,engine):
    server=ThreadingHTTPServer(('127.0.0.1',0),partial(PreviewHandler,directory=ROOT))
    Thread(target=server.serve_forever,daemon=True).start()
    base=f'http://127.0.0.1:{server.server_port}/architecture-preview/{DIST.name}/'
    context=browser.new_context(viewport={'width':375,'height':812})
    context.add_init_script("""for(const name of ['indexedDB','localStorage','sessionStorage']){
        Object.defineProperty(window,name,{get(){throw Error(name+' forbidden')}});
    }""")
    stopped=False
    try:
        page=context.new_page()
        errors=[];requests=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('request',lambda r:requests.append(r.url))
        page.goto(base+'#/lesson/foundation-01')
        expect(page.get_by_role('link',name='Luyện viết 你好',exact=True)).to_be_visible()
        # Page-level requests: PWA installation can prefetch assets in its SW,
        # but the learner UI must not load the practice iframe until selected.
        assert page.locator('iframe').count()==0
        if args.pwa:
            expect(page.get_by_test_id('pwa-state')).to_contain_text('Service Worker đang điều khiển',timeout=30000)
            stop_origin(server);stopped=True
        else:
            assert not any('/hanzi/' in u for u in requests)
        page.get_by_role('link',name='Luyện viết 你好',exact=True).click()
        content=frame(page,'你')
        trace(page,content,'你')
        page.get_by_role('button',name='Chọn chữ 好',exact=True).click()
        content=frame(page,'好')
        expect(content.locator('#character')).to_have_text('好')
        expect(page.locator('iframe')).to_have_count(1)
        page.get_by_role('link',name='← Về bài học',exact=True).click()
        expect(page.locator('iframe')).to_have_count(0)
        page.goto(base+'#/writing/f01-xiexie')
        expect(page.get_by_role('button',name='Chọn chữ 谢')).to_have_count(1)
        frame(page,'谢')
        all_glyphs(page,base)
        if not args.pwa:
            corrupt_contract(page,base)
        page.goto(base+'#/writing/unknown')
        expect(page.locator('iframe')).to_have_count(0)
        unknown='龘'
        assert unknown not in CHARS
        page.goto(base+'hanzi/practice.html#'+format(ord(unknown),'x'))
        expect(page.get_by_role('alert')).to_contain_text('Không có dữ liệu nét viết hợp lệ')
        assert not errors,errors
        assert all(u.startswith(base) for u in requests),requests
        print('PASS',engine,DIST.name,'on-demand Hanzi, real wrong/correct strokes, character switch, unknown rejection, local-only requests and no storage',flush=True)
    finally:
        context.close()
        if not stopped:server.shutdown();server.server_close()

with sync_playwright() as p:
    for engine in ('chromium','webkit'):
        browser=getattr(p,engine).launch()
        try:contract(browser,engine)
        finally:browser.close()
