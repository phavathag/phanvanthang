# HSK1 L3 — Quantity contrast candidate

2026-12-05 · OPERATOR ONLY · DRAFT / NOT IMPORTED / NOT APPROVED

Baseline #360/#361: test jobs 145645853222/145645868092 completed/success including readiness and composed-review CLI; browser jobs 145645853614/145645867881 in_progress at last check; overall not yet PASS.

## Actual candidate, not a change to the original

In the original composed L3, slot 12 can be solved merely by identifying 狗 because the only dog picture shows two dogs. The isolated JSON overlay [candidate](HSK1_L3_QUANTITY_CANDIDATE.json) and [SVG C](hsk1-listening-l3-quantity-candidate/c.svg) replace only C (rain) in this alternative. The two dog pictures use identical dog geometry and scale; C has one copy centered in the original 240×200 viewport. All original assets and IDs/keys remain unchanged. Slot 12 keeps its dialogue and gets candidate-specific feedback. Slot 15 replaces the weather dialogue with a quantity contrast: 你家有狗吗？ / 有，我家有一只。 Pinyin uses lexical yī; common spoken form yì zhī is explained separately, not certified by audio. No scoring.

## Evidence

Read exact Project hsk3_all.json lines 4–303 (300 distinct level-1 entries). The two unchanged slot-12 fields and two candidate slot-15 fields match their reference IDs, concatenated Hanzi and normalized lexical Pinyin (22 tokens). This is a reference-list comparison, not a fresh official syllabus audit. No source file redistributed. Exact source blob pins are in the candidate. Candidate graph enumerates all one-use assignments of literal picture-word edges, with demo reserved:

| Measure | Original | Candidate |
|---|---:|---:|
| Feasible assignments | 2 | 4 |
| Forced correct slots | 12, 14, 15 | 14 |

The two dog options make the numeral necessary when choosing either dog image without one-use elimination. Still, one correct dog answer can help solve the other by elimination. Slot14 remains forced; repeated category and removal of the weather item reduce topic breadth. No evidence of psychometric improvement; images not independently recognized, audio/timing/native AT not run. Do not mix this candidate with the original A/B/C review; finish that review first, then separately version and review the candidate before any replacement. No blind or human review received.

## QA

In-memory exact-source derivation, ASCII SVG geometry extraction (identical dog group, no scaling), enumeration and 5 exact-equality mutation checks executed. Added read-only `node scripts/check-hsk1-l3-quantity-candidate.mjs` to CI. Raw Git blob hashes, Node CLI, browser render and full official sample not run locally; container ClientError. GitHub supplied candidate SVG blob 5cec33931e479526f69fc56c1400a4348ac911f31510adadec3b66558b3b2c8f. No new archive byte observation. All ten gates pending; no release authorization. Dev.20.19 unchanged.

## Follow-up

See [weather-preserving comparison](HSK1_L3_QUANTITY_WEATHER_CANDIDATE.md). Original remains QA baseline; alternatives are mutually exclusive. Explicit weather terms in scored spoken scripts occur only at slot15. C loses them; F retains weather at the cost of vehicle/aircraft terms. Neither accepted.
