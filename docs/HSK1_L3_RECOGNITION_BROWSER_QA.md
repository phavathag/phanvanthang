# HSK1 L3 — Offline recognition packet browser QA

> Current test commands and exact-SHA failure evidence: [WebKit transport fix](#2026-12-05--webkit-transport-fix). Earlier commands and expected counts below are historical.

2026-12-05 · QA-only · NOT IMPORTED / NOT APPROVED.

## Verified baseline

- `601726f345aa4014e8044a8c294d1e6c84caf19389afab2d05c830dd90465fc9`: [push #336](https://github.com/phavathag/phanvanthang/actions/runs/47452662403), [PR #337](https://github.com/phavathag/phanvanthang/actions/runs/47452669315), completed/success, 4/4 jobs. Node recognition packet self-test passed both runs. Chromium/WebKit L2–L4 layout steps passed both runs.
- `a49f2bc7240cf72e1a5d2a6dc0e83ced590f4c60b05f48e52dd88c6f2485295f`: [push #334](https://github.com/phavathag/phanvanthang/actions/runs/47452225512), [PR #335](https://github.com/phavathag/phanvanthang/actions/runs/47452231154), completed/success, 4/4 jobs; all four final L2 layout steps passed.
- These are baseline results, not results of the new browser test.

## New test

`tests/hsk1-l3-recognition-packet-browser.py`, blob `adf5213bd4b7fe3fa41c4d1125e88f9a0f1eaee272fda4f989d17413ae0e27f7`.

The test invokes the actual pinned Node CLI; it does not handcraft a substitute document. It checks the generator, manifest and six SVG pins, creates four temporary HTML packets (forms A/B × 120/160 CSS px), and tests five malformed CLI invocations for exit 2, empty stdout and FAIL stderr. The temporary files are removed when the test exits. Chromium and WebKit each open the actual local HTML with offline context and service workers blocked. Assertions include:

- Six exact decoded SVG byte sequences in the intended order, six neutral numbered captions, empty image alt, no extra image attributes or answer/source fields.
- Exact CSP, no script/form/input/button/link/audio/embedded document, no HTTP(S) requests or page errors.
- Actual rendered 120/160 CSS px (1 px tolerance), natural 240×200 SVG, proportional height and no horizontal overflow.
- 320 px and 768 px viewport; 320 px with 200% root font. Root font adjustment is not a physical-browser zoom or assistive-technology test.

Expected per engine: 4 CLI packets, 24 panels, 5 invalid-argument controls, 12 rendered views and 72 image decodes.

## Running and evidence

```sh
python tests/hsk1-l3-recognition-packet-browser.py --static
python tests/hsk1-l3-recognition-packet-browser.py --engine chromium
python tests/hsk1-l3-recognition-packet-browser.py --engine webkit
```

Requires existing Node 22, Python 3 and Playwright with corresponding browsers (already provisioned by alpha-ci.yml). Static mode still requires Node. CI uses existing browser jobs; no new dependency, paid API or service.

Local execution attempted but container returned ClientError. New Python/CLI/browser assertions are NOT RUN locally. New exact SHA CI pending. If red, inspect exact failing step and fix rather than bypass. Keep temporary HTML out of repository and send only a single generated form to an independent reviewer if available, not the mapping or source. See [recognition protocol](HSK1_L3_RECOGNITION_PACKET.md).

## Boundaries

Renderability, geometry and content isolation do not establish human recognition, difficulty, accessibility equivalence or official HSK validity. Independent human recognition remains NOT RUN. Empty alt is deliberate for this visual-only QA exercise; separate nonvisual assessment design remains pending. No runtime import, audio creation, source or SVG changes, score changes, or personal-data collection. 40/40 draft slots + 7 demos, 0 audio/0 listening accepted; ZIP/migration BLOCKED, NOT IMPORTED / NOT APPROVED. Dev.20.19, Blueprint, catalog/schema, learner data, ledger and main/production unchanged. No merge/deploy/import. Incremental budget 0đ.

## 2026-12-05 — WebKit transport fix

### Observed failure (exact baseline)

Commit `3532f5cc3a98eb70f1976a14f8987330de69dab856ef6cceed2b97b2cacda524`: [push #338](https://github.com/phavathag/phanvanthang/actions/runs/47455815459) and [PR #339](https://github.com/phavathag/phanvanthang/actions/runs/47455820937) completed/failure. Both test jobs succeeded; all four L2–L4 layout steps passed (99 views/351 choices/108 decodes per engine). Browser jobs 145468875616 and 145468894428 log the exact verified revision. In both jobs the L3 CLI passed (4 packets/24 panels/5 invalid arguments), Chromium passed 12 offline file views/72 image decodes, then the WebKit CLI also passed. WebKit stopped at the first `Page.goto(file://...)` in offline context with `WebKit encountered an internal error`, before any DOM assertions. This establishes the failed navigation, not the underlying WebKit engine defect or native Safari support.

### Revised harness

Test blob `e7e89377a03cc2508e9d15082ac53c0da5bf1ceda48d657cca481247b8fb846c`. Explicit transport selection: Chromium keeps native local-file navigation; WebKit uses about:blank and set_content with the exact UTF-8 bytes read from the temporary CLI-generated file. Both retain offline context, blocked service workers, denied HTTP(S), pinned source/manifest/assets, byte order, neutral labels, CSP, reflow and rendered 120/160 px geometry. There is no automatic fallback after a test failure. The old WebKit native-file attempt remains a recorded failure; the new offline-html mode does not test native-file navigation.

Intrinsic 240×200 and viewBox 0 0 240 200 are now asserted directly from pinned SVG XML and manifest metadata. The browser must report positive natural dimensions, successfully decode within five seconds and meet rendered width/aspect-ratio assertions. This avoids assuming that WebKit naturalWidth/naturalHeight always equal SVG source dimensions (previous R1 harness already allows engine-dependent natural dimensions). No runtime/source/asset changes.

### Current commands (supersede the initial browser commands above)

```sh
python tests/hsk1-l3-recognition-packet-browser.py --static
python tests/hsk1-l3-recognition-packet-browser.py --engine chromium --transport native-file
python tests/hsk1-l3-recognition-packet-browser.py --engine webkit --transport offline-html
```

Optional native-file WebKit diagnostic: `--engine webkit --transport native-file`. Do not report it as passed unless independently verified. The new CI runs the two explicit transports above; 12 views/72 image decodes per engine remain expected, not passed until exact-SHA CI succeeds. Local container execution returned ClientError; no local Python/Playwright result is claimed. No new dependencies.

Recognition by people, native WebKit file opening, physical-device/assistive-technology review, audio/timing, source rights and owner approval remain pending. 40/40 draft slots + 7 demos, 0 audio/0 listening accepted, ZIP/migration BLOCKED, NOT IMPORTED / NOT APPROVED. Dev.20.19, Blueprint, catalog, learner data, schema, dependencies, ledger and main/production unchanged. Budget increment 0đ. No merge/deploy/import.
