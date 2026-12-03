"""Browser regression: full HTTP mode for CI; memory mode for restricted sandboxes."""
import argparse
import json
import shutil
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from tempfile import TemporaryDirectory
from threading import Thread

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
LESSON_COUNT = len(json.loads((ROOT / 'content/foundation.json').read_text(encoding='utf-8'))['lessons'])


def run(page, context, url):
    errors = []
    page.on('pageerror', lambda err: errors.append(str(err)))
    if url:
        page.goto(url, wait_until='domcontentloaded')
    else:
        page.set_content((ROOT / 'index.html').read_text(encoding='utf-8'), wait_until='domcontentloaded')

    expect(page.locator('main h1')).to_contain_text('Xin chào')
    expect(page.locator('#daily-plan')).to_contain_text('Kế hoạch ước tính')
    expect(page.locator('main')).to_contain_text('6 mẫu từ mới đề xuất')
    print('PASS home and new learner plan')
    page.locator('#nav a[href="#/path"]').click()
    expect(page.locator('.lesson-card').filter(has_text='Xưng hô và giới thiệu tên')).to_contain_text('Chưa mở khóa')
    page.evaluate("location.hash='/lesson/foundation-02'")
    expect(page.locator('main h1')).to_contain_text('Bài chưa mở khóa')
    page.locator('#nav a[href="#/home"]').click()
    print('PASS locked lesson and direct URL guard')
    page.locator('main a[href="#/lesson/foundation-01"]').last.click()
    expect(page.locator('main h1')).to_contain_text('Chào hỏi đầu tiên')
    print('PASS lesson route')
    page.locator('[data-action=start-learn]').click()
    for _ in range(6):
        page.locator('[data-action=next-word]').click()
    expect(page.locator('main h1')).to_contain_text('Câu 1 / 6')
    print('PASS six cards')
    for correct in [1, 0, 2, 0, 1, 2]:
        page.locator(f'[data-action=answer][data-index="{correct}"]').click()
        expect(page.locator('.feedback')).to_contain_text('Chính xác')
        page.locator('[data-action=next-question]').click()
    expect(page.locator('.score')).to_have_text('6/6')
    print('PASS quiz score')
    page.locator('main a[href="#/home"]').click()
    expect(page.locator('.stats')).to_contain_text(f'1/{LESSON_COUNT}')
    expect(page.locator('main')).to_contain_text('6 mẫu từ mới đề xuất')
    print('PASS progress displayed and plan updated')
    page.locator('#nav a[href="#/review"]').click()
    page.locator('[data-action=free-review]').click()
    expect(page.locator('main h1')).to_contain_text('Thẻ 1/6')
    page.locator('[data-action=reveal]').click()
    expect(page.locator('.meaning')).to_have_text('Xin chào')
    page.locator('[data-action=review-good]').click()
    expect(page.locator('main h1')).to_contain_text('Thẻ 2/6')
    print('PASS free review')
    page.locator('#nav a[href="#/profile"]').click()
    page.locator('#minutes').select_option('30')
    page.locator('#nav a[href="#/home"]').click()
    expect(page.locator('main')).to_contain_text('Mục tiêu 30 phút')
    print('PASS study preference')
    page.locator('#nav a[href="#/path"]').click()
    expect(page.locator('.lesson-card').filter(has_text='Xưng hô và giới thiệu tên')).to_contain_text('Sẵn sàng')
    page.locator('main a[href="#/lesson/foundation-02"]').click()
    expect(page.locator('main h1')).to_contain_text('Xưng hô và giới thiệu tên')
    page.locator('[data-action=start-learn]').click()
    for _ in range(6): page.locator('[data-action=next-word]').click()
    for choice in [0, 0, 2, 0, 1, 2]:
        page.locator(f'[data-action=answer][data-index="{choice}"]').click()
        page.locator('[data-action=next-question]').click()
    expect(page.locator('.score')).to_have_text('5/6')
    page.locator('main a[href="#/home"]').click()
    expect(page.locator('.stats')).to_contain_text(f'2/{LESSON_COUNT}')
    print('PASS second lesson unlock, learn, grade and progress')
    page.locator('#nav a[href="#/exam"]').click()
    page.locator('main a[href="#/mistakes"]').click()
    expect(page.locator('main')).to_contain_text('Chữ nào chỉ người đang nói?')
    expect(page.locator('main')).to_contain_text('我 là tôi.')
    print('PASS mistake notebook')

    # The formative practice flow must not alter completed lessons or assessment history.
    catalog = json.loads((ROOT / 'content/foundation.json').read_text(encoding='utf-8'))
    words = catalog['lessons'][1]['words']
    page.locator('#nav a[href="#/exam"]').click()
    history = page.locator('main .card').filter(has=page.get_by_role('heading',name='L\u1ecbch s\u1eed ki\u1ec3m tra',exact=True))
    expect(history).to_be_visible()
    original_history = history.inner_text()
    page.locator('main a[href="#/practice"]').click()
    page.locator('[data-action=practice-start][data-lesson=foundation-02]').click()
    expect(page.locator('main h1')).to_have_text('Gh\u00e9p t\u1eeb v\u1edbi ngh\u0129a')
    page.locator('[data-action=practice-check]').click()
    expect(page.locator('#notice')).to_be_visible()
    for i in range(page.locator('.practice-match').count()):
        hanzi = page.locator(f'label[for=practice-match-{i}]').inner_text().strip()
        meaning = next(w['meaning'] for w in words if w['hanzi'] == hanzi)
        page.locator(f'#practice-match-{i}').select_option(label=meaning)
    page.locator('[data-action=practice-check]').click()
    expect(page.locator('.feedback')).to_contain_text('Ch\u00ednh x\u00e1c')
    page.locator('[data-action=practice-next]').click()
    print('PASS matching and invalid answer guard')
    expect(page.locator('main h1')).to_have_text('Nh\u1eadn di\u1ec7n Pinyin')
    hanzi = page.locator('main h2[lang=zh-CN]').inner_text()
    pinyin = next(w['pinyin'] for w in words if w['hanzi'] == hanzi)
    page.locator('[data-action=practice-choice]').and_(page.get_by_role('button',name=pinyin,exact=True)).click()
    expect(page.locator('.feedback')).to_contain_text('Ch\u00ednh x\u00e1c')
    page.locator('[data-action=practice-next]').click()
    print('PASS pinyin choice')
    expect(page.locator('main h1')).to_have_text('Nh\u1eadp ch\u1eef H\u00e1n')
    page.locator('#practice-type').fill('not-hanzi')
    page.locator('[data-action=practice-check]').click()
    expect(page.locator('.feedback')).to_contain_text('Ch\u01b0a \u0111\u00fang')
    page.locator('[data-action=practice-next]').click()
    print('PASS typed wrong answer feedback')
    expect(page.locator('main h1')).to_have_text('S\u1eafp x\u1ebfp c\u00e2u')
    tokens = catalog['lessons'][1]['practiceSentences'][0]['tokens']
    page.locator('[data-action=practice-token]').and_(page.get_by_role('button',name=tokens[0],exact=True)).click()
    page.locator('[data-action=practice-undo]').click()
    for token in tokens: page.locator('[data-action=practice-token]').and_(page.get_by_role('button',name=token,exact=True)).click()
    page.locator('[data-action=practice-check]').click()
    expect(page.locator('.feedback')).to_contain_text('Ch\u00ednh x\u00e1c')
    page.locator('[data-action=practice-next]').click()
    print('PASS sentence ordering and undo')
    expect(page.locator('main h1')).to_contain_text('(TTS)')
    expect(page.locator('[data-action=practice-choice]').first).to_be_disabled()
    # Mock missing local voice; no claim of actual audio validation.
    page.evaluate("Object.defineProperty(speechSynthesis,'getVoices',{configurable:true,value:()=>[]})")
    page.locator('[data-action=practice-audio]').click()
    expect(page.locator('main .alert')).to_contain_text('Kh\u00f4ng ph\u00e1t')
    page.locator('[data-action=practice-skip]').click()
    expect(page.locator('#practice-score')).to_have_text('3/4')
    expect(page.locator('main')).to_contain_text('1 b\u1ecf qua')
    print('PASS missing TTS skipped without score penalty')
    page.locator('[data-action=practice-restart]').click()
    page.locator('[data-action=practice-start][data-lesson=foundation-02]').click()
    for _ in range(4): page.locator('[data-action=practice-skip]').click()
    # Mock onend and verify actual target is not the ambiguous homophone pair.
    page.evaluate("""() => {
      Object.defineProperty(speechSynthesis,'getVoices',{configurable:true,value:()=>[{localService:true,lang:'zh-CN'}]});
      window.SpeechSynthesisUtterance=function(text){this.text=text;};
      Object.defineProperty(speechSynthesis,'speak',{configurable:true,value:u=>{window.__spoken=u.text;u.onend();}});
      Object.defineProperty(speechSynthesis,'cancel',{configurable:true,value:()=>{}});
    }""")
    page.locator('[data-action=practice-audio]').click()
    spoken = page.evaluate('window.__spoken')
    target = next(w for w in words if w['hanzi']==spoken)
    assert len([w for w in words if w['pinyin']==target['pinyin']]) == 1
    page.locator('[data-action=practice-choice]').and_(page.get_by_role('button',name=target['meaning'],exact=True)).click()
    expect(page.locator('.feedback')).to_contain_text('Ch\u00ednh x\u00e1c')
    page.locator('[data-action=practice-next]').click()
    expect(page.locator('#practice-score')).to_have_text('1/1')
    print('PASS mocked TTS playback gate and correct answer')
    page.locator('main a[href="#/exam"]').click()
    expect(history).to_have_text(original_history, use_inner_text=True)
    page.locator('main a[href="#/mistakes"]').click()
    expect(page.locator('main')).to_contain_text('Ch\u1eef n\u00e0o ch\u1ec9 ng\u01b0\u1eddi \u0111ang n\u00f3i?')
    page.locator('#nav a[href="#/home"]').click()
    expect(page.locator('.stats')).to_contain_text(f'2/{LESSON_COUNT}')
    print('PASS formative exercises leave existing progress and mistake notebook unchanged')

    if url:
        # Wait for the serialized save to finish, rather than using a sleep.
        page.wait_for_function("""async () => {
          const db = await new Promise((resolve, reject) => {
            const r = indexedDB.open('pvt-learning-v2', 1);
            r.onsuccess = () => resolve(r.result); r.onerror = () => reject(r.error);
          });
          try {
            const s = await new Promise((resolve, reject) => {
              const r = db.transaction('data').objectStore('data').get('state');
              r.onsuccess = () => resolve(r.result); r.onerror = () => reject(r.error);
            });
            return !!s && s.completed.length === 2 && s.minutes === 30;
          } finally { db.close(); }
        }""")
        page.reload(wait_until='domcontentloaded')
        expect(page.locator('.stats')).to_contain_text(f'2/{LESSON_COUNT}')
        expect(page.locator('main')).to_contain_text('Mục tiêu 30 phút')
        print('PASS IndexedDB reload')
        page.wait_for_function('!!navigator.serviceWorker.controller', timeout=20000)
        context.set_offline(True)
        try:
            page.reload(wait_until='domcontentloaded')
            expect(page.locator('.stats')).to_contain_text(f'2/{LESSON_COUNT}')
        finally:
            context.set_offline(False)
        print('PASS offline navigation and progress')
        page.locator('#nav a[href="#/profile"]').click()
        with page.expect_download() as download:
            page.locator('[data-action=backup]').click()
        backup = Path(download.value.path()).read_bytes()
        data = json.loads(backup)
        assert data['app'] == 'phanvanthang' and len(data['state']['completed']) == 2
        page.once('dialog', lambda d: d.accept())
        page.locator('[data-action=reset]').click()
        page.once('dialog', lambda d: d.accept())
        page.locator('#import-file').set_input_files({'name':'backup.json','mimeType':'application/json','buffer':backup})
        expect(page.locator('#notice')).to_contain_text('Đã khôi phục và lưu')
        page.locator('#nav a[href="#/home"]').click()
        expect(page.locator('.stats')).to_contain_text(f'2/{LESSON_COUNT}')
        print('PASS backup and restore')

    page.locator('#nav a[href="#/profile"]').click()
    page.once('dialog', lambda d: d.accept())
    page.locator('[data-action=reset]').click()
    page.locator('#nav a[href="#/home"]').click()
    expect(page.locator('.stats')).to_contain_text(f'0/{LESSON_COUNT}')
    print('PASS reset')
    assert not errors, errors
    print('No uncaught JavaScript errors')


def check_legacy_migration(browser, url):
    context = browser.new_context()
    try:
        page = context.new_page()
        page.goto(url + 'migration-fixture.html')
        page.evaluate("""async () => {
          const old = {schema:1,completed:true,seen:['f01-nihao','f01-xiexie','f01-bukeqi','f01-duibuqi','f01-meiguanxi','f01-zaijian'],cards:{'f01-nihao':{stage:2,due:1000}},attempts:[{time:123,score:5}],pinyin:false,minutes:20};
          const db = await new Promise((resolve,reject)=>{const r=indexedDB.open('pvt-learning-alpha-v1',1);r.onupgradeneeded=()=>r.result.createObjectStore('data');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});
          await new Promise((resolve,reject)=>{const tx=db.transaction('data','readwrite');tx.objectStore('data').put(old,'state');tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});db.close();
        }""")
        page.goto(url, wait_until='domcontentloaded')
        expect(page.locator('.stats')).to_contain_text(f'1/{LESSON_COUNT}')
        expect(page.locator('main')).to_contain_text('Mục tiêu 20 phút')
        page.locator('#nav a[href="#/profile"]').click()
        page.locator('#minutes').select_option('25')
        page.wait_for_function("""async () => {
          const db=await new Promise((resolve,reject)=>{const r=indexedDB.open('pvt-learning-v2',1);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});
          try {const state=await new Promise((resolve,reject)=>{const r=db.transaction('data').objectStore('data').get('state');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});return state?.schema===2&&state.minutes===25;}finally{db.close();}
        }""")
        original = page.evaluate("""async () => {
          const db=await new Promise((resolve,reject)=>{const r=indexedDB.open('pvt-learning-alpha-v1',1);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});
          try{return await new Promise((resolve,reject)=>{const r=db.transaction('data').objectStore('data').get('state');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});}finally{db.close();}
        }""")
        assert original['schema'] == 1 and original['minutes'] == 20 and original['completed'] is True
        page.reload(wait_until='domcontentloaded')
        expect(page.locator('#minutes')).to_have_value('25')
        print('PASS real IndexedDB migration and legacy preservation')
    finally:
        context.close()


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--memory-only', action='store_true')
    parser.add_argument('--browser-path')
    args = parser.parse_args()
    with TemporaryDirectory() as tmp:
        server = None
        url = None
        if not args.memory_only:
            dest = Path(tmp) / 'phanvanthang'
            dest.mkdir()
            (dest / 'migration-fixture.html').write_text('<!doctype html><title>Migration fixture</title>', encoding='utf-8')
            for name in ['index.html', 'sw.js', 'manifest.webmanifest']:
                shutil.copy2(ROOT / name, dest / name)
            shutil.copytree(ROOT / 'assets', dest / 'assets')
            server = ThreadingHTTPServer(('127.0.0.1', 0), partial(SimpleHTTPRequestHandler, directory=tmp))
            Thread(target=server.serve_forever, daemon=True).start()
            url = f'http://127.0.0.1:{server.server_port}/phanvanthang/'
        try:
            with sync_playwright() as p:
                browser = p.chromium.launch(executable_path=args.browser_path, headless=True)
                try:
                    context = browser.new_context(viewport={'width':375,'height':812}, is_mobile=True, has_touch=True, accept_downloads=True)
                    run(context.new_page(), context, url)
                    if url:
                        check_legacy_migration(browser, url)
                finally:
                    browser.close()
        finally:
            if server:
                server.shutdown()
                server.server_close()


if __name__ == '__main__':
    main()
