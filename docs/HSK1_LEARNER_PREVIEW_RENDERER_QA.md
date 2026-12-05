# HSK1 — Offline layout preview renderer (QA-only)

2026-12-05 · NOT IMPORTED / NOT APPROVED.

## Baseline evidence

`697d73aa70a5b4aac0abf5876b52ee34eb4ad7ca0ec5502d271839d4335b05a2`: [push #352](https://github.com/phavathag/phanvanthang/actions/runs/47487150456) and [PR #353](https://github.com/phavathag/phanvanthang/actions/runs/47487153992). Both test jobs completed/success. Learner-preview --self-test passed in both, including actual 30 SVG hash/length checks. All eight speech browser steps passed. Browser jobs and overall workflows still in_progress at last check; do not claim whole workflows passed.

## Renderer design

- `scripts/render-hsk1-learner-preview.mjs` blob `e3e12c79d52e8f6fb895a9cf4a9661d52d5a193e758d915b0bdfd36786e0a92c`: static offline HTML from the whitelisted DTO and neutral token-to-SVG map.
- `scripts/check-hsk1-learner-preview.mjs` blob `76dfe7235bc901023fc8640036db9c389c0b16073ad01eede1ec2b2d013cd741`: retains prior CLI and adds a loader that returns only projected data and verified SVG bytes keyed by neutral tokens. The operator registry is not returned to renderer or browser.
- HTML has 8 parts, 47 items (40 scored slots, 7 unsolved examples), 93 choices, 30 embedded pictures and 28 visible reading Hanzi fields. Listening scripts are absent. No operator IDs, answers, feedback, lexical Pinyin, source paths or hashes. Shared banks occur once per part. No buttons, forms, audio, scoring, timers or answer storage. Neutral image labels are for visual layout QA only.
- Restrictive CSP, embedded SVG data URIs, no network dependencies. Only geometric SVG tags and allowed attribute/value patterns; reject text, metadata, comments, event handlers, external references and non-geometric content. This is an additional fail-closed check for exact pinned known assets, not a general SVG sanitizer.
- Uses Blueprint colors and responsive CSS; no change to website UI or runtime.

## Executed evidence

The JS renderer core executed on the four exact fetched JSON sources and a synthetic 30-token map cycling four exact fetched SVG samples (L1 original, L1 slot4 revision, L3, R1). All four SVG samples passed geometric validation. Deterministic HTML counts matched, and 16/16 invalid projection/asset mutations rejected. This does not establish that every active real SVG passes the new geometry validator. No local Node CLI, full real-assets render, Python or Playwright execution in this turn.

## New CI browser coverage

`tests/hsk1-learner-preview-browser.py` blob `2c9dc983f7d8c7909b58df31b0463a2927449bd0a979c5df5f5dbd47c880b998` independently derives the exact 30 image sequence from pinned listening/reading operator sources, verifies raw blob hashes/lengths and XML dimensions, opens the actual CLI-generated HTML in an offline context and compares every visible field and option with the projection. Checks neutral labels, exact embedded SVG bytes/order, 47 articles/7 examples/93 choices, 28 reading fields/0 listening fields, CSP, no interactive or active elements, no HTTP(S) requests or page errors, image decode/aspect ratio, no horizontal overflow and no focusable controls. Also checks four invalid CLI arguments and determinism. Temporary HTML is not committed or published.

Layouts: 320px, 768px, 320px with 200% root font. Chromium native-file and WebKit offline-html (known native WebKit file navigation limitation; not a native Safari check). Expected per engine: 3 views, 141 item checks, 279 choice checks, 90 image decodes. New CI results pending.

```sh
node scripts/render-hsk1-learner-preview.mjs --self-test
node scripts/render-hsk1-learner-preview.mjs --html > /tmp/hsk1-preview.html
python tests/hsk1-learner-preview-browser.py --static
python tests/hsk1-learner-preview-browser.py --engine chromium --transport native-file
python tests/hsk1-learner-preview-browser.py --engine webkit --transport offline-html
```

Do not commit generated HTML into runtime or distribute it as a learner exam. Public GitHub data is not secret. Offline emulation, root-font reflow, neutral image labels and fake speech do not establish physical-device/offline/AT/recognition/voice or score validity.

Next: check exact CI and final #352/#353; fix failing validation/layout without bypass. If green, audit preview DOM/payload and plan operator-only review/navigation. 40/40 draft slots +7 demos, 0 audio/0 listening accepted, ZIP/migration BLOCKED, NOT IMPORTED / NOT APPROVED; all human, rights, official sample, audio/timing, AT, device, owner and PR1 native gates pending. Dev.20.19, MASTER BLUEPRINT V1.0 FINAL, source/catalog/runtime/schema/deps/learner data/ledger/main/production unchanged, incremental budget 0đ. No merge/deploy/import.
