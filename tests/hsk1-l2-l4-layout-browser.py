"""QA-only pinned L2-L4 option layout. No player, answers, scoring or persistence."""
import argparse
import base64
import hashlib
import html
import json
from pathlib import Path
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
PINS = {
    2: "8bcb184ef67bd09d673a826a62153facb91287aec6b4cf97e75c2804d1a46385",
    3: "6a0fe1f4d90b7fe8faabbacd837cb35323c35c2a0e1f3b6d3c058371d9964d75",
    4: "1988f5bbaba102e9332be0d66f827e6908df214609cebd9028be6f5136cb7333",
}
REVIEW_PIN = "f93913c4e9c722e0b7a0e7c07a471ee332a2247a1cbf8703933a1f092e01a23d"
L2_CANDIDATE_PIN = "ddd52587f7abe0e43ff375b8ea1c8bd1eacc99f89af891c28fa1404326c6c957"
L2_BATCH02_PIN = "85d0b7bc21b3fe18f587f14ae8c7bbb902cd9d01b7d3e3ab62014e84da6baa70"
L2_BALANCE_PIN = "815abe3412979188f5a54f02cdb2962039d9eac7b0f7c4b05bbb5ab58f8bb270"
L2_REFERENT_PIN = "328f7f13e1124b40a00dbb055bf4dd355d3a240a488d6478f4952e3eef27a67f"
L2_PINYIN_PIN = "01ba15355492ec3e482d5a7cde468f3ff6f74c512ca57d4b36b33088379609bf"
LETTERS = "ABCDEF"
LAYOUTS = ((320, "100%"), (768, "100%"), (320, "200%"))


def read_pinned(path, pin):
    raw = (ROOT / path).read_bytes()
    sha = hashlib.sha256(f"blob {len(raw)}\0".encode("ascii") + raw).hexdigest()
    assert sha == pin, f"pin mismatch: {path}"
    return raw


def pending(data):
    assert data["status"] == "draft" and data["approval"] == "NOT IMPORTED / NOT APPROVED"
    assert data["gates"] and all(x == "pending" for x in data["gates"].values())


def image_option(option):
    letter = option["id"]
    assert option["path"] == f"docs/hsk1-listening-l3-assets/{letter.lower()}.svg"
    assert option["rights"] == "pending-owner-review"
    raw = read_pinned(option["path"], option["gitBlob"])
    assert len(raw) == option["bytes"]
    svg = ET.fromstring(raw)
    assert svg.tag == "{http://www.w3.org/2000/svg}svg"
    assert (svg.get("width"), svg.get("height"), svg.get("viewBox")) == (
        "240", "200", "0 0 240 200")
    return {"sourceId": letter, "src": "data:image/svg+xml;base64," + base64.b64encode(raw).decode("ascii")}


def text_option(option):
    return {"sourceId": option["id"], "zh": option["text"]["zh"], "pinyin": option["text"]["pinyin"]}


def project(options, order):
    ids = [x["sourceId"] for x in options]
    assert ids == list(LETTERS[:len(ids)]) and len(ids) in (3, 6)
    assert sorted(order) == ids and len(order) == len(ids)
    assert all(set(x) in ({"sourceId", "src"}, {"sourceId", "zh", "pinyin"}) for x in options)
    return [{"displayId": LETTERS[i], **options[ids.index(source)]} for i, source in enumerate(order)]


def distractor_projection(item, change):
    """Replace only non-key options; no answers or feedback in the preview."""
    assert set(change) == {"slot", "itemId", "sourceAnswerId", "replacements", "feedbackVi"}
    assert change["slot"] == item["slot"] and change["itemId"] == item["id"]
    key = item["answerId"]
    assert change["sourceAnswerId"] == key and key in "ABC" and len(key) == 1
    assert item["audio"] is None
    assert [o["id"] for o in item["options"]] == list("ABC")
    replacements = change["replacements"]
    assert [o["id"] for o in replacements] == [c for c in "ABC" if c != key]
    for o in replacements:
        assert set(o) == {"id", "text"}
        assert set(o["text"]) == {"zh", "pinyin", "referenceIds"}
        original = next(x for x in item["options"] if x["id"] == o["id"])
        assert o["text"]["zh"] != original["text"]["zh"]
    mapped = [next((r for r in replacements if r["id"] == o["id"]), o)
              for o in item["options"]]
    key_index = "ABC".index(key)
    assert mapped[key_index] is item["options"][key_index]
    assert len({o["text"]["zh"] for o in mapped}) == 3
    return project([text_option(o) for o in mapped], "ABC")


def check_distractor_negatives(item, change):
    import copy
    controls = []
    bad = copy.deepcopy(change)
    bad["replacements"][0]["id"] = item["answerId"]
    controls.append(bad)
    bad = copy.deepcopy(change)
    bad["itemId"] += "-other"
    controls.append(bad)
    bad = copy.deepcopy(change)
    bad["replacements"][0]["answerId"] = item["answerId"]
    controls.append(bad)
    bad = copy.deepcopy(change)
    bad["replacements"][1]["text"] = next(o["text"] for o in item["options"] if o["id"] == item["answerId"])
    controls.append(bad)
    for bad in controls:
        try:
            distractor_projection(item, bad)
        except AssertionError:
            continue
        raise AssertionError("invalid distractor projection accepted")
    return len(controls)


def balanced_projection(item, distractor, balance):
    """Compose the two draft overlays in memory, preserving source option IDs."""
    assert set(balance) == {"slot", "itemId", "answerId", "text"}
    assert balance["slot"] == item["slot"] and balance["itemId"] == item["id"]
    key = item["answerId"]
    assert balance["answerId"] == key
    f = balance["text"]
    assert set(f) == {"zh", "pinyin", "referenceIds"}
    assert isinstance(f["zh"], str) and isinstance(f["pinyin"], str)
    assert f["zh"] and f["pinyin"]
    previous = distractor_projection(item, distractor)
    key_index = "ABC".index(key)
    assert f["zh"] != previous[key_index]["zh"]
    mapped = [dict(o, zh=f["zh"], pinyin=f["pinyin"]) if i == key_index else o
              for i, o in enumerate(previous)]
    assert [o["sourceId"] for o in mapped] == list("ABC")
    assert all(o is previous[i] for i, o in enumerate(mapped) if i != key_index)
    assert len({o["zh"] for o in mapped}) == 3
    assert all(set(o) == {"displayId", "sourceId", "zh", "pinyin"} for o in mapped)
    return mapped


def check_balance_negatives(item, distractor, balance):
    import copy
    controls = []
    bad = copy.deepcopy(balance)
    bad["answerId"] = next(c for c in "ABC" if c != item["answerId"])
    controls.append(bad)
    bad = copy.deepcopy(balance)
    bad["itemId"] += "-other"
    controls.append(bad)
    bad = copy.deepcopy(balance)
    bad["text"]["answerId"] = item["answerId"]
    controls.append(bad)
    bad = copy.deepcopy(balance)
    bad["text"] = distractor["replacements"][0]["text"]
    controls.append(bad)
    bad = copy.deepcopy(balance)
    bad["text"] = next(o["text"] for o in item["options"] if o["id"] == item["answerId"])
    controls.append(bad)
    for bad in controls:
        try:
            balanced_projection(item, distractor, bad)
        except AssertionError:
            continue
        raise AssertionError("invalid balance projection accepted")
    return len(controls)


def final_l2_projection(item, previous, change, expected_ids):
    """QA-only final wording; preserve option identity, omit feedback."""
    field = "replacements" if item["slot"] == 7 else "replacement"
    assert set(change) == {"slot", "itemId", "sourceAnswerId", field, "feedbackVi"}
    assert change["slot"] == item["slot"] and change["itemId"] == item["id"]
    assert change["sourceAnswerId"] == item["answerId"] and item["audio"] is None
    assert isinstance(change["feedbackVi"], str) and change["feedbackVi"]
    assert [o["sourceId"] for o in previous] == list("ABC")
    assert [o["displayId"] for o in previous] == list("ABC")
    replacements = change[field] if field == "replacements" else [change[field]]
    assert isinstance(replacements, list)
    assert [o["id"] for o in replacements] == list(expected_ids)
    mapped = list(previous)
    for o in replacements:
        assert set(o) == {"id", "text"}
        f = o["text"]
        assert set(f) == {"zh", "pinyin", "referenceIds"}
        assert all(isinstance(f[k], str) and f[k] for k in ("zh", "pinyin"))
        assert isinstance(f["referenceIds"], list) and f["referenceIds"]
        assert all(type(i) is int and i > 0 for i in f["referenceIds"])
        i = "ABC".index(o["id"])
        assert f["zh"] != previous[i]["zh"]
        mapped[i] = dict(previous[i], zh=f["zh"], pinyin=f["pinyin"])
    assert len({o["zh"] for o in mapped}) == 3
    assert [o["sourceId"] for o in mapped] == list("ABC")
    assert [o["displayId"] for o in mapped] == list("ABC")
    assert all(set(o) == {"displayId", "sourceId", "zh", "pinyin"} for o in mapped)
    assert all(o is previous[i] for i, o in enumerate(mapped) if o["sourceId"] not in expected_ids)
    assert sum(o is not previous[i] for i, o in enumerate(mapped)) == len(expected_ids)
    return mapped


def check_final_l2_negatives(item, previous, change, expected_ids):
    import copy
    field = "replacements" if item["slot"] == 7 else "replacement"

    def first(c):
        return c[field][0] if field == "replacements" else c[field]

    controls = []
    bad = copy.deepcopy(change)
    bad["sourceAnswerId"] = next(c for c in "ABC" if c != item["answerId"])
    controls.append(bad)
    bad = copy.deepcopy(change)
    bad["itemId"] += "-other"
    controls.append(bad)
    bad = copy.deepcopy(change)
    bad["slot"] += 1
    controls.append(bad)
    bad = copy.deepcopy(change)
    first(bad)["id"] = next(c for c in "ABC" if c not in expected_ids)
    controls.append(bad)
    bad = copy.deepcopy(change)
    first(bad)["text"]["answerId"] = item["answerId"]
    controls.append(bad)
    bad = copy.deepcopy(change)
    first(bad)["text"]["zh"] = next(o["zh"] for o in previous if o["sourceId"] not in expected_ids)
    controls.append(bad)
    bad = copy.deepcopy(change)
    first(bad)["text"]["zh"] = next(o["zh"] for o in previous if o["sourceId"] == expected_ids[0])
    controls.append(bad)
    bad = copy.deepcopy(change)
    bad["audio"] = "unexpected"
    controls.append(bad)
    for bad in controls:
        try:
            final_l2_projection(item, previous, bad, expected_ids)
        except AssertionError:
            continue
        raise AssertionError("invalid final L2 projection accepted")
    return len(controls)


def load():
    review = json.loads(read_pinned("docs/HSK1_DRAFT_REVIEW_MANIFEST.json", REVIEW_PIN))
    pending(review)
    revision = review["choiceOrderRevision"]
    assert revision["status"] == "candidate-not-applied-to-source"
    assert revision["identity"] == "preserve-source-option-id"
    overlays = {x["slot"]: x for x in revision["changes"] if x["slot"] in (17, 19)}
    assert set(overlays) == {17, 19}
    candidate = json.loads(read_pinned(
        "docs/HSK1_L2_DISTRACTOR_REVISION_CANDIDATE.json", L2_CANDIDATE_PIN))
    assert candidate["format"] == "pvt-hsk1-l2-distractor-revision-v1"
    assert candidate["status"] == "candidate-not-applied-to-source"
    assert candidate["approval"] == "NOT IMPORTED / NOT APPROVED"
    assert candidate["scope"] == "two-items-distractors-only"
    assert candidate["sourceBlob"] == PINS[2]
    assert candidate["gates"] and all(v == "pending" for v in candidate["gates"].values())
    assert [x["slot"] for x in candidate["changes"]] == [6, 10]
    batch02 = json.loads(read_pinned("docs/HSK1_L2_DISTRACTOR_BATCH02.json", L2_BATCH02_PIN))
    assert batch02["format"] == "pvt-hsk1-l2-distractor-batch02-v1"
    assert batch02["status"] == candidate["status"] and batch02["approval"] == candidate["approval"]
    assert batch02["scope"] == "three-items-distractors-only"
    assert batch02["sourceBlob"] == PINS[2] and batch02["priorCandidateBlob"] == L2_CANDIDATE_PIN
    assert batch02["gates"] == candidate["gates"]
    assert [x["slot"] for x in batch02["changes"]] == [7, 8, 9]
    all_changes = candidate["changes"] + batch02["changes"]
    distractors = {x["slot"]: x for x in all_changes}
    assert len(all_changes) == len(distractors) == 5 and set(distractors) == set(range(6, 11))
    balance = json.loads(read_pinned("docs/HSK1_L2_LENGTH_BALANCE_CANDIDATE.json", L2_BALANCE_PIN))
    assert balance["format"] == "pvt-hsk1-l2-length-balance-v1"
    assert balance["status"] == candidate["status"] and balance["approval"] == candidate["approval"]
    assert balance["scope"] == "correct-response-wording-only"
    assert balance["sourcePins"] == [PINS[2], L2_CANDIDATE_PIN, L2_BATCH02_PIN]
    assert balance["gates"] == candidate["gates"]
    assert [x["slot"] for x in balance["changes"]] == list(range(6, 11))
    balances = {x["slot"]: x for x in balance["changes"]}
    referent = json.loads(read_pinned("docs/HSK1_L2_REFERENT_AUDIT_CANDIDATE.json", L2_REFERENT_PIN))
    pinyin = json.loads(read_pinned("docs/HSK1_L2_PINYIN_BALANCE_CANDIDATE.json", L2_PINYIN_PIN))
    assert referent["format"] == "pvt-hsk1-l2-referent-audit-v1"
    assert referent["scope"] == "slot7-referent-wording-only"
    assert pinyin["format"] == "pvt-hsk1-l2-pinyin-balance-v1"
    assert pinyin["scope"] == "slots8-9-pinyin-letter-balance-only"
    assert referent["sourcePins"] == [PINS[2], L2_CANDIDATE_PIN, L2_BATCH02_PIN, L2_BALANCE_PIN]
    assert pinyin["sourcePins"] == [*referent["sourcePins"], L2_REFERENT_PIN]
    for c in (referent, pinyin):
        assert c["status"] == candidate["status"] and c["approval"] == candidate["approval"]
        assert c["gates"] == candidate["gates"]
    assert [x["slot"] for x in referent["changes"]] == [7]
    assert [x["slot"] for x in pinyin["changes"]] == [8, 9]
    final_changes = {x["slot"]: x for x in referent["changes"] + pinyin["changes"]}
    final_ids = {7: "AC", 8: "C", 9: "B"}
    views = []
    candidate_count = negative_count = balance_count = balance_negatives = 0
    final_count = final_negatives = 0
    for part, pin in PINS.items():
        d = json.loads(read_pinned(f"docs/HSK1_LISTENING_PILOT_0{part}.json", pin))
        pending(d)
        assert d["part"]["part"] == part
        assert d["audioPolicy"]["status"] == "script-only"
        assert d["audioPolicy"]["remoteFallbackAllowed"] is False
        p = d["part"]
        assert [x["slot"] for x in p["items"]] == list(range(5*(part-1)+1, 5*part+1))
        bank = [image_option(o) for o in p["options"]] if part == 3 else None
        for item in [p["example"], *p["items"]]:
            assert item["audio"] is None
            options = bank if part == 3 else [text_option(o) for o in item["options"]]
            order = [o["sourceId"] for o in options]
            assert item["answerId"] in order
            views.append((part, item["id"], project(options, order)))
            if part == 2 and item.get("slot") in distractors:
                change = distractors[item["slot"]]
                proposed = distractor_projection(item, change)
                key_index = order.index(item["answerId"])
                assert proposed[key_index] == project(options, order)[key_index]
                assert all(set(o) == {"displayId", "sourceId", "zh", "pinyin"} for o in proposed)
                views.append((part, item["id"], proposed))
                candidate_count += 1
                negative_count += check_distractor_negatives(item, change)
                balanced = balanced_projection(item, change, balances[item["slot"]])
                views.append((part, item["id"], balanced))
                balance_count += 1
                balance_negatives += check_balance_negatives(item, change, balances[item["slot"]])
                if item["slot"] in final_changes:
                    final_change = final_changes[item["slot"]]
                    expected_ids = final_ids[item["slot"]]
                    final = final_l2_projection(item, balanced, final_change, expected_ids)
                    views.append((part, item["id"], final))
                    final_count += 1
                    final_negatives += check_final_l2_negatives(item, balanced, final_change, expected_ids)
            if item.get("slot") in overlays:
                change = overlays[item["slot"]]
                assert part == 4 and change["itemId"] == item["id"]
                assert change["order"] == list("ACB")
                reordered = project(options, change["order"])
                # Mapping verified here, not included in the preview.
                assert [x["sourceId"] for x in reordered if x["sourceId"] == item["answerId"]] == [item["answerId"]]
                assert change["order"].index(item["answerId"]) != order.index(item["answerId"])
                views.append((part, item["id"], reordered))
    assert (candidate_count, negative_count) == (5, 20)
    assert (balance_count, balance_negatives) == (5, 25)
    assert (final_count, final_negatives) == (3, 24)
    assert len(views) == 33 and len({item for _, item, _ in views}) == 18
    assert sum(len(options) for _, _, options in views) == 117
    sample = [{"sourceId": c, "zh": "x", "pinyin": "x"} for c in "ABC"]
    for opts, order in ((sample, "AAC"), (sample, "AB"), (sample, "ABD"),
                        ([{**sample[0], "answerId": "A"}, *sample[1:]], "ABC")):
        try:
            project(opts, order)
        except AssertionError:
            continue
        raise AssertionError("invalid projection accepted")
    print("PASS static: pinned L2/L3/L4 + review + L2 candidate, six pinned SVG, 18 items/33 variants, 73 negative controls", flush=True)
    return views


def document(part, options):
    choices = []
    for o in options:
        display = html.escape(o["displayId"])
        source = html.escape(o["sourceId"])
        if "src" in o:
            body = f'<img alt="" width="240" height="200" src="{html.escape(o["src"])}">'
        else:
            body = (f'<span class="zh" lang="zh-Hans">{html.escape(o["zh"])}</span>'
                    f'<span class="pinyin" lang="zh-Latn-pinyin">{html.escape(o["pinyin"])}</span>')
        choices.append(f'<label data-source="{source}"><span class="head"><input type="radio" '
                       f'name="choice" value="{display}">Phương án {display}</span>{body}</label>')
    return """<!doctype html><html lang="vi"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; style-src 'unsafe-inline'">
<title>HSK1 option layout QA</title><style>
*{box-sizing:border-box}body{margin:0;padding:12px;font:1rem/1.5 system-ui,sans-serif;color:#263238;background:#fff}
main{max-width:760px;margin:auto}fieldset{min-width:0;margin:0;padding:8px;border:1px solid #667}
legend{max-width:100%;overflow-wrap:anywhere}.bank{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,8rem),1fr));gap:8px}
label{min-width:0;min-height:44px;display:flex;flex-direction:column;align-items:center;gap:4px;border:2px solid #667;border-radius:6px;padding:6px;overflow-wrap:anywhere}
.head{display:flex;align-items:center;justify-content:center;gap:4px;flex-wrap:wrap;max-width:100%}
label:focus-within{outline:3px solid #164d92;outline-offset:1px}label:has(input:checked){border-style:double}
.zh{font-size:1.25rem;line-height:1.5}.pinyin{line-height:1.5}.zh,.pinyin{text-align:center;max-width:100%}
img{display:block;width:160px;max-width:100%;height:auto}
</style></head><body><main><h1>Kiểm định bố cục L""" + str(part) + """</h1>
<p>QA dự thảo, không phát âm thanh, không chấm điểm.</p>
<fieldset><legend>Chọn một phương án</legend><div class="bank">""" + "".join(choices) + "</div></fieldset></main></body></html>"


def run(browser, engine, views):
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
    page.on("pageerror", lambda error: errors.append(str(error)))
    count = choices = images = 0
    try:
        page.goto("about:blank")
        for part, item_id, options in views:
            for width, font in LAYOUTS:
                page.set_viewport_size({"width": width, "height": 800})
                page.set_content(document(part, options), wait_until="load")
                page.evaluate("(font)=>document.documentElement.style.fontSize=font", font)
                count += 1
                choices += len(options)
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (part, item_id, width, font)
                assert page.evaluate("""[...document.querySelectorAll('label')].every(e=>{
                  const b=e.getBoundingClientRect();
                  return b.height>=44&&b.width>=44&&e.scrollWidth<=e.clientWidth+1&&b.left>=0&&b.right<=innerWidth})""")
                assert page.locator("label").evaluate_all("(xs)=>xs.map(x=>x.dataset.source)") == [o["sourceId"] for o in options]
                radios = page.get_by_role("radio")
                expect(radios).to_have_count(len(options))
                assert page.locator("input:checked").count() == 0
                if part == 3:
                    assert page.locator("img").count() == 6
                    assert page.locator("img").evaluate_all("(xs)=>xs.map(x=>x.getAttribute('src'))") == [o["src"] for o in options]
                    sizes = page.locator("img").evaluate_all("""async xs=>Promise.all(xs.map(async i=>{
                      await i.decode();const b=i.getBoundingClientRect();
                      return {ok:i.complete&&i.naturalWidth>0&&i.naturalHeight>0,w:b.width,h:b.height}}))""")
                    assert all(x["ok"] and x["w"]>=90 and abs(x["h"]-x["w"]*200/240)<=1 for x in sizes)
                    assert max(x["w"] for x in sizes)-min(x["w"] for x in sizes)<=1
                    images += len(sizes)
                else:
                    assert page.locator("img").count() == 0
                    assert page.locator(".zh").all_text_contents() == [o["zh"] for o in options]
                    assert page.locator(".pinyin").all_text_contents() == [o["pinyin"] for o in options]
                    assert page.locator(".zh[lang='zh-Hans']").count() == len(options)
                    assert page.locator(".pinyin[lang='zh-Latn-pinyin']").count() == len(options)
                for i, o in enumerate(options):
                    # Exact neutral label for picture options; text choices include their visible content.
                    name = "Phương án " + o["displayId"]
                    if part != 3:
                        name += " " + o["zh"] + " " + o["pinyin"]
                    expect(radios.nth(i)).to_have_accessible_name(name)
                radios.nth(0).focus()
                page.keyboard.press("Space")
                expect(radios.nth(0)).to_be_checked()
                page.keyboard.press("ArrowRight")
                expect(radios.nth(1)).to_be_checked()
                expect(radios.nth(1)).to_be_focused()
                expect(radios.nth(0)).not_to_be_checked()
                assert page.locator("input:checked").count() == 1
        assert (count, choices, images) == (99, 351, 108)
        assert not network and not errors
        print(f"PASS {engine}: {count} views/{choices} choices/{images} image decodes, keyboard/reflow; draft QA only", flush=True)
    finally:
        context.close()


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--static", action="store_true")
    parser.add_argument("--engine", choices=("chromium", "webkit"), default="chromium")
    parser.add_argument("--executable-path")
    args = parser.parse_args()
    views = load()
    if args.static:
        return
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        opts = {"headless": True}
        if args.executable_path:
            opts["executable_path"] = args.executable_path
        browser = getattr(p, args.engine).launch(**opts)
        try:
            run(browser, args.engine, views)
        finally:
            browser.close()


if __name__ == "__main__":
    main()
