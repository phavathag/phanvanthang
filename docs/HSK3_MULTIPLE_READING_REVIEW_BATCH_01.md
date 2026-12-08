# HSK reference level 3 — multiple-reading sense review, batch 01

2026-12-06 · AI EDITORIAL DRAFT / NOT IMPORTED / NOT APPROVED

## Scope and reproducible evidence

Follow the [500-row reading audit](HSK3_REFERENCE_READING_AUDIT.md). This is the first 15 reference IDs in ascending order from its 37 multiple-reading matches, not 15 additional items in the 500 and not the separate 19 reading differences. The 19 already have [targeted Project PDF reconciliation](HSK3_READING_SOURCE_RECONCILIATION.md). No independent review receipt.

- Actual source bytes reopened, raw SHA-256 checked: `hsk3_all.json` 1510941 bytes, `87af84023a5c1373646483a1e799bc9f35f477049654d86b64a44bb9012bb6d1`; `cedict_1_0_ts_utf-8_mdbg.txt` 9884470 bytes, `0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c`; `新版HSK考试大纲1219.pdf` 4943759 bytes, `d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad`. Match [private pins](PRIVATE_HSK_SOURCE_SNAPSHOT.md). CC-CEDICT/MDBG header license CC BY-SA 4.0; definitions and private source bytes not reproduced.
- Local Python 3.13.5 ad-hoc comparison replicating the earlier display-reading normalization (not exact committed script execution): 500 level-3 IDs, 125498 dictionary rows, 444 single +37 multiple +19 differences reproduced. Checked selected 15 reference meanings against candidate dictionary lines, including all alternate readings. No unsupported candidate syntax in selected level-3 set. Search IDs sorted, no sampling by perceived correctness.
- PyMuPDF coordinate extraction from PDF92–104 (1-based). Selected exact simplified headword (strip only trailing numeric sense marker for lookup) plus NFC-exact reading; preserve marker when found. Actual 15 unique matches, all base level 3, exact reference ID = Project number for these 15, POS set matches Vietnamese reference tags. Assertions checked all 15 (IDs, coordinates, headword, Pinyin, POS, level). Visually opened PDF93 and both rendered row-strip composites (scale 2.2) covering all 15 rows across PDF92–97. No public PDF latest/revision authority verification. No full 500-row coordinate mapping.
- 4 proposed scope/meaning clarifications, 11 no change proposed in the limited reviewed scope. This is same-session evidence, not approval, not a complete lexical or audio review. No source edits, runtime import or change to source-checked counts.

## Batch 01 — evidence and editorial decisions

Number column equals the reference ID for this batch only. PDF page is 1-based (printed page = PDF page minus 3). Dictionary line numbers are 1-based in the exact pinned file, including header. Record matching-sense line(s) where appropriate, not wholesale definitions. A dictionary reading match alone does not authorize other senses, even with identical Pinyin.

| Ref ID / Project no. | PDF page | Matching-sense CC-CEDICT line | Draft decision |
|---:|---:|---:|---|
| 506 | 92 | 45502 | CLARIFY: bǎ classifier and disposal-construction preposition; the grasping verb is a separate usage outside this row's POS. |
| 547 | 93 | 94278 | RETAIN: cǎo noun, grass; do not broaden to unrelated reading. |
| 550 | 93 | 57201 | RETAIN: chá verb, check/look up; distinguish surname and other reading. |
| 551 | 93 | 36776 | CLARIFY: chà poor/fall short; distinguish chā as noun for difference. |
| 583 | 94 | 40324 | RETAIN: dé verb, obtain; keep distinct from ID 587 and particle. |
| 587 | 94 | 40327 | RETAIN: děi necessity; keep distinct from ID 583 and particle. |
| 589 | 94 | 25047 | CLARIFY: dì noun, land/ground; structural particle de is a different reading. |
| 591 | 94 | 25141 | CLARIFY: dìfang place/spot; separate regional/administrative use from core teaching. |
| 614 | 95 | 76405 | RETAIN: fā send/issue; do not conflate with hair reading fà. |
| 640 | 95 | 38160 | RETAIN: gàn do/work; don't add other readings or unrelated senses. |
| 646 | 96 | 54535 | RETAIN: gèng degree adverb; distinguish gēng change. |
| 650 | 96 | 50697 | RETAIN: gùshi narrative; distinguish full-tone dictionary entry. |
| 660 | 96 | 108838 | RETAIN: Project marker 过去2, noun past; do not import verb or suffix senses. |
| 678 | 96 | 109705 | RETAIN: huán return/pay back; surname line 109703 has same normalized reading but not target sense; distinguish hái. |
| 683 | 97 | 54820 | RETAIN: Project marker 会2, noun meeting; do not broaden to modal or kuài. |

## Four proposed Vietnamese teaching glosses (unapplied)

These are new editorial suggestions, not replacements in the private source. Preserve existing reference ID and source-specific Pinyin. Avoid claiming every sense is in level 3.

1. **506 把 bǎ — 量、介**: “Lượng từ cho một số vật có cán/tay cầm hoặc lượng cầm được bằng tay; giới từ dẫn đối tượng được xử lý trong câu chữ 把.” The dictionary also lists a grasping verb, but Project row specifies only classifier/preposition. Don't teach the verb as the assessed sense of this row. Distinguish bà where relevant.
2. **551 差 chà — 形、动**: “Kém, không đạt chuẩn; còn thiếu, chưa đủ so với mốc.” A comparison may quantify a shortfall; do not categorically prohibit verbal comparison. Avoid unqualified Vietnamese noun “chênh lệch” here, because chā is also used for a difference. Keep the two readings/senses explicit in examples and answer keys.
3. **589 地 dì — 名**: “Đất, mặt đất; nơi/chỗ (trong ngữ cảnh phù hợp).” Move the adverbial structural-particle explanation to a separate grammar/sense record for de; do not retain it as a gloss of dì. No merge of records or changes to earlier-level particle teaching.
4. **591 地方 dìfang — 名**: “Nơi, chỗ, địa điểm; phần/chỗ cụ thể.” Distinguish the regional/local-administration sense in a separate note on dìfāng. CC-CEDICT lines 25140 and 25141 distinguish readings. 汉典 presents overlapping place/region senses under a full-tone heading; therefore the proposal is a pedagogical narrowing to the pinned Project reading, not a universal pronunciation rule or assertion that other dictionaries are wrong.

Additional Chinese-Chinese evidence: queried indexed 汉典 entries on 2026-12-06 (search excerpts, not independent human review): [把](https://zdic.net/hans/%E6%8A%8A), [差](https://zdic.net/hans/%E5%B7%AE), [地](https://zdic.net/hans/%E5%9C%B0), [地方](https://zdic.net/hans/%E5%9C%B0%E6%96%B9). Used for sense/POS distinction only; no direct site-access guarantee, no bulk reproduction or reliance on these pages for HSK level. In particular the 地方 entry is not proof of a strict one-tone-one-meaning partition. The proposals remain drafts, with no verified rights or independent acceptance.

## Remaining queue — 22 of 37

704, 705, 708, 722, 725, 731, 774, 775, 787, 793, 797, 821, 844, 875, 908, 921, 963, 968, 975, 981, 984, 992.

Do not mark these as reviewed. Work in subsequent 10–20-item batches, preserve exact pins and source-specific number/sense boundaries. Before applying any change, independently review the 4 proposals, resolve scope/rights and public revision, then verify example/readings/POS/answer ambiguity and audio. The separate 19 differences remain open for meaning/audio/rights/source authority.

## Operational limits

Local source reads, normalization/counts, coordinate assertions and rendered visual review actually executed. No new unit/browser/PWA/native/audio/IME tests for this docs-only milestone. Git ls-remote reproduced DNS failure; no full local checkout, GitHub connector used. New CI not yet verified. No private source/row crops/full dictionary extracts committed. No runtime/learner ID/catalog/schema/FSRS/dependency change, no import/merge/deploy/migrate. No claim of expert review.

## Follow-up — batch 02
[Batch 02](HSK3_MULTIPLE_READING_REVIEW_BATCH_02.md) supersedes this document's remaining-queue status only: 26/37 cumulatively reviewed, 11 pending. Preserve this batch's 15 records and four unapplied proposals; no changes to its source evidence or approval state.

## Follow-up — batch 03 / first-pass closure
[Batch 03 + aggregate](HSK3_MULTIPLE_READING_REVIEW_BATCH_03.md) supersedes the historical remaining-queue status only: 37/37 same-session first-pass reviewed, 11 unapplied proposals, 26 limited retain, 0 approval. Preserve earlier records, source evidence and proposed wording; no prior approval or runtime change implied.
