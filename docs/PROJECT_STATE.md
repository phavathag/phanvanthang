# PROJECT_STATE

## 2026-12-09 — HSK1 I5 P11–P14 author audit and candidate corrections

[I5 P11–P14](HSK1_SEMANTIC_AUDIT_I5_P11_P14.md) / [JSON](HSK1_SEMANTIC_AUDIT_I5_P11_P14.json): 33 existing words, 90 lines, 33 keys, 22 transfer cards, 32 reading checks, 12 grammar checks, 29 calendar/period +9 routine-clock projections, 36/36 selected negative trials. Cumulative I5 P01–P14 115/300 rechecked, 246 lines, 115 keys, 68 transfer cards, 80 reading checks, 33 grammar checks, 108 negative trials. Targeted source checks, reuse prior exact pins. Nine unapplied decisions: RC13 pragmatic wording, four weekday Pinyin candidates, D03 下课 translation, two object-reference roles and candidate adverbial exercise; retain scope/variants.

Exact parent `dec8d63bab276539ff7a7e35c730215129bc1240566386d68eb472cd3bb8b5b1`: [#956](https://github.com/phavathag/phanvanthang/actions/runs/48172854162) / [#957](https://github.com/phavathag/phanvanthang/actions/runs/48172868362) in progress at initial observation. Prior #954/#955 exact QA-only PASS retained. Independent docs-only audit proceeds without repeated polling; verify CI before application/integration. New docs-only CI pending.

P15–P18 author audit in bounded groups; consolidate unapplied proposals and independent neutral packets. Verify CI before any application/integration, not during independent preparation. No CT17/import/score/approval/migrate/merge/deploy; Dev.20.97, MASTER BLUEPRINT, 300/300 initial vocabulary, 246/246 recognition, 95/100 shared writing evidence, 66 R1 checks +8 candidates, 59P/0S/0G, Dev.20.19 desktop pin unchanged.

## 2026-12-09 — HSK1 I5 partial author audit P09–P10

[I5 P09–P10](HSK1_SEMANTIC_AUDIT_I5_P09_P10.md) / [JSON](HSK1_SEMANTIC_AUDIT_I5_P09_P10.json): 16 existing target words, 39 lines, 16 keys, 10 transfer cards, 14 reading checks, 7 grammar checks, 18 clock/duration/ordinal projections +7 mixed +3 focus; 21/21 selected negative controls rejected. Cumulative P01–P10 82/300 rechecked, 156 lines, 82 keys, 46 transfer cards, 48 reading checks, 21 grammar checks, 72 selected control trials. Three actual private source hashes match, 16/16 PDF row images and CEDICT lines, PDF386–388 reopened; selected Chinese-Chinese sources checked with direct-open limitations. GC05 小— evidence gap, time-class label/context clarification, null and tone/orthography boundaries recorded; all proposals unapplied.

Exact QA-only parent `d0b3c9259ec62f3fd534ac7823c7d2d91cd9fa759558874add30d42b736d333c`: [#954](https://github.com/phavathag/phanvanthang/actions/runs/48170337680) / [#955](https://github.com/phavathag/phanvanthang/actions/runs/48170348349) attempt1 completed success, 286/286 test and 67/67 browser each; both Chromium/WebKit setup, normal/PWA Hanzi, offline/update, seal and upload readback. No apt Ign in these runs; prior #953 cancellations retained, upstream cause not proven. New docs-only CI pending.

Verify exact new push/PR CI, then I5 P11–P12; reconcile P02 multi-field, contextual Pinyin, 多/边/上/下 POS and 小— prefix evidence; separate independent AI review, rights/audio/learner/IME/device/owner gates. No CT17/import/score/approve/migrate/merge/deploy. Dev.20.97, MASTER BLUEPRINT, 300/300 initial vocabulary, 246/246 recognition, 95/100 shared writing evidence, 66 R1 checks +8 candidates, 59P/0S/0G, Dev.20.19 desktop pin unchanged.

## 2026-12-09 — CI browser setup budget mitigation

Exact I5 P01–P08 parent `028ed8271c32ff0db63a75bfec273b5d612cbe233aba4a6a9928a572e2831766`: [push #952](https://github.com/phavathag/phanvanthang/actions/runs/48091738554) attempt 1 PASS (286/286 test, 67/67 browser; Chromium/WebKit, normal/PWA update/offline and sealed release readback artifact 16183135500). [PR #953](https://github.com/phavathag/phanvanthang/actions/runs/48091759476) attempts [1](https://github.com/phavathag/phanvanthang/actions/runs/48091759476/attempts/1), [2](https://github.com/phavathag/phanvanthang/actions/runs/48091759476/attempts/2), [3](https://github.com/phavathag/phanvanthang/actions/runs/48091759476/attempts/3): test PASS, browser 18 successful / 1 cancelled / 48 skipped each. Browser elapsed 20m13s/20m15s/20m16s vs healthy push 7m35s; all cancel at `playwright install --with-deps webkit`. Chromium setup 9m58s/7m40s/13m39s vs 40s; WebKit setup 9m10s/11m34s/5m33s incomplete vs 22s healthy. Raw job logs 147566977956/147583702852/147600380039 show 10/8/22 `Ign:` HTTP apt entries across regional Ubuntu mirrors (east/west), then operation canceled; healthy job 147566899293 shows none. The 20-minute job cap and slow apt fetch are strongly supported; exact upstream network cause or cancellation actor is not established. Not an application regression result. No I5-specific semantic PASS inferred from generic CI. Issue #3 (native download mitigation) remains separate/closed.

QA-only mitigation: browser job cap 20→60 minutes, explicit Chromium setup 20 and WebKit setup 30 minute step caps; leaves nominal 10 minutes for other work if both setups consume their budgets. Keep ubuntu-24.04 standard public runner, Playwright 1.57.0, all commands, assertions, order, artifact retention/readback, checkout pins and app test timeouts unchanged. No retries, mirror override, dependency cache, continue-on-error or bypass. Budget selection is an engineering mitigation, not a proven network fix; standard public runner compute remains free per [GitHub billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions). Syntax per [workflow syntax](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax). Precommit static checks: inverse diff exactly restores parent workflow, all step headers unchanged and both checkout script copies match. Full changed workflow execution not run locally. New exact HEAD push and PR CI pending; do not advance P09–P10 until both pass. No runtime/content/approval changes.

Verify both exact new QA-only push/PR runs (test/browser, Chromium/WebKit, native downloads, normal/PWA update/offline, artifact seal/readback); if install still times out, inspect the new per-step failure and runner/apt timing without blind reruns or relaxing app assertions. Then resume I5 P09–P10; all proposals and independent/rights/audio/learner/IME/device/owner gates remain unapplied/pending. No CT17/import/score/approve/migrate/merge/deploy; Dev.20.97, MASTER BLUEPRINT, 300/300 initial vocabulary, 246/246 recognition, 95/100 shared writing evidence, 66 R1 checks +8 candidates, 59P/0S/0G and desktop candidate unchanged.

## 2026-12-08 — HSK1 I5 partial author semantic audit P01–P08

[Audit](HSK1_SEMANTIC_AUDIT_I5_P01_P08.md) / [JSON](HSK1_SEMANTIC_AUDIT_I5_P01_P08.json). I5 partial author audit P01–P08: 66 distinct target words (not new), 117 lines, 66 keys, 36 transfer cards, 34 reading checks, 14 grammar checks, 17 number examples, 4 half checks, 51/51 selected negative controls rejected across four actual author sessions. Four exact source blobs rechecked; public Chinese dictionaries selectively reopened, not all words. All proposals unapplied. Selected later sequence scan 12 batches / 778 lines; 在 functions evidenced, 多/边/上/下 main-level POS questions open; contextual Pinyin not blanket errors. Exact I4 0b2c05ba1131a545727e7fe6985b022bcca76c2a836ce454553adf2eafb66e8f: [#950](https://github.com/phavathag/phanvanthang/actions/runs/48088365543) and [#951](https://github.com/phavathag/phanvanthang/actions/runs/48088385561) attempt 1 completed success, 286/286 test and 67/67 browser each. Issue #3 remains closed for verified QA mitigation, historical failures retained. I5 tranche CI pending at commit.

Verify exact I5 tranche CI, then P09–P10 and subsequent batches; resolve contextual Pinyin and multi-POS scope, independent AI review (neutral packets separate), rights/audio/learner/IME/device/owner. No CT17/import/score/approve/migrate/merge/deploy. Dev.20.97, MASTER BLUEPRINT, 300/300 initial vocabulary, 246/246 recognition, 95/100 shared writing evidence, 66 R1 checks +8 candidates, 59P/0S/0G and release candidate unchanged.

## 2026-12-08 — HSK1 I4 integrated task evidence

[Audit](HSK1_INTEGRATED_TASK_EVIDENCE_I4.md) / [JSON](HSK1_INTEGRATED_TASK_EVIDENCE_I4.json). 38/59 explicit task tags unchanged; 21 untagged IDs have bounded anchors (19 D, 2 H: T01.3/T12.3); 62 groups/175 reference occurrences, 10/10 negative controls, 30 source pins and 16 I1 batch pins rechecked. One preflight GP05 pin transcription corrected against exact Git blob; no source edits. Overlay replay 26 records/18 changes ends 59P/0S/0G unchanged. D/H author classifications, not competence or promotion; source content unchanged. I1/I3 vocabulary/character/grammar evidence unchanged. Exact I3 `74d94b4c0b4f3a94de0c11df148f8abf4829a1f98bfe70181b9df09a54b70cbd`: [#948 attempt 2](https://github.com/phavathag/phanvanthang/actions/runs/48081200126/attempts/2) / [#949 attempt 1](https://github.com/phavathag/phanvanthang/actions/runs/48081212982/attempts/1) both completed success (286 test / 67 browser steps each), native backup download, Hanzi normal/PWA, PWA update and sealed artifact readback. #948 attempt 1 cancelled during WebKit system dependency fetch before application regression; history retained. [Issue #3](https://github.com/phavathag/phanvanthang/issues/3) closed as verified QA mitigation; #944/#588 retained, historical root cause not proven. I4 CI pending at commit.

Next verify exact I4 CI, then semantic/Pinyin/grammar audit in small batches (P01–P04 local author preflights exist, not committed or independent; reconcile before applying; P05–P06 next). Independent AI review, rights, audio, learner, IME/device/owner gates remain pending. No CT17/import/approve/score/migrate/merge/deploy. MASTER BLUEPRINT, Dev.20.97 and release candidate unchanged.

## 2026-12-08 — HSK1 I3 early character and grammar evidence

[Audit](HSK1_EARLY_EVIDENCE_I3.md) / [JSON](HSK1_EARLY_EVIDENCE_I3.json). I3 early evidence: 71/71 recognition and 50/50 scheduled shared-writing glyphs occur in same-session words (135 links); 32 writing rows in Foundation glyph scope, 18 entry-only, no new assets or stroke approval. Combined I1/I3: 246/246 recognition IDs and 95/100 scheduled shared-writing IDs have explicit-row or word-occurrence evidence (different evidence types); five writing IDs deferred. Eight unapplied R1 check candidates for I1 gaps (6 early + 2 P01); 66 existing structured checkpoint IDs + 8 separate candidates = proposed 74/74, not applied. One declared formula support, zero undeclared future tokens, 17/17 Python negative controls. 300/300 actual vocabulary unchanged. Reopened local precommit ZIP, CRC/member SHA-256 and exact private-source Python verifier PASS; rebuilt candidate from exact GitHub pins, compact FNV match 0299d130265c20d2; status/gate metadata only differ. Renders inspected in prior author session. No original content pin changes. I2 proposals remain unapplied; no new score/audio/learner/asset/IME/approval.

[#946](https://github.com/phavathag/phanvanthang/actions/runs/48077352577)/[#947](https://github.com/phavathag/phanvanthang/actions/runs/48077375235) exact QA-only parent test/browser PASS (286/67 each), both native backup downloads, Hanzi, PWA normal/update and artifact readback. [Issue #3](https://github.com/phavathag/phanvanthang/issues/3) mitigation verified for these runs; retain #944/#588 failures, historical cause not proven. Keep tracking open pending I3 regression evidence; no longer blocks this docs-only I3 commit. I3 CI pending. Next verify exact I3 CI; review issue #3 after additional exact regression evidence; integrated task evidence audit (21 missing explicit tags versus actual activities), not new CT17 or promotion. Then semantic/Pinyin/grammar and independent AI review, rights, audio, learner, IME/device/owner. No CT17/import/approve/score/migrate/merge/deploy. MASTER BLUEPRINT, 59P/0S/0G, Dev.20.97 and release candidate unchanged.

## 2026-12-08 — Chromium download burst regression mitigation (QA only)

Exact I2 parent: [#944](https://github.com/phavathag/phanvanthang/actions/runs/48074257491) test PASS/browser FAIL (native download timeout), [#945](https://github.com/phavathag/phanvanthang/actions/runs/48074267134) all PASS. Failure retained; no rerun. Local Chromium 144.0.7559.96, exact pinned study-backup.ts, compiled TS in about:blank synthetic fixture: initial run hit tool execution limit; subsequent unpaced diagnostic 10 real saved-file readbacks, request 11 at page time 738 ms (first 192 ms) returned anchor, active user gesture, no native event in 30 s, URL revoked at 1738 ms. [Blink source: burst limit 10](https://chromium.googlesource.com/chromium/src/+/367e6b86b25babd39bb5e7c962dea15bbbba293c/third_party/blink/renderer/core/frame/local_frame.cc) and [one-second reset](https://chromium.googlesource.com/chromium/src/+/a1c9218b7404043e334327f5469a6dd290a37585/third_party/blink/renderer/core/frame/local_frame.cc) explain reproduced throttle; exact installed tag retrieval unavailable. Fresh controlled experiment with 200 ms between request starts: 40/40 native files parsed and matched expected JSON (20 each 375/320px), event latency 10–73 ms, all tracked URLs released, bounded history 32. Strong CI hypothesis, not retrospective proof of #944/#588.

QA-only change: learning-browser.py waits at least 200 ms after previous successful export completion before next Chromium test click; WebKit unchanged cadence. No retry, timeout extension, in-memory fallback, skipped assertions, app timing or schema change. Still require exact native download filename, saved-file readback, existing parity and exactly one native event; per-URL numeric/boolean lifecycle metadata (32 rows max, no URL/body logging), request ordinal, viewport, elapsed/gap and native event delta on timeout. Six Node probe tests PASS locally; both JS blobs byte-match local tests. Full modified browser integration not run locally; exact new CI required. [Issue #3](https://github.com/phavathag/phanvanthang/issues/3) remains OPEN. Dev.20.97 runtime/candidate and content pins unchanged.

Verify exact new HEAD/PR push+PR test/browser, Chromium/WebKit, normal/PWA update/offline/artifact. Keep #944 and #588 history; no root-cause closure until gate evidence. After PASS, I3 evidence map (71/71 recognition and 50/50 scheduled writing glyphs found in ten early session word rows; 32 in current Foundation glyph scope, 18 entry-only; exposure not individual writing/reading mastery), six early R1 and two P01 structured-check gaps, then integrated tasks. I2 proposals not applied. MASTER BLUEPRINT, 300/300 inventory, 59P/0S/0G, independent/rights/audio/learner/IME/device/owner gates unchanged. No CT17/import/approve/score/migrate/merge/deploy.

## 2026-12-08 — HSK1 source reconciliation I2

[I2](HSK1_SEQUENCE_SOURCE_RECONCILIATION.md) / [JSON](HSK1_SEQUENCE_SOURCE_RECONCILIATION.json). I2 source reconciliation: 241/241 P exact CEDICT locator/reading projection fingerprint match, 24/24 entry surfaces at recorded locators, 7 support + 3 composed locators opened, 3 Foundation Pinyin flags classified, 17/17 missing level labels visually confirmed, 12/12 associations classified (2 existing JSON, 8 explicit MD, 2 editorial contextual), 0 undeclared future token in mapped lines, 1 declared support, 10 V8 rejects. Proposals only, not applied; all prior content pins preserved. 300/300 actual vocabulary unchanged, no approval. Three private source SHA-256 match; 20 selected PDF rows rendered/viewed. FNV transfer comparison not cryptographic proof; entry readingRaw equality not claimed; full Foundation locators/semantics/orthography remain pending. 不客气 base/spoken; 没关系 word boundary; 女儿 apostrophe. No CT17/overlay change. [#942](https://github.com/phavathag/phanvanthang/actions/runs/48072264416)/[#943](https://github.com/phavathag/phanvanthang/actions/runs/48072272814) exact parent PASS; I2 CI pending. Next early evidence audit after exact CI.

## 2026-12-08 — HSK1 actual sequence inventory I1

[Audit](HSK1_SEQUENCE_INVENTORY_AUDIT.md) / [JSON](HSK1_SEQUENCE_INVENTORY_AUDIT.json). Actual inventory: 300/300 official vocabulary (35 Foundation + 24 entry + 241 P; composite 十一 excluded), no duplicate/missing; 16 JSON drafts/31 P sessions, 895 ordinary lines, 241 keys, 284 roles, 142 reading cards/499 checks, 143 grammar checks, 109 contrasts. 119 prior pins. Source text compare: P241 surfaces/Pinyin/POS/pages match, 17 missing level metadata; three Foundation Pinyin differences. No reference/key/Hanzi projection issues in tested fields; 8 declared support uses, 12 lines with unassigned session under tested fields. Actual explicit P recognition 175/246 and writing 45/100; early 71 recognition/50 shared-writing scheduled, not verified explicit rows here; five writing deferred. 68 P grammar checkpoints + 6 early scheduled = 74 editorial units; 66 with structured checks, 8 without. 38/59 explicit task rehearsal tags; existing overlay 59P/0S/0G unchanged, absence of tags not proof of missing activities. Source hashes match; source locator metadata 241/241 present, exact CEDICT bulk lookup pending. Not semantic or independent approval. [#940](https://github.com/phavathag/phanvanthang/actions/runs/48068740613)/[#941](https://github.com/phavathag/phanvanthang/actions/runs/48068759137) exact parent PASS; I1 CI pending. No runtime/import/approval.

## 2026-12-08 — HSK1 P31 R2 author-side review

[R2](HSK1_SEQUENCE_P31.md) / [JSON](HSK1_SEQUENCE_P31.json): 5/6/2 source rows, 54 lines (48 utterances + 6 labels; 44 old stable)/5 keys, 54 lexical Pinyin projections + 2 full split-example projections, 18 roles/9 pairs, 14 reading/48 checks, 10 R1 checks/2 checkpoints, 15 contrasts, 36 V8 rejects. 300/300 initial vocabulary content by sequence; not approval. [#938](https://github.com/phavathag/phanvanthang/actions/runs/48066684669)/[#939](https://github.com/phavathag/phanvanthang/actions/runs/48066697383) exact parent test/browser PASS; new R2 CI pending. P31 R2: job vs destination vs current location, scheduled work vs busy/employment, arrival/start and elapsed vs travel duration, split-example source-ID projections, yī jiā vs spoken yì jiā, family occupations independent of workplace scene; RC06 field corrected to arrivalPlace, RC30 unknown workplace. 工/作 stroke evidence retained. T14/CT14 reference-only; 59P/0S/0G unchanged. Sequence V1 planned 300 vocabulary/246 recognition/95 shared writing; five deferred, actual corpus union audit pending. Next actual corpus audit after exact R2 CI.

## 2026-12-08 — HSK1 P31 initial vocabulary sequence complete

[Lessons](HSK1_SEQUENCE_P31.md) / [JSON](HSK1_SEQUENCE_P31.json): 5/6/2 source rows, 44 lines (38 utterances + 6 labels)/5 keys, 44 lexical Pinyin projections + 2 bounded separable demos, 16 roles/8 pairs, 9 reading/29 checks, 10 R1 checks/2 checkpoints, 10 context contrasts, 32 V8 rejects. 300/300 initial vocabulary content by sequence; not approval. [#936](https://github.com/phavathag/phanvanthang/actions/runs/48063442373)/[#937](https://github.com/phavathag/phanvanthang/actions/runs/48063451556) exact parent test/browser PASS; new CI pending. P31 工作/公司/上班/下班/忙; contextual start/end vs arrival, job vs workplace/current location, two bounded split morphology demos, 2 shared HSK1–2 writing stroke codes; T14/CT14 reference-only, no overlay increase. Sequence V1 set integrity: 300 vocabulary, 246 recognition, 95/100 scheduled shared writing; five deferred per existing plan, not a full corpus audit. P31 R2 after exact CI; full sequence audit after R2.

## 2026-12-08 — HSK1 P29/P30 R2 author-side review

[Lessons](HSK1_SEQUENCE_P29_P30.md) / [JSON](HSK1_SEQUENCE_P29_P30.json): 15/9/0 source rows, 86 lines (78 utterances + 8 labels; 76 old IDs stable, 1 targeted orthography correction)/15 keys, 86 lexical Pinyin projections, 30 roles/15 pairs, 19 reading/64 checks, 6 R1 checks/1 checkpoint, 18 context contrasts, 1 task phrase exception, 36 V8 rejects. 295/300 initial content, not approval. [#934](https://github.com/phavathag/phanvanthang/actions/runs/48061270592)/[#935](https://github.com/phavathag/phanvanthang/actions/runs/48061282871) exact parent test/browser PASS; R2 CI pending. R2: 看病 roles including doctor as patient; today/tomorrow scope, visiting vs exam, nonexclusive hobbies; independent R03/R08 labels; 多休息 task-only exception (PDF7; No.46 PDF81 secondary POS); D50 kànle orthography vs kàn le token teaching. No runtime/import/approval/independent/audio/learner. Next P31 after exact R2 CI.

## 2026-12-08 — HSK1 P29/P30 bounded author draft

[Lessons](HSK1_SEQUENCE_P29_P30.md) / [JSON](HSK1_SEQUENCE_P29_P30.json): 15/9/0 source rows, 76 lines (68 utterances + 8 labels)/15 keys, 76 lexical Pinyin projections, 28 roles/14 pairs, 12 reading/43 checks, 6 R1 checks/1 checkpoint, 12 context contrasts, 35 V8 rejects. 295/300 initial content, not approval. [#932](https://github.com/phavathag/phanvanthang/actions/runs/48058029210)/[#933](https://github.com/phavathag/phanvanthang/actions/runs/48058039858) exact parent test/browser PASS; new CI pending. 病 noun/verb, 看病 patient/doctor roles, 时候 and subject–predicate phrase, leisure preference vs plan, no medical advice/real data, no overlay/runtime/import/approval/independent/audio/learner. Next P29/P30 R2 after exact CI; P31 after R2 gate.

## 2026-12-08 — HSK1 P27/P28 R2 author-side review

[R2](HSK1_SEQUENCE_P27_P28.md) / [JSON](HSK1_SEQUENCE_P27_P28.json): 12/9/0 source rows, 74 lines (66 utterances + 8 labels; 66 old stable)/12 keys, 74 lexical Pinyin projections, 26 roles/13 pairs, 15 reading/59 checks, 6 R1 checks/1 checkpoint, 12 context contrasts, 29 V8 rejects. 280/300 initial content, not approval. [#930](https://github.com/phavathag/phanvanthang/actions/runs/48054489189)/[#931](https://github.com/phavathag/phanvanthang/actions/runs/48054496048) exact parent PASS; R2 CI pending. R2 clarifies residence/current location, retrospective/current rain, separate snow panel, independent plan/arrival labels; adds shared preference-role scene. No runtime/import/approval/independent/audio/learner. Next P29/P30 after exact R2 CI.

## 2026-12-08 — HSK1 P27/P28 bounded author draft

[Lessons](HSK1_SEQUENCE_P27_P28.md) / [JSON](HSK1_SEQUENCE_P27_P28.json): 12/9/0 source rows, 66 lines (58 utterances + 8 labels)/12 keys, 66 lexical Pinyin projections, 27 selected boundary checks, 24 roles/12 pairs, 10 reading/42 checks, 6 R1 checks/1 checkpoint, 8 context contrasts, 35 V8 rejects on initial stage and 3 targeted readback rejects after residence-pair correction. 280/300 initial content, not approval. #928/#929 exact test/browser PASS; new CI pending. Next R2 after exact CI. No runtime/import/approval/independent/audio/learner.

## 2026-12-08 — HSK1 P25/P26 R2 author-side review

[R2](HSK1_SEQUENCE_P25_P26.md): 15/17/1 source rows, 1 stroke code, 96 lines/15 stable keys (77 old), 96 lexical Pinyin projections, 45 selected boundary checks, 32 roles/16 pairs, 17 reading/65 checks, 16 R1 checks/3 checkpoints, 13 context contrasts, 40 V8 rejects. 268/300 initial content, not approval. #926/#927 exact test/browser PASS; R2 CI pending. Explicit morning arrival; taxi yes/no, ownership and linked garment price, point of view, purpose vs means. Next P27/P28 after exact CI. No runtime/import/approval/independent/audio/learner.

## 2026-12-08 — HSK1 P25/P26 bounded author draft

[Lessons](HSK1_SEQUENCE_P25_P26.md) / [JSON](HSK1_SEQUENCE_P25_P26.json): 15/17/1 source rows, 1 stroke code, 77 lines (67 utterances + 10 labels)/15 keys, 77 lexical Pinyin projections, 34 selected boundary checks, 26 roles/13 pairs, 10 reading/37 checks, 11 R1 checks/3 checkpoints, 9 context contrasts, 34 V8 rejects. 268/300 initial content, not approval. #924/#925 exact test/browser PASS; new CI pending. Next R2 after exact CI. No runtime/import/approval/independent/audio/learner.

## 2026-12-08 — HSK1 P23/P24 R2 author-side review

[R2](HSK1_SEQUENCE_P23_P24.md#10-r2--rà-soát-mua-hàng-giá-và-lượng-từ): 17/13/1 source rows, 1 stroke code, 92 lines/17 stable keys (78 old), 92 lexical Pinyin projections, 13 selected boundary/scope checks, 26 roles/13 pairs, 14 reading/55 checks, 16 R1 checks/3 checkpoints, 11 context contrasts, 39 V8 rejects. 253/300 initial content, not approval. #922/#923 exact test/browser PASS; R2 CI pending. Corrected GC08/D01, clarified total price and stock, hidden reading review notes. Next P25/P26 after exact CI. No runtime/import/approval/independent/audio/learner.

## 2026-12-08 — HSK1 P23/P24 bounded author draft

[Lessons](HSK1_SEQUENCE_P23_P24.md) / [JSON](HSK1_SEQUENCE_P23_P24.json): 17/13/1 source rows, 1 stroke code, 78 lines (66 utterances + 12 labels)/17 keys, 78 lexical Pinyin projections, 9 selected boundary checks, 20 roles/10 pairs, 9 reading/38 checks, 13 R1 checks/3 checkpoints, 8 context contrasts, 37 V8 rejects. 253/300 initial content, not approval. #920/#921 exact test/browser PASS; new CI pending. Next R2 after exact CI. No runtime/import/approval/independent/audio/learner.

## 2026-12-08 — HSK1 P21/P22 R2 author-side review

[R2](HSK1_SEQUENCE_P21_P22.md#10-r2--rà-soát-ba-bữa-sở-thích-và-nấu-ăn): 16/8/1 source rows, 1 stroke code, 77 lines/16 stable keys (65 old), 77 lexical Pinyin projections, 23 selected boundary checks, 26 roles/13 pairs, 14 reading/49 checks, 12 R1 checks/3 checkpoints, 11 context contrasts, 39 V8 rejects. 236/300 initial content, not approval. #918/#919 exact test/browser PASS; R2 CI pending. Dining companions/place, cooking, size, 有一点儿; GC07 target 还 corrected, regional-food context separately sourced. Next P23/P24 after exact CI. No runtime/import/approval/independent/audio/learner.

## 2026-12-08 — HSK1 P21/P22 bounded author draft

[Lessons](HSK1_SEQUENCE_P21_P22.md) / [JSON](HSK1_SEQUENCE_P21_P22.json): 16/8/1 source rows, 1 stroke code, 65 lines (55 utterances + 10 labels)/16 keys, 65 lexical Pinyin projections, selected erhua/做饭 boundaries, 16 roles/8 pairs, 8 reading/29 checks, 7 R1 checks/3 checkpoints, 8 context contrasts, 35 V8 rejects. 236/300 initial content, not approval. #916/#917 exact test/browser PASS; new CI pending. Next R2 after exact CI. No runtime/import/approval/independent/audio/learner.

## 2026-12-08 — HSK1 P19/P20 R2 author-side review

[R2](HSK1_SEQUENCE_P19_P20.md#10-r2--rà-soát-thể-của-hành-động-và-ăn-uống): 13/13/2 source rows, 2 stroke codes, 69 lines/13 stable keys (60 old; Q04 stem fixed), 69 lexical Pinyin projections, 15 selected le boundaries, 1 grammar-only 杯/10 uses, 22 roles/11 pairs, 10 reading/37 checks, 19 R1 checks/10 checkpoints, 10 context contrasts, 40 V8 rejects. 220/300 initial content, not approval. #914/#915 exact test/browser PASS; R2 CI pending. Corrected task locator T15.3, Q04 and Pinyin note. Next P21/P22 after exact CI. No runtime/import/approval/independent/audio/learner.

## 2026-12-08 — HSK1 P19/P20 bounded author draft

[Lessons](HSK1_SEQUENCE_P19_P20.md) / [JSON](HSK1_SEQUENCE_P19_P20.json): 13/13/2 source rows, 2 stroke codes, 60 lines (54 utterances + 6 labels)/13 keys, 60 lexical Pinyin projections, 11 selected le boundary checks, 1 grammar-only 杯 token/7 uses, 16 roles/8 pairs, 5 reading/17 checks, 14 R1 checks/10 checkpoints, 8 context contrasts, 35 V8 rejects. 220/300 initial content, not approval. #912/#913 exact test/browser PASS; new CI pending. Next R2 after exact CI. No runtime/import/approval/independent/audio/learner.

## 2026-12-08 — HSK1 P17/P18 R2 author-side review

[R2](HSK1_SEQUENCE_P17_P18.md#10-r2--rà-soát-cảm-xúc-nhu-cầu-và-điện-thoại): 16/12/2 rows, 2 stroke codes, 55 lines/16 stable keys (44 old), 55 lexical Pinyin projections, 20 roles/10 contrast pairs, 8 reading/26 checks incl guided message and call/hand-over dialogue, 15 R1 checks/10 checkpoints, 9 context contrasts, 35 V8 rejects. 207/300 initial content, not approval. #910/#911 exact test/browser PASS; R2 CI pending. Next P19/P20 after exact CI. No runtime/import/approval/independent/audio/learner.

## 2026-12-08 — HSK1 P17/P18 bounded author draft

[Lessons](HSK1_SEQUENCE_P17_P18.md) / [JSON](HSK1_SEQUENCE_P17_P18.json): 16/12/2 source rows, 2 stroke codes, 44 lines/16 keys, 44 lexical Pinyin projections, 14 roles/7 contrast pairs, 4 reading/12 checks, 12 R1 checks/10 checkpoints, 6 context contrasts, 31 V8 rejects. 207/300 initial content, not approval. #906–909 exact test/browser PASS; new CI pending. Next R2 after exact CI. No runtime/import/approval/independent/audio/learner.

## 2026-12-08 — HSK1 P15/P16 R2 author-side review

[R2](HSK1_SEQUENCE_P15_P16.md#10-r2--rà-soát-năng-lực-và-lời-đề-nghị): 17/13/4 rows, 4 stroke codes, 46 lines/17 stable keys (38 old), 46 lexical Pinyin projections, 16 roles/8 contrast pairs, 2 guided character-reference cases, 5 reading/16 checks, 10 R1 checks, 6 context contrasts, 36 V8 rejects. 191/300 initial content, not approval. #906/#907 exact test jobs PASS; full browser completion not established; R2 CI pending. Next P17/P18 after CI; no runtime/import/approval/independent/audio/learner.

## 2026-12-08 — HSK1 P15/P16 bounded author draft

[Lessons](HSK1_SEQUENCE_P15_P16.md) / [JSON](HSK1_SEQUENCE_P15_P16.json): 17/13/4 source rows, 4 stroke codes, 38 lines/17 keys, 38 lexical Pinyin projections, 12 roles/5 contrast pairs, 4 reading/12 checks, 7 R1 checks, 4 context contrasts, 27 V8 rejects. 191/300 initial content, not approval. #904/#905 exact test/browser PASS; new CI pending. Next R2. No runtime/import/approval/independent/audio/learner.

## 2026-12-08 — HSK1 P13/P14 R2 author-side review

[R2](HSK1_SEQUENCE_P13_P14.md#10-r2--rà-soát-sinh-hoạt-và-việc-học): 17/9/2 rows, 45 lines/17 keys, 45 lexical Pinyin projections, 9 clocks, 12 roles/4 contrast pairs, 5 reading/17 checks, 7 R1 checks, 4 context contrasts, 31 V8 rejects; 174/300 initial content, not approval. #902/#903 exact test/browser jobs PASS; R2 CI pending. Next P15/P16 after exact CI. No import/runtime/approval/independent/audio/learner.


## 2026-12-08 — HSK1 P13/P14 author-side bounded draft

[Lessons](HSK1_SEQUENCE_P13_P14.md) / [JSON](HSK1_SEQUENCE_P13_P14.json): 17/9/2 source rows, 2 stroke codes, 37 lines/17 keys, 7 routine-clock projections, 8 roles, 4 reading/12 checks, 7 R1 checks, 4 context contrasts, 28 V8 rejects. 174/300 initial content, not approval. Exact baseline #898–901 test/browser PASS; new CI pending. Next P13/P14 R2. No runtime/import/approval/independent/audio/learner.

## 2026-12-08 — HSK1 P11/P12 R2 author-side review

[R2](HSK1_SEQUENCE_P11_P12.md#10-r2--rà-soát-lịch-và-hẹn-giờ): 16/7/4 rows, 45 lines/16 keys, 29 projections, 2 early/late/2 clarification/2 grammar contrasts, 10 roles, 5 reading/15 checks, 5 R1 checks, 30 rejects. #896/#897 full PASS; #898/#899 tests PASS browsers pending; new CI pending. 157/300 initial content, next P13/P14. No runtime/import/approval/independent/audio/learner.

## 2026-12-08 — HSK1 P11/P12 author-side draft

[Lessons](HSK1_SEQUENCE_P11_P12.md) / [JSON](HSK1_SEQUENCE_P11_P12.json): 16 words, 7 recognition/4 writing/4 strokes, 36 lines/16 keys, 21 date/year/period projections, 8 role cards, 4 reading/12 checks, 5 R1 checks, 27 V8 rejects. 157/300 initial content, not approval. #894/#895 full PASS; #896/#897 tests PASS browser pending; new CI pending. Next P11/P12 review, then P13/P14. No import/runtime/approval/independent/audio/learner.

## 2026-12-08 — HSK1 P09/P10 R2 author-side review

[R2](HSK1_SEQUENCE_P09_P10.md#10-r2--rà-soát-vị-trí-thời-lượng-và-thứ-tự): 16/7/5 rows, 39 lines incl 5 duration syntax replacements with same IDs and 5 additions, 16 stable keys, 18 time/ordinal projections, 7 mixed/3 focus cases, 10 role cards, 4 reading/14 checks, 7 grammar checks; 28 rejects. #894/#895 tests PASS, browser pending; new R2 CI pending. 141/300 initial content, next P11/P12. No import/runtime/approval/independent/audio/learner.

## 2026-12-08 — HSK1 P09/P10 author-side lesson draft

[Lessons](HSK1_SEQUENCE_P09_P10.md) / [JSON](HSK1_SEQUENCE_P09_P10.json): 16 source rows, 7 recognition/5 writing/5 strokes, 34 lines/16 questions, 7 clock/5 duration/2 ordinal projections, 8 role cards/1 scene, 4 reading/12 checks, 7 R1 checks, 27 V8 rejects. 141/300 initial content, not approval. #892/#893 exact full PASS; new CI pending. Next P09/P10 review then P11/P12, no runtime/import/approval or independent/audio/learner acceptance.

## 2026-12-08 — HSK1 P07/P08 R2 author-side review

[R2](HSK1_SEQUENCE_P07_P08.md#9-r2--rà-soát-số-lượng-và-phương-vị): 17/15/10 source rows, 10 stroke metadata, 7 usage/17 line/6 question clarifications; 33 lines, 17 full numeral examples, 4 half cases, 10 role cards/2 scenes, 4 neutral reading cards/12 checks, 6 grammar checks, 27 V8 rejects. #888/#889 and #890/#891 exact full PASS; R2 CI pending. 125/300 initial content, next P09/P10. No independent/audio/learner/rights/device/owner approval or import/runtime changes.

## 2026-12-08 — HSK1 P07/P08 author-side lesson draft

[Lessons](HSK1_SEQUENCE_P07_P08.md) / [JSON](HSK1_SEQUENCE_P07_P08.json): 17 exact word rows, 15 recognition/10 shared writing/10 strokes, 31 lines, 11 numeral examples, 17 questions, 8 role cards, 4 reading/12 checks, 6 R1 checks, 25 V8 rejects. 125/300 initial content, not approval. #886/#887 full PASS; #888/#889 tests PASS browser pending; new CI pending. Next P07/P08 review; no runtime/approval/import/independent/audio/learner.

## 2026-12-08 — HSK1 P05/P06 R2 author-side recheck

[R2](HSK1_SEQUENCE_P05_P06.md#9-r2--rà-soát-và-mốc-chỉ-định): 16/13/0 source rows and 11 previous writing IDs, 28 lines/16 keys stable, 6 usage/10 line/5 question clarifications, one shared scene/10 transfer cards, 4 reading cards/12 checks, 3 grammar checks; 23 V8 rejects. #884/#885 exact full PASS; #886/#887 tests PASS browser pending; R2 CI pending. 108/300 initial content. Next P07/P08, no independent/audio/learner/rights/device/owner approval or runtime/import.

## 2026-12-08 — HSK1 P05/P06 author-side lesson draft

[Lessons](HSK1_SEQUENCE_P05_P06.md) / [JSON](HSK1_SEQUENCE_P05_P06.json): 16 rendered source/CC-CEDICT rows, 14 汉典 + 2 MOE; 13 recognition/0 new shared writing, 28 lines/16 questions, 8 transfer cards, 4 reading cards/10 checks, 3 R1 grammar checks, 92 earlier anchors, 一些 P24 support, 22 negatives. 108/300 initial content, not completion. #882/#883 exact full PASS; #884/#885 tests PASS browser pending; new CI pending. Next P05/P06 linguistic review then P07/P08, no runtime/approval/import or gates closed.

## 2026-12-08 — HSK1 P03/P04 R2 author-side recheck

[R2](HSK1_SEQUENCE_P03_P04.md#8-r2--rà-soát-và-đọc-hiểu-có-dữ-kiện): three exact local hashes, 16/13/5 source rows and 5 stroke metadata; 2 word/8 line/4 question clarifications, original Hanzi/Pinyin/keys stable; 2 teaching+2 reading lines, 4 reading cards/10 checks, 5 guided grammar checks, 8 role cards stable, 22 V8 rejects. R1-386-14 P25 correction, no plan mutation. #880/#881 exact full PASS; #882/#883 test jobs PASS, browser pending; R2 CI pending. Next P05/P06, no independent/audio/learner/rights/device/owner acceptance, no runtime/import/approval.

## 2026-12-08 — HSK1 P03/P04 author-side lesson draft

[Lessons](HSK1_SEQUENCE_P03_P04.md) / [JSON](HSK1_SEQUENCE_P03_P04.json): 16 exact PDF rows rendered, CEDICT locators and Chinese dictionary, 13 recognition/5 shared writing, 16 examples+11 extra lines, 16 questions/8 role cards; 76 earlier anchors, 1 formula 了 support, 17 V8 negatives. 92/300 initial content only, no approval. #878/#879 exact 4/4 PASS; #880/#881 tests PASS browser pending; new CI pending. Sequence/R2 pins/runtime unchanged; next P03/P04 linguistic review then P05/P06. No audio/learner/independent/rights/device/owner gates closed.

## 2026-12-08 — HSK1 P01/P02 R2 author-side linguistic recheck

[R2](HSK1_SEQUENCE_P01_P02.md#7-r2--rà-soát-nguồn-pinyin-và-chuyển-giao): 17/17 source and CEDICT row matches, 11/6/6 Hanzi/stroke IDs, 2 usage clarifications and 8 question/feedback clarifications (keys unchanged), 20 orthography candidates +5 transfer lines, 8 role cards, 15 negative controls. E11/E12 segmentation pending, no independent/audio/learner evidence. R1 fixed history and Sequence pin retained. #878/#879 exact 2 test jobs PASS, browser pending; R2 CI pending. Next P03/P04 bounded source review. No runtime/approval/import or coverage promotion.

## 2026-12-08 — HSK1 P01/P02 author-side lesson draft

[Lessons](HSK1_SEQUENCE_P01_P02.md) / [JSON](HSK1_SEQUENCE_P01_P02.json): 17/17 exact source rows and CEDICT locators, Chinese dictionary cross-check, 17 lexical examples/3 extra lines/17 written checks, 11 recognition/6 shared writing exposures, 2 script-only listen/open practice tasks; 59 earlier anchors, 4 supports, 13 V8 controls rejected. Sequence and old supplement pins unchanged. Prior independent evidence pending; no new packet or audio. Exact #876/#877 all four jobs PASS; new CI pending. Next P01/P02 linguistic and Pinyin/GB/T review before P03/P04; no import/approval/runtime/learner changes.

## 2026-12-08 — HSK1 source scope and curriculum sequence V1

[Plan](HSK1_CURRICULUM_SEQUENCE.md) / [JSON](HSK1_CURRICULUM_SEQUENCE.json): Project PDF direct extraction/overview renders; 300 vocab/246 recognition/100 shared writing HSK1–2; 41 intro slots, 59 existing+241 planned, 95+5 writing exposure split, 74 R1/59 tasks/15 groups/11 A, 13 CT JSON/235 lexical rows matched. Dictionary existence only, 9 V8 controls rejected. 明天 locator and 店/饺 differences retained. Exact #874/#875 4/4 jobs PASS; new CI pending. Next P01–P02 source/prerequisite review and real evidence; no automatic CT17/import/approval, runtime/59P/0S/0G unchanged.

## 2026-12-08 — HSK1 residual scope audit after CT16

[Residual audit](HSK1_COMMUNICATIVE_RESIDUAL_AUDIT.md): 59/59 objective rows, 15 groups, 11 A (specific missing/weak target action) / 48 B (scope/variation/transfer); 26 historical transitions replayed, 59P/0S/0G unchanged. Reviewed Project task text and existing bounded evidence maps; distinguishes supported from transfer, no new learner/audio observations or claims of independent review. Exact parent #872/#873 all 4 jobs PASS (run metadata + step summaries); new CI pending. Next reconcile official vocabulary/grammar/Hanzi and sequence before opening small new material; prioritize A by reuse, no automatic CT17. No runtime/content/approval/import/scoring/migration/merge/deploy.

## 2026-12-08 — CT16 review, compact kit and initial coverage closure

CT16 actual report received: 8/8 original pairs compatible, 16/16 cards, 64/64 fields and 16 sequence reviews; reviewer independence unverified. Rechecked 下课 HSK1 no.228, 后 no.80, grammar PDF386–387; 下课后 compositional, no additional official entry. Source/checker/packet unchanged, audio:null. [CT16 details](HSK1_TASK_BRIDGE_14.md#5-phản-biện-thực-nhận-bộ-thực-hành-và-mốc-độ-bao-phủ). Compact 26-entry kit, 13423 bytes, 63 projections/16 controls/25 hashes PASS local; 8 shared models, 21 hints, card map, no repeated model sheets; raw/receipt/ZIP outside repo. [CT16 overlay](HSK1_COMMUNICATIVE_COVERAGE_DELTA_CT16.json): T13.3 S→P; 59P/0S/0G on 59 objectives/15 groups, direct partial design for each, NOT HSK1 completion/proficiency/approval. Baseline and prior overlays unchanged; terminal next:null only closes initial S/G queue. Shared checker exact core V8 PASS: 21 built-in controls +9 CT16 mutations rejected; actual full new CLI pending CI. Exact #868–871 all jobs PASS; #870/#871 exact CT16 Node/packet, chain, retired-file guard, browser PWA normal/update/sealed readback PASS. New exact CI pending. Next residual audit within all 59 objectives: subskill/scope gaps, support vs independent task, audio and actual evidence; then official vocabulary/grammar/Hanzi and lesson sequence, not automatic promotion or redundant bridge. No actual learner/audio/device/rights/owner acceptance, no import/approval/scoring/migration/merge/deploy.

## 2026-12-08 — CT16 compact school and after-class introduction draft

[Nguyên văn tại checkpoint 9e0dac6eb8bf](https://github.com/phavathag/phanvanthang/blob/9e0dac6eb8bf7136e86faa2c74ae10447487081c410ed59aa7e86bde143af867/docs/PROJECT_STATE.md#2026-12-08--ct16-compact-school-and-after-class-introduction-draft).

## 2026-12-08 — CT15 review, compact field kit and coverage

[Nguyên văn tại checkpoint d6b75469bca3](https://github.com/phavathag/phanvanthang/blob/d6b75469bca3561960740db5b71fb62c0793656d34a70975e5eb372b55bdc160/docs/PROJECT_STATE.md#2026-12-08--ct15-review-compact-field-kit-and-coverage).

## 2026-12-08 — CT15 compact meal and cooking-ability introduction draft

[Nguyên văn tại checkpoint 2bd33cc30216](https://github.com/phavathag/phanvanthang/blob/2bd33cc3021626122e4b74491434e63b9ab6057d28396830e0164e3718561b37/docs/PROJECT_STATE.md#2026-12-08--ct15-compact-meal-and-cooking-ability-introduction-draft).

## 2026-12-08 — CT14 review, compact field kit and coverage

[Nguyên văn tại checkpoint 2ea8b7701431](https://github.com/phavathag/phanvanthang/blob/2ea8b7701431dd7ee5ce02017b8639420a48728dd0d252573f3a5d1b42004f39/docs/PROJECT_STATE.md#2026-12-08--ct14-review-compact-field-kit-and-coverage).

## 2026-12-08 — CT14 work information draft

[Nguyên văn tại checkpoint 67dff4e960bf](https://github.com/phavathag/phanvanthang/blob/67dff4e960bf7d90a80bcba3f72fd558d8838be44b8cc2d67ae2716ea5cb0a1e/docs/PROJECT_STATE.md#2026-12-08--ct14-work-information-draft).

## 2026-12-08 — CT13 coverage and repository housekeeping

[Nguyên văn tại checkpoint 3e17aadd8052](https://github.com/phavathag/phanvanthang/blob/3e17aadd80520144fee407dbf7b75840066bdb729025222301b2ab0a2fceff94/docs/PROJECT_STATE.md#2026-12-08--ct13-coverage-and-repository-housekeeping). Dọn 3,768,975 bytes trên cây tệp hiện hành; CI kiểm checker chung và đường dẫn đã bỏ PASS.

### CT14 preflight

[Đối chiếu D01/DEMO-L4/S27/S29/GP09 nguyên văn](https://github.com/phavathag/phanvanthang/blob/3e17aadd80520144fee407dbf7b75840066bdb729025222301b2ab0a2fceff94/docs/PROJECT_STATE.md#ct14-preflight).

### Lịch sử và khả năng khôi phục

Bản đầy đủ ngay trước lần dọn dẹp: commit [ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/HANDOFF.md). Không tạo thêm bản sao toàn văn trong cây hiện hành; các liên kết cố định giữ nguyên dữ liệu lịch sử. [PROJECT_STATE nguyên văn](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md). [Bảng blob bốn bản sao](HANDOFF.md#5-lịch-sử-nguyên-vẹn-và-chuyển-chat). Giữ các heading lịch sử bên dưới để điều hướng, không sao chép nội dung lặp lại.

## 2026-12-08 — HSK1 CT13 — actual text review adjudication, lexical level control and event practice field kit

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-08--hsk1-ct13--actual-text-review-adjudication-lexical-level-control-and-event-practice-field-kit).

## 2026-12-08 — HSK1 task bridge 11 — CT13 event introduction and public invitation notices

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-08--hsk1-task-bridge-11--ct13-event-introduction-and-public-invitation-notices).

## 2026-12-08 — HSK1 bounded CT12 coverage delta and CT13 preflight

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-08--hsk1-bounded-ct12-coverage-delta-and-ct13-preflight).

## 2026-12-08 — HSK1 CT12 — actual text review adjudication and location practice field kit

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-08--hsk1-ct12--actual-text-review-adjudication-and-location-practice-field-kit).

## 2026-12-08 — HSK1 task bridge 10 — CT12 signs, location confirmation and place introduction

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-08--hsk1-task-bridge-10--ct12-signs-location-confirmation-and-place-introduction).

## 2026-12-08 — HSK1 bounded communicative coverage delta CT08–CT11

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-08--hsk1-bounded-communicative-coverage-delta-ct08ct11).

## 2026-12-08 — HSK1 CT11 — actual text review adjudication and travel practice field kit

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-08--hsk1-ct11--actual-text-review-adjudication-and-travel-practice-field-kit).

## 2026-12-08 — HSK1 task bridge 09 — CT11 transport information and trip introduction

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-08--hsk1-task-bridge-09--ct11-transport-information-and-trip-introduction).

## 2026-12-08 — HSK1 CT10 — actual text review adjudication and purchase/label practice field kit

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-08--hsk1-ct10--actual-text-review-adjudication-and-purchaselabel-practice-field-kit).

## 2026-12-08 — HSK1 task bridge 08 — CT10 purchase intention, price, stock and labels

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-08--hsk1-task-bridge-08--ct10-purchase-intention-price-stock-and-labels).

## 2026-12-08 — HSK1 CT09 — actual text review adjudication and weather practice field kit

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-08--hsk1-ct09--actual-text-review-adjudication-and-weather-practice-field-kit).

## 2026-12-08 — HSK1 task bridge 07 — CT09 local weather and rain preference

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-08--hsk1-task-bridge-07--ct09-local-weather-and-rain-preference).

## 2026-12-08 — HSK1 CT08 — actual text review adjudication and message practice field kit

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-08--hsk1-ct08--actual-text-review-adjudication-and-message-practice-field-kit).

## 2026-12-08 — HSK1 task bridge 06 — CT08 short messages and simple requests

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-08--hsk1-task-bridge-06--ct08-short-messages-and-simple-requests).

## 2026-12-08 — HSK1 consolidated 15-group / 59-objective communicative coverage audit

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-08--hsk1-consolidated-15-group--59-objective-communicative-coverage-audit).

## 2026-12-08 — HSK1 CT07 — actual text review adjudication and schedule/listening field kit

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-08--hsk1-ct07--actual-text-review-adjudication-and-schedulelistening-field-kit).

## 2026-12-08 — HSK1 task bridge 05 — CT07 after-class plans and schedule

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-08--hsk1-task-bridge-05--ct07-after-class-plans-and-schedule).

## 2026-12-08 — HSK1 CT06 — actual text review adjudication and menu practice field kit

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-08--hsk1-ct06--actual-text-review-adjudication-and-menu-practice-field-kit).

## 2026-12-08 — HSK1 task bridge 04 — CT06 traditional food menu and preference exchange

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-08--hsk1-task-bridge-04--ct06-traditional-food-menu-and-preference-exchange).

## 2026-12-08 — HSK1 CT05 — actual text review adjudication and listening-record field kit

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-08--hsk1-ct05--actual-text-review-adjudication-and-listening-record-field-kit).

## 2026-12-08 — HSK1 task bridge 03 — CT05 illness notification, intended medical visit and caring dialogue

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-08--hsk1-task-bridge-03--ct05-illness-notification-intended-medical-visit-and-caring-dialogue).

## 2026-12-08 — HSK1 task bridge 02 — actual revision 4 review adjudication and field kit

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-08--hsk1-task-bridge-02--actual-revision-4-review-adjudication-and-field-kit).

## 2026-12-07 — HSK1 task bridge 02 — revision 4 role sheets and neutral re-review delivery

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--hsk1-task-bridge-02--revision-4-role-sheets-and-neutral-re-review-delivery).

## 2026-12-07 — HSK1 task bridge 02 — actual review intake and revision 4 proposal

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--hsk1-task-bridge-02--actual-review-intake-and-revision-4-proposal).

## 2026-12-07 — Dev.20.97 — đi nhanh từ đầu bài kiểm tra

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--dev2097--%C4%91i-nhanh-t%E1%BB%AB-%C4%91%E1%BA%A7u-b%C3%A0i-ki%E1%BB%83m-tra).

## 2026-12-07 — HSK1 task bridge 02 — neutral packet delivery and private receipt intake

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--hsk1-task-bridge-02--neutral-packet-delivery-and-private-receipt-intake).

## 2026-12-07 — HSK1 task bridge 02 — neutral review input

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--hsk1-task-bridge-02--neutral-review-input).

## 2026-12-07 — HSK1 task bridge 02 role-separated practice sheets

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--hsk1-task-bridge-02-role-separated-practice-sheets).

## 2026-12-07 — HSK1 task bridge 02 revision 3

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--hsk1-task-bridge-02-revision-3).

## 2026-12-07 — HSK1 task bridge 02 revision 2

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--hsk1-task-bridge-02-revision-2).

## 2026-12-07 — HSK1 task bridge 02

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--hsk1-task-bridge-02).

## 2026-12-07 — HSK1 pilot task map

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--hsk1-pilot-task-map).

## 2026-12-07 — HSK1 entry communicative task bridge

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--hsk1-entry-communicative-task-bridge).

## 2026-12-07 — HSK1 orthography evidence and G08 proposal

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--hsk1-orthography-evidence-and-g08-proposal).

## 2026-12-07 — pinned external pair verification and portable launch kits

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--pinned-external-pair-verification-and-portable-launch-kits).

## 2026-12-07 — Dev.20.96 — PWA active-worker readiness

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--dev2096--pwa-active-worker-readiness).

## 2026-12-07 — preserve pinned device QA archives

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--preserve-pinned-device-qa-archives).

## 2026-12-07 — operator handoff recovery

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--operator-handoff-recovery).

## 2026-12-07 — Dev.20.95 — synchronous PWA update gate

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--dev2095--synchronous-pwa-update-gate).

## 2026-12-07 — HSK1 complete outstanding distractor headword lookups

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--hsk1-complete-outstanding-distractor-headword-lookups).

## 2026-12-07 — HSK1 guided grammar all-option lexical audit

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--hsk1-guided-grammar-all-option-lexical-audit).

## 2026-12-07 — HSK1 separate written speech review receipt intake

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--hsk1-separate-written-speech-review-receipt-intake).

## 2026-12-07 — Dev.20.94 — stop local speech when hidden

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--dev2094--stop-local-speech-when-hidden).

## 2026-12-07 — Compact active journals, preserve exact history

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--compact-active-journals-preserve-exact-history).

## 2026-12-07 — HSK1 guided grammar batch 01 — separate written speech review request

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--hsk1-guided-grammar-batch-01--separate-written-speech-review-request).

## 2026-12-07 — HSK1 guided grammar batch 01 — lexical speech-context screening

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--hsk1-guided-grammar-batch-01--lexical-speech-context-screening).

## 2026-12-07 — HSK1 guided grammar batch 01 — reproducible candidate Pinyin audit

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--hsk1-guided-grammar-batch-01--reproducible-candidate-pinyin-audit).

## 2026-12-07 — HSK1 guided grammar batch 01 — additional dictionary evidence

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--hsk1-guided-grammar-batch-01--additional-dictionary-evidence).

## 2026-12-07 — Dev.20.93 — backup preview dismissal focus

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--dev2093--backup-preview-dismissal-focus).

## 2026-12-07 — Dev.20.92 — manual PWA update focus

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--dev2092--manual-pwa-update-focus).

## 2026-12-07 — HSK1 guided grammar private review delivery

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--hsk1-guided-grammar-private-review-delivery).

## 2026-12-07 — HSK1 guided grammar receipt diagnostics

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--hsk1-guided-grammar-receipt-diagnostics).

## 2026-12-07 — HSK1 guided grammar batch 01 private receipt intake

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--hsk1-guided-grammar-batch-01-private-receipt-intake).

## 2026-12-07 — HSK1 guided grammar batch 01 neutral review packet

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--hsk1-guided-grammar-batch-01-neutral-review-packet).

## 2026-12-07 — HSK1 guided grammar batch 01 (runtime Dev.20.91 unchanged)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--hsk1-guided-grammar-batch-01-runtime-dev2091-unchanged).

## 2026-12-07 — Dev.20.91 notebook navigation focus recovery

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--dev2091-notebook-navigation-focus-recovery).

## 2026-12-07 — Dev.20.90 notebook clear-choice focus isolation

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--dev2090-notebook-clear-choice-focus-isolation).

## 2026-12-07 — Dev.20.89 shared clear-choice keyboard focus

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--dev2089-shared-clear-choice-keyboard-focus).

## 2026-12-07 — Dev.20.88 listening choice clear focus

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--dev2088-listening-choice-clear-focus).

## 2026-12-07 — Dev.20.87 speech terminal keyboard focus

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--dev2087-speech-terminal-keyboard-focus).

## 2026-12-07 — HSK1/2 supporting vocabulary scope audit

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--hsk12-supporting-vocabulary-scope-audit).

## 2026-12-07 — HSK1/2 official grammar target scope audit

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--hsk12-official-grammar-target-scope-audit).

## 2026-12-07 — HSK1/2 grammar MCQ private receipt intake

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--hsk12-grammar-mcq-private-receipt-intake).

## 2026-12-07 — HSK1/2 neutral grammar MCQ review packet

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/PROJECT_STATE.md#2026-12-07--hsk12-neutral-grammar-mcq-review-packet).
