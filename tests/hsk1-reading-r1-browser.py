"""Draft-only R1 image and native-control QA. Not an exam UI or WCAG certification."""
import argparse
import base64
import hashlib
import html
import json
from pathlib import Path
from xml.etree import ElementTree
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
DRAFT_PIN = "4fad866af7227723d50c005e4445a77f0029e094bfcb20d32934da67ecde09be"
ASSET_PINS = (
    "7ba1c033fa5b94c2dab992c73794f951630912036aaf33f9cc8919261f8108a6",
    "602e4079e798d5683391a19068048e22b63f8689e7fdd45b401d0cd7cd0d8eba",
    "3e96c9dea62aaa29858f1b8f9a4918f0ae162cb25d8b77c6b12d5524422da614",
    "f97c4a08eea2270cb66e33f4ea9916d25bd81e61ec2a8c347bf421108ef98b5f",
    "976c651c08e0897004f23c286b8e44a1b41610310de21226f0ed31f2137e6388",
    "4ede430b592f22f987764119f81f1558b247de19ac5355b7b0ed57fa35feb22e",
)


def git_blob(raw):
    return hashlib.sha256(f"blob {len(raw)}\0".encode() + raw).hexdigest()


def load():
    raw = (ROOT / "docs/HSK1_READING_PILOT_03.json").read_bytes()
    assert git_blob(raw) == DRAFT_PIN, "R1 draft changed"
    draft = json.loads(raw.decode("utf-8"))
    assert draft["approval"] == "NOT IMPORTED / NOT APPROVED"
    assert all(v == "pending" for v in draft["gates"].values())
    part = draft["part"]
    assert [o["id"] for o in part["options"]] == list("ABCDEF")
    sources = []
    for option, pin in zip(part["options"], ASSET_PINS, strict=True):
        path = f"docs/hsk1-reading-r1-assets/{option['id'].lower()}.svg"
        assert option["path"] == path
        data = (ROOT / path).read_bytes()
        assert len(data) == option["bytes"] and git_blob(data) == pin == option["gitBlob"]
        # Source dimensions are authoritative for these exact pinned vectors.
        svg = ElementTree.fromstring(data)
        assert svg.tag == "{http://www.w3.org/2000/svg}svg"
        assert (svg.get("width"), svg.get("height"), svg.get("viewBox")) == ("240", "200", "0 0 240 200")
        assert (option["width"], option["height"]) == (240, 200)
        sources.append("data:image/svg+xml;base64," + base64.b64encode(data).decode("ascii"))
    return part, sources


def fixture(part, sources, prompt):
    # No answers, scores, feedback or learner state enter the rendered fixture.
    # Image descriptions aid practice accessibility; they do not prove test equivalence.
    esc = html.escape
    choices = "".join(
        f'<label><input type="radio" name="choice" value="{o["id"]}">'
        f'<span>{o["id"]}</span><img src="{src}" alt="{esc(o["altVi"])}" '
        'width="240" height="200"></label>'
        for o, src in zip(part["options"], sources, strict=True)
    )
    return f"""<!doctype html><html lang="vi"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; style-src 'unsafe-inline'">
<title>R1 draft QA</title><style>
* {{ box-sizing: border-box; }}
body {{ margin: 0; padding: 12px; font: 1rem/1.5 system-ui, sans-serif; color: #263238; background: #fff; }}
main {{ max-width: 760px; margin: auto; }}
fieldset {{ min-width: 0; margin: 0; padding: 8px; border: 1px solid #667; }}
legend {{ max-width: 100%; overflow-wrap: anywhere; padding: 0 4px; }}
.bank {{ display: grid; grid-template-columns: repeat(auto-fit, minmax(min(120px, 100%), 1fr)); gap: 8px; }}
label {{ min-width: 0; min-height: 44px; border: 2px solid #667; border-radius: 6px; padding: 4px;
  display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 4px; cursor: pointer; }}
label:focus-within {{ outline: 3px solid #164d92; outline-offset: 1px; }}
label:has(input:checked) {{ border-color: #164d92; border-style: double; }}
label img {{ display: block; width: 120px; max-width: 100%; height: auto; background: #fff; }}
</style></head><body><main>
<h1>R1 — bản thảo kiểm định</h1>
<p>Chỉ kiểm định giao diện mẫu, không chấm điểm.</p>
<fieldset><legend><span lang="zh-CN">{esc(prompt["zh"])}</span>
<span lang="zh-Latn">{esc(prompt["pinyin"])}</span></legend><div class="bank">{choices}</div></fieldset>
</main></body></html>"""


def check_image(img, context):
    # SVG naturalWidth/Height can differ across engines. Require a successful
    # decode, positive reported dimensions and correct rendered geometry.
    # Exact intrinsic dimensions are checked against pinned SVG XML in load().
    info = img.evaluate("""async (i) => {
        let timer;
        let decoded = false;
        try {
            await Promise.race([
                i.decode(),
                new Promise((_, reject) => {
                    timer = setTimeout(() => reject(new Error('decode timeout')), 5000);
                })
            ]);
            decoded = true;
        } catch (_) {
            decoded = false;
        } finally {
            clearTimeout(timer);
        }
        const r = i.getBoundingClientRect();
        return {decoded, complete: i.complete, nw: i.naturalWidth,
                nh: i.naturalHeight, width: r.width, height: r.height};
    }""")
    assert info["decoded"] and info["complete"] and info["nw"] > 0 and info["nh"] > 0, f"{context}: decode failed: {info}"
    assert info["width"] >= 100 and info["height"] > 0, f"{context}: image too small: {info}"
    assert abs(info["height"] - info["width"] * 200 / 240) <= 1, f"{context}: incorrect rendered aspect ratio: {info}"
    return info["nw"], info["nh"]


def expect_bad_image(img, context, reason):
    try:
        check_image(img, context)
    except AssertionError as error:
        assert reason in str(error), f"{context}: wrong failure: {error}"
    else:
        raise AssertionError(f"{context}: invalid image unexpectedly passed")


def run(browser, engine, part, sources):
    context = browser.new_context(viewport={"width": 320, "height": 800}, service_workers="block")
    attempted = []
    def block_network(route):
        attempted.append(route.request.url)
        route.abort()
    context.route("http://**/*", block_network)
    context.route("https://**/*", block_network)
    page = context.new_page()
    errors = []
    dimensions = set()
    page.on("pageerror", lambda error: errors.append(str(error)))
    try:
        for width in (320, 768):
            page.set_viewport_size({"width": width, "height": 800})
            for item in [part["example"], *part["items"]]:
                page.set_content(fixture(part, sources, item["prompt"]), wait_until="load")
                expect(page.locator("legend [lang=zh-CN]")).to_have_text(item["prompt"]["zh"])
                expect(page.locator("legend [lang=zh-Latn]")).to_have_text(item["prompt"]["pinyin"])
                expect(page.get_by_role("radio")).to_have_count(6)
                assert page.locator("input:checked").count() == 0
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
                for o in part["options"]:
                    label = page.get_by_role("radio", name=o["id"] + " " + o["altVi"], exact=True)
                    expect(label).to_be_visible()
                    img = page.locator(f'label:has(input[value="{o["id"]}"]) img')
                    expect(img).to_have_attribute("alt", o["altVi"])
                    dimensions.add(check_image(img, f"{engine} {width}px {item['id']} option {o['id']}"))
                assert page.evaluate("() => [...document.querySelectorAll('label')].every(e => e.getBoundingClientRect().height >= 44)")
            # All six images at equal rendered width; distinct raster output, not a semantic recognizer.
            screenshots = [hashlib.sha256(img.screenshot(animations="disabled")).hexdigest()
                           for img in page.locator("label img").all()]
            assert len(set(screenshots)) == 6
            radios = page.get_by_role("radio")
            radios.nth(0).focus()
            page.keyboard.press("Space")
            expect(radios.nth(0)).to_be_checked()
            page.keyboard.press("ArrowRight")
            expect(radios.nth(1)).to_be_focused()
            expect(radios.nth(1)).to_be_checked()
            expect(radios.nth(0)).not_to_be_checked()
        page.set_viewport_size({"width": 320, "height": 800})
        page.evaluate("document.documentElement.style.fontSize = '200%'")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        assert page.evaluate("() => [...document.querySelectorAll('label')].every(e => e.getBoundingClientRect().height >= 44)")
        # Negative controls: distinguish a bad decode from distorted geometry.
        prompt = part["example"]["prompt"]
        bad_sources = ["data:image/svg+xml;base64,bm90LWFuLXN2Zw==", *sources[1:]]
        page.set_content(fixture(part, bad_sources, prompt), wait_until="load")
        expect_bad_image(page.locator("label img").first, f"{engine} broken SVG", "decode failed")
        page.set_content(fixture(part, sources, prompt), wait_until="load")
        distorted = page.locator("label img").first
        distorted.evaluate("(i) => i.style.height = '25px'")
        expect_bad_image(distorted, f"{engine} distorted SVG", "incorrect rendered aspect ratio")
        assert not attempted and not errors, "Unexpected network request or page error"
        print(f"Observed {engine} SVG natural dimensions: {sorted(dimensions)}; negative controls PASS", flush=True)
        print(f"PASS {engine}: 6 prompts x 2 widths, 6 image decodes and distinct screenshots per width, keyboard and 200% text reflow; draft fixture only", flush=True)
    finally:
        context.close()


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--engine", choices=("chromium", "webkit"), default="chromium")
    parser.add_argument("--executable-path", help="Optional local browser executable for diagnostic QA")
    args = parser.parse_args()
    part, sources = load()
    with sync_playwright() as p:
        opts = {"headless": True}
        if args.executable_path:
            opts["executable_path"] = args.executable_path
        browser = getattr(p, args.engine).launch(**opts)
        try:
            run(browser, args.engine, part, sources)
        finally:
            browser.close()


if __name__ == "__main__":
    main()
