# HSK1 L3 — Weather-preserving quantity alternative (comparison only)

2026-12-05 · OPERATOR ONLY · DRAFT · NOT IMPORTED / NOT APPROVED.

Exact SHA `f00a703936817755624b32de10f5b0627c159028be57eb3b4ff4d1d83f1c3d73`: prior #360/#361 completed/success 4/4 jobs. [Push #362](https://github.com/phavathag/phanvanthang/actions/runs/47511302474)/[PR #363](https://github.com/phavathag/phanvanthang/actions/runs/47511307308) completed/success after final recheck. Test jobs 145646947494/145646963009: exact checkout SHA and quantity candidate PASS (2→4 assignments, forced 12/14/15→14) verified in logs; both learner-preview Chromium/WebKit steps passed. No independent/native acceptance.

## Issue identified from actual composed scripts

Read all 20 scored spoken scripts (not written options or demos). The explicit weather-term scan (天气、下雨、雨、冷、热、雪、晴、阴、风) finds only slot 15; vehicle/aircraft terms (车、飞机) only slot 14. This bounded literal scan and editorial reading are not official topic coverage. The first quantity candidate removes the only scored spoken weather passage. Reading has weather context (R4 slot38 and R3 slot32); that does not compensate for missing spoken weather assessment.

| Variant | Spoken weather terms | Spoken vehicle terms | Literal assignments | Forced slots |
|---|---|---|---:|---|
| Original | 15 | 14 | 2 | 12,14,15 |
| Earlier C alternative | none | 14 | 4 | 14 |
| New F alternative | 15 | none | 4 | 15 |

New [JSON overlay](HSK1_L3_QUANTITY_WEATHER_CANDIDATE.json) reuses exact previous one-dog [SVG](hsk1-listening-l3-quantity-weather-candidate/f.svg) bytes (same Git blob, neutral F path). Only F in the alternative bank, slot14 turns/feedback and slot12 feedback change. All source item identities, keys, original assets and slot15 weather dialogue stay intact. Reuses exact previously checked one-dog text and Pinyin/reference IDs; no new lexical-source check claimed. Slot6 asks 你怎么去医院？, correct written response 我坐车去医院。; not spoken vehicle vocabulary. F sacrifices explicit scored spoken aircraft/vehicle terms; retains weather. Quantity pair still permits elimination after solving one. No validity, timing, accessibility or human recognition proof.

## Decision and evidence boundary

Original remains QA baseline. Alternatives are mutually exclusive, cannot be stacked. Do not generate further alternatives merely to lower forced counts. Complete original [staged A/B/C review](HSK1_L3_INDEPENDENT_REVIEW.md) first, then separately review alternatives with version-specific assets and neutral labels. Require independent language, recognition/quantity and domain evidence before choosing; retain original if tradeoffs unresolved. No independent responses received.

Exact in-memory JS derive, 20-slot coverage/graph checks and 8/8 invalid mutations rejected. Initial in-memory run failed on wrong nested L2 option lookup; fixed to option.text and reran successfully before commit. Added read-only `node scripts/check-hsk1-l3-quantity-weather-candidate.mjs` to CI; raw Git hashes/Node CLI for new alternative and browser not executed locally. Fresh ZIP stat returned ClientError before size/hash/CRC observation. No raw source copied, no approval, no audio, no scoring; 40/40 slots+7 demos, 10 gates pending. ZIP/migration BLOCKED. Dev.20.19 unchanged, no import/merge/deploy.
