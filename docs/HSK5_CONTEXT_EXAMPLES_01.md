# HSK5 — contextual examples, lesson 1 batch 01
2026-12-07 · DRAFT / NOT IMPORTED / NOT APPROVED

## Source identity and actual screening
Three mounted private sources matched raw SHA-256:
- hsk3_all.json: 87af84023a5c1373646483a1e799bc9f35f477049654d86b64a44bb9012bb6d1 (1510941 bytes).
- hsk3_hsk5_complete_32_lessons.json: 63267c05b844f9dff2417a64a152dc2400e0ea18625614508b78ab63ed9dd545 (1572530 bytes).
- cedict_1_0_ts_utf-8_mdbg.txt: 0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c (9884470 bytes; CC BY-SA 4.0 header).

Read the entire course JSON and vocabulary JSON with Python 3.13.5. 32 lessons with 50 vocabulary rows each, 1600 distinct IDs exactly the source reference-level-5 set; each of hanzi, pinyin, pos, meaning_vi and level equals its vocabulary record. All 1600 example sentences match the exact repeated title/word template already flagged as a teaching-quality issue in [intake](LESSON_REFERENCE_INTAKE.md). This is a measured exact-template count, not semantic accuracy, error rate, or official HSK coverage.

## New draft
[HSK5_CONTEXT_EXAMPLES_01.json](HSK5_CONTEXT_EXAMPLES_01.json) contains ten newly authored sentences, translations and usage notes, selected dictionary line locators, and explicitly segmented reference-ID sequences. No original source example, dictionary definition or private source file reproduced. First ten vocabulary rows of lesson 1 only, not a coverage or mastery claim. The source's lesson topic does not guarantee all its assigned words are thematic; use genuine illustrative contexts rather than force a single dialogue.

Local one-shot Python checks actually executed (not a committed automated test suite):
- Exact three private source hashes, course size and level-set equality, five field comparisons for every row, exact template count.
- Draft status not imported/not approved, no score, first ten IDs in source order, ten distinct sentences, each target present once in reference-token sequence.
- 65 token occurrences: manually selected IDs at reference levels 1–5, concatenated Hanzi and normalized Pinyin equal draft sentence (NFC, casefold, remove punctuation/space). No automatic word segmentation, POS or semantic verification of all support words; no official index mapping.
- Ten target dictionary line matches: nine normalized readings exact; one scoped underlying-tone versus sandhi distinction for reference ID 2075. CC-CEDICT and the Chinese-Chinese dictionary use bù yào jǐn; private reference uses búyàojǐn. Keep the source unchanged, explain spoken bú before fourth tone. Full-tone reference Pinyin is not a phonetic/audio transcript.
- Exact draft bytes: 4090; raw SHA-256 6f48bd18b3cb81ce74f12b8f010d07fb0b4cc9b8e8274d34a1659798e36e59a0; Git SHA-256 blob cefae96ac9f7cb5eaab205b27fab64bccda8ff8e02439c4937c737158e3e9d91, locally checked and created blob agree.

## Additional dictionary cross-check, accessed 2026-12-07
Selected senses/readings cross-checked against Taiwan MOE Chinese-Chinese dictionary entries (traditional-character source; examples in draft use simplified Mandarin; not authority for HSK scope):
- ID 2012: [白](https://dict.concised.moe.edu.tw/dictView.jsp?ID=253), adverbial use indicating an action in vain.
- ID 2075: [不要緊](https://dict.revised.moe.edu.tw/dictView.jsp?ID=21877), reassurance and underlying tones.
- ID 2078: [不符](https://dict.concised.moe.edu.tw/dictView.jsp?ID=1950), inconsistency.
- ID 2080: [不然](https://dict.concised.moe.edu.tw/dictView.jsp?ID=2248), conjunction for otherwise.
- ID 2082: [不足](https://dict.concised.moe.edu.tw/dictView.jsp?ID=2274), insufficiency.

Remaining five target senses checked against selected CC-CEDICT entries and the private vocabulary only. No external source's example sentence copied. Translation/usage are original draft interpretation, not all senses. This same-session AI pass cannot count as independent review. Do not mark expert-reviewed, source-checked for official scope, or approved.

## Gates
Official source revision dispute and rights gates remain unresolved. No public redistribution of private course or vocabulary JSON. Native speaker/independent review, supporting-word sense/POS, full Pinyin and spoken realization, and source index mapping remain required before any proposed import. 1590 of the 1600 templated source rows have no new replacement in this batch. No learner data, schema, runtime, release candidate or existing catalog change; no import/merge/deploy. Local Git DNS failed exit 128; no full application/browser/PWA execution in this milestone. Check exact CI separately.

## Reproducible pinned audit (2026-12-07)

The draft itself remains byte-identical to the first batch. From exact checkout, run:
```sh
python3 -I -B -S tests/hsk5-context-batch01-test.py
python3 -I -B -S scripts/check-hsk5-context-batch01.py
python3 -I -B -S scripts/check-hsk5-context-batch01.py --private-dir /path/to/private-hsk
```
Windows: use py -3 -I -B -S and a private directory outside checkout. No arguments checks only pinned draft bytes and structural constraints; private_source_checks:null means NOT RUN, not zero findings. The optional directory checks the three exact pinned private snapshots, 32 lesson/1600 ID projection, copied fields, all 1600 template matches, ten draft target IDs/order, token Hanzi and normalized Pinyin, and both target and supporting primary CC-CEDICT reading matches. Checks require regular pinned files, bounded read, before/after fingerprint and hash; changed, missing, wrong directory or malformed data returns exit 2 with generic stderr. Trusted source directory only, not an adversarial filesystem sandbox. No network, writes, source uploads, data import or approval. Output is aggregate only; do not commit private source files.

Actual local Python 3.13.5, six unittest methods PASS, including malformed metadata/IDs, invalid JSON, mismatched pinned bytes, wrong directory, scoped sandhi, exact target locator and support-reading controls. Private mode executed twice with identical stdout SHA-256 a7aa16011493515119f9d1a510306f605b4b4bcca9d3f7a09ecd3edb177e1681. Result: 57 distinct reference IDs, 56 exact primary readings and one scoped sandhi (ID 2075; line 2853 only). 65 occurrences: 64 exact, one sandhi. Reference-level occurrence distribution 1:31, 2:8, 3:9, 4:3, 5:14. These are manually selected token sequences, not an independent tokenizer, lexical-sense or official-level audit. Word boundary, punctuation, pronunciation, full grammar, meaning and rights still require separate review. Selected target lines 9 exact and 1 sandhi. No new examples or approval.

Exact locally executed script Git blob 992315a345125ed1541f08d3ae70ff3a422b66b1537bebda8411e9069e716248 (9261 bytes), test blob aceaa0633083437137288564df4157201f06e8a10ac94b217e1a48f6aa1ea971 (5827 bytes) match created blobs. Draft blob cefae96ac9f7cb5eaab205b27fab64bccda8ff8e02439c4937c737158e3e9d91 unchanged. CI now invokes only public draft/fixture tests, not private audit. Local git ls-remote failed DNS exit128; isolated exact three-file test harness, no full local checkout/build/browser/physical audio/IME. New CI pending. Existing independent review, official-source and rights gates stay open. No merge/deploy/import/migrate.

## Subsequent linguistic review (proposal only)

[HSK5_CONTEXT_EXAMPLES_01_LINGUISTIC_REVIEW.md](HSK5_CONTEXT_EXAMPLES_01_LINGUISTIC_REVIEW.md) records the ten target sense checks, three scoped supporting POS observations and a one-field Pinyin spacing proposal against GB/T 16159-2012. [Proposal JSON](HSK5_CONTEXT_EXAMPLES_01_ORTHOGRAPHY_PROPOSAL.json) is separate, not applied; the exact original draft and pinned audit remain unchanged. No independent receipt, new approved item, official scope or import.
