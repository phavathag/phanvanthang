# HSK2 grammar gaps — staged independent review intake

2026-12-05 · HSK2-GAP-REVIEW-20261205-V1 · PACKAGE ONLY / NO RESPONSES / NOT APPROVED.

## Scope and exact inputs

Reopened and read the three committed draft JSON files and reverse-plan JSON at exact parent `5838a0b0781b73ead775dc4c94e7aa49888de5e9b50ab47bae60e7ee4d691ace`. The following are SHA-256 Git blobs (not raw private-source digests):

| Input | Git blob |
|---|---|
| [Batch 01](HSK2_GRAMMAR_GAP_BATCH_01.json) | 7c80ce3970206a00797de577a79cd277ed51d6c0dba4d0b9076adf1b2b0eab3c |
| [Batch 02](HSK2_GRAMMAR_GAP_BATCH_02.json) | 1bc6ba038a35ccf697cce4959a0aec4266d761d09bb5b864c467ec4ef610cd85 |
| [Batch 03](HSK2_GRAMMAR_GAP_BATCH_03.json) | 8e53fc1f696efb3f095287a2fd64bf691601e73c70f5c70e1f220d2d7e455066 |
| [Reverse plan](HSK2_GRAMMAR_REVERSE.json) | d893433038a33d73bbc91aa00240a5e6e0b37756e990b37548019f46d47becbe |

The 29 historical gap IDs (not official point numbers or learner IDs) have 35 examples, 29 three-choice formative checks, 87 choices, 154 token-reference occurrences. All three source drafts remain unchanged; no import, scoring, or approval. Prior cumulative integrity CI verifies the draft shape and counts, not independent linguistic review. No private PDF/vocabulary/grammar reference/CEDICT bytes reopened in this milestone; prior source checks are historical evidence. Reviewer must actually access original sources separately; if not available, record SOURCE UNAVAILABLE. Do not upload private inputs or reviewer personal data to the public repository. Do not infer official source precedence from this package.

## Operator workflow (do not give this guide to blind reviewer)

1. Start a separate session/reviewer without prior exposure to source drafts, answers or earlier findings. Record actual review type (separate AI, human, same-session) and prior exposure. Prefer delivering only each isolated text file; do not send repository links to reviewer because answers are public. No secrecy or expert-review claim.
2. Send only [A — scope and examples](hsk2-gap-independent-review/01-scope.md) and private original reference sources as permitted. Independently derive grammar classification, source revision/page/sense, Pinyin, translation, contextual naturalness and lexical scope, per stable unit/example. Save original A response with package code, date, source identity and access limitations outside repo. No personal identifiers needed.
3. After A is saved unchanged, send only [B — questions](hsk2-gap-independent-review/02-questions.md). Exact question/example text preserved, only the option order is changed. Ask for every reasonable answer (or none) and justification, not merely a letter or score; flag ambiguity, missing context, distractors and the actual skill tested. Save original B before revealing any key.
4. After both A/B are saved, send [C — post-lock comparison](hsk2-gap-independent-review/03-comparison.md) with author rules, readings, meanings, reference IDs, scope notes, explanations, original options and explicit B-to-original mapping. Record evidence, severity, candidate corrections and unresolved items per R2/E. Never overwrite A/B or mutate old pinned draft; if prior exposure occurred, do not label blind. Separate AI agreement alone is not independent source evidence.
5. Track actual returned records: A 0/29 unit + 0/35 example; B 0/29 question; C 0/29 unit reconciliation. No response was obtained this milestone. No release gate or score is advanced. A new revision, if later justified, should retain stable IDs, pin old/new bytes, identify all affected evidence and require recheck.

## Same-session flags (only after A/B lock)

- R2-389-45 那: example is a response with the previous utterance omitted. Review whether enough context exists; add a minimal dialogue only in a later revision, not the blind projection.
- R2-389-35 还是¹: the prompt refers to context explained in the author rule, but the standalone example has no preceding advice. Ask reviewer whether the displayed options are sufficient without that context; do not give the intended context before B.
- R2-389-10 这样/那样: previously flagged contrast has different speech acts due to 别; consider controlled contrast with identical speech act. Current text unchanged.
- R2-389-15 好多: grammar2/vocab3 recognition-only exception must remain unscored; independent source confirmation still needed.
- All nine batch03 interpretations remain candidates. In particular 都², 还是¹, 因为¹, 的², 啊¹, 是/有 functions and calendar ordinal scope require source-specific evidence; do not equate dictionary sense indexes with syllabus superscripts. Review overlap with existing grammar references and 101-unit plan separately. Other 72 units not in this package.

These are editorial questions, not new verified corrections. Do not leak these flags to A/B. Answer order is a deterministic reviewer-only permutation, not a statistical or security guarantee.

## Reproducible package check

```sh
node scripts/check-hsk2-gap-review-package.mjs
node scripts/check-hsk2-gap-review-package.mjs --phase A
node scripts/check-hsk2-gap-review-package.mjs --phase B
# C only AFTER A and B records are saved:
node scripts/check-hsk2-gap-review-package.mjs --phase C
```

The read-only checker validates exact source Git blob SHA-256, historical 29-gap set and example IDs, normalized sentence uniqueness, recognition-only exception, choices and deterministic nonidentity mappings. Builds projections with explicit allowed fields for A/B, verifies exact stored phase content and reconstructs original choices/expected key. Default output aggregate counts only, phase option exports only requested verified Markdown, no implicit C output or write. Exit2 invalid; exit0 package integrity only. All files are public; this protects workflow separation, not cryptographic secrecy.

Exact files:
| File | Git blob | Bytes |
|---|---|---:|
| A | 9ac9d54b557a61ccddabd65a98dd1d615f9361f128f1de416a5d7084c73497a6 | 4413 |
| B | cd5a34154f3e0f42713cb8bbbd3dfed7861f83b8a53f9c7901d599a170e4a861 | 6941 |
| C | b5ee0cc4c608c4ea6119f43df728771b42533ac001734b538104e1a42b10fde0 | 33650 |
| Checker | 83bbb34e8c11b6c55748607e33053f290a6d122b4c0acc66f9652f9ce570e2a4 | 12396 |

Executed actual JS function bodies on fetched pinned drafts/plan: two independent deterministic generation calls matched exactly; 29/29 nonidentity permutations reversible, B key positions 10/10/9, explicit phase projection verification. 18/18 negative controls rejected (8 tampered/missing/mixed phase documents; 9 invalid draft mutations; 1 changed reverse-plan gap state). New Node CLI/--phase commands NOT RUN locally; new CI step only checks integrity. No fresh private-source CLI execution; no semantic, audio, rights, or physical-device approval.

## Checkpoint

Exact parent `5838a0b0781b73ead775dc4c94e7aa49888de5e9b50ab47bae60e7ee4d691ace`: [push #392](https://github.com/phavathag/phanvanthang/actions/runs/47525473458)/[PR #393](https://github.com/phavathag/phanvanthang/actions/runs/47525476842), #392/#393 completed/success 4/4 jobs; both browser jobs accessibility/learning and PWA seal/readback PASS. All three HSK2 batch CLI integrity steps PASS in test jobs 145690957284/145690967924; browser IDs 145690957693/145690967689. No new artifact byte check. Fetched actual exact three draft JSON blobs and reverse plan (not private sources this milestone), prepared staged independent-review package HSK2-GAP-REVIEW-20261205-V1: A source/grammar/35 example checks without author reading/translation/rules; B exact 29 self-checks/87 choices with deterministic nonidentity permutation for all 29; C original author data, mapping and feedback after A/B locked. All 29 historical gap IDs, 35 unique examples, 154 token refs; retained sole 好多 recognition-only exception, no score. No answers or author explanation fields in A/B projection (public repo, not secrecy; send individual phases only). Same-session review identified context risks for 那 (missing preceding speech), 还是¹ (self-check references context only in rule), and retained earlier 这样/那样 controlled contrast note; do not silently insert context or modify draft pins. All nine batch03 scope interpretations remain candidate-not-approved, other 72 plan units unchanged. New read-only `scripts/check-hsk2-gap-review-package.mjs` blob 83bbb34e8c11b6c55748607e33053f290a6d122b4c0acc66f9652f9ce570e2a4; CLI pins all four source Git blobs, recreates package, exact file check, --phase A/B/C prints individual verified stage; default CI counts/status only. Exact JS makePackage/verifyPackage/negativeControls bodies executed against fetched inputs, two generated packages identical, 29/29 reversible nonidentity permutations, balanced B positions 10/10/9, 18/18 invalid controls rejected. CLI new not locally run; CI integrity step added, new CI pending. No independent response yet, no expert approval, no fresh source byte/semantic/rights/audio/device evidence. Source revision authority and migration BLOCKED; no new public PDF/ZIP retry. Dev.20.19 pinned desktop candidate unchanged, Dev.20.20 separate kit; Foundation05/06 and L3 independent responses pending; HSK1 40/40 draft slots+7 demos, 0 audio/0 accepted listening, 10 gates pending, 111 rehearsal records. Blueprint/runtime/catalog/schema/deps/learner data/ledger/main/production unchanged; 0đ; no merge/deploy/import. Next exact new CI, owner/separate session runs A then B then C and keeps originals, optional private cumulative Node CLI, begin targeted partial/transfer scope review for remaining 72 units without approval, source precedence and real device/audio evidence.

## 2026-12-06 — Local gap receipt intake

Exact parent `0fcbcecb7bee1f4e45da661c660d4023ae1074d99a9fb80f25d6d50fe8679cc4`: PR #2 draft/open, HEAD matches. [Push #450](https://github.com/phavathag/phanvanthang/actions/runs/47555743613)/[PR #451](https://github.com/phavathag/phanvanthang/actions/runs/47555748662) both test jobs 145785441622/145785457272 completed/success including nine HSK1 L3 receipt CLI cases; browser jobs 145785441830/145785457109 accessibility success, in progress, seal/readback pending at observation. #448/#449 four jobs completed/success including accessibility/PWA seal/readback. No fresh external artifact verification. HSK2 gap review tooling: read exact three draft JSONs, reverse plan and three packets. New read-only gap receipt CLI pins seven Git blobs; A 64 records (29 units+35 examples), B 29 question records, C 29 unit reconciliation records, total122. C findings retain per-example E locators within unit notes, not individually machine-validated. B plausibleChoices null=missing, []=no plausible option, unique A/B/C array=one/multiple plausible choices, counted without scoring or comparing against key; missing/none/multiple require issue-noted/unresolved rather than no-issue-noted (explicit conservative intake policy). Retains sole 好多 recognition-only/unscored exception and 154 reference occurrences including ref663 once. Actual pure JavaScript functions executed against fetched exact inputs: 29 historical gap IDs, 35 example IDs/texts across A/B/C, 29 prompts/87 reversible choices, 29 nonidentity permutations and B key counts 10/10/9, C rule/key/feedback/readings/translations checks, known A/B answer-field isolation. 6 positive +29 receipt negative +10 packet/source negative =45 controls PASS. New checker blob `ef7de28dac68bce2c90c8e23d2da92877f234f18e9472e3195f4249f27000b9a` from tested pure bodies and existing Node CLI wrapper; nine authored CLI regressions blob `8bc00a5019946074e8f85ed3ac4158d41a4e9f145090fda1a7d8649f26ed983f`, not executed locally, new CI pending. Exact seven inputs unchanged; separate existing evidence receipt CLI unchanged. Original private raw responses kept outside checkout; strict JSON/descriptor reader reused; checks phase/payload/predecessor hashes and structured coverage, not timing/authenticity/independence/semantic correctness or absolute filesystem security. No actual reviewer reply, no new private source/PDF audit, no independent approval or official indexed mapping. HSK2 101 historical units, 152 examples/50 checks cumulative drafts, 7 HOLD+1 synthesis unchanged; no extra curriculum items from receipts. Foundation 38 planned records and HSK1 L3 25 planned records, zero actual replies, their CLI CI PASS; HSK1 40/40 slots+7 demos, zero audio/accepted listening, 10 gates pending. HSK6 five pinned drafts and counts unchanged. Source revision conflict/rights/device/audio pending, migration BLOCKED, Dev.20.19 candidate and Dev.20.20 kit unchanged. Blueprint/runtime/catalog/schema/deps/learner data/main/production unchanged; 0đ; no merge/deploy/import. Next exact new CI; prioritize real staged A review responses and manual source evidence, not more synthetic tool variants or expansion merely for counts.

Use a new private local folder **outside the checkout**, separate from Foundation, HSK1 L3 and HSK2 evidence review. Preserve the original UTF-8 A.txt, B.txt and C.txt, sending only the corresponding stage after previous replies are saved and manually reconciled. Never commit reviewer identities, original replies, receipts, private inputs or learner data. Copy template output into a new .json file only if absent; shell redirection can truncate an existing receipt before checks run. Fill findings from real replies, never from synthetic controls. If incomplete, mark unresolved explicitly or seek clarification.

```sh
node scripts/check-hsk2-gap-review-responses.mjs
node scripts/check-hsk2-gap-review-responses.mjs --template A /path/to/private-gap-review
node scripts/check-hsk2-gap-review-responses.mjs --check /path/to/private-gap-review
```

| Stage | Records | Scope |
|---|---:|---|
| A | 64 | 29 historical R2 unit IDs + 35 exact E example IDs |
| B | 29 | One question record per R2 ID |
| C | 29 | One reconciliation record per R2 ID, including the relevant E-specific findings in the text |

Each row declares `assessment` (issue-noted, no-issue-noted, unresolved), `sourceAccess` (consulted, unavailable, not-consulted), `evidence` locators only if consulted, and actual `finding`. Declare `reviewType` and `priorExposure` honestly. In B use `plausibleChoices`: null when not recorded, [] when no choice is plausible, or an array of distinct labels A/B/C for one or multiple plausible choices. Missing, empty or multiple choices require issue-noted or unresolved; do not invent a singleton or suppress ambiguity. Record actual rationale and conditions in finding. No expected-key comparison or grade. 好多 stays recognition-only/unscored; no vocabulary/grammar scope promotion. For C, use existing R2 IDs and include E IDs in findings when comparing individual examples; the CLI does not independently validate completeness of each E-specific note. Manually reconcile the receipt with original A/B/C before use.

A valid prefix has 64 records, A+B 93, full chain 122. Completeness is structural only and may include unresolved findings. Hashes detect changes relative to recorded bytes but can be regenerated; retain original copies separately. No inference of reviewer independence or source authority. Default CI checks exact repo pins and synthetic controls only; private inputs remain local. New CLI integration cases authored, not run locally in this milestone.

```sh
node --test tests/hsk2-gap-review-response-cli-test.mjs
```

NOT IMPORTED / NOT APPROVED. Zero real responses. Do not change pinned drafts or open gates.
