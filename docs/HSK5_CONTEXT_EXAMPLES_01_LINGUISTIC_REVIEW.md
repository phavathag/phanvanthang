# HSK5 batch 01 — linguistic review and orthography proposal
2026-12-07 · SAME-SESSION AI REVIEW / PROPOSED ONLY / NOT IMPORTED / NOT APPROVED

## Exact inputs and limits
Reopened the exact public draft [HSK5_CONTEXT_EXAMPLES_01.json](HSK5_CONTEXT_EXAMPLES_01.json) at Git blob `cefae96ac9f7cb5eaab205b27fab64bccda8ff8e02439c4937c737158e3e9d91` and read all ten sentences, translations, usage notes and all 65 reference-token occurrences from the mounted private vocabulary snapshot. Verified raw SHA-256 of vocabulary, HSK5 lesson source, CC-CEDICT and draft against previously recorded pins. Read all ten selected CC-CEDICT lines and the entries for three supporting words flagged below. No private definition or source example reproduced. Re-accessed Chinese-Chinese MOE dictionary results on 2026-12-07 for all ten targets; this supports senses, not every grammatical classification or official HSK scope. No new independent review, spoken-audio or expert validation. No claim of complete semantic accuracy.

## Context review
The following is an AI editorial interpretation of the exact draft, not independent receipt or a grading key. All ten chosen target senses have relevant dictionary support. No forced replacement of the Hanzi sentences or Vietnamese translations is proposed in this pass.

| Reference ID | Target | In-context assessment and remaining nuance | MOE entry consulted |
|---|---|---|---|
| 2004 | 爱护 | Verb taking public facilities as object; care and preservation rather than affection alone. | [愛護](https://dict.concised.moe.edu.tw/dictView.jsp?ID=39559&la=0&powerMode=0) |
| 2012 | 白 | Adverb before 等, action wasted; duration complements the completed waiting. Distinguish free-of-charge sense. Pinyin spacing proposal below. | [白](https://dict.concised.moe.edu.tw/dictView.jsp?ID=253) |
| 2023 | 宝贝 | Vocative used by mother addressing child. Literal precious-object reading is not intended. Full-tone bǎobèi matches pinned dictionary; actual spoken weakening not validated. | [寶貝](https://dict.concised.moe.edu.tw/dictView.jsp?ID=749&la=0&powerMode=1) |
| 2038 | 背景 | 家庭背景 concerns family circumstances. 每个…都… distributive; 不同 is predicate, supporting metadata issue below. | [背景](https://dict.concised.moe.edu.tw/dictView.jsp?ID=560&la=0&powerMode=0) |
| 2075 | 不要紧 | Reassurance; 也 permits the late-arrival situation. Underlying bù and spoken bú distinguished. Clause-internal 了 after 来晚 can be interpreted with a change-of-situation function; leave spacing for separate review rather than blindly apply the aspectual rule. | [不要緊](https://dict.revised.moe.edu.tw/dictView.jsp?ID=21877) |
| 2078 | 不符 | A 和 B 不符 compares two contents; 他说的 is a nominalized expression. | [不符](https://dict.concised.moe.edu.tw/dictView.jsp?ID=1950&la=0&powerMode=0) |
| 2079 | 不良 | Attributive modifier of 生活习惯; 会 denotes a possible or expected consequence. 健康 functions nominally after 影响. | [不良](https://dict.concised.moe.edu.tw/dictView.jsp?ID=2004&la=0&powerMode=0) |
| 2080 | 不然 | Connective introducing negative consequence of not following the request. 要…了 expresses impending outcome; final 了 remains separate. | [不然](https://dict.concised.moe.edu.tw/dictView.jsp?ID=2248) |
| 2082 | 不足 | Predicate of 资金; means resources insufficient, not a nominal shortcoming or 不值得. | [不足](https://dict.concised.moe.edu.tw/dictView.jsp?ID=2274&la=0&powerMode=0) |
| 2107 | 产业 | Economic sector in 旅游产业, not personal property. 旅游 is attributive in compound, not a finite verb here. | [產業](https://dict.concised.moe.edu.tw/dictView.jsp?ID=31968&la=0&powerMode=0) |

## Supporting-word metadata: scoped issues, not global edits
All 57 distinct reference IDs inspected for stored POS availability; exactly one has an empty POS array. Other two contextual mismatches below are manually identified, not an exhaustive automated count of POS errors.

| Supporting reference ID | In draft target ID | Evidence and proposed contextual annotation |
|---|---|---|
| 541 不同 | 2038 | Source POS array empty; CC-CEDICT line 2350 and [MOE 不同](https://dict.revised.moe.edu.tw/dictView.jsp?ID=20458&la=0&powerMode=0) support different/not alike. In this sentence predicate expresses difference; propose adjective-like predicate annotation, not a global POS overwrite. The private spelling bù tóng vs draft bùtóng differs only in spacing; lexicalization decision pending. |
| 701 健康 | 2079 | Source lists adjective only; CC-CEDICT line 9337 supports both health/healthy, and [MOE 健康](https://dict.concised.moe.edu.tw/dictView.jsp?ID=23036&la=0&powerMode=0) includes nominal use. Here object of 影响 means health; propose context note, not a source-wide reclassification. |
| 394 旅游 | 2107 | Source lists verb only; CC-CEDICT line 52547 also covers tourism/trip, [MOE 旅遊](https://dict.concised.moe.edu.tw/dictView.jsp?ID=15726&la=0&powerMode=0) and [旅遊業](https://dict.revised.moe.edu.tw/dictView.jsp?ID=67588&q=1&word=%E6%97%85%E9%81%8A) support tourism contexts. Here 旅游 specifies economic sector; label function as attributive activity/sector modifier without treating that as proof of a globally valid POS tag. |

## Orthography proposal: exactly one field
China SAMR [GB/T 16159-2012 record](https://std.samr.gov.cn/gb/search/gbDetailed?id=71F772D7E196D3A7E05397BE0A0AB82A) shows current status; last review 2025-09-05 retained validity. Consulted the [Henan Normal University HTML reproduction](https://www.htu.edu.cn/yw/2018/1008/c14029a129573/page.htm), verb section (dynamic particles vs sentence-final 了) and tone-mark section. Source-based orthographic rule: attached aspect particle versus separately written sentence-final particle; underlying tones usually retained for 一/不, with teaching adaptation permitted.

In 我白等了半个小时。, 了 follows 等 and precedes duration 半个小时. Propose changing only `děng le` to `děngle`. No pronunciation/tones, Hanzi, Vietnamese, IDs or source change. The normalization in the earlier audit deliberately removes whitespace, so it cannot detect this issue. Do not globally join all instances of 了. Keep the sentence-final 了 in 不然要迟到了 separate and review the clause-internal instance separately. No other spelling corrections are asserted by this pass.

[Machine-readable proposal](HSK5_CONTEXT_EXAMPLES_01_ORTHOGRAPHY_PROPOSAL.json) binds exact parent blob and raw SHA, contains expected old/new field, and is not an importer. Actual local Python 3.13.5 checked original draft hash, matched expected field by exact ID, applied change to an in-memory clone, confirmed exactly one changed field, identical non-space letters/tones, unchanged draft status and all other fields; original bytes unchanged. Proposal 651 bytes, raw SHA-256 `0d9c60075a1f052d30aa086fa6eeb22c08c8120b4381ea94f48225afb9d9b003`, Git blob `de3796ee3edcd914cef03fb2127bfd81f4429069b5ac835c50a66d50053720b1`. One-shot checks, not a new test suite. Original pinned audit remains authoritative for original bytes. No catalog ingestion or automatic patch application. Exact parent draft and prior CI remain separate from this proposal.

## Next action and acceptance
Before additional HSK5 batch expansion, obtain genuinely separate review of full Hanzi, context, Vietnamese and Pinyin without showing this assessment first. Send only neutral sentence material to reviewer, ask independent interpretation/reading and alternatives, preserve raw responses locally, then compare to original and this proposal. Do not claim a new receipt or include this in existing 223-record dispatcher totals. Existing Foundation/HSK1/HSK2 priority review, official scope/rights, native device/audio and release gates remain open. No master blueprint, source, learner catalog, FSRS, schema, runtime or deployment changes.
