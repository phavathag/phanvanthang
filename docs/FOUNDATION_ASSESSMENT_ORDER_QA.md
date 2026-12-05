# Foundation — Assessment option-order QA candidate

2026-12-05 · QA ONLY · Not integrated, not release approval.

Exact SHA `c0660da51207d8c48666d6d17d3ad469aedb423a2ddc2917678090626e93008e`: [push #364](https://github.com/phavathag/phanvanthang/actions/runs/47511937301) and [PR #365](https://github.com/phavathag/phanvanthang/actions/runs/47511940764) completed/success 4/4 jobs (test 145648983020/145648995037; browser 145648983189/145648995352). Both test logs confirm exact SHA and L3 weather-preserving candidate integrity PASS. Both L3 alternatives remain unapproved.

## Reproduced defect

Exact `content/foundation.json` blob `d73c52f43da26d5cf320cf1a330d7c2ad2f83770e34fddc428d3e878f7922529`, six lessons / 36 questions, all six canonical answer arrays `[1,0,2,0,1,2]` (B,A,C,A,B,C). Exact `architecture-preview/src/assessment-questions.tsx` blob `409f099b1eac64861ab84a2e33627bcb405d76e6e6e51fa202f5af5e64422780` renders `q.options.map((option,n))` and calls `onAnswer(q.id,n)`. The correct option text after grading comes from `q.options[q.answer]`. Thus a learner who remembers the common position sequence can answer every question in these six lessons without reading the prompts. This is a formative assessment weakness, not observed cheating or proof about learner ability. No changes to historical answers, question IDs, grading, stored attempts or source catalog.

## Isolated improvement and validation

The [QA candidate script](../scripts/check-foundation-assessment-order.mjs) uses a noncryptographic deterministic per-attempt/per-question permutation of canonical indices. An integration would generate a fresh uint32 seed once at explicit attempt start/reset, hold it stable throughout the attempt including rerenders/results, and convert selected display index to canonical index before the existing grade call. Never reorder source arrays or save display indexes. No production import, no random-seed persistence or assessment UI change in this milestone. Seed must not be derived from personal data. The example candidate is not secure randomization or an anti-cheating system.

Actual in-memory JavaScript on the fetched catalog and UI text: 128 fixed seeds, 4608 permutations, 13824 choices mapped, 2304 comparisons with separate JS canonical-grade oracle (all-correct, all-wrong, alternating), all 36 questions visited all 3 correct positions, 12/12 malformed controls rejected. No catalog mutation. Distinct lesson signatures across seeds: foundation-01: 114; foundation-02: 116; foundation-03: 122; foundation-04: 119; foundation-05: 116; foundation-06: 119. A fixed or known seed can still be replayed; no statistical uniformity or security guarantee. The CLI added to CI reads pinned bytes and calls actual `readCatalog` and `gradeLesson` TypeScript; these Node/hash-loader paths have not yet run in this milestone. Initial source-pin check failed on transcription error in UI SHA, corrected against fetched metadata before running. Actual native/physical QA not run. Existing source order remains in Dev.20.19.

## Integration acceptance (future separate dev revision, not implemented)

- Generate/hold a new session-local seed per explicit start or reset; no reshuffle on unrelated rerender, grading, or focus jump. Do not accidentally reseed on Pinyin toggle or route updates. Reset answers/result together; if navigating away, discard attempt safely under current memory-only semantics.
- Preserve canonical option values and IDs in the UI; ensure keyboard navigation follows display order and correctly maps canonical answer. Verify selected choice stays checked after unrelated state changes, no automatic selection, feedback shows canonical correct option. Keep free/learning mode behavior and score/mistake history unchanged. Verify existing V1/V2/V3 fixtures, local offline and physical/native accessibility; re-seal new revision if integrated. A test-passing candidate is not authority to replace pinned Dev.20.19 desktop kit.
- Independent content review Foundation 05/06 remains pending. This is structural assessment QA, not semantic review. Prior external verify-pair is documented PASS outside runner Dec4 in DEVICE_QA; repeat on actual desktop; physical/audio remain pending. No new ZIP byte observation. HSK1 alternatives are isolated; no more variant proliferation. NOT IMPORTED / NOT APPROVED; 10 gates pending, ZIP/migration BLOCKED. 0đ. No merge/deploy/import.

## Follow-up — Dev.20.20

The [separate DEV implementation](DEV2020_ASSESSMENT_ORDER.md) integrates the helper; this page preserves prior QA evidence. Original Dev.20.19 artifacts remain pinned. New CI pending.
