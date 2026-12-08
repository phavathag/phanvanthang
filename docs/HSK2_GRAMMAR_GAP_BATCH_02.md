# HSK2 grammar gap — draft batch 02 (2026-12-05)

**AI AUTHORED DRAFT / FORMATIVE ONLY / NOT IMPORTED / NOT APPROVED.** Editorial R2-* IDs, not learner IDs or official grammar ordinals. No runtime, grading, migration or release. [Draft JSON](HSK2_GRAMMAR_GAP_BATCH_02.json) Git blob 1bc6ba038a35ccf697cce4959a0aec4266d761d09bb5b864c467ec4ef610cd85.

## Source evidence

Actual local SHA-256 recheck:
- Project `新版HSK考试大纲1219.pdf`: d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad.
- `hsk3_all.json`: 87af84023a5c1373646483a1e799bc9f35f477049654d86b64a44bb9012bb6d1.
- `hsk3_0_grammar_curriculum_hsk2_v1.json`: 36a774da43e4e7204938be1ba7a64803733517cfcc9df195adeacffaa8a2d622.
- CC-CEDICT: 0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c.

Rendered PDF389–391 (printed386–388) locally at 145dpi and viewed all three images; compared ten chosen entries to [reverse plan](HSK2_GRAMMAR_REVERSE.md) and exact JSON pin d893433038a33d73bbc91aa00240a5e6e0b37756e990b37548019f46d47becbe. Read HSK2 grammar reference root/metadata structure only in this milestone, not a new full 75-unit semantic comparison. The draft follows the pinned Project PDF for grammar scope; source version dispute remains open. No fresh public PDF byte acquisition attempted.

Usage cross-checks (accessed 2026-12-05, not used to set HSK levels): Beijing Language and Culture University [phrase types](https://manage.eblcu.cn/specls/cls/201083/coures/unit01/01_4_D.html), [sentence types and nominal/subject–predicate predicates](https://manage.eblcu.cn/specls/cls/201083/coures/unit01/01_6_D.html), [subject/predicate and object roles](https://manage.eblcu.cn/specls/cls/201083/coures/unit01/01_5_B_1.html), [double-object verbs](https://manage.eblcu.cn/specls/cls/201083/coures/unit01/01_6_B_2.html); [还是…吧](https://chinesegrammar.app/grammar/haishi-ba-advice); [V+给+two objects](https://www.mandarinai.com/zh/grammar/detail/175). External pages [都…了](https://www.mandarinai.com/zh/grammar/detail/318) and [主谓谓语句](https://www.mandarinai.com/zh/grammar/detail/286) label HSK3; pinned Project PDF390 lists both under HSK2. Record the discrepancy without adopting external labels or asserting publisher precedence. CC-CEDICT line 4607 (了), 20560 (吧), 32304 (完), 85985 (给), 107720 (送), 109722 (还是), 110135 (都) inspected; dictionary senses do not establish official grammar index/scope. Examples and checks newly drafted, not copied source lessons. No external source table, private file, dictionary entry or page image committed.

## Scope and examples

| Local ID | Target | New examples |
|---|---|---:|
| R2-390-02 | 连谓短语 | 2 |
| R2-390-04 | 名词性短语 | 2 |
| R2-390-05 | 动词性短语 | 1 |
| R2-390-06 | 形容词性短语 | 1 |
| R2-390-08 | 还是……吧 | 1 |
| R2-390-10 | 都……了 | 1 |
| R2-390-11 | 受事主语 | 1 |
| R2-390-12 | 名词性短语作谓语 | 1 |
| R2-390-21 | 主谓谓语句 | 1 |
| R2-391-02 | V+给+宾语1+宾语2 | 1 |

Ten unscored 3-choice comprehension checks with feedback, answer positions 4/3/3. Use contrast of sentence roles, avoid requiring absolute rules. 53 token references (41 distinct), 49 occurrences from HSK1 and 4 from HSK2. 作业 reference 1000 level3 deliberately avoided; no level3 vocabulary exception in batch02. Separate lexical membership from grammar scope and POS/sense. For example, 给 appears in a double-object construction listed under grammar2 even though reference 61 is a level1 lexical entry. No learner IDs or unqualified official numbers. All examples use reference-token Pinyin with optional separate 一 sandhi note, not verified connected speech/audio.

Batch01 read again in same session; the retained local 12-example projection matched pinned vocab again. Possible editorial refinements: add explicit preceding context for 那 (R2-389-45); use a controlled contrast with identical speech act for 这样/那样 (R2-389-10). Not independent review; preserve original pinned bytes rather than silently revising. Total 20 distinct drafted gap IDs, 24 examples, 20 checks; remaining nine historical gap units: R2-389-21,33,35,42,55,56; R2-390-24,25; R2-391-10. Indexed functions and number/ordinal semantics need their own review, not an automatic carryover.

## Executed tests

- Actual local Python read pinned reference bytes, reconstructed Hanzi and Pinyin for 12 examples from the chosen reference IDs, confirmed 53 references/41 distinct, 49/4 levels. Compared the actual reconstructed projection to the authored draft in JS (ID/order + NFC/lowercase, ignoring punctuation and space); 12/12 Hanzi and 12/12 Pinyin matched. This is source-token correspondence, not proof of semantic quality.
- Actual JS execution of exact new validator/negative-control function bodies on the authored draft + fetched exact batch01 and reverse JSON: integrity PASS, 16/16 invalid controls rejected, including cross-batch overlap and changed gap state. New script Git blob 62462a8353f751f20d1344044f452823c56f4c641be3afddda3abe552632f5dc. CLI additionally checks exact SHA-256 Git blobs of prior draft/plan and optionally private vocab raw digest and token projection. New CLI not run locally; new CI not yet verified. No private source sent to CI.

```sh
node scripts/check-hsk2-grammar-gap-batch02.mjs
node scripts/check-hsk2-grammar-gap-batch02.mjs --reference /path/to/private-hsk3_all.json
```

Exit0 = integrity or pinned projection match, never approval. Exit2 invalid. The 16 controls run by default in CI. No independent reviewer, audio, distribution rights or real device evidence acquired.

## Checkpoint
Exact parent `c59c20cc4c96e5c5fc53c9a28794bcf234df326a64d0ccbcac1b7b1d1327a995`: [push #388](https://github.com/phavathag/phanvanthang/actions/runs/47524002498)/[PR #389](https://github.com/phavathag/phanvanthang/actions/runs/47524007449), #388/#389 completed/success 4/4 jobs; both browser jobs accessibility/learning and PWA seal/readback PASS. Both batch01 CLI integrity steps PASS (test 145686313004/145686328508); browser IDs 145686312762/145686328231. No fresh artifact byte check. Rehashed private Project PDF/vocab/HSK2 grammar/CEDICT, all pins match; rendered/viewed PDF389–391 at 145dpi. Authored isolated HSK2 grammar gap batch02 (10 additional units, 12 examples, 10 formative self-checks, 4/3/3 answer distribution), combined 20/29 historical gaps with draft, 9 remain; not approved coverage. Source uses reference IDs only; actual Python reconstructed Hanzi/Pinyin from 53 token references (41 unique; 49 level1, 4 level2, zero higher), exact draft projection compared in JS 12/12 for both Hanzi and Pinyin after NFC/lowercase/ignore punctuation/space; source membership is not semantic approval or approval of individual senses. CEDICT inspected key lexical readings and BLCU/other learning sources consulted. Project p390 has 都…了 and 主谓谓语句 under HSK2 although MandarinAi pages label HSK3; retain pinned Project grammar scope and document disagreement. Avoid 作业 (reference HSK3) in examples. Batch01 stored local projection rechecked 12/12; same-session review flagged possible refinements to context 那 and controlled contrast 这样/那样; keep original pinned, independent review pending. New validator `scripts/check-hsk2-grammar-gap-batch02.mjs` blob 62462a8353f751f20d1344044f452823c56f4c641be3afddda3abe552632f5dc; exact JS validate/negatives on fetched prior draft/plan + authored draft 16/16 invalid controls rejected; disjoint IDs/sentences, fixed scope/no score/no unqualified officialNumber, optional private projection; new Node CLI NOT RUN, CI step added, new CI pending. Source revision authority/migration BLOCKED; no public PDF bytes acquisition attempted this milestone; Dev.20.19 pinned desktop candidate unchanged, Dev.20.20 separate kit retained; Foundation05/06 and L3 independent responses pending; sample ZIP REVIEW BLOCKED (not retried), HSK1 40/40 draft slots+7 demos, 0 audio/0 accepted listening, 10 gates pending, 111 rehearsal records. Blueprint/runtime/catalog/schema/deps/learner data/ledger/main/production unchanged; 0đ; no merge/deploy/import. Next verify new exact CI, optional private Node CLI, independent semantic review, address nine remaining gaps carefully (indexed meanings/ordinal/是/有 require specific scope), source precedence and real device/audio evidence.
