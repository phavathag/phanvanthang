# HSK1 — Offline preview navigation and markup audit (QA-only)

2026-12-05 · NOT IMPORTED / NOT APPROVED.

## Baseline evidence

`f73ad695b6e7a74affbff092f58cecc46083436f32883e969b5fcff6249a598d`: [push #354](https://github.com/phavathag/phanvanthang/actions/runs/47487672683) and [PR #355](https://github.com/phavathag/phanvanthang/actions/runs/47487680609): 2/2 test jobs success, browser learner-preview steps Chromium/WebKit 4/4 success, overall still pending at last check. Both original Node renderer self-tests and all four full preview browser steps succeeded, including 30 actual SVG hash/length checks and 90 image decodes per browser step. #352/#353 completed/success. New navigation is not included in these baseline results.

## Design and scope

- `scripts/render-hsk1-learner-preview.mjs` blob `5b8587b9e5476e54b18fe286c5eb8df48fee552d530f4a70131a31cd3c822ef4`. Default `--html` keeps exactly the old renderer. New opt-in `--navigation-html` generates a static operator layout-review mode: menu of eight parts with question ranges, eight return links, nine neutral heading targets, 44px minimum navigation target height and visible keyboard focus style. Links use only same-document fragments. No scripts, remote links, answer selection, timers, grading or audio. This is review navigation only, not learner exam interaction.
- No changes to underlying source IDs, keys, choices, pictures, text, operator packet, projected DTO, loader, catalog or runtime. The navigation-only additions can be stripped to recover the identical original HTML, including actual SVG data.
- `tests/hsk1-learner-preview-browser.py` blob `fd7cc0956e970d26c7834a0a49f163ea94768cb312e665a40b9c94fa4ef3804e`: keep the original real-assets browser layout assertions, add strict markup tag/attribute/value contract, duplicate-attribute and comment rejection, exact navigation/base round trip, and eight negative HTML mutation cases (hidden, data-answer, comment, script, external link, wrong fragment, duplicate target, misleading accessible name). This is a contract for the known generated documents, not a general-purpose sanitizer. 
- New offline navigation browser check: eight menu jumps via explicitly focused links and Enter, eight return jumps via click, repeated at three layouts. It checks fragment/scroll destination, 44px minimum link heights, no exam controls, no horizontal page overflow and no HTTP(S) requests/page errors. Expected 48 jumps per engine. It does not certify native Safari Tab preferences, screen-reader behavior or physical-device offline use.

## Executed evidence and pending tests

Executed the new JS function bodies on the four exact fetched JSONs and a synthetic 30-token map cycling four fetched real SVGs (same sample scope as previous milestone). Existing renderer's 16/16 negative controls rejected, new navigation counts 16 links/9 targets, determinism and exact restoration of original HTML passed. New Node CLI with all 30 real assets, Python markup controls and Playwright navigation runs have not run locally this turn. Existing CI commands now exercise the revised harness; verify exact SHA before claiming new results.

```sh
node scripts/render-hsk1-learner-preview.mjs --self-test
node scripts/render-hsk1-learner-preview.mjs --navigation-html > /tmp/hsk1-review.html
python tests/hsk1-learner-preview-browser.py --static
python tests/hsk1-learner-preview-browser.py --engine chromium --transport native-file
python tests/hsk1-learner-preview-browser.py --engine webkit --transport offline-html
```

Keep generated files outside runtime and do not distribute as a validated exam. The public repository cannot guarantee secrecy of operator keys. Neutral image labels do not provide equivalent nonvisual assessment. Native WebKit file opening, physical devices, AT, independent recognition and semantic review, audio/timing, rights, official full sample, owner and PR1 native gates remain pending.

Next: verify final baseline #354/#355 and exact new CI, repair any failure without bypass; if green, review consolidated QA gates and choose the next authorized HSK1 task. 40/40 draft slots +7 demos, 0 audio/0 listening accepted, ZIP/migration BLOCKED, NOT IMPORTED / NOT APPROVED. Dev.20.19, MASTER BLUEPRINT V1.0 FINAL, source/catalog/runtime/schema/deps/learner data/ledger/main/production unchanged. Incremental budget 0đ. No merge/deploy/import.
