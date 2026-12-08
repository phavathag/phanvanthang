# HSK1 — Learner preview isolation (QA-only)

2026-12-05 · NOT IMPORTED / NOT APPROVED.

## Verified baseline

`a15766eab1a0241326c941861d9fb3d0448633dc5869ef97f88121a8f11e0760`: [push #350](https://github.com/phavathag/phanvanthang/actions/runs/47481706832) / [PR #351](https://github.com/phavathag/phanvanthang/actions/runs/47481710888) completed/success, 4/4 jobs. Both speech-review Node steps and all eight speech browser steps (two workflows × Chromium/WebKit × source/composed) succeeded. This is fake-port evidence, not native speech or physical-device approval.

## Whitelist projection

`scripts/check-hsk1-learner-preview.mjs` blob `3e84289ffb617c2c8da0e767ba26a27bc4290059a0641dc6a0827093ccccf626`. Reads four exact pinned JSONs: the composed listening packet and three reading pilot files. Validates draft/approval gates, listening audio disabled, reading provenance, part/slot/item IDs, display mappings and candidate asset scope. Constructs fresh objects, without serializing or spreading the operator item into the preview.

| Scope | Count |
|---|---:|
| Parts (L1–L4, R1–R4) | 8 |
| Items (40 scored slots, 7 examples) | 47 |
| Choices, including four shared banks | 93 |
| Image-token choices / text choices | 30 / 63 |
| Visible reading Hanzi fields | 28 |
| Listening transcript fields | 0 |

Listening choices preserve the latest composed order and source identity internally. No script, turns, passage or question is displayed for listening while audio is unavailable. Reading retains only the visible Hanzi prompt, passage, question and choices; cloze blank is preserved. No Pinyin or reference IDs. Shared banks preserve label order. Examples are visibly marked but not solved or preselected; this is deliberately not a functional mock exam. Fixed neutral instructions replace the source instructions that assume a solved example. Interaction and scoring are explicitly disabled, all audio unavailable.

Image choices expose only label, kind, imageToken and neutral accessibleLabel. The 30-token binding registry holds path/hash/length internally, uses the corrected slot4 render assets and does not leave the CLI preview output. The neutral labels are for layout QA and do not demonstrate accessibility equivalence or meaningful nonvisual testing. A renderer is required to show the actual images; do not use the registry as a public payload.

## Tests and limits

Executed in-memory JS on the four exact fetched source JSONs: 8 parts/47 items/93 choices/30 bindings/28 visible fields, 24/24 invalid-source or preview mutation rejections, 2/2 isolation checks. Controls cover gates, changed item/option order, missing candidate render binding, fake audio, invalid reading provenance/blank, unsafe image path, answer/feedback/Pinyin/hash/path injection and hidden listening transcript leakage. Operator sentinels (including speech queue and descriptive alt) do not alter the projection; mutation of an output object or registry does not modify later outputs. The projection is a narrow DTO, not a replacement for complete source validation.

The Node CLI checks the exact four input blob hashes, all 30 active SVG hashes and byte counts before export. An attempted bulk SVG retrieval reached the tool-call limit; filesystem hash validation, Node CLI and browser rendering have not run locally this turn. Added --self-test in existing CI; new exact SHA pending. No image rendering or full visual recognition claim.

```sh
node scripts/check-hsk1-learner-preview.mjs --self-test
node scripts/check-hsk1-learner-preview.mjs --preview
```

The second command emits the minimal layout-only JSON, not the asset registry or operator packet. Do not commit generated previews to runtime or use as learner exams. Public GitHub content is not secret; local data separation only prevents accidental disclosure through this projection. No backend, security guarantee, grading, real audio, timing or distribution is added.

Next: verify exact CI; then implement an offline QA-only renderer from the projection and separately verified token bindings, keeping operator data out of browser payload/DOM. Check actual image decoding, neutral names, reflow at 320/768px and 200% root font, no network, answer/feedback/transcript/Pinyin/metadata isolation, Chromium and WebKit. Human recognition, AT equivalence, native Safari, rights, full official sample, voice and timing, owner and PR1 native-device gates remain pending.

40/40 draft slots +7 demos, 0 audio/0 listening accepted; ZIP/migration BLOCKED, NOT IMPORTED / NOT APPROVED. Dev.20.19, MASTER BLUEPRINT V1.0 FINAL, source/catalog/runtime/schema, learner data, dependencies, ledger, main and production unchanged. Incremental budget 0đ. No merge/deploy/import.
