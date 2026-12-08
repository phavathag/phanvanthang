"""Draft-only HSK1 L1 slot 4 visual revision QA; no runtime or exam acceptance."""
import argparse
import base64
import hashlib
import html
import json
from pathlib import Path
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
DRAFT_PIN = "5fe12fff3a1313e8ed3185868f4f9bd80c55f9d2237c9a1b929505456166fabb"
REVIEW_PIN = "f93913c4e9c722e0b7a0e7c07a471ee332a2247a1cbf8703933a1f092e01a23d"
SOURCE_PINS = (
    "2b3bac8d29cdb2d0d14ce67b1db33683e0c1765175f43a7b7416f652c0d39c70",
    "56d57f8dee2422c7d8082096a8fa1a9a728566e2ca5327829d67cc3e534a5783",
    "744f445e5a9ca5ec74bb0a67696a07163d93e47590f4c94119416a1e04998419",
)
CANDIDATE_PINS = (
    "a7c5958f6399267949dcfda40967c379512b72865d4c2c4d49284913234588c6",
    "9605a8196cdde309f24691d799c147ca1cef7ed0294baf36c8b3024d377e47fe",
    "50bfb2b677b9ad384cca5113ebfdba50137cf58eba091e6872dd7bec68b66f68",
)
OLD_TABLE = "M28 83 H212 V95 H28Z M43 95 V176 H54 V95 M186 95 V176 H197 V95"
NEW_TABLE = "M12 83 H148 V95 H12Z M24 95 V176 H35 V95 M122 95 V176 H133 V95"
OLD_TRANSFORMS = ("translate(120 59) scale(0.88)", "translate(214 155) scale(0.49)",
                  "translate(120 146) scale(0.88)")
NEW_TRANSFORMS = ("translate(69 59) scale(0.88)", "translate(184 150) scale(0.88)",
                  "translate(69 150) scale(0.88)")
ITEM_ID = "pvt-hsk1-listening-pilot01-l1-04"
ORDERS = ("ABC", "CBA")


def git_blob(raw):
    return hashlib.sha256(f"blob {len(raw)}\0".encode("ascii") + raw).hexdigest()


def read_pinned(path, pin):
    raw = (ROOT / path).read_bytes()
    assert git_blob(raw) == pin, f"pin mismatch: {path}"
    return raw


def source_path(letter):
    return f"docs/hsk1-listening-l1-assets/04-{letter.lower()}.svg"


def candidate_path(letter):
    return f"docs/hsk1-listening-l1-revision-candidate/04-{letter.lower()}.svg"


def expected_candidate(raw, i):
    source = raw.decode("ascii")
    assert source.count(OLD_TABLE) == source.count(OLD_TRANSFORMS[i]) == 1
    return source.replace(OLD_TABLE, NEW_TABLE).replace(
        OLD_TRANSFORMS[i], NEW_TRANSFORMS[i]).encode("ascii")


def validate_mapping(item, revision, sources):
    assert item["id"] == ITEM_ID and item["slot"] == 4
    assert item["audio"] is None and item["answerId"] == "C"
    assert revision == {"slot": 4, "itemId": ITEM_ID, "order": list("CBA")}
    assert [o["id"] for o in item["options"]] == list("ABC")
    for i, o in enumerate(item["options"]):
        assert o["path"] == source_path(o["id"]) and o["gitBlob"] == SOURCE_PINS[i]
        assert o["bytes"] == len(sources[i]) and (o["width"], o["height"]) == (240, 200)
        assert o["rights"] == "pending-owner-review"
    assert ORDERS[1].index(item["answerId"]) == 0  # display A maps to source C
    assert ORDERS[0].index(item["answerId"]) == 2  # original source key remains C


def validate_assets(sources, candidates):
    assert len(sources) == len(candidates) == 3
    for i, (raw, revised) in enumerate(zip(sources, candidates, strict=True)):
        assert git_blob(raw) == SOURCE_PINS[i]
        assert revised == expected_candidate(raw, i), "unexpected visual edit"
        assert git_blob(revised) == CANDIDATE_PINS[i]
        for data in (raw, revised):
            svg = ET.fromstring(data)
            assert svg.tag == "{http://www.w3.org/2000/svg}svg"
            assert (svg.get("width"), svg.get("height"), svg.get("viewBox")) == (
                "240", "200", "0 0 240 200")
        assert revised.count(b"scale(0.88)") == 1
        assert b"scale(0.49)" not in revised
    # Conservative horizontal cup bounds, including stroke and handle control points.
    # Vertical bottom of the quadratic bowl path is 27.5 before scaling.
    def bounds(x, y):
        return (x - 29.5*.88, x + 52.5*.88, y - 38.5*.88, y + 29*.88)
    a, b, c = (bounds(x, y) for x, y in ((69, 59), (184, 150), (69, 150)))
    assert all(0 < left < right < 240 and 0 < top < bottom < 200
               for left, right, top, bottom in (a, b, c))
    assert 12 < a[0] < a[1] < 148 and abs((59 + 27.5*.88) - 83) < 1
    assert b[0] > 148 and b[2] > 95 and b[3] < 176
    assert 35 < c[0] < c[1] < 122 and 95 < c[2] < c[3] < 176
    assert b[2:] == c[2:]  # beside and beneath share the same vertical scale/position


def negative_controls(sources, candidates, item, revision):
    def rejected(action):
        try:
            action()
        except AssertionError:
            return
        raise AssertionError("negative control unexpectedly passed")
    for old, new in ((b"scale(0.88)", b"scale(0.49)"),
                     (b"translate(184 150)", b"translate(214 150)"),
                     (b"</svg>", b"<script>1</script></svg>")):
        altered = [*candidates]
        altered[1] = altered[1].replace(old, new)
        assert altered[1] != candidates[1]
        rejected(lambda: validate_assets(sources, altered))
    rejected(lambda: validate_mapping(item, {**revision, "order": list("ABC")}, sources))


def load():
    draft = json.loads(read_pinned("docs/HSK1_LISTENING_PILOT_01.json", DRAFT_PIN))
    review = json.loads(read_pinned("docs/HSK1_DRAFT_REVIEW_MANIFEST.json", REVIEW_PIN))
    for data in (draft, review):
        assert data["status"] == "draft" and data["approval"] == "NOT IMPORTED / NOT APPROVED"
        assert data["gates"] and all(v == "pending" for v in data["gates"].values())
    item, = (x for x in draft["part"]["items"] if x["slot"] == 4)
    overlay = review["choiceOrderRevision"]
    assert overlay["status"] == "candidate-not-applied-to-source"
    assert overlay["identity"] == "preserve-source-option-id"
    revision, = (x for x in overlay["changes"] if x["slot"] == 4)
    sources = [read_pinned(source_path(x), p) for x, p in zip("ABC", SOURCE_PINS, strict=True)]
    candidates = [read_pinned(candidate_path(x), p) for x, p in zip("ABC", CANDIDATE_PINS, strict=True)]
    validate_assets(sources, candidates)
    validate_mapping(item, revision, sources)
    negative_controls(sources, candidates, item, revision)
    print("PASS static: source/candidate pins 3+3, exact visual delta, geometry, source key/overlay mapping, 4 negative controls", flush=True)
    return candidates


def document(candidates, order):
    # Neutral option labels are intentional here; this does NOT establish AT equivalence.
    choices = []
    for display_id, source_id in zip("ABC", order, strict=True):
        data = base64.b64encode(candidates["ABC".index(source_id)]).decode("ascii")
        choices.append(f'<label data-source="{source_id}"><input type="radio" name="choice" value="{display_id}">'
                       f'<span>Phương án {display_id}</span><img alt="" width="240" height="200" '
                       f'src="data:image/svg+xml;base64,{html.escape(data)}"></label>')
    return """<!doctype html><html lang="vi"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; style-src 'unsafe-inline'">
<title>L1 revision candidate QA</title><style>
*{box-sizing:border-box}body{margin:0;padding:12px;font:1rem/1.5 system-ui,sans-serif;color:#263238;background:#fff}
main{max-width:760px;margin:auto}fieldset{min-width:0;margin:0;padding:8px;border:1px solid #667}
legend{max-width:100%;overflow-wrap:anywhere}.bank{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(120px,100%),1fr));gap:8px}
label{min-width:0;min-height:44px;border:2px solid #667;border-radius:6px;padding:4px;display:flex;flex-wrap:wrap;
align-items:center;justify-content:center;gap:4px;cursor:pointer;overflow-wrap:anywhere}
label:focus-within{outline:3px solid #164d92;outline-offset:1px}label:has(input:checked){border-style:double}
img{display:block;width:160px;max-width:100%;height:auto}
</style></head><body><main><h1>Kiểm định hình L1</h1>
<p>Ứng viên chưa duyệt; không phát âm thanh hoặc chấm điểm.</p>
<fieldset><legend>Chọn một phương án</legend><div class="bank">""" + "".join(choices) + "</div></fieldset></main></body></html>"


def run(browser, engine, candidates):
    from playwright.sync_api import expect
    context = browser.new_context(viewport={"width": 320, "height": 800},
                                  offline=True, service_workers="block")
    network, errors = [], []
    def block(route):
        network.append(route.request.url)
        route.abort()
    context.route("http://**/*", block)
    context.route("https://**/*", block)
    page = context.new_page()
    page.on("pageerror", lambda e: errors.append(str(e)))
    views = decodes = 0
    try:
        page.goto("about:blank")
        for order in ORDERS:
            for width, font in ((320, "100%"), (768, "100%"), (320, "200%")):
                page.set_viewport_size({"width": width, "height": 800})
                page.set_content(document(candidates, order), wait_until="load")
                page.evaluate("(font)=>document.documentElement.style.fontSize=font", font)
                views += 1
                assert page.locator("main").inner_text().count("Phương án") == 3
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
                assert page.evaluate("[...document.querySelectorAll('label')].every(e=>e.getBoundingClientRect().height>=44)")
                assert page.locator("label").evaluate_all("(xs)=>xs.map(x=>x.dataset.source)") == list(order)
                radios = page.get_by_role("radio")
                expect(radios).to_have_count(3)
                assert page.locator("input:checked").count() == 0
                sizes, screenshots = [], []
                for i, display in enumerate("ABC"):
                    expect(radios.nth(i)).to_have_accessible_name("Phương án " + display)
                    img = page.locator("label img").nth(i)
                    expected = base64.b64encode(candidates["ABC".index(order[i])]).decode("ascii")
                    expect(img).to_have_attribute("src", "data:image/svg+xml;base64," + expected)
                    info = img.evaluate("""async i=>{
                      let t;try{await Promise.race([i.decode(),new Promise((_,r)=>{t=setTimeout(()=>r(Error('decode timeout')),5000)})])}
                      finally{clearTimeout(t)}const b=i.getBoundingClientRect();
                      return {ok:i.complete&&i.naturalWidth>0&&i.naturalHeight>0,w:b.width,h:b.height}}""")
                    assert info["ok"] and info["w"] >= 100 and abs(info["h"] - info["w"]*200/240) <= 1
                    sizes.append(info["w"])
                    screenshots.append(hashlib.sha256(img.screenshot(animations="disabled")).hexdigest())
                    decodes += 1
                assert max(sizes) - min(sizes) <= 1 and len(set(screenshots)) == 3
                radios.nth(0).focus()
                page.keyboard.press("Space")
                expect(radios.nth(0)).to_be_checked()
                page.keyboard.press("ArrowRight")
                expect(radios.nth(1)).to_be_focused()
                expect(radios.nth(1)).to_be_checked()
                expect(radios.nth(0)).not_to_be_checked()
        assert views == 6 and decodes == 18 and not network and not errors
        print(f"PASS {engine}: {views} views/{decodes} decodes, equal scale, two orders, keyboard/reflow; draft QA only", flush=True)
    finally:
        context.close()


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--static", action="store_true")
    parser.add_argument("--engine", choices=("chromium", "webkit"), default="chromium")
    parser.add_argument("--executable-path")
    args = parser.parse_args()
    candidates = load()
    if args.static:
        return
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        opts = {"headless": True}
        if args.executable_path:
            opts["executable_path"] = args.executable_path
        browser = getattr(p, args.engine).launch(**opts)
        try:
            run(browser, args.engine, candidates)
        finally:
            browser.close()


if __name__ == "__main__":
    main()
