# HSK1 — L1–L4 composed operator QA

2026-12-05 · QA-only · NOT IMPORTED / NOT APPROVED.

## Baseline evidence

`722a26fb270097e13b9a6315c22f3e82bd5a1888c3c59c1277db9e14597da857`: [push #346](https://github.com/phavathag/phanvanthang/actions/runs/47480600414) / [PR #347](https://github.com/phavathag/phanvanthang/actions/runs/47480604061). At the last check both test jobs completed/success and the L3 composed review CLI, L2–L4 layout Chromium/WebKit steps and L3 recognition-packet Chromium native-file/WebKit offline-html steps passed in both workflows. The browser jobs and overall workflows were still in_progress; do not call the whole workflows PASS yet.

## Deterministic operator composition

Packet `docs/HSK1_LISTENING_COMPOSED_QA.json` blob `66b561c53b0269e61bb0e42d7e07b087601c44d20e1fd62b0aa0bbf28ba5cbf2`; checker `scripts/check-hsk1-listening-composed-qa.mjs` blob `7f07401b679e062008c4f632bd75938dd6e7827de7129bc0f6d80fe699def1f7`. Eleven exact JSON sources and three candidate SVGs are pinned. Source manifests remain untouched.

| Part | Composition rule |
|---|---|
| L1 | Original scripts and options; slot4 uses the three pinned equal-scale candidate render assets while preserving original source asset metadata; slot4/5 display CBA. |
| L2 | Original scripts; apply distractor batches, correct-response length balance, slot7 referent revision, then slot8/9 Pinyin balance. Keep original source option IDs and keys. Latest available feedback takes precedence (length-only overlay has no feedback). |
| L3 | Exact composed review packet from previous milestone, plus unchanged six-picture bank. Original source IDs/keys; demo reserved. |
| L4 | Original passages/questions/text options; slot17/19 display ACB. |

The 24 unique item IDs consist of 20 scored slots and four demos (slot null). For separate-item choices, displayId is distinct from sourceOptionId and correctDisplayId is resolved from sourceAnswerId. Display distribution is A5/B5/C5 across L1/L2/L4 only; L3 uses its fixed shared bank. There are 24 original asset pins plus three revised ones, of which 24 assets are active (the three original slot4 render assets are superseded only in this QA view). No source key changes and no scoring implementation. The generated operator packet contains answers and feedback, so it must never be fed directly into a learner preview or public exam runtime. The spoken queue is an isolated projection of 24 items/36 segments (L1/L2 narration, L3 speaker1/speaker2, L4 narration/question); no keys or options or feedback in segments. No synthesized audio, timing or local voice execution.

## Tests and source evidence

- Actual in-memory JS composition, exact packet equality and 18/18 mutation controls rejected (wrong order, stale feedback, superseded response, missing render asset, key, gate, demo, script, queue order/leakage, fake audio and incomplete part). Reopened the newly created blob before lexical checking.
- Read Project hsk3_all.json lines 1–304 and obtained all 300 level-1 rows, IDs 1–300. All 72 final fields matched Hanzi and normalized lexical Pinyin: 317 token occurrences, 94 distinct reference IDs, one field with an alternate reading. Source-projection digest was verified in the previous milestone, not recomputed here. No raw-file digest, no spoken sandhi or independent semantic validation claimed.
- Reopened all three slot4 candidate SVGs at the baseline and checked ASCII, viewBox marker, equal-scale markers and exact GitHub SHA metadata. The persisted CLI additionally verifies the raw Git blob hash and byte count of every original asset and hashes the 14 direct inputs and packet. New Node CLI, original-asset filesystem hash checks and new browser/CI are NOT RUN locally in this turn (prior local container failures documented). New CI step pending.
- Optional owner-side reference check: `node scripts/check-hsk1-listening-composed-qa.mjs --reference /path/to/hsk3_all.json`. Default CI does not require private reference data.

## Limitations and next milestone

The L3 whole-bank literal-edge diagnostic still forces three keys; two feasible assignments. This QA composition is not an assessment of learner ability, native-device functionality, visual recognition, AT equivalence or timing. Independent semantic review, human recognition, native Safari, source rights, full official sample, local voice/physical offline and owner approval remain pending. Next verify exact CI and extend the existing fake-port speech queue regression to use the latest composed 36 segments while retaining original-source regression. Ensure learner-safe preview never projects the full operator packet or answer/feedback fields.

40/40 draft slots +7 demos, 0 audio/0 listening accepted. ZIP/migration BLOCKED; NOT IMPORTED / NOT APPROVED. MASTER BLUEPRINT V1.0 FINAL, Dev.20.19, original source/assets, runtime, catalog/schema, dependencies, learner data, ledger, main and production unchanged. Budget increment 0đ. No merge/deploy/import.
