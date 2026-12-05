# HSK1 L3 — Contextual dialogue revision candidate

2026-12-05 · QA-only · NOT IMPORTED / NOT APPROVED.

## Verified baseline

`6e8c0ddefd2c55394c0b93b19c502e9fd13973ac7db2b54aed4567c736c06862`: [push #342](https://github.com/phavathag/phanvanthang/actions/runs/47465329886) and [PR #343](https://github.com/phavathag/phanvanthang/actions/runs/47465338319) completed/success, 4/4 jobs; shared-bank cue CLI and Chromium native-file/WebKit offline-html recognition-packet browser steps succeeded on both runs. Native WebKit file navigation and actual human recognition remain unverified.

## Candidate

`docs/HSK1_L3_CONTEXT_REVISION_CANDIDATE.json` blob `29170c70ffe239b0089d771660110e8fe9a9603aee005a1bf8efa116c56639f8`; checker `scripts/check-hsk1-l3-context-revision.mjs` blob `e8cf0a56a12350efd5b5bdebbfe9b8025fbedcba7ac5075e674997497df4e8fe`. All source/previous-candidate pins and answer keys remain unchanged. Only slots 12, 14, 15 are overlaid in memory.

| Slot / key | Proposed exchange | Editorial rationale |
|---|---|---|
| 12 / A | 你家有几只狗？ / 我家有两只。 | Ask about dogs at home; ellipsis of 狗 in reply is natural. Two dogs in image A. Only one dog image means this still cannot isolate quantity comprehension. |
| 14 / F | 你坐车回家吗？ / 不，我坐飞机回家。 | Give an explicit purpose/destination (home), reject the vehicle suggestion and affirm air travel. No inference about distance; car is not a picture-bank option. |
| 15 / C | 今天天气怎么样？ / 下雨了。 | Open weather question rather than repeating the rain keyword in the question; original reply retained. |

Editorial decision: do not artificially add reciprocal weather/plane mentions to optimize matching-graph counts. The generic picture-matching instruction may then leave more than one equally relevant image. This is an AI editorial review, not independent human validation.

## Lexical and structural evidence

Direct lookup in Project hsk3_all.json: 19 level-1 records, including reference IDs 208 天气 (tiānqì) and 277 怎么样 (zěnmeyàng); six turn fields (five changed), 28 tokens. All six Hanzi and normalized lexical Pinyin comparisons matched in-memory JS using those exact observed rows. CC-CEDICT directly checked 天气, 怎么样, 回家 and 下雨. Pinyin normalization does not prove spoken pronunciation or sandhi. Full official PDF/page-locator verification for 208/277 and the full pinned 300-row projection have not been rerun; optional `--reference` uses the existing projection verifier. Do not invent page locators or report a full source hash check.

The JS core ran with the four exact fetched source/candidate JSONs: 14/14 malformed-candidate mutations rejected, including changed identity, key, turn order, references, wording/Pinyin, scope, fake audio and approval. Node CLI/hash loader/full reference check not run locally (container ClientError). Added a CLI step to existing CI; new SHA results pending.

## Literal-cue diagnostic

| Diagnostic | Previous composed candidate | New composed candidate |
|---|---:|---:|
| Last question mention: correct/predictions | 3/5 | 1/3 |
| Last response mention: correct/predictions | 4/5 | 3/4 |
| First overall mention correct | 3/5 | 3/5 |
| Last overall mention correct | 4/5 | 4/5 |
| Globally forced correct | 3/5 | 3/5 |
| Feasible one-use assignments | 2 | 2 |

The two stage-specific heuristics abstain when no exact bank token is present. Their denominators differ. No evidence of improved psychometric discrimination or overall matching resistance; the revisions prioritize context and naturalness. Human recognition, ambiguity review, audio/timing, accessibility, rights and owner approval still pending.

Next: verify exact CI; cross-check official locators and full projection when accessible; compose a separate QA-only full L3 turn/feedback review, preserving keys and all source pins. No runtime import. Dev.20.19, MASTER BLUEPRINT V1.0 FINAL, catalog/schema, learner data, dependencies, ledger, main and production unchanged. 40/40 draft slots + 7 demos, 0 audio/0 listening accepted; ZIP/migration BLOCKED; NOT IMPORTED / NOT APPROVED. Incremental budget 0đ. No merge/deploy/import.
