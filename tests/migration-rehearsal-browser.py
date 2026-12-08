"""Synthetic V1/V2/V3 import -> explicit checkpoint -> reload; not activation."""
import argparse
import copy
import hashlib
import json
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from tempfile import TemporaryDirectory
from threading import Thread
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
CAT = json.loads((ROOT / 'content/foundation.json').read_text(encoding='utf-8'))
OLD = json.loads((ROOT / 'tests/fixtures/foundation-dev19.2.json').read_text(encoding='utf-8'))
DB = 'pvt-study-preview-v3'
LEGACY = ['pvt-learning-alpha-v1', 'pvt-learning-v1', 'pvt-learning-v2', 'pvt-learning-v3']
NOW = 1767225600000
GUARD = """({db,legacy})=>{
    const native = indexedDB.open.bind(indexedDB);
    window.qaNativeOpen = native;
    window.qaDbCalls = [];
    indexedDB.open = function(name,...args){
        qaDbCalls.push(name);
        if(legacy.includes(name))throw Error('Legacy DB access forbidden');
        if(name!==db)throw Error('Unexpected database: '+name);
        return native(name,...args);
    };
    indexedDB.deleteDatabase = function(name){qaDbCalls.push('delete:'+name);throw Error('Database deletion forbidden')};
}"""
RAW = """({name,write,value})=>new Promise((resolve,reject)=>{
    const request=qaNativeOpen(name);
    request.onupgradeneeded=()=>request.result.createObjectStore('data');
    request.onerror=()=>reject(request.error);
    request.onsuccess=()=>{
        const db=request.result, tx=db.transaction('data',write?'readwrite':'readonly');
        const table=tx.objectStore('data'), result=write?table.put(value,'state'):table.get('state');
        tx.oncomplete=()=>{db.close();resolve(write?value:result.result)};
        tx.onabort=()=>{db.close();reject(tx.error)};
    };
})"""


def envelope(state):
    return {'app': 'phanvanthang', 'state': state}


def fixtures(page, schema):
    first = CAT['lessons'][0]
    lessons = [first] if schema == 1 else OLD['lessons']
    seen = [w['id'] for lesson in lessons for w in lesson['words']]
    cards = {seen[0]: {'stage': 2, 'due': NOW}, seen[-1]: {'stage': 4, 'due': NOW + 86400000}}
    attempts = [{'lessonId': lesson['id'], 'time': NOW, 'score': 5, 'total': 6,
                 'mistakes': [lesson['questions'][0]['id']]} for lesson in lessons]
    state = {'schema': 2, 'seen': seen, 'cards': cards, 'completed': [l['id'] for l in lessons],
             'attempts': attempts, 'pinyin': False, 'minutes': 20}
    if schema == 1:
        source = envelope({**state, 'schema': 1, 'completed': True,
                           'attempts': [{'time': NOW, 'score': 5}]})
        source['exportedAt'] = '2026-01-01T00:00:00.000Z'
        state = {**state, 'attempts': [{'lessonId': first['id'], 'time': NOW, 'score': 5, 'total': 6}]}
    else:
        source = envelope(state)
    expected = {**state, 'schema': 3, 'cards': {k: {**v, 'engine': 'legacy-v2'} for k, v in cards.items()},
                'reviewLog': []}
    if schema == 3:
        expected = page.evaluate("""({cat,source,id,now})=>{
            const api=PVTReviewRuntime, catalog=api.readCatalog(cat);
            const initial=api.readV3Backup(source,catalog);
            return api.applyDueReview(catalog,initial,id,3,now);
        }""", {'cat': OLD, 'source': source, 'id': seen[0], 'now': NOW})
        assert len(expected['reviewLog']) == 1
        assert expected['cards'][seen[0]]['engine'] == 'fsrs-6'
        assert expected['cards'][seen[-1]]['engine'] == 'legacy-v2'
        source = envelope(expected)
    return copy.deepcopy(source), copy.deepcopy(expected)


def raw(page, name, value=None, write=False):
    return page.evaluate(RAW, {'name': name, 'value': value, 'write': write})


def import_source(page, path):
    page.get_by_label('Ch\u1ecdn t\u1ec7p JSON').set_input_files(str(path))
    expect(page.get_by_text('B\u1ea3n sao h\u1ee3p l\u1ec7. Ch\u1ec9 xem trong b\u1ed9 nh\u1edb.', exact=True)).to_be_visible()
    page.get_by_role('link', name='M\u1edf phi\u00ean h\u1ecdc th\u1eed', exact=True).click()
    page.get_by_role('button', name='H\u1ecdc th\u1eed t\u1eeb b\u1ea3n sao', exact=True).click()
    expect(page.get_by_test_id('study-summary')).to_be_visible()


def export_state(page):
    with page.expect_download() as pending:
        page.get_by_role('button', name='T\u1ea3i JSON phi\u00ean h\u1ecdc').click()
    return json.loads(Path(pending.value.path()).read_text(encoding='utf-8'))


def contract(browser, base, schema):
    # Always a disposable, non-persistent browser context and a synthetic file.
    ctx = browser.new_context(viewport={'width': 375, 'height': 812}, accept_downloads=True)
    ctx.add_init_script('(' + GUARD + ')(' + json.dumps({'db': DB, 'legacy': LEGACY}) + ')')
    errors, requests = [], []
    ctx.on('request', lambda req: requests.append(req.url))
    def allowed(url):
        return url.startswith(base) or url.startswith('blob:' + base)

    ctx.route('**/*', lambda route: route.continue_() if allowed(route.request.url) else route.abort())

    def open_page():
        page = ctx.new_page()
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.goto(base + '#/profile')
        expect(page.get_by_label('Ch\u1ecdn t\u1ec7p JSON')).to_be_visible()
        return page

    def check_guard(page):
        assert all(name == DB for name in page.evaluate('qaDbCalls'))

    try:
        with TemporaryDirectory(prefix='pvt-synthetic-migration-') as temp:
            a = open_page()
            source, expected = fixtures(a, schema)
            path = Path(temp) / 'synthetic-source.json'
            original = json.dumps(source, ensure_ascii=False, indent=2).encode('utf-8')
            path.write_bytes(original)
            digest = hashlib.sha256(original).hexdigest()
            sentinels = {name: {'synthetic': name, 'source': source} for name in LEGACY}
            for name, value in sentinels.items():
                raw(a, name, value, True)
                a.evaluate('([key,value])=>localStorage.setItem(key,value)', [name, json.dumps(value)])
            import_source(a, path)
            assert export_state(a) == envelope(expected)
            assert a.evaluate('qaDbCalls') == [], 'Import/export opened a database before consent'
            expect(a.get_by_label('T\u1ef1 \u0111\u1ed9ng l\u01b0u trong phi\u00ean n\u00e0y')).not_to_be_checked()
            a.get_by_role('button', name='L\u01b0u ti\u1ebfn \u0111\u1ed9 tr\u00ean thi\u1ebft b\u1ecb', exact=True).click()
            expect(a.get_by_text('\u0110\u00e3 l\u01b0u ti\u1ebfn \u0111\u1ed9 tr\u00ean thi\u1ebft b\u1ecb.', exact=True)).to_be_visible()
            saved = raw(a, DB)
            assert saved == {'format': 'pvt-review-v3', 'revision': 1, 'state': expected}
            check_guard(a)
            a.reload()
            a.get_by_role('button', name='M\u1edf ti\u1ebfn \u0111\u1ed9 \u0111\u00e3 l\u01b0u', exact=True).click()
            expect(a.get_by_test_id('study-summary')).to_be_visible()
            assert export_state(a) == envelope(expected), 'State changed across checkpoint reload'
            check_guard(a)
            # An imported, unbound second session cannot overwrite the saved destination.
            b = open_page()
            import_source(b, path)
            b.get_by_role('button', name='C\u00e0i \u0111\u1eb7t', exact=True).click()
            b.get_by_label('Ph\u00fat m\u1ed7i bu\u1ed5i').select_option('30')
            b.get_by_role('button', name='L\u01b0u ti\u1ebfn \u0111\u1ed9 tr\u00ean thi\u1ebft b\u1ecb', exact=True).click()
            expect(b.get_by_role('alert')).to_contain_text('Xung \u0111\u1ed9t ti\u1ebfn \u0111\u1ed9')
            assert raw(b, DB) == saved
            assert export_state(b) == envelope({**expected, 'minutes': 30}), 'Unsaved imported state was lost'
            check_guard(b)
            for name, value in sentinels.items():
                assert raw(b, name) == value, 'Legacy synthetic store changed'
                assert json.loads(b.evaluate('key=>localStorage.getItem(key)', name)) == value
            assert path.read_bytes() == original and hashlib.sha256(path.read_bytes()).hexdigest() == digest
            assert not errors, errors
            assert all(allowed(url) for url in requests), requests
    finally:
        ctx.close()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--engine', choices=('chromium', 'webkit'))
    parser.add_argument('--chromium-executable')
    args = parser.parse_args()
    assert not args.chromium_executable or args.engine == 'chromium'
    server = ThreadingHTTPServer(('127.0.0.1', 0), partial(SimpleHTTPRequestHandler, directory=ROOT / 'architecture-preview/dist'))
    Thread(target=server.serve_forever, daemon=True).start()
    base = f'http://127.0.0.1:{server.server_port}/'
    try:
        with sync_playwright() as p:
            for engine in ((args.engine,) if args.engine else ('chromium', 'webkit')):
                launch = {'executable_path': args.chromium_executable} if args.chromium_executable else {}
                browser = getattr(p, engine).launch(**launch)
                try:
                    for schema in (1, 2, 3):
                        contract(browser, base, schema)
                        print('PASS', engine, 'synthetic V' + str(schema), 'import, explicit checkpoint, reload parity, CAS refusal, source and legacy preservation', flush=True)
                finally:
                    browser.close()
    finally:
        server.shutdown()
        server.server_close()


if __name__ == '__main__':
    main()
