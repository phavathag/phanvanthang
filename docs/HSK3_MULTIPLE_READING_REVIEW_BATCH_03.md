# HSK reference level 3 — multiple-reading sense review, batch 03 and closure of first-pass queue

2026-12-06 · AI EDITORIAL DRAFT / NOT IMPORTED / NOT APPROVED

## Scope and evidence

Follow [batch 01](HSK3_MULTIPLE_READING_REVIEW_BATCH_01.md), [batch 02](HSK3_MULTIPLE_READING_REVIEW_BATCH_02.md) and [reading audit](HSK3_REFERENCE_READING_AUDIT.md). This batch covers the remaining 11 of 37 multi-reading matches in the original 500-ID reference set (ascending positions 27–37). This closes only the targeted first-pass review queue, not the official syllabus, full semantic audit, or approval gate.

- Actual private files reopened: vocabulary 1510941 bytes/raw SHA-256 `87af84023a5c1373646483a1e799bc9f35f477049654d86b64a44bb9012bb6d1`; CC-CEDICT 9884470 bytes/`0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c`; Project syllabus PDF 4943759 bytes, 406 pages/`d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad`. All three match pinned hashes. CC-CEDICT/MDBG CC BY-SA 4.0 header per original audit; no full definitions/source bytes/crops committed.
- Local Python3.13.5: reran exact existing audit script and existing six synthetic unit tests (6/6 PASS, no skips). Recomputed Git SHA-256 blobs script `c69d2ef2c108f14cae28a3c905423026c06d82fa1c0ce1d2851d74de852da86e` (5835 bytes), tests `e7d16e47811d8b7ed9009f8dd8a19f479f6a75ef6bf06dfcc1e4cee2b0801a15` (4754 bytes), equal to pinned earlier commit. Actual JSON stdout SHA-256 `cd18addd7dd7053ab0459ea9d3c38882c41989ec68ff04b6e33eb08511300877` including newline, identical to original report: 500 IDs/499 headwords, 125498 dictionary rows, 444 single +37 multi +19 reading differences. Read all 30 candidate-line visits for remaining 11, including alternate readings and same-reading variants. No unsupported candidate syntax in selected set.
- PyMuPDF coordinate extraction on PDF92–104, filter tall watermark spans (height <25 PDF points), exact simplified headword and NFC Pinyin. Actual unique-row/number/base level/ordered POS/Hanzi/Pinyin assertions 11/11 PASS. Rendered two row-strip composites at scale2.8 and opened both, all 11 rows on PDF100–104 visually inspected. 9 same numbers, 2 differences (875→876,992→990), specific to pinned Project PDF. No public PDF revision comparison, no official/latest authority determination.
- Same-session editorial decisions: four new proposed clarifications, seven retain in narrow reviewed scope. No independent receipts, content/audio acceptance or source-checked increment.

## Batch 03 evidence

PDF page 1-based (printed page = PDF page minus 3); dictionary line 1-based including header. Reference IDs and PDF numbers are not learner IDs. Matching-sense line is a coordinate, not a license or approval.

| Ref ID | Project no. | PDF page | Matching CC-CEDICT line | Project POS | Draft decision |
|---:|---:|---:|---:|---|---|
| 821 | 821 | 100 | 47530 | 动 | RETAIN — sǎo sweep; distinguish bound sao4 broom. |
| 844 | 844 | 101 | 14266 | 动 | CLARIFY — shuā brush/scrub/swipe; brushing teeth requires 刷牙, not an unconditional gloss for 刷. |
| 875 | 876 | 101 | 69574 | 介 | CLARIFY — wèi for/on behalf of/because of; distinguish wéi do/act; variant line 71522 is not a separate target. |
| 908 | 908 | 102 | 98295 | 动、形 | RETAIN — xíng acceptable/capable; walking/going often occurs in compounds; distinguish háng and héng. |
| 921 | 921 | 103 | 118804 | 量 | RETAIN — yè page as classifier; don't assess the head meaning xié. |
| 963 | 963 | 104 | 121827 | 形 | RETAIN — zāng dirty; distinguish zàng internal organs, a different traditional character. |
| 968 | 968 | 104 | 113269 | 动、后缀 | RETAIN — zhǎng grow; suffix denoting a leader/head in compounds; distinguish cháng long. |
| 975 | 975 | 104 | 19103 | 副 | RETAIN — zhǐ only; distinguish zhī classifier and other variants. |
| 981 | 981 | 104 | 3266 | 名 | CLARIFY — zhōng middle/within; exclude zhòng hit/strike and same-reading proper-name line 3265 from target sense. |
| 984 | 984 | 104 | 81900 | 量 | RETAIN — zhǒng classifier for kinds/types; distinguish zhòng plant and noun seed. |
| 992 | 990 | 104 | 31298 | 后缀 | CLARIFY — neutral zi suffix, not zǐ son/child. |

## Four proposed Vietnamese teaching glosses (unapplied)

1. **844 刷 shuā — 动:** “Chải, cọ, chà; quẹt (thẻ, trong tổ hợp phù hợp).” Teach “đánh răng” through 刷牙, not as the standalone meaning of every instance of 刷. Distinguish the noun for a brush, and the alternate shuà entry, from the current verb target.
2. **875 为 wèi — 介:** “Vì, cho, thay mặt/giúp cho; dẫn nguyên nhân, đối tượng hưởng lợi hoặc mục đích của hành động.” Remove an unqualified “làm” gloss from the target; explain wéi separately when teaching the corresponding sense. A Vietnamese expression such as “làm cho ai” must be analyzed as a whole construction rather than making wèi mean “do”.
3. **981 中 zhōng — 名:** “Giữa, ở giữa; bên trong một phạm vi.” Do not assess “trúng” under zhōng. Distinguish zhòng in trúng đích/trúng thưởng; keep source-specific reading and POS.
4. **992 子 zi — 后缀:** “Hậu tố cấu tạo từ, thường tạo danh từ; không có nghĩa độc lập cố định trong cách dùng này.” Distinguish zǐ for son/child; do not assume every occurrence of 子 is neutral. Use familiar examples such as 桌子/椅子 only after lesson scope and answer-key review.

Chinese-Chinese evidence consulted 2026-12-06 via indexed entries in 汉典: [刷](https://zdic.net/hans/%E5%88%B7), [为](https://zdic.net/hans/%E4%B8%BA), [中](https://zdic.net/hans/%E4%B8%AD), [子](https://zdic.net/hans/%E5%AD%90); also [刷牙, Taiwan MOE Revised Mandarin Dictionary](https://dict.revised.moe.edu.tw/dictView.jsp?ID=133791&la=0&powerMode=0). Used to distinguish readings, sense and POS, not to establish HSK level or rights. Search excerpts, not human review. No categorical claim that all uses of a reading are confined to the teaching gloss. Examples remain draft illustrations, not level-verified or scoring-approved.

## First-pass queue reconciliation

| Batch | Reviewed IDs | Proposals | Retain in limited scope | Number differences |
|---|---:|---:|---:|---:|
| 01 | 15 | 4 | 11 | 0 |
| 02 | 11 | 3 | 8 | 3 |
| 03 | 11 | 4 | 7 | 2 |
| Total | 37 | 11 | 26 | 5 |

Local actual assertions: the 15+11+11 ID lists are disjoint, their concatenation equals the exact 37-row audit queue, the 11 proposal IDs are unique and within it, and none of the 37 overlap the separate 19 READING_DIFFERENCE IDs. The latter still require meaning/audio/rights/authority review; their eight number differences are a separate observation. Do not add the five multi-reading reference-to-Project differences to the 50 HSK1/2 public-versus-Project disputes or treat this partial mapping as a whole-catalog crosswalk.

Pending editorial proposals: 506/551/589/591 (batch 01), 704/722/731 (batch 02), 844/875/981/992 (batch 03). All 11 remain unapplied, including the nuance about 地方 in batch 01. Independent sense-specific review of the proposals, verification of examples and grading ambiguity, source authority, rights and actual audio remain required. Retain is not approve; first-pass queue completion does not cover the 444 single-reading matches semantically. No automatic edits, no runtime import, no change to source-checked counts. Prioritize already-open independent review gates before expanding content.

## Operational limits

Local exact audit and six existing unit tests, source hash checks, coordinate/ID/POS/queue assertions and rendered inspection actually executed. Git ls-remote reproduced DNS failure; no full local checkout. No new browser/PWA/native/audio/IME acceptance. No public PDF bytes or official latest authority verified. Docs-only milestone; no change to runtime/build dev.20.52/update-qa, Blueprint, core/FSRS/CAS, catalog/IDs/schema/deps, learner state or candidate/main/production. No merge/deploy/import/migrate; 0đ. Exact new commit CI not yet verified.
