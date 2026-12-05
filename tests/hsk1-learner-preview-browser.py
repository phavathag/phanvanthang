"""QA-only: render the real HSK1 layout preview in offline browser contexts."""
import argparse
import hashlib
from html.parser import HTMLParser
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


PART_IDS = [f"part-{letter}{n}" for letter in ("l", "r") for n in range(1, 5)]
TARGETS = ["review-menu", *PART_IDS]


class MarkupAudit(HTMLParser):
    """Strict contract for these generated documents, not a general sanitizer."""
    allowed = {
        "html": {"lang"}, "head": set(), "meta": {"charset", "name", "content", "http-equiv"},
        "title": set(), "style": set(), "body": set(), "main": set(), "h1": set(),
        "h2": {"id", "tabindex"}, "h3": set(), "p": {"class", "lang"}, "section": {"class"},
        "article": {"class"}, "ul": {"class"}, "li": {"class"}, "span": {"class", "lang"},
        "img": {"alt", "width", "height", "src"}, "nav": {"class", "aria-label"},
        "a": {"class", "href"},
    }
    voids = {"meta", "img"}
    classes = {
        "section": {"part listening", "part reading"},
        "article": {"item", "item demo"},
        "p": {"notice", "instruction", "listen-note", "shared-note", "visible prompt",
              "visible passage", "visible question", "return-link"},
        "ul": {"choices", "choices bank", "review-links"},
        "li": {"choice", "choice picture"}, "span": {"choice-label", "choice-text"},
        "nav": {"review-nav"}, "a": {"review-link"},
    }

    def __init__(self, navigation):
        super().__init__(convert_charrefs=True)
        self.navigation = navigation
        self.stack = []
        self.ids, self.links = [], []
        self.declarations = 0

    def handle_decl(self, decl):
        assert decl.lower() == "doctype html"
        self.declarations += 1

    def handle_comment(self, data):
        raise AssertionError("HTML comments not allowed")

    def handle_pi(self, data):
        raise AssertionError("processing instruction not allowed")

    def handle_startendtag(self, tag, attrs):
        raise AssertionError("unexpected self-closing tag")

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        assert tag in self.allowed and len(a) == len(attrs) and set(a) <= self.allowed[tag], (tag, list(a))
        assert all(v is not None for v in a.values())
        if "class" in a:
            assert a["class"] in self.classes.get(tag, set())
        if "lang" in a:
            assert a["lang"] == ("vi" if tag == "html" else "zh-Hans")
        if tag == "meta":
            assert a in ({"charset": "utf-8"}, {"name": "viewport", "content": "width=device-width,initial-scale=1"},
                         {"http-equiv": "Content-Security-Policy", "content": POLICY})
        if tag == "img":
            assert set(a) == {"alt", "width", "height", "src"}
            assert a["alt"] in [f"Hình {c}" for c in "ABCDEF"]
            assert a["width"] == "240" and a["height"] == "200" and a["src"].startswith(PREFIX)
        if tag == "nav":
            assert self.navigation and a == {"class": "review-nav", "aria-label": "Mục lục kiểm định"}
        if tag == "h2" and a:
            assert self.navigation and set(a) == {"id", "tabindex"} and a["tabindex"] == "-1" and a["id"] in TARGETS
            self.ids.append(a["id"])
        if tag == "a":
            assert self.navigation and a.get("class") == "review-link" and a.get("href") in ["#" + x for x in TARGETS]
            self.links.append(a["href"])
        if tag not in self.voids:
            self.stack.append(tag)

    def handle_endtag(self, tag):
        assert self.stack and self.stack.pop() == tag, tag

    def finish(self):
        self.close()
        assert not self.stack and self.declarations == 1
        assert self.ids == (TARGETS if self.navigation else [])
        assert self.links == (["#" + x for x in PART_IDS] + ["#review-menu"] * 8 if self.navigation else [])


def audit_markup(document, navigation=False):
    parser = MarkupAudit(navigation)
    parser.feed(document)
    parser.finish()


def navigation_payload(base, directory):
    result = cli(SCRIPT, "--navigation-html")
    assert result.returncode == 0 and not result.stderr
    document = result.stdout.decode("utf-8", errors="strict")
    audit_markup(document, True)
    # Independent round trip: navigation is the only difference in the HTML.
    import re
    stripped = re.sub(r'\.review-links\{.*?\.return-link\{margin:12px 0 0\}', "", document, count=1)
    stripped = re.sub(r'<nav class="review-nav".*?</nav>', "", stripped, count=1)
    stripped = re.sub(r'<h2 id="part-[lr][1-4]" tabindex="-1">', "<h2>", stripped)
    stripped = stripped.replace('<p class="return-link"><a class="review-link" href="#review-menu">Về mục lục</a></p>', "")
    assert stripped == base
    # Reject hidden payloads, arbitrary attributes, active tags and bad fragments.
    mutants = (
        document.replace("<main>", '<main hidden>'),
        document.replace("<main>", '<main data-answer="A">'),
        document.replace("<main>", '<main><!--operator-->'),
        document.replace("<main>", '<main><script>1</script>'),
        document.replace('href="#part-l1"', 'href="https://example.com"'),
        document.replace('href="#part-l1"', 'href="#part-l2"'),
        document.replace('id="part-l1"', 'id="part-l2"'),
        document.replace('aria-label="Mục lục kiểm định"', 'aria-label="Đáp án A"'),
    )
    for invalid in mutants:
        assert invalid != document
        try:
            audit_markup(invalid, True)
        except AssertionError:
            continue
        raise AssertionError("markup mutation accepted")
    path = directory / "navigation.html"
    path.write_bytes(result.stdout)
    print("PASS navigation payload: 16 links/9 targets; exact base round trip; 8 markup mutations rejected", flush=True)
    return path


def load(directory):
    read_pinned(SCRIPT, "5b8587b9e5476e54b18fe286c5eb8df48fee552d530f4a70131a31cd3c822ef4")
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
    audit_markup(document)
    navigation = navigation_payload(document, directory)
    for args in ((), ("--bad",), ("--html", "extra"), ("--self-test", "extra")):
        result = cli(SCRIPT, *args)
        assert result.returncode == 2 and not result.stdout and result.stderr.startswith(b"FAIL:")
    path = directory / "preview.html"
    path.write_bytes(html.stdout)
    print("PASS CLI: exact preview and 30 source image pins; deterministic HTML; 4 invalid arguments", flush=True)
    return path, preview, expected_images, navigation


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


def run_navigation(browser, engine, transport, path):
    context = browser.new_context(viewport={"width": 320, "height": 800}, offline=True, service_workers="block")
    requests, errors = [], []
    def blocked(route):
        requests.append(route.request.url)
        route.abort()
    context.route("http://**/*", blocked)
    context.route("https://**/*", blocked)
    page = context.new_page()
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("request", lambda r: requests.append(r.url) if r.url.startswith(("http:", "https:")) else None)
    jumps = 0
    try:
        for width, font in LAYOUTS:
            page.set_viewport_size({"width": width, "height": 800})
            if transport == "native-file":
                page.goto(path.as_uri(), wait_until="load")
            else:
                page.goto("about:blank")
                page.set_content(path.read_bytes().decode("utf-8", errors="strict"), wait_until="load")
            origin = page.url
            page.evaluate("(font) => document.documentElement.style.fontSize = font", font)
            assert page.locator("nav.review-nav").count() == 1
            assert page.locator("a").count() == 16
            assert page.locator("[id]").evaluate_all("(xs)=>xs.map(x=>x.id)") == TARGETS
            assert page.locator("[tabindex]").count() == 9
            assert page.locator("script, input, button, form, select, textarea, audio, video, iframe, object, embed, [contenteditable], [aria-checked], [aria-selected]").count() == 0
            assert page.locator("a").evaluate_all("(xs)=>xs.every(x=>x.getBoundingClientRect().height>=44)")
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
            for n, target in enumerate(PART_IDS):
                link = page.locator("nav a").nth(n)
                label = ("Nghe " if n < 4 else "Đọc ") + f"{n % 4 + 1} · Câu {n * 5 + 1}–{n * 5 + 5}"
                assert link.inner_text() == label and link.get_attribute("href") == "#" + target
                # Explicitly focus then activate with keyboard. This does not claim
                # native Safari's OS-level Tab navigation preferences were tested.
                link.focus()
                assert link.evaluate("(x)=>document.activeElement===x")
                link.press("Enter")
                page.wait_for_function("(id)=>location.hash==='#'+id", arg=target, timeout=5000)
                assert page.url.split("#")[0] == origin.split("#")[0]
                page.wait_for_function("(id)=>{const b=document.getElementById(id).getBoundingClientRect();return b.top>=0 && b.top<innerHeight;}", arg=target, timeout=5000)
                back = page.locator(".part").nth(n).locator(".return-link a")
                assert back.inner_text() == "Về mục lục" and back.get_attribute("href") == "#review-menu"
                back.click()
                page.wait_for_function("location.hash==='#review-menu'", timeout=5000)
                page.wait_for_function("()=>{const b=document.getElementById('review-menu').getBoundingClientRect();return b.top>=0 && b.top<innerHeight;}", timeout=5000)
                jumps += 2
        assert jumps == 48 and not requests and not errors, (jumps, requests, errors)
        print(f"PASS {engine} ({transport}): 48 internal navigation jumps/3 layouts; no exam controls or network", flush=True)
    finally:
        context.close()


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--engine", choices=("chromium", "webkit"), default="chromium")
    parser.add_argument("--transport", choices=("native-file", "offline-html"), default="native-file")
    parser.add_argument("--static", action="store_true")
    args = parser.parse_args()
    with tempfile.TemporaryDirectory(prefix="pvt-preview-qa-") as tmp:
        path, preview, images, navigation = load(Path(tmp))
        if args.static:
            return
        from playwright.sync_api import sync_playwright
        with sync_playwright() as p:
            browser = getattr(p, args.engine).launch(headless=True)
            try:
                run(browser, args.engine, args.transport, path, preview, images)
                run_navigation(browser, args.engine, args.transport, navigation)
            finally:
                browser.close()


if __name__ == "__main__":
    main()
