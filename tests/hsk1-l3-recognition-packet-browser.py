"""QA-only: render the actual pinned recognition packet CLI output, offline."""
import argparse
import hashlib
import json
import subprocess
import tempfile
from pathlib import Path
from urllib.parse import unquote_to_bytes
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
SCRIPT = "scripts/hsk1-l3-recognition-packet.mjs"
SCRIPT_PIN = "064203d93bd45fb5a1270a962de4e06faae00f6f054f81bb27c884b362177949"
MANIFEST_PIN = "6a0fe1f4d90b7fe8faabbacd837cb35323c35c2a0e1f3b6d3c058371d9964d75"
ORDERS = {"A": "DAFCEB", "B": "CBEAFD"}
LAYOUTS = ((320, "100%"), (768, "100%"), (320, "200%"))
PREFIX = "data:image/svg+xml,"


def read_pinned(path, pin):
    data = (ROOT / path).read_bytes()
    sha = hashlib.sha256(f"blob {len(data)}\0".encode("ascii") + data).hexdigest()
    assert sha == pin, f"pin mismatch: {path}"
    return data


def cli(*args):
    return subprocess.run(["node", SCRIPT, *args], cwd=ROOT, capture_output=True, timeout=15)


def load_packets(directory):
    read_pinned(SCRIPT, SCRIPT_PIN)
    manifest = json.loads(read_pinned("docs/HSK1_LISTENING_PILOT_03.json", MANIFEST_PIN))
    assert manifest["status"] == "draft"
    assert manifest["approval"] == "NOT IMPORTED / NOT APPROVED"
    assert all(value == "pending" for value in manifest["gates"].values())
    assets = {}
    for opt in manifest["part"]["options"]:
        letter = opt["id"]
        assert opt["path"] == f"docs/hsk1-listening-l3-assets/{letter.lower()}.svg"
        assert opt["rights"] == "pending-owner-review"
        raw = read_pinned(opt["path"], opt["gitBlob"])
        assert len(raw) == opt["bytes"]
        svg = ET.fromstring(raw)
        assert svg.tag == "{http://www.w3.org/2000/svg}svg"
        assert (svg.get("width"), svg.get("height"), svg.get("viewBox")) == ("240", "200", "0 0 240 200")
        assert (opt["width"], opt["height"]) == (240, 200)
        assets[letter] = raw
    assert list(assets) == list("ABCDEF")
    assert len(set(assets.values())) == 6

    packets = []
    for form, order in ORDERS.items():
        for width in (120, 160):
            result = cli("--form", form, "--width", str(width))
            assert result.returncode == 0 and not result.stderr, (form, width)
            document = result.stdout.decode("utf-8", errors="strict")
            assert document.startswith("<!doctype html>") and document.endswith("</body></html>\n")
            assert not any(token in document for token in ("answerId", "sourceId", "feedbackVi", "referenceIds", "altVi"))
            target = directory / f"form-{form}-{width}.html"
            target.write_bytes(result.stdout)
            packets.append((form, width, target, [assets[c] for c in order]))
    assert len(packets) == 4

    bad_args = ((), ("--form", "C", "--width", "120"),
                ("--form", "A", "--width", "90"),
                ("--form", "A", "--width", "120", "extra"),
                ("--self-test", "extra"))
    for args in bad_args:
        result = cli(*args)
        assert result.returncode == 2 and not result.stdout and result.stderr.startswith(b"FAIL:")
    print("PASS CLI: 4 packets/24 panels, 5 invalid argument cases; no files outside temporary directory", flush=True)
    return packets


def run(browser, engine, packets, transport):
    assert transport in ("native-file", "offline-html")
    context = browser.new_context(viewport={"width": 320, "height": 800},
                                  offline=True, service_workers="block")
    network, errors = [], []

    def blocked(route):
        network.append(route.request.url)
        route.abort()

    context.route("http://**/*", blocked)
    context.route("https://**/*", blocked)
    page = context.new_page()
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("request", lambda request: network.append(request.url)
            if request.url.startswith(("http:", "https:")) else None)
    views = images = 0
    try:
        for form, requested_width, path, expected in packets:
            for viewport, font in LAYOUTS:
                page.set_viewport_size({"width": viewport, "height": 800})
                if transport == "native-file":
                    page.goto(path.as_uri(), wait_until="load")
                    assert page.url == path.as_uri()
                else:
                    # WebKit's Linux offline file:// navigation failed before DOM
                    # assertions in both #338/#339. Read the actual CLI output,
                    # not a re-created document. No fallback on assertion errors.
                    page.goto("about:blank")
                    document = path.read_bytes().decode("utf-8", errors="strict")
                    page.set_content(document, wait_until="load")
                    assert page.url == "about:blank"
                page.evaluate("(font) => document.documentElement.style.fontSize = font", font)
                assert page.locator("html").get_attribute("lang") == "vi"
                assert page.locator("h1").inner_text() == f"Phiếu nhận diện hình — {form}"
                assert "Không phải đề thi" in page.locator("p").inner_text()
                policy = page.locator("meta[http-equiv='Content-Security-Policy']").get_attribute("content")
                assert policy == "default-src 'none'; img-src data:; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"
                assert page.locator("script, form, input, button, a, audio, video, iframe, object, embed, "
                                    "[data-source], [title], [aria-label], [aria-labelledby]").count() == 0
                assert page.locator("main > figure").count() == 6
                assert page.locator("figcaption").all_text_contents() == [f"Hình {i}" for i in range(1, 7)]
                pics = page.locator("main > figure > img")
                assert pics.count() == 6
                assert pics.evaluate_all("(xs) => xs.every(i => i.getAttribute('alt') === '')")
                assert pics.evaluate_all("(xs) => xs.every(i => [...i.attributes].map(a=>a.name).sort().join(',') === 'alt,height,src,width')")
                urls = pics.evaluate_all("(xs) => xs.map(i => i.getAttribute('src'))")
                assert all(url.startswith(PREFIX) for url in urls)
                assert [unquote_to_bytes(url[len(PREFIX):]) for url in urls] == expected
                sizes = pics.evaluate_all("""async xs => Promise.all(xs.map(async i => {
                  let timer;
                  try {
                    await Promise.race([i.decode(), new Promise((_, reject) => {
                      timer = setTimeout(() => reject(Error('decode timeout')), 5000);
                    })]);
                  } finally { clearTimeout(timer); }
                  const b = i.getBoundingClientRect();
                  return {ok:i.complete, nw:i.naturalWidth, nh:i.naturalHeight,
                          w:b.width,h:b.height,left:b.left,right:b.right};
                }))""")
                # Intrinsic 240x200 is verified from exact pinned SVG XML above.
                # WebKit can report layout-dependent natural dimensions for SVG.
                assert all(s["ok"] and s["nw"] > 0 and s["nh"] > 0 for s in sizes)
                assert all(abs(s["w"] - requested_width) <= 1
                           and abs(s["h"] - requested_width * 200 / 240) <= 1
                           and s["left"] >= 0 and s["right"] <= viewport for s in sizes), (form, requested_width, viewport, font, sizes)
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (form, requested_width, viewport, font)
                assert page.evaluate("""[...document.querySelectorAll('figure,figcaption')].every(e => {
                    const b=e.getBoundingClientRect();
                    return b.left>=0 && b.right<=innerWidth && e.scrollWidth<=e.clientWidth+1;
                })""")
                views += 1
                images += len(sizes)
        assert (views, images) == (12, 72)
        assert not network and not errors, (network, errors)
        print(f"PASS {engine} ({transport}): {views} offline views/{images} pinned image decodes; 120/160px, neutral labels, reflow; recognition NOT RUN", flush=True)
        if transport == "offline-html":
            print("Native file navigation NOT RUN in this mode", flush=True)
    finally:
        context.close()


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--engine", choices=("chromium", "webkit"), default="chromium")
    parser.add_argument("--static", action="store_true")
    parser.add_argument("--transport", choices=("native-file", "offline-html"), default="native-file")
    args = parser.parse_args()
    with tempfile.TemporaryDirectory(prefix="pvt-l3-qa-") as tmp:
        packets = load_packets(Path(tmp))
        if args.static:
            return
        from playwright.sync_api import sync_playwright
        with sync_playwright() as p:
            browser = getattr(p, args.engine).launch(headless=True)
            try:
                run(browser, args.engine, packets, args.transport)
            finally:
                browser.close()


if __name__ == "__main__":
    main()
