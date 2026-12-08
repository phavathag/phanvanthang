# HSK1 L3 — Shared picture-bank literal-cue audit

2026-12-05 · QA-only · NOT IMPORTED / NOT APPROVED.

## Baseline

`10361f198ccf2c2c17651dce22d95a4862e7bf36b79e30365c815689be2b2736` — [push #340](https://github.com/phavathag/phanvanthang/actions/runs/47462616969) and [PR #341](https://github.com/phavathag/phanvanthang/actions/runs/47462621673), completed/success, 4/4 jobs. Both browser logs (145491577739 and 145491594151) verify the exact revision and report 12 views/72 decodes per engine per run. Chromium uses native-file; WebKit uses offline-html. WebKit native-file navigation was not tested in the new mode; the previous #338/#339 attempt failed. Human recognition remains NOT RUN.

## Method

New script: `scripts/check-hsk1-l3-shared-bank-cues.mjs` (blob `93c3c4269c8eff2f24afd8884d2a7c2b4ea7451c6cb4a84ad74a7c223859d157`).
It reads exact pinned L2 and L3 drafts plus the two previous L3 candidate overlays. It composes candidate turns only in memory, checking the pending gates, source/option identities, six picture concept IDs, token-to-Hanzi segmentation, speaker order, demo E and unique answer keys. It never writes source data or changes the catalog.

A literal edge means the corresponding picture concept's exact reference ID occurs in either turn. Reserve the demo's E, assume every remaining picture is used once, and enumerate distinct feasible assignments. This is a narrow diagnostic, not a language model of the learner. It does not infer negation, intention, word sense, timing or perception.

| Metric (five scored items) | Source | Contrast | Response-order |
|---|---:|---:|---:|
| First mention matches key | 5/5 | 3/5 | 3/5 |
| Last mention matches key | 5/5 | 5/5 | 4/5 |
| Unique most frequent mention: correct/predictions | 5/5 | 3/3 | 3/4 |
| One eligible picture, correct | 5 | 3 | 3 |
| Globally forced correct picture | 5 | 3 | 3 |
| Feasible one-use assignments | 1 | 2 | 2 |

Current candidate stages still force slots 12, 14 and 15 by the literal-edge rule. The two feasible assignments (slots 11–15) are B,A,D,F,C and D,A,B,F,C. The latter is the source key. These are not estimated learner scores or response probabilities. The response-order change reduces the last-mention shortcut but does not change the feasible assignment count.

A graph-only counterfactual adds an edge from the C-key row (slot 15) to F: two assignments remain because F is forced elsewhere. Adding the reciprocal F-key row (slot 14) to C produces four assignments. This is an abstract graph experiment, not a candidate dialogue or an instruction to force a reciprocal contrast. A natural, unambiguous answer and syllabus alignment take priority over optimizing a diagnostic.

## Evidence and controls

Executed the JS audit core in-memory on the four exact fetched JSON inputs: three stages, five rows each; 17/17 rejection controls passed after correcting one invalid negative-control assumption. One deliberately accepted limitation demonstrates that replacing the slot 15 reply with a semantically different short reply still leaves its question's C edge. Literal analysis alone therefore cannot certify semantic validity. The persisted Node CLI, including raw SHA-256 blob verification, has not been executed locally; container returned ClientError. Added the CLI to the existing CI test job; verify the new exact SHA before claiming CI PASS.

## Next gate

Review slots 12/14/15 for natural dialogue, referent and context clarity, official scope, distractors and whole-bank elimination. Do not alter a natural utterance just to make the cue metric lower. If a defensible revision is available, create a separate pinned candidate and review it before use. Human recognition, audio/timing, physical devices, nonvisual accessibility, native Safari opening, full official sample, rights and owner review all remain pending.

40/40 draft slots + 7 demos; 0 audio/0 listening accepted; ZIP/migration BLOCKED; NOT IMPORTED / NOT APPROVED. Dev.20.19, MASTER BLUEPRINT V1.0 FINAL, source data, assets, catalog/schema, dependencies, learner data, ledger, main and production unchanged. Incremental budget 0đ. No merge/deploy/import.
