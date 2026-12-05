"""QA-only: render the real HSK1 layout preview in offline browser contexts."""
import argparse
import hashlib
import json
import subprocess
import tempfile
from pathlib import Path
from urllib.parse import unquote_to_bytes
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
SCRIPT = "scripts/render-hsk1-learner-preview.mjs"
PREFIX = "data:image/svg+xml,"
POLICY = "default-src 'none'; img-src data:; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"
LAYOUTS = ((320, "100%"), (768, "100%"), (320, "200%"))
PINS = (
    ("docs/HSK1_LISTENING_COMPOSED_QA.json", "66b561c53b0269e61bb0e42d7e07b087601c44d20e1fd62b0aa0bbf28ba5cbf2"),
    ("docs/HSK1_READING_PILOT_03.json", "4fad866af7227723d50c005e4445a77f0029e094bfcb20d32934da67ecde09be"),
)


def read_pinned(path, pin):
    raw = (ROOT / path).read_bytes()
    assert hashlib.sha256(f"blob {len(raw)}\0".encode("ascii") + raw).hexdigest() == pin, path
    return raw


def cli(path, *args):
    return subprocess.run(["node", path, *args], cwd=ROOT, capture_output=True, timeout=30)


def load(directory):
    read_pinned(SCRIPT, "e3e12c79d52e8f6fb895a9cf4a9661d52d5a193e758d915b0bdfd36786e0a92c")
    read_pinned("scripts/check-hsk1-learner-preview.mjs", "76dfe7235bc901023fc8640036db9c389c0b16073ad01eede1ec2b2d013cd741")
    listening, reading = [json.loads(read_pinned(*p)) for p in PINS]
    # Independently derive image order from the original pinned operator sources.
    l1 = listening["parts"][0]
    assets = [c.get("renderAsset", c["option"])
              for i in [l1["example"], *l1["items"]] for c in i["choices"]]
    assets += listening["parts"][2]["bank"] + reading["part"]["options"]
    assert len(assets) == len({a["gitBlob"] for a in assets}) == 30
    expected_images = []
    for a in assets:
        raw = read_pinned(a["path"], a["gitBlob"])
        assert len(raw) == a["bytes"]
        svg = ET.fromstring(raw)
        assert svg.tag == "{http://www.w3.org/2000/svg}svg"
        assert (svg.get("width"), svg.get("height"), svg.get("viewBox")) == ("240", "200", "0 0 240 200")
        expected_images.append(raw)

    projected = cli("scripts/check-hsk1-learner-preview.mjs", "--preview")
    assert projected.returncode == 0 and not projected.stderr
    preview = json.loads(projected.stdout)
    html = cli(SCRIPT, "--html")
    assert html.returncode == 0 and not html.stderr
    document = html.stdout.decode("utf-8", errors="strict")
    assert document.startswith("<!doctype html>") and document.endswith("</body></html>\n")
    forbidden = ("answerId", "sourceAnswerId", "correctDisplayId", "feedbackVi", "referenceIds",
                 "gitBlob", "sourceOptionId", "itemId", "imageToken", "pinyin", "docs/", "https://", "http://",
                 "pvt-hsk1-listening-", "pvt-hsk1-reading-", "spokenQueue", "altVi")
    assert not any(s.lower() in document.lower() for s in forbidden)
    assert cli(SCRIPT, "--html").stdout == html.stdout
    for args in ((), ("--bad",), ("--html", "extra"), ("--self-test", "extra")):
        result = cli(SCRIPT, *args)
        assert result.returncode == 2 and not result.stdout and result.stderr.startswith(b"FAIL:")
    path = directory / "preview.html"
    path.write_bytes(html.stdout)
    print("PASS CLI: exact preview and 30 source image pins; deterministic HTML; 4 invalid arguments", flush=True)
    return path, preview, expected_images


def choices_match(locator, expected):
    assert locator.count() == len(expected)
    for n, c in enumerate(expected):
        x = locator.nth(n)
        assert x.locator(".choice-label").inner_text() == c["label"]
        if c["kind"] == "image":
            assert x.locator(".choice-text").count() == 0
            img = x.locator("img")
            assert img.count() == 1 and img.get_attribute("alt") == c["accessibleLabel"]
            assert img.evaluate("(x) => [...x.attributes].map(a=>a.name).sort().join(',')") == "alt,height,src,width"
        else:
            assert x.locator("img").count() == 0
            text = x.locator(".choice-text")
            assert text.inner_text() == c["zh"] and text.get_attribute("lang") == "zh-Hans"


def run(browser, engine, transport, path, preview, expected_images):
    context = browser.new_context(viewport={"width": 320, "height": 800}, offline=True, service_workers="block")
    network, errors = [], []
    def blocked(route):
        network.append(route.request.url)
        route.abort()
    context.route("http://**/*", blocked)
    context.route("https://**/*", blocked)
    page = context.new_page()
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("request", lambda r: network.append(r.url) if r.url.startswith(("http:", "https:")) else None)
    views = decodes = items = options = 0
    try:
        for width, font in LAYOUTS:
            page.set_viewport_size({"width": width, "height": 800})
            if transport == "native-file":
                page.goto(path.as_uri(), wait_until="load")
                assert page.url == path.as_uri()
            else:
                page.goto("about:blank")
                page.set_content(path.read_bytes().decode("utf-8", errors="strict"), wait_until="load")
                assert page.url == "about:blank"
            page.evaluate("(font) => document.documentElement.style.fontSize = font", font)
            assert page.locator("html").get_attribute("lang") == "vi"
            assert page.locator("h1").inner_text() == "HSK 1 — Xem trước bố cục"
            assert "Không phải đề thi" in page.locator(".notice").inner_text()
            assert page.locator("meta[http-equiv='Content-Security-Policy']").get_attribute("content") == POLICY
            assert page.locator("script, input, button, form, select, textarea, a, audio, video, iframe, object, embed, [tabindex], [contenteditable], [title], [aria-checked], [aria-selected]").count() == 0
            assert page.locator(".part").count() == 8
            assert page.locator(".item").count() == 47 and page.locator(".demo").count() == 7
            assert page.locator(".choice").count() == 93
            assert page.locator(".listening .visible").count() == 0
            assert page.locator(".reading .visible").count() == 28
            assert page.locator(".listen-note").count() == 4
            for n, part in enumerate(preview["parts"]):
                section = page.locator(".part").nth(n)
                assert section.locator("h2").inner_text() == ("Nghe" if n < 4 else "Đọc") + f" · Phần {n % 4 + 1}"
                assert section.locator(".instruction").inner_text() == part["instructionVi"]
                choices_match(section.locator(".bank > .choice"), part["sharedBank"] or [])
                expected_items = ([part["example"]] if part["example"] else []) + part["items"]
                assert section.locator(".item").count() == len(expected_items)
                for k, expected in enumerate(expected_items):
                    item = section.locator(".item").nth(k)
                    title = "Ví dụ (không tính điểm)" if expected["example"] else f"Câu {expected['slot']}"
                    assert item.locator("h3").inner_text() == title
                    assert item.locator(".visible").all_text_contents() == [f["zh"] for f in expected["visible"]]
                    for f in expected["visible"]:
                        assert item.locator(".visible." + f["role"]).get_attribute("lang") == "zh-Hans"
                    choices_match(item.locator(".choice"), expected["choices"] or [])
            pics = page.locator("img")
            assert pics.count() == 30
            urls = pics.evaluate_all("(xs) => xs.map(x=>x.getAttribute('src'))")
            assert all(x.startswith(PREFIX) for x in urls)
            assert [unquote_to_bytes(x[len(PREFIX):]) for x in urls] == expected_images
            sizes = pics.evaluate_all("""async xs=>Promise.all(xs.map(async x=>{
                let timer;
                try { await Promise.race([x.decode(),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('decode timeout')),5000)})]); }
                finally { clearTimeout(timer); }
                const b=x.getBoundingClientRect();return {ok:x.complete,nw:x.naturalWidth,nh:x.naturalHeight,w:b.width,h:b.height,left:b.left,right:b.right};
            }))""")
            assert all(s["ok"] and s["nw"] > 0 and s["nh"] > 0 and s["w"] > 0
                       and abs(s["h"] - s["w"]*200/240) <= 1.5
                       and s["left"] >= 0 and s["right"] <= width+1 for s in sizes), sizes
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
            assert page.evaluate("""[...document.querySelectorAll('.part,.item,.choice,.visible,.instruction')].every(x=>{
                const b=x.getBoundingClientRect(); return b.left>=0 && b.right<=innerWidth+1 && x.scrollWidth<=x.clientWidth+1;
            })""")
            page.keyboard.press("Tab")
            assert page.evaluate("document.activeElement===document.body || document.activeElement===document.documentElement")
            views += 1
            decodes += len(sizes)
            items += 47
            options += 93
        assert (views, decodes, items, options) == (3, 90, 141, 279)
        assert not network and not errors, (network, errors)
        print(f"PASS {engine} ({transport}): 3 views/141 items/279 choices/90 image decodes; offline, no operator payload, noninteractive", flush=True)
        if transport == "offline-html":
            print("Native file navigation NOT RUN in this mode", flush=True)
    finally:
        context.close()


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--engine", choices=("chromium", "webkit"), default="chromium")
    parser.add_argument("--transport", choices=("native-file", "offline-html"), default="native-file")
    parser.add_argument("--static", action="store_true")
    args = parser.parse_args()
    with tempfile.TemporaryDirectory(prefix="pvt-preview-qa-") as tmp:
        path, preview, images = load(Path(tmp))
        if args.static:
            return
        from playwright.sync_api import sync_playwright
        with sync_playwright() as p:
            browser = getattr(p, args.engine).launch(headless=True)
            try:
                run(browser, args.engine, args.transport, path, preview, images)
            finally:
                browser.close()


if __name__ == "__main__":
    main()
