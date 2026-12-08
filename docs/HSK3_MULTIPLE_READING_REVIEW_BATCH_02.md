# HSK reference level 3 — multiple-reading sense review, batch 02

2026-12-06 · AI EDITORIAL DRAFT / NOT IMPORTED / NOT APPROVED

## Scope and evidence

Follow [batch 01](HSK3_MULTIPLE_READING_REVIEW_BATCH_01.md) and [reading audit](HSK3_REFERENCE_READING_AUDIT.md). Select the next 11 ascending IDs of the 37 multi-reading matches (positions 16–26), not new entries beyond the original 500.

- Actual private source bytes reopened and raw size/SHA-256 verified on 2026-12-06: vocabulary 1510941 bytes, `87af84023a5c1373646483a1e799bc9f35f477049654d86b64a44bb9012bb6d1`; CC-CEDICT 9884470 bytes, `0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c`; Project syllabus PDF 4943759 bytes, 406 pages, `d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad`. Match the private snapshot. No private source bytes or dictionary definitions committed.
- Local Python 3.13.5 ad-hoc reproduction of display-reading normalization (not a rerun of the exact committed script) checked 500 reference IDs / 499 headwords, 125498 dictionary rows, reproduced 444 single / 37 multiple / 19 differences; no unsupported candidate syntax among selected level-3 readings. Verified exact ascending positions of these 11 and inspected all 24 candidate-line visits, matching the intended reading and meaning rather than a surname or unrelated reading.
- PyMuPDF coordinate extraction PDF92–104 (1-based), exact Hanzi and NFC Pinyin; filter tall watermark text from row extraction. First coordinate assertion failed for ID793 because an overlapping diagonal watermark was collected into the Pinyin cell; reran after filtering tall spans (height <25 PDF points), all 11 unique row/number/NFC/base-level/ordered POS-with-parentheses checks passed. Rendered and actually opened two composites (scale 2.8) of all 11 rows on PDF97–99, confirming text, number, level and POS including parentheses. 8 reference IDs equal the pinned Project PDF number; 3 differ. Not a crosswalk of all 500 entries, not verification of public PDF bytes/latest/authority.
- Same-session editorial scope only: three proposed clarifications (IDs 704, 722, 731), eight retain in reviewed core scope; 708 and 775 retain but with explicit higher-level POS boundaries. No automatic correction, independent approval, audio acceptance, runtime change, or rights determination.

## Batch 02 — evidence and decisions

PDF page is 1-based (printed page = PDF page minus 3). Dictionary lines are 1-based including headers of the pinned file. These are source-specific coordinates, not learner IDs.

| Ref ID | Project no. | PDF page | Matching CC-CEDICT line | Project base / additional POS | Draft decision |
|---:|---:|---:|---:|---|---|
| 704 | 704 | 97 | 100340 | 3 量 | CLARIFY — jiǎo money unit; angle/corner is a noun sense, not the classifier being assessed. |
| 705 | 705 | 97 | 91255 | 3 名 | RETAIN — jiǎo foot; do not conflate with jué (role variant). |
| 708 | 708 | 97 | 83648 | 3 量、名; (4 动) | RETAIN — jié segment/classifier/festival; do not assess economizing verb as base-level meaning. |
| 722 | 722 | 98 | 19042 | 3 量 | CLARIFY — jù classifier for utterances/sentences; distinguish noun use and gōu. |
| 725 | 725 | 98 | 17462 | 3 名 | RETAIN — kǎ card; exclude unrelated blocking verb or qia3 from this target. |
| 731 | 731 | 98 | 19187 | 3 连; (5 副) | CLARIFY — kě adversative conjunction, not the ability/permission gloss; emphasis adverb separately at level 5. |
| 774 | 776 | 99 | 17081 | 3 名 | RETAIN — nán south; surname line 17079 not target, na1 different reading. |
| 775 | 778 | 99 | 116795 | 3 形; (6 动) | RETAIN — nán difficult; do not add level-6 verb or nàn calamity as base-level senses. |
| 787 | 787 | 99 | 29927 | 3 名 | RETAIN — nǚrén woman; distinguish neutral-tone wife entry (not a universal tone/sense rule). |
| 793 | 793 | 99 | 90507 | 3 形 | RETAIN — pàng fat/plump; alternate pán not target. |
| 797 | 800 | 99 | 121394 | 3 动 | RETAIN — qí ride astride; distinguish the dictionary's alternate ji4 entry. |

The three number differences (774→776, 775→778, 797→800) are reference-to-pinned-Project differences, not new public-versus-Project disputes. Do not merge them with the 50 HSK1/2 public revision disputes or the separate eight coordinates in the 19-reading-difference review. Do not change IDs.

## Three unapplied teaching proposals

These are original draft wording, not edits to the reference. The example fragments below illustrate only the target construction; no full example-level or scoring approval.

1. **704 角 jiǎo (量)** — “Hào: đơn vị tiền tệ bằng một phần mười nhân dân tệ.” E.g. 五角钱. Keep “góc” as an explicitly separate noun sense if later supported by the appropriate scope; do not grade it under this classifier row.
2. **722 句 jù (量)** — “Lượng từ dùng để đếm câu nói/câu văn.” E.g. 一句话. Avoid a generic noun-only gloss; distinguish the independent word 句子.
3. **731 可 kě (连)** — “Nhưng, tuy nhiên (liên từ biểu thị chuyển ý đối lập).” Draft example 我想去，可今天没时间。 The source reference currently gives an ability/permission meaning; that does not match the targeted conjunction. Treat it as a separate usage, not a replacement of all meanings of 可. Parenthesized 副 at level 5: emphasis usage not a required base-level target. Do not infer that every usage in a dictionary entry is at level 3.

Additional Chinese-Chinese evidence queried 2026-12-06 via indexed 汉典 entries: [角](https://zdic.net/hans/%E8%A7%92), [句](https://zdic.net/hans/%E5%8F%A5), [可](https://zdic.net/hans/%E5%8F%AF), [节](https://zdic.net/hans/%E8%8A%82), [难](https://zdic.net/hans/%E9%9A%BE). Used to distinguish senses and POS, not to establish official HSK levels or verify licensing. The Project PDF determines only the provisional scope within its pinned revision. Keep 708 and 775 parenthesized POS separate. No wholesale definitions copied, no claim of direct web page accessibility or expert approval.

## Progress and remaining queue

- Batch 01: 15 reviewed, four draft clarifications, 11 retain.
- Batch 02: 11 reviewed, three draft clarifications, eight retain.
- Total 26/37 reviewed in the narrow same-session sense/reading/POS scope; seven proposals unapplied, 19 retain (not approved), 11 not reviewed yet.
- Remaining IDs: 821, 844, 875, 908, 921, 963, 968, 975, 981, 984, 992.
- Separate 19 CEDICT reading differences remain open for meaning/audio/rights/authority; do not count them here. No new independent receipts. No expansion of official/source-checked counts.

## Operational limits

Actual source reads, candidate inspection, normalization and coordinate checks, rendered visual review completed. Git ls-remote reproduced DNS failure; no full checkout. No new unit/browser/PWA/native/audio/IME tests run locally for this docs-only milestone. CI on exact new SHA pending. Runtime/build dev.20.52/update-qa, Blueprint, learner state, schema/catalog/IDs/FSRS/CAS/dependencies and candidate/main/production unchanged; no merge/deploy/import/migrate, 0đ.

## Follow-up — batch 03 / first-pass closure
[Batch 03 + aggregate](HSK3_MULTIPLE_READING_REVIEW_BATCH_03.md) supersedes the historical remaining-queue status only: 37/37 same-session first-pass reviewed, 11 unapplied proposals, 26 limited retain, 0 approval. Preserve earlier records, source evidence and proposed wording; no prior approval or runtime change implied.
