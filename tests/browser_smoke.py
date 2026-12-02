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
    expect(page.locator('.stats')).to_contain_text('1/2')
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
    expect(page.locator('.stats')).to_contain_text('2/2')
    print('PASS second lesson unlock, learn, grade and progress')
    page.locator('#nav a[href="#/exam"]').click()
    page.locator('main a[href="#/mistakes"]').click()
    expect(page.locator('main')).to_contain_text('Chữ nào chỉ người đang nói?')
    expect(page.locator('main')).to_contain_text('我 là tôi.')
    print('PASS mistake notebook')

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
        expect(page.locator('.stats')).to_contain_text('2/2')
        expect(page.locator('main')).to_contain_text('Mục tiêu 30 phút')
        print('PASS IndexedDB reload')
        page.wait_for_function('!!navigator.serviceWorker.controller', timeout=20000)
        context.set_offline(True)
        try:
            page.reload(wait_until='domcontentloaded')
            expect(page.locator('.stats')).to_contain_text('2/2')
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
        expect(page.locator('.stats')).to_contain_text('2/2')
        print('PASS backup and restore')

    page.locator('#nav a[href="#/profile"]').click()
    page.once('dialog', lambda d: d.accept())
    page.locator('[data-action=reset]').click()
    page.locator('#nav a[href="#/home"]').click()
    expect(page.locator('.stats')).to_contain_text('0/2')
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
        expect(page.locator('.stats')).to_contain_text('1/2')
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
