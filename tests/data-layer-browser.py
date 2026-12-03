"""Compare native and Dexie/Zod V3 contracts with real IndexedDB and actual FSRS.
All data is synthetic and each backend gets a fresh browser context on localhost.
"""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from uuid import uuid4
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
RUNTIME = ROOT / 'preview-v3/review-runtime.js'
INIT = """async ({kind,name}) => {
    const api=globalThis.PVTDataQA;
    const {backend,store,name:dbName}=await api.open(kind,name);
    const id=api.catalog.lessons[0].words[0].id;
    const now=Date.parse('2026-01-01T00:00:00Z');
    const common={seen:[id],cards:{[id]:{stage:3,due:123}},attempts:[],pinyin:true,minutes:15};
    const v1={app:'phanvanthang',state:{...common,schema:1,completed:false}};
    const v2={app:'phanvanthang',state:{...common,schema:2,completed:[]}};
    globalThis.qa={api,backend,store,dbName,id,now,v1,v2,legacy:async()=>structuredClone(v2)};
}"""
RAW = """async ({name,write,value}) => new Promise((resolve,reject)=>{
    const r=indexedDB.open(name);
    r.onupgradeneeded=()=>r.result.createObjectStore('data');
    r.onerror=()=>reject(r.error);
    r.onsuccess=()=>{
        const db=r.result;
        const tx=db.transaction('data',write?'readwrite':'readonly');
        const table=tx.objectStore('data');
        const req=write?table.put(value,'state'):table.get('state');
        tx.oncomplete=()=>{db.close();resolve(write?value:req.result)};
        tx.onabort=()=>{db.close();reject(tx.error)};
    };
})"""


def init(page, base, kind, name, reload=False):
    if reload:
        page.reload()
    else:
        page.goto(base)
    page.wait_for_function('!!globalThis.PVTDataQA')
    page.add_script_tag(path=str(RUNTIME))
    page.evaluate(INIT, {'kind': kind, 'name': name})


def raw(page, name, value=None, write=False):
    return page.evaluate(RAW, {'name': name, 'write': write, 'value': value})


def contract(browser, base, kind):
    name = 'pvt-data-qa-' + str(uuid4())
    context = browser.new_context()
    try:
        a = context.new_page()
        b = context.new_page()
        init(a, base, kind, name)
        init(b, base, kind, name)
        db_name = a.evaluate('qa.dbName')
        v1 = a.evaluate('qa.v1')
        v2 = a.evaluate('qa.v2')
        # Seed legacy fixtures in this disposable origin only.
        raw(a, 'pvt-learning-v1', v1['state'], True)
        raw(a, 'pvt-learning-v2', v2['state'], True)
        assert a.evaluate("""async()=>{
            const one=await qa.store.load(async()=>qa.v1);
            const two=await qa.store.load(qa.legacy);
            qa.base=two;
            return one.revision===0 && two.revision===0 &&
                JSON.stringify(one.state)===JSON.stringify(two.state) &&
                two.state.schema===3 && two.state.reviewLog.length===0 &&
                two.state.cards[qa.id].engine==='legacy-v2' &&
                two.state.cards[qa.id].due===123 &&
                (await qa.backend.read())===undefined;
        }""")
        print('PASS', kind, 'V1/V2 migration without snapshot write', flush=True)

        b.evaluate('async()=>{qa.base=await qa.store.load(qa.legacy)}')
        # Both tabs started from revision 0; exactly one transaction may win.
        a.evaluate("""async()=>{qa.saved=await qa.store.update(qa.base,s=>({...s,minutes:20}))}""")
        assert b.evaluate("""async()=>{try{
            await qa.store.update(qa.base,s=>({...s,minutes:30}));return false
        }catch(e){return e.name==='RevisionConflict'}}""")
        assert a.evaluate('qa.saved.revision===1 && qa.saved.state.minutes===20')
        print('PASS', kind, 'two tabs reject stale revision', flush=True)

        init(b, base, kind, name, reload=True)
        assert b.evaluate("""async()=>{qa.base=await qa.store.load(qa.legacy);
            return qa.base.revision===1 && qa.base.state.minutes===20}""")
        assert b.evaluate("""async()=>{
            for(const transform of [
                s=>({...s,minutes:999}),
                s=>{s.minutes=30;throw Error('synthetic rollback')}
            ]){
                let rejected=false;
                try{await qa.store.update(qa.base,transform)}catch{rejected=true}
                const current=await qa.store.load(qa.legacy);
                if(!rejected||current.revision!==1||current.state.minutes!==20)return false;
            }
            return true;
        }""")
        print('PASS', kind, 'reload and rejected transaction rollback', flush=True)

        # The scheduler comes from the pinned, verified upstream runtime built by the V3 gate.
        assert b.evaluate("""async()=>{
            let at=qa.now;
            for(const rating of [1,2,3,4]){
                qa.base=await qa.store.update(qa.base,s=>
                    PVTReviewRuntime.applyDueReview(qa.api.catalog,s,qa.id,rating,at));
                at=qa.base.state.cards[qa.id].due;
            }
            qa.exported=JSON.parse(JSON.stringify({app:'phanvanthang',state:qa.base.state}));
            return qa.base.revision===5 && qa.base.state.cards[qa.id].reps===4 &&
                qa.base.state.reviewLog.length===4 &&
                qa.base.state.reviewLog.map(x=>x.rating).join(',')==='1,2,3,4';
        }""")
        exported = b.evaluate('qa.exported')
        assert b.evaluate("""async()=>{
            const before=qa.base;
            try{await qa.store.restore(before,{app:'phanvanthang',state:{schema:3}});return false}
            catch{const current=await qa.store.load(qa.legacy);
                return JSON.stringify(current)===JSON.stringify(before)}
        }""")
        assert b.evaluate("""async()=>{
            qa.base=await qa.store.restore(qa.base,qa.exported);
            return qa.base.revision===6 &&
                JSON.stringify(qa.base.state)===JSON.stringify(qa.exported.state)
        }""")
        print('PASS', kind, 'actual FSRS four ratings and V3 JSON restore', flush=True)

        init(b, base, kind, name, reload=True)
        assert b.evaluate("""async exported=>{
            qa.base=await qa.store.load(qa.legacy);
            return qa.base.revision===6 &&
                JSON.stringify(qa.base.state)===JSON.stringify(exported.state)
        }""", exported)
        assert raw(b, 'pvt-learning-v1') == v1['state']
        assert raw(b, 'pvt-learning-v2') == v2['state']
        print('PASS', kind, 'FSRS survives reload; V1/V2 unchanged', flush=True)

        # Two independent connections now start their writes concurrently.
        assert b.evaluate("""async ({kind,name})=>{
            const second=await qa.api.open(kind,name);
            try {
                const firstBase=await qa.store.load(qa.legacy);
                const secondBase=await second.store.load(qa.legacy);
                if(firstBase.revision!==6||secondBase.revision!==6)return false;
                const results=await Promise.allSettled([
                    qa.store.update(firstBase,s=>({...s,minutes:25})),
                    second.store.update(secondBase,s=>({...s,minutes:30}))
                ]);
                const winners=results.filter(x=>x.status==='fulfilled');
                const losers=results.filter(x=>x.status==='rejected');
                const actual=await qa.store.load(qa.legacy);
                return winners.length===1 && losers.length===1 &&
                    losers[0].reason.name==='RevisionConflict' &&
                    actual.revision===7 && [25,30].includes(actual.state.minutes) &&
                    JSON.stringify(actual)===JSON.stringify(winners[0].value) &&
                    JSON.stringify(actual.state.reviewLog)===JSON.stringify(firstBase.state.reviewLog) &&
                    JSON.stringify(actual.state.cards)===JSON.stringify(firstBase.state.cards);
            } finally {second.store.close()}
        }""", {'kind':kind,'name':name})
        print('PASS', kind, 'concurrent connections: exactly one CAS winner; FSRS unchanged', flush=True)

        # Inject damage via native IDB only in the disposable fixture.
        for bad in [
            {'format':'pvt-review-v3','revision':0,'state':exported['state']},
            {'format':'pvt-review-v3','revision':8,'state':{**exported['state'],'minutes':999}},
            {'format':'pvt-review-v3','revision':8,'state':{**exported['state'],'reviewLog':'invalid'}}
        ]:
            raw(b, db_name, bad, True)
            assert b.evaluate("""async()=>{
                let calls=0;
                try{await qa.store.load(async()=>{calls++;return qa.v2});return false}
                catch{return calls===0}
            }""")
            assert raw(b, db_name) == bad
        print('PASS', kind, 'corrupt envelope/state fail closed', flush=True)

        if kind == 'dexie':
            assert b.evaluate("""async()=>{
                try{await qa.api.openDexieQaBackend('pvt-learning-v3');return false}
                catch(e){return String(e).includes('synthetic QA database')}
            }""")
            assert raw(b, 'pvt-learning-v1') == v1['state']
            assert raw(b, 'pvt-learning-v2') == v2['state']
            print('PASS Dexie rejects production database name', flush=True)
        return exported
    finally:
        context.close()


def main():
    assert RUNTIME.is_file(), 'Build verified V3 preview first'
    server = ThreadingHTTPServer(('127.0.0.1', 0), partial(SimpleHTTPRequestHandler, directory=ROOT))
    Thread(target=server.serve_forever, daemon=True).start()
    base = f'http://127.0.0.1:{server.server_port}/architecture-preview/data-layer/dist/'
    try:
        with sync_playwright() as p:
            for engine in ('chromium','webkit'):
                browser = getattr(p, engine).launch()
                try:
                    native = contract(browser, base, 'native')
                    dexie = contract(browser, base, 'dexie')
                    assert native == dexie, 'Native/Dexie exported snapshots differ'
                    print('PASS', engine, 'native and Dexie/Zod contracts produce identical V3 state', flush=True)
                finally:
                    browser.close()
    finally:
        server.shutdown()
        server.server_close()


if __name__ == '__main__':
    main()
