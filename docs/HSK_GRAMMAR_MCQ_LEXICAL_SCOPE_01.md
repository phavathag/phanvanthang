# HSK 1–2 grammar Part B — supporting vocabulary scope audit 01

2026-12-07 · EDITORIAL SCREEN / NOT IMPORTED / NOT APPROVED / NO SCORE

## Scope and provenance

Follow-up to [grammar-target scope audit](HSK_GRAMMAR_MCQ_SCOPE_01.md), not a replacement for it. Reopened both exact reference volumes (8 + 8 Part B items) and the six private authored repair proposals. Source SHA-256:
- HSK1 reference: 909a72c19944b6d3bffa1b756d550eddace32e6d0a768b2c8a834afefc5e90b5
- HSK2 reference: 36a774da43e4e7204938be1ba7a64803733517cfcc9df195adeacffaa8a2d622
- Private repair report hsk_grammar_mcq_review_01.md: 1a0ff32fb61fe5d813d69ef6d2e754fc5f3c376ac9abb3d39684224d459f96f1
- Official mounted 新版HSK考试大纲1219.pdf: d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad; 406 PDF pages; cover 2025-11 发布 / 2026-07 实施.

Extracted numbered vocabulary table from PDF pages 80–354 using PyMuPDF text coordinates, filtering diagonal watermarks. Confirmed ordered IDs 1–11000 with no missing or repeated IDs. Compared AI-selected manual segmentation to all 16 source prompts and 64 options, then all six repair prompts and 22 options; checked exact Hanzi reconstruction (ignoring blanks/punctuation), including both parts of paired options. Surface lookup retains numbered/homographic entries as candidates; uses lowest listed base level, not automatic POS/sense alignment. Cross-checked 32 selected vocabulary row crops against the rendered PDF including all higher-base flags, entry 71 (multi-level 好, visually corrected extracted field), 61, 122, 389, and the components of 讲课. This does not certify every extracted pinyin/POS field; whole-table field extraction is not flawless, and manual segmentation is reviewable, not unique.

Private local JSON hsk_grammar_mcq_lexical_scope_01.json: 135479 bytes, SHA-256 0fb204561d904bc76a2e76e75840fcfb7df38f70acc92dd9b270d08d319ef6b2; two actual runs byte-identical. Contains per-item/option token observations and candidate row/page locators. Projection assertions passed (item/choice/token counts, contiguous positions, level candidates, exact source pins, approved:false). Not committed because it can expose original questions/option order. No new dependency or extraction code added to the app or CI.

## Results by original reference level

| Metric | Count |
|---|---:|
| Source items / choices | 16 / 64 |
| Token occurrences under selected segmentation (including repeats) | 180 |
| Surface candidates with a base listing at or below reference level | 147 |
| Higher-base-only occurrences | 27 |
| Grammar variant 没 | 3 |
| Compositional review 讲课 | 1 |
| Proper name 北京 / name component 李 | 1 / 1 |
| Items with higher-base stem terms | 7 |
| Items with higher-base option terms | 9 |
| Items with either (union) | 11 |

A surface candidate is not a sense-level pass. The previous 7 higher-listed *grammar targets* and these 11 *lexically flagged items* are different measures; neither is an HSK exam eligibility rule. Do not combine counts or use the lowest lexical base level to downgrade a higher-listed grammatical function.

### Higher-base flags (individual vocabulary facts only)

PDF page numbers are physical, 1-based. Printed pages are PDF minus three. No complete question, distractor set, key or repair text is reproduced.

| Item | Stem terms above reference level | Option terms above reference level |
|---|---|---|
| EX-B01 | — | 别 HSK2 (311, PDF87) |
| EX-B04 | 咖啡 HSK2 (377, PDF89) | 或者 HSK3 (686, PDF97); 还是 HSK2 (352, PDF88) |
| EX-B05 | — | 把 HSK3 (506, PDF92) |
| EX-B07 | 因为 HSK2 (475, PDF91); 公园 HSK3 (649, PDF96) | 但是 HSK2 (331, PDF88); 所以 HSK2 (439, PDF90); 而且 HSK3 (611, PDF95); 还是 HSK2 (352, PDF88) |
| EX2-B01 | 认真 HSK3 (817, PDF100) | — |
| EX2-B02 | — | 才 HSK3 (544, PDF93); 刚 HSK3 (641, PDF96) |
| EX2-B04 | 双 HSK3 (845, PDF101); 鞋 HSK3 (901, PDF102) | — |
| EX2-B05 | 迟到 HSK3 (561, PDF94), repeated | 又 HSK3 (949, PDF103) |
| EX2-B06 | 除了 HSK3 (566, PDF94); 以外 HSK3 (932, PDF103); 参加 HSK3 (546, PDF93); 活动 HSK4 (1312, PDF112) | 又 HSK3 (949, PDF103) |
| EX2-B07 | 完全 HSK4 (1762, PDF124) | 遍 HSK3 (529, PDF93) |
| EX2-B08 | — | 向 HSK3 (894, PDF102) |

Special cases: 没 does not have a separate exact word entry, but HSK1 grammar explicitly lists 没（有）; word entry 122 lists 没有. 讲课 has no exact surface entry in this table; 讲 (703, PDF97) is HSK3 and 课 (103, PDF82) HSK1. Keep compositional review separate, do not count it as a single higher-base occurrence. 北京 and 李 in the name 小李 are proper-name review, not automatic out-of-level errors. 给 entry 61 explicitly distinguishes verb HSK1 and preposition HSK2; 离 entry 389 lists verb HSK2, leaving the target-function question unresolved. Repeated 看看 is segmented as 看 + 看, not a claimed independent vocabulary entry. No higher-base flag for other items is not approval.

## Six existing private repairs, tested at proposed candidate levels

| Candidate group | Items | Lexical finding |
|---|---:|---|
| HSK1 (EX-B02, EX-B03) | 2 | No higher-base-only term |
| HSK2 (EX-B05) | 1 | No higher-base-only term; check 给 function |
| HSK3 (EX2-B02, EX2-B05, EX2-B06) | 3 | No higher-base-only term; one name component 王 needs proper-name handling |

Total 6 prompts / 22 choices, 60 token occurrences: 59 surface candidates and 1 proper-name component. No higher-base-only occurrence under selected segmentation. This is conditional on the proposed candidate levels; four repairs must not be treated as repairs at their original lower reference level. No automatic relevel, key promotion, scoring, or claim that the repairs are semantically unique. The official scope of supporting grammatical functions and usage remains to be reviewed, as do source rights and accessibility/audio requirements.

## Next action

Keep all 16 original items quarantined. Use the existing neutral packet/receipt workflow for genuinely separate review without exposing prior findings, then review the six repairs for ambiguity, naturalness, contextual senses and functions. For lower-level assessment author new level-appropriate originals rather than merely replacing higher words or automatically moving old IDs. Do not interpret vocabulary-list inclusion as a guarantee of test-format suitability. No source/packet/template/catalog mutation; no independent review received, no approval or runtime import.
