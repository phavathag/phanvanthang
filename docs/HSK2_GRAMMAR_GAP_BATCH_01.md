# HSK2 grammar gap — draft batch 01 (2026-12-05)

**AI AUTHORED DRAFT / FORMATIVE ONLY / NOT IMPORTED / NOT APPROVED.** No runtime scoring, no release, no learner ID or migration. Local IDs R2-* are editorial units from the existing reverse plan, not official grammar ordinals.

## Actual source checks

Recomputed SHA-256 of Project syllabus d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad, reference vocabulary 87af84023a5c1373646483a1e799bc9f35f477049654d86b64a44bb9012bb6d1, HSK2 reference curriculum 36a774da43e4e7204938be1ba7a64803733517cfcc9df195adeacffaa8a2d622 and CEDICT 0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c. All match prior pins. Rendered and directly viewed Project PDF389–391 (printed386–388) at 145 dpi; selected ten gap IDs in exact reverse plan Git blob d893433038a33d73bbc91aa00240a5e6e0b37756e990b37548019f46d47becbe. Did not reclassify the other 91 units. Reopened HSK2 private grammar JSON metadata and sample content, not full independent review of all 75 IDs. Public PDF direct HEAD still fails DNS (curl exit6); no public bytes/revision precedence claim. Grammar/vocabulary source distinctions from [revision conflict](HSK_SOURCE_REVISION_CONFLICT.md) remain.

CEDICT exact source lines 92025 (自己), 107983/109884 (这样/那样), 95035 (万), 30167 (好多), 114153/20254 (间/名), 16012 (包, package noun and other functions), 105328 (跟), 109854 (那), 6051 (什么的), 35134 (就) inspected. Chinese-Chinese support (accessed 2026-12-05): [汉典 间](https://zdic.net/hans/%E9%97%B4), [现代汉语词典 mirror 包](https://dict.cucldk.com/?w=%E5%8C%85) (classifier function; mirror not publisher authority), [跟 Chinese dictionary](https://www.cbcre.org.cn/zidian/36319.html) (coordinate nominal constituents), [什么的 dictionary](https://www.ufanv.com/cidian/4311.html) (non-exhaustive listing sense only), [MandarinAi 一…就…](https://www.mandarinai.com/zh/grammar/detail/190) (sequential/result function and possible different subjects). External sources support usage, not HSK level; examples/feedback newly AI-authored, not copied. No private source files or whole dictionary entries committed. Pinyin labels are reference-token readings, not standardized connected-speech transcription; selected 一 sandhi in separate notes, no audio claim. No claim all example grammar functions are independently checked or that the self-check questions have validated distractors.

## New batch

[Draft JSON](HSK2_GRAMMAR_GAP_BATCH_01.json) Git blob 7c80ce3970206a00797de577a79cd277ed51d6c0dba4d0b9076adf1b2b0eab3c: ten units out of 29 historical gaps (draft coverage, not approved completion), 12 original example phrases/sentences with Pinyin and Vietnamese, 10 three-choice Vietnamese comprehension prompts with feedback, answer positions 4/3/3 (zero-based). All unscored, no learner progress; practice comprehension, not official exam format.

| Local unit | Target | Example count |
|---|---|---:|
| R2-389-08 | 自己 | 1 |
| R2-389-10 | 这样/那样 | 2 |
| R2-389-14 | 万 | 1 |
| R2-389-15 | 好多 (recognition-only) | 1 |
| R2-389-18 | 间/名 | 2 |
| R2-389-19 | 包 | 1 |
| R2-389-43 | 跟 as conjunction | 1 |
| R2-389-45 | 那 as conjunction | 1 |
| R2-390-07 | 什么的 | 1 |
| R2-391-06 | 一…就… | 1 |

Explicit source revision Project PDF and vocabulary reference IDs, no unqualified official number field. Actual local Python 3 read of the 12-example projection fetched from the staged exact draft: verified private JSON bytes, 12/12 reconstructed Hanzi + 12/12 reconstructed Pinyin NFC/lowercase ignoring whitespace and punctuation; 48 token references (42 unique; HSK1=36, HSK2=11, HSK3=1). Exactly one out-of-level reference 663 好多 in R2-389-15 only; grammar HSK2, lexical HSK3, recognition-only, no mandatory lexical learning or score. This is token reading correspondence, not independent semantic or pronunciation validation. Some example IDs are in the 50 disputed mappings; no conversion to officialNumber. Remaining 19 historical gaps not authored here.

## Validation and baseline

New read-only `scripts/check-hsk2-grammar-gap-batch01.mjs` Git blob 092287aae1671b9403adb6650a4d97c13615852ff3e0945b8b522535203b6936. Executed exact validate/negatives function bodies in JS on fetched staged draft and reverse plan: 10 units, 12 examples, 48 tokens/42 unique, 1 recognition exception, 10 self-checks, 12/12 malformed controls rejected. CLI additionally verifies reverse Git blob bytes; optional private reference verifies raw SHA and Hanzi/Pinyin projection. Node CLI/CI of new script NOT RUN at commit time; local Python projection check is separate, not a claim that Node CLI ran. Added CI integrity/negative control step only, not private source. 
```sh
node scripts/check-hsk2-grammar-gap-batch01.mjs
node scripts/check-hsk2-grammar-gap-batch01.mjs --reference /path/to/private-hsk3_all.json
```
Exit0 integrity or pinned reference projection only, exit2 invalid. NOT IMPORTED / NOT APPROVED. No new scoring, source pin switch, or claim of rights/independent review. 
Exact parent c713ff97c6d1c3d84371d5ede39c950eabc8141d60a6d083e9ebc3e41ed04d14: push #386 (47523288599)/PR #387 (47523293025) completed/success 4/4 jobs; source revision self-test success in both test jobs (145684122986/145684136756); accessibility/learning and PWA seal/readback success in browser jobs (145684123219/145684136556). Previous #384/#385 (47522710545/47522715519) completed/success 4/4 jobs. No fresh artifact byte check. New CI pending.

Dev.20.19 pinned desktop candidate unchanged, Dev.20.20 separate kit; Foundation05/06 and L3 independent review responses pending; HSK sample ZIP review BLOCKED (not retried), 40/40 HSK1 draft slots+7 demos, 0 audio/0 accepted listening, 10 gates pending, migration BLOCKED, 111 rehearsal records. No changes to Blueprint, runtime, catalog, schema, dependency, learner data, ledger, main or production; no merge/deploy/import, 0đ. Next exact CI and optional private Node CLI on source; independent semantic review of batch01, prioritize remaining HSK2 gaps with source-specific scope, resolve publisher revision authority and actual device/audio evidence before release.
