"""HSK1 draft-only fake-port browser QA. No audio, scoring or runtime integration."""
import argparse
import hashlib
import json
from pathlib import Path
import subprocess

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
FIXTURE_PIN = "62469a41f1bff33750269290eb0f50004f2514fb82b8d7413732b9d65f51d53f"
EXPORT = "export {selectLocalVoice,createSpeechReviewFixture,makeFakePort};\n"
NODE_LOADER = """
import {loadReview,validateReview,buildAudioReviewQueue} from './scripts/check-hsk1-draft-review.mjs';
const {manifest,drafts,provenance,observed,pins,details,baseline}=loadReview();
const report=validateReview(manifest,drafts,provenance,observed,pins,details,baseline);
if(report.audioQueueItems!==24||report.spokenSegments!==36||report.renderedAudioFiles!==0||
   report.acceptedListeningItems!==0||report.scoringAllowed!==false||report.integration!=='BLOCKED')
   throw Error('draft gate');
console.log(JSON.stringify(buildAudioReviewQueue(drafts)));
"""

COMPOSED_NODE_LOADER = """
import {loadComposedSpeechQueue} from './tests/fixtures/hsk1-composed-speech-queue.mjs';
console.log(JSON.stringify(loadComposedSpeechQueue()));
"""

UI = """
const local={voiceURI:"qa:local",lang:"zh-CN",localService:true};
const remote={voiceURI:"qa:remote",lang:"zh-CN",localService:false};
const fake=makeFakePort([remote,local]);
const controller=createSpeechReviewFixture(queue,fake.port);
const select=document.querySelector("#item"), start=document.querySelector("#start");
const stop=document.querySelector("#stop"), status=document.querySelector("#status");
queue.forEach((entry,i)=>{const o=document.createElement("option");o.value=entry.itemId;
  o.textContent="Mục "+(i+1)+(entry.example?" (minh họa)":"");select.append(o)});
const messages={idle:"Sẵn sàng",playing:"Đang mô phỏng",completed:"Đã mô phỏng xong",
 stopped:"Đã dừng",unsupported:"Không có giọng cục bộ phù hợp",
 error:"Mô phỏng bị gián đoạn",blocked:"Không thể dừng; thử dừng lại"};
function sync(){
 const s=controller.snapshot(), busy=s.phase==="playing"||s.blocked;
 start.setAttribute("aria-disabled",String(busy)); select.disabled=busy;
 const message=messages[s.phase];
 if(status.textContent!==message)status.textContent=message;
}
start.addEventListener("click",()=>{if(start.getAttribute("aria-disabled")==="false"){
 controller.start(select.value);sync()}});
stop.addEventListener("click",()=>{controller.stop();sync()});
function suspend(){const s=controller.snapshot();if(s.phase==="playing"||s.blocked){
 controller.pageHide();sync()} }
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")suspend()});
window.addEventListener("pagehide",event=>{suspend();console.log("PVT-QA-PAGEHIDE "+
 JSON.stringify({trusted:event.isTrusted,phase:controller.snapshot().phase,
 cancel:fake.getCancelCount(),spoken:fake.spoken.length}))});
const violations=[];
document.addEventListener("securitypolicyviolation",e=>violations.push(e.violatedDirective));
window.qa={controller,fake,local,remote,sync,violations,old:null,
 state:()=>({...controller.snapshot(),spoken:fake.spoken.length,cancel:fake.getCancelCount()})};
sync();
"""


def load(queue_kind):
    assert queue_kind in ("source", "composed")
    raw = (ROOT / "tests/fixtures/hsk1-speech-review-fixture.mjs").read_bytes()
    digest = hashlib.sha256(f"blob {len(raw)}\0".encode() + raw).hexdigest()
    assert digest == FIXTURE_PIN, "speech fixture pin changed"
    source = raw.decode("utf-8")
    assert source.endswith(EXPORT)
    loader = NODE_LOADER if queue_kind == "source" else COMPOSED_NODE_LOADER
    result = subprocess.run(["node", "--input-type=module", "-e", loader],
                            cwd=ROOT, check=True, capture_output=True, text=True,
                            encoding="utf-8", timeout=30)
    queue = json.loads(result.stdout)
    assert len(queue) == 24 and sum(len(x["segments"]) for x in queue) == 36
    assert all(set(x) == {"itemId", "example", "segments"} for x in queue)
    assert all(set(s) == {"role", "zh"} for x in queue for s in x["segments"])
    assert sum(x["example"] for x in queue) == 4
    return source.removesuffix(EXPORT), queue


def document(source, queue):
    data = json.dumps(queue, ensure_ascii=True).replace("<", "\\u003c")
    return """<!doctype html><html lang="vi"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'nonce-pvt-qa'; style-src 'unsafe-inline'; connect-src 'none'; media-src 'none'">
<title>HSK1 fake-port QA</title><style>
*{box-sizing:border-box}body{margin:0;padding:12px;font:1rem/1.5 system-ui,sans-serif}
main{max-width:680px;margin:auto}label,select,button{display:block;max-width:100%}
button,select{min-height:44px;font:inherit;margin:8px 0;padding:6px 12px}
button{white-space:normal}button:focus-visible,select:focus-visible{outline:3px solid #164d92}
button[aria-disabled="true"]{opacity:.65}p{overflow-wrap:anywhere}
</style></head><body><main><h1>Kiểm định nghe HSK1</h1>
<p>Chỉ mô phỏng QA, không phát âm thanh hoặc chấm điểm.</p>
<label for="item">Chọn mục nghe</label><select id="item"></select>
<button id="start">Bắt đầu mô phỏng</button><button id="stop">Dừng mô phỏng</button>
<p id="status" role="status" aria-live="polite" aria-atomic="true"></p>
</main><script nonce="pvt-qa">""" + source + "\nconst queue=" + data + ";\n" + UI + "</script></body></html>"


def run(browser, engine, source, queue, queue_kind):
    context = browser.new_context(viewport={"width": 320, "height": 800},
                                  offline=True, service_workers="block")
    network, errors, hides = [], [], []
    def block(route):
        network.append(route.request.url)
        route.abort()
    context.route("http://**/*", block)
    context.route("https://**/*", block)
    page = context.new_page()
    page.on("pageerror", lambda e: errors.append(str(e)))
    def on_console(message):
        prefix = "PVT-QA-PAGEHIDE "
        if message.text.startswith(prefix):
            hides.append(json.loads(message.text[len(prefix):]))
    page.on("console", on_console)
    try:
        page.goto("about:blank", wait_until="load")
        page.set_content(document(source, queue), wait_until="load")
        page.wait_for_function("window.qa !== undefined")
        start = page.get_by_role("button", name="Bắt đầu mô phỏng")
        stop = page.get_by_role("button", name="Dừng mô phỏng")
        status = page.get_by_role("status")
        select = page.get_by_role("combobox", name="Chọn mục nghe")
        state = lambda: page.evaluate("qa.state()")
        def press(button, key="Enter"):
            button.focus()
            expect(button).to_be_focused()
            page.keyboard.press(key)
        def callback(kind="onend"):
            page.evaluate("(kind)=>{qa.fake.spoken.at(-1)[kind]();qa.sync()}", kind)
        def geometry():
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            assert page.evaluate("[...document.querySelectorAll('button,select')].every(e=>e.getBoundingClientRect().height>=44)")
        expect(status).to_have_text("Sẵn sàng")
        expect(status).to_have_attribute("aria-live", "polite")
        expect(status).to_have_attribute("aria-atomic", "true")
        expect(select.locator("option")).to_have_count(24)
        assert state()["spoken"] == 0
        rendered = page.locator("main").inner_text()
        assert all(s["zh"] not in rendered for item in queue for s in item["segments"])
        for width in (320, 768):
            page.set_viewport_size({"width": width, "height": 800})
            geometry()
        page.set_viewport_size({"width": 320, "height": 800})
        page.evaluate("document.documentElement.style.fontSize='200%'")
        geometry()
        page.evaluate("document.documentElement.style.fontSize=''")
        # Exercise every exact pinned item and all segments with explicit start.
        count = 0
        for entry in queue:
            select.select_option(entry["itemId"])
            press(start, "Space")
            expect(status).to_have_text("Đang mô phỏng")
            expect(start).to_have_attribute("aria-disabled", "true")
            expect(start).to_be_focused()
            expect(select).to_be_disabled()
            for seg in entry["segments"]:
                count += 1
                assert state()["spoken"] == count
                assert page.evaluate("qa.fake.spoken.at(-1).text") == seg["zh"]
                callback()
            expect(status).to_have_text("Đã mô phỏng xong")
            expect(start).to_have_attribute("aria-disabled", "false")
            expect(select).to_be_enabled()
            assert state()["spoken"] == count
        assert count == 36 and state()["cancel"] == 0
        # Reject remote voice, then require explicit retry.
        page.evaluate("qa.fake.setVoices([qa.remote])")
        select.select_option(queue[12]["itemId"])
        press(start)
        expect(status).to_have_text("Không có giọng cục bộ phù hợp")
        assert state()["spoken"] == count
        page.evaluate("qa.fake.setVoices([qa.local])")
        assert state()["spoken"] == count
        press(start)
        page.evaluate("qa.old=qa.fake.spoken.at(-1)")
        press(start)  # aria-disabled click guard
        assert state()["spoken"] == count+1
        press(stop, "Space")
        expect(status).to_have_text("Đã dừng")
        assert state()["cancel"] == 1
        press(start)
        page.evaluate("qa.old.onend();qa.old.onerror();qa.sync()")
        assert state()["spoken"] == count+2 and state()["phase"] == "playing"
        callback()
        assert state()["spoken"] == count+3 and state()["segmentIndex"] == 1
        # Synthetic hidden signal exercises the real DOM listener, not OS backgrounding.
        page.evaluate("""()=>{Object.defineProperty(document,'visibilityState',
            {configurable:true,value:'hidden'});try{document.dispatchEvent(new Event('visibilitychange'))}
            finally{delete document.visibilityState}qa.sync()}""")
        expect(status).to_have_text("Đã dừng")
        callback()
        assert state()["spoken"] == count+3 and state()["cancel"] == 2
        # Cancel exception must block restart until explicit successful Stop.
        press(start)
        page.evaluate("qa.fake.setCancelError(true)")
        press(stop)
        expect(status).to_have_text("Không thể dừng; thử dừng lại")
        expect(start).to_have_attribute("aria-disabled", "true")
        press(start)
        assert state()["spoken"] == count+4
        page.evaluate("qa.fake.setCancelError(false)")
        press(stop)
        expect(status).to_have_text("Đã dừng")
        expect(start).to_have_attribute("aria-disabled", "false")
        # Actual trusted pagehide via navigation; visibilitychange may run first.
        select.select_option(queue[18]["itemId"])
        press(start)
        before = state()
        assert before["phase"] == "playing"
        assert not page.evaluate("qa.violations")
        with page.expect_event("console", predicate=lambda m: m.text.startswith("PVT-QA-PAGEHIDE "), timeout=10000):
            page.goto("about:blank", wait_until="load")
        assert hides and hides[-1] == {"trusted": True, "phase": "stopped",
                                       "cancel": before["cancel"]+1,
                                       "spoken": before["spoken"]}, f"{engine}: pagehide {hides}"
        assert not network and not errors, f"{engine}: network or page error {network} {errors}"
        print(f"PASS {engine} ({queue_kind}): 24 items/36 segments, keyboard/status/reflow, remote refusal, "
              "stale callback, synthetic visibilitychange, blocked cancel recovery and trusted pagehide; fake port only", flush=True)
    finally:
        context.close()


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--engine", choices=("chromium", "webkit"), default="chromium")
    parser.add_argument("--executable-path")
    parser.add_argument("--queue", choices=("source", "composed"), default="source")
    args = parser.parse_args()
    source, queue = load(args.queue)
    with sync_playwright() as p:
        opts = {"headless": True}
        if args.executable_path:
            opts["executable_path"] = args.executable_path
        browser = getattr(p, args.engine).launch(**opts)
        try:
            run(browser, args.engine, source, queue, args.queue)
        finally:
            browser.close()


if __name__ == "__main__":
    main()
