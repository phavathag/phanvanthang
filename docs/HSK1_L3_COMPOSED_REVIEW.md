# HSK1 L3 — Composed operator review (QA-only)

2026-12-05 · NOT IMPORTED / NOT APPROVED.

## Verified baseline

`45e28484f83628b4af7938dfc72a20825aaa55fe4705ef9db4d9924d79cb8f5a`: [push #344](https://github.com/phavathag/phanvanthang/actions/runs/47476260881) and [PR #345](https://github.com/phavathag/phanvanthang/actions/runs/47476268140), completed/success, 4/4 jobs. The context-revision and shared-bank CLI steps and Chromium native-file/WebKit offline-html recognition packet steps succeeded in both workflows. This does not demonstrate native Safari file opening or human picture recognition.

## Deterministic composition

`docs/HSK1_L3_COMPOSED_REVIEW.json` blob `4773477d882ff3ffeba3b8f923167199444c09c432ea301d88f7046ff9e9cf39`. Checker: `scripts/check-hsk1-l3-composed-review.mjs` blob `ab0b92483ba79050d238bd54ee014bbc97174ef4b0ed0134396f5d5ac5f5048e`.

The packet is an operator-only QA artifact, not a mock-exam runtime or distribution payload. It composes the five pinned JSON sources (L2 references, L3 draft, L3 contrast, slot11 response-order, slots12/14/15 context). The source instruction, example, six source asset IDs/blob pins, item IDs, keys and slot order are retained. Slot11 first uses the contrast candidate and then replaces only its second turn and feedback with the response-order candidate. Slot13 uses contrast. Slots12/14/15 use context. The example and slot15 reply remain byte-equivalent as JSON values. No audio, scoring, schema or catalog change.

Counts: 6 dialogues, 12 turn text fields, 59 token occurrences, 28 distinct reference IDs, 9 changed turns and 5 changed feedback strings. The in-memory JS composition and exact-equality validation executed on the five fetched source JSONs; 20/20 mutation controls rejected (including stale slot11 feedback, wrong key, audio, gate, changed source identity, extra score and corrupted Pinyin). The persisted Node CLI, filesystem SHA verification and new CI have not yet run. Container execution returned ClientError.

## Reference evidence

- Read the first 304 lines of Project `hsk3_all.json`; obtained all 300 level-1 rows, IDs 1–300, without duplicate Hanzi. Normalized Hanzi and lexical Pinyin for all 12 fields matched the actual rows. This checks lexical citation readings, not spoken sandhi, semantic correctness or audio.
- Reconstructed the canonical 300-row projection (id, hanzi, pinyin, pos, level, meaning_vi) and computed its SHA-256 using an in-memory JS implementation that passed the two standard empty-string and abc test vectors. Digest `7a12a734d029131938501395acda8748d7b08ea58d91d378447aefe83acf7466` matches the existing pinned projection. No raw-file digest or local Node `--reference` execution is claimed.
- Directly inspected the extracted text of Project `新版HSK考试大纲1219.pdf`: reference 208 天气, tiānqì, level 1, PDF page 85 (printed page 82); reference 277 怎么样, zěnmeyàng, level 1, PDF page 86 (printed page 83). File service did not provide rendered page images; local container returned ClientError. These are text-extracted locators, not visual page QA, raw-file identity verification or verification of every official syllabus row.
- Earlier CC-CEDICT checks are documented in [context revision](HSK1_L3_CONTEXT_REVISION.md). No source dictionary or syllabus file is copied into GitHub.

Optional owner-side check with the original project reference: `node scripts/check-hsk1-l3-composed-review.mjs --reference /path/to/hsk3_all.json`. The default CI step intentionally does not require the private reference.

## Remaining validity risks

Exact literal picture mentions plus one-use matching still force slots 12, 14 and 15. Two feasible assignments remain. The earlier contextual changes did not improve that measure. Only one dog image prevents isolating quantity comprehension; car is absent from the picture bank; an open weather question still gives one identifiable picture. Do not interpret structural/lexical PASS as score validity. Operator feedback may contain answer keys and QA limitations; never expose it before answering. Independent semantic review, recognition, nonvisual accessibility, native Safari, audio/timing, full official sample, rights, and owner approval remain pending.

Next: verify exact new CI; if green, review final feedback/semantic/recognition and plan cross-part QA-only listening composition. 40/40 draft slots + 7 demos; 0 audio / 0 listening accepted. ZIP/migration BLOCKED. NOT IMPORTED / NOT APPROVED. No merge/deploy/import. Dev.20.19, MASTER BLUEPRINT V1.0 FINAL, source/assets, runtime, catalog/schema, dependencies, learner data, ledger, main and production unchanged. Budget increment 0đ.
