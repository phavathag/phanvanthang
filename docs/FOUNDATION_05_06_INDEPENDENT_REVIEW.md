# Foundation 05/06 — Staged independent review intake

2026-12-05 · OPERATOR GUIDE · NO COMPLETED INDEPENDENT REVIEW · NOT RELEASE APPROVAL.

Exact SHA `21f6a1b23420783865030b73fd9083a2418ec793938294844f6cd1c13c7ce372`: [push #376](https://github.com/phavathag/phanvanthang/actions/runs/47516042370)/[PR #377](https://github.com/phavathag/phanvanthang/actions/runs/47516048315) completed/success, 4/4 jobs (test 145661706112/145661721043; browser 145661705929/145661721360). Both browser jobs passed accessibility/learning and PWA seal/readback; both test jobs passed archive self-test. No new archive byte verification or device acceptance this milestone.

## Scope and source

Exact catalog `content/foundation.json` blob `d73c52f43da26d5cf320cf1a330d7c2ad2f83770e34fddc428d3e878f7922529`, lessons foundation-05 and foundation-06, 12 vocabulary rows, 12 MCQs, 36 choices, 6 intro paragraphs and 2 objectives. Both lessons currently have source-checked status; this milestone does not modify or promote that status. Existing [HSK_REFERENCE_AUDIT](HSK_REFERENCE_AUDIT.md) blob `f9f07d16ec628cb0b6c39a9e6ebd247a3a855855adf28cd6ca650de5c8b12215` records earlier same-session dictionary/reference/official PDF text evidence, including 12/12 matched level-1 entries and the two ID discrepancies 哥哥 (private 59 / official 58), 弟弟 (private 32 / official 31). Those are historical findings, not freshly verified by this milestone. Do not send the prior audit to a reviewer before A/B are locked. Do not assume source access, PDF visual verification, rights, or audio.

## Staged workflow

1. Use a separate reviewer/session without exposure to the catalog, prior audit or answers. Send only [A — vocabulary/source check](foundation-05-06-independent-review/01-lexical.md). Ask the reviewer to access original Project sources privately and independently record per-ID reading, meaning, usage, official number/page and private reference/CEDICT identity. Mark unavailable sources or prior exposure. Lock the original record.
2. Send only [B — question review](foundation-05-06-independent-review/02-questions.md), with exact source wording/options in a fixed reviewer-only permutation; ask for all reasonable options (or none) and evidence. Lock B before showing correct answers. No scoring. Different position order is to avoid the known fixed key sequence, not a psychometric or secrecy claim. Separate-file delivery outside repo links is preferred because the repo is public.
3. Send [C — post-lock comparison](foundation-05-06-independent-review/03-comparison.md) to review original explanations, meanings, notes, intros/objectives and source metadata. C deliberately reveals expected answers and is not a blind phase. Keep prior observations intact. Record discrepancies, sources, uncertainty, and proposed minimal corrections per stable ID, never overwrite source or infer approval from AI agreement. Do not require personal information; collect anonymous reports outside repo. Distinguish same-session, separate AI, and human review. No response obtained here.

## Operator mapping (do not send before B locked)

Canonical indices zero-based; reviewer A/B/C is distinct. Source word/question IDs unchanged.

| Question | Display to canonical (A,B,C) | Source answer index | B key |
|---|---|---:|---|
| f05-q1 | 2,0,1 | 1 | C |
| f05-q2 | 1,2,0 | 0 | C |
| f05-q3 | 0,2,1 | 2 | B |
| f05-q4 | 1,0,2 | 0 | B |
| f05-q5 | 2,1,0 | 1 | B |
| f05-q6 | 0,1,2 | 2 | C |
| f06-q1 | 1,0,2 | 1 | A |
| f06-q2 | 2,0,1 | 0 | B |
| f06-q3 | 1,2,0 | 2 | B |
| f06-q4 | 0,2,1 | 0 | A |
| f06-q5 | 0,1,2 | 1 | B |
| f06-q6 | 2,1,0 | 2 | A |

## Executed validation and limits

Actual JS in memory on fetched exact catalog and audit metadata: 12 unique word IDs, 12 unique question IDs, exact lexical labels, 12 prompts/36 options parsed back from B, each permutation valid and mapped to canonical answer text, early answer/feedback/source metadata absent from A/B (source questions can naturally reveal information), C contains exact 12 vocab readings/meanings/notes, 12 feedback strings and correct text/position and 6 intro paragraphs. No catalog mutation. 6/6 malformed projection controls rejected: changed Hanzi, duplicate question ID, early feedback, changed explanation, duplicate permutation index, changed vocabulary note. No browser/Node CLI or new CI step, no fresh semantic or source review, no proof of blind reviewer behavior. No new private source copied, no raw archive read. Source access remained intermittent at last observation; fullSample/rights pending.

Dev.20.20 unchanged; Dev.20.19 pinned candidate unchanged. Foundation independent review pending. HSK1 40/40 draft slots + 7 demos, 0 audio/0 accepted listening, 10 gates pending. ZIP review and migration BLOCKED, NOT IMPORTED / NOT APPROVED. No merge/deploy/import; 0đ.
## 2026-12-06 — Local receipt intake (tooling only)

Exact parent `77a8ddb50317e0ace89b4fb190922cab6759a06df3734fdbc83702849d9f8adc`: PR #2 draft/open, HEAD matches. [Push #446](https://github.com/phavathag/phanvanthang/actions/runs/47554887856)/[PR #447](https://github.com/phavathag/phanvanthang/actions/runs/47554893363) test jobs 145782731570/145782748417 completed/success including unified HSK6 check; browser jobs 145782731220/145782748148 accessibility success, in progress, seal/readback pending at last observation. #444/#445 four jobs completed/success incl accessibility/PWA seal/readback. No fresh external artifact verification. Foundation 05/06: reread exact catalog, A lexical, B questions, C comparison, operator guide, shared private receipt parser and file reader. New local read-only receipt CLI for this specific packet revision binds 4 exact Git SHA-256 blobs, phase/order/raw response/previous receipt hashes, 12 A lexical records +12 B question records +14 C records (2 lesson intro/objective records and 12 paired vocabulary/question records), total38 structured records, not approvals. Exact pure JavaScript makePlan/checkChain/selfTest executed on fetched pinned catalog and three packet texts in authoring: verified 12/12 words, 12/12 prompts and 36/36 permuted options, 12/12 C word readings/meanings/notes/source labels/answer+position/explanations, 6 intro paragraphs/2 objectives, and no known answer/feedback fields in A/B. 5 positive receipt controls, 26 rejected receipt mutations and 10 rejected packet mutations (41/41 total). No actual reviewer response checked. New checker blob `05cf56e52852386080f5db916ec5eee234249153f8a0131715d05b5cdbb9a841` generated from the same tested pure function bodies with Node CLI wrapper. Added 8 Node CLI regression cases in `tests/foundation-review-response-cli-test.mjs` blob `abde50893e91ece9e0ff2b1a748b8c5686448ea529dc2e95eaaffaf7eed86b78`, workflow step runs exact checkout; Node CLI integration and filesystem cases not run locally in this milestone, new CI pending. Reuses strict duplicate-key/fatal UTF-8 parser and bounded descriptor reader, refuses incomplete/orphan stages, existing receipt overwrite, later-phase files before template, checkout-internal folder and invalid receipt metadata; checks structural integrity only. No output of original responses/paths/findings; template only metadata; use external private operator folder. No claim of trusted timestamps, reviewer independence/authenticity, linguistic accuracy, privacy against manual disclosure, atomic multi-file transaction or absolute filesystem security. All four catalog/packet blobs unchanged; source-checked status unchanged. Zero real independent reviews, no approval/gate opened. HSK6 50/50 lesson1 examples remain draft only, 224 IDs/365 occurrences, 27/50 number discrepancies, prior 3 specific reading variants and 3 editorial proposals unchanged; historical title 36/36, 33 title candidates/70 omitted syllables/2 labels/1716 proposed fields, not applied. HSK1 40 slots+7 demos, 0 audio/accepted listening, 10 gates pending; HSK2 101 units/152 examples/50 checks/7 HOLD+1 synthesis, 0 official indexed mappings and approvals; no new real responses. Migration BLOCKED; Dev.20.19 candidate and Dev.20.20 kit unchanged. Blueprint/runtime/catalog/schema/deps/learner data/main/production unchanged; 0đ; no merge/deploy/import. Next verify exact new CI, obtain actual Foundation A separately, preserve and check A before B and B before C, then real HSK1 L3 and HSK2 review responses; source rights/device/audio remain separate.

### Operating procedure

The original A/B/C packets and catalog are retained byte-for-byte. Use a private local folder **outside the checkout**, not a synced or public folder. Do not submit names, emails, real family information, audio, screenshots of private sources or reviewer responses to the repository. Deliver A only to a new reviewer/session without prior exposure; store the original UTF-8 reply unchanged as `A.txt`. If the reviewer lacks a source or is exposed to prior answers, record that honestly. Do not invent observations or claim the reviewer is independent.

```sh
node scripts/check-foundation-review-responses.mjs
node scripts/check-foundation-review-responses.mjs --template A /path/to/private-review
node scripts/check-foundation-review-responses.mjs --check /path/to/private-review
```

Default mode reads only the four pinned repository inputs, verifies packet projection and executes synthetic controls. Template mode prints JSON metadata with empty declarations and findings; copy output into `A.json` **only if it does not exist**, then fill from the actual original response. Do not redirect a shell command onto an existing receipt (redirection can truncate it before validation). A blank template fails `--check`. For each stable ID, record `assessment` as `issue-noted`, `no-issue-noted` or `unresolved`, `sourceAccess` as `consulted`, `unavailable` or `not-consulted`, the real finding, and evidence locators only if consulted. Use `reviewType` (`separate-ai`, `same-session-ai`, `human`, `unknown`) and `priorExposure` (`yes`, `no`, `unknown`) as declarations, not identity verification. If findings are missing, mark unresolved explicitly or obtain clarification; never fabricate a source. For B include the reviewer's actual options or none and rationale in the finding. For C include the exact word/question fields compared and any discrepancy, and use the two lesson IDs for intro/objective findings. No grades or approval fields.

| Phase | Records | Coverage |
|---|---:|---|
| A | 12 | Vocabulary IDs and original lexical/source findings |
| B | 12 | Question IDs, choices and reasons |
| C | 14 | Two lesson intro/objective IDs and twelve exact word/question pairs (`word ID / question ID`) |

Check A (12 records) and manually reconcile it with the original before showing B. Save `B.txt`, generate `B.json` with `--template B`, fill from the real reply, check (24 records), and preserve A/B unchanged before sending C. Repeat for C (38 records total). The checker links raw receipt SHA-256s; it will reject a changed predecessor or response unless the whole chain is regenerated, so separately preserve originals. It cannot prove timing, authenticity, reviewer blindness or substantive correctness. A structurally complete chain is never a release gate or expert approval. The operator must verify sources, assess findings and obtain any needed separate reviews. Only non-identifying aggregate status may be recorded in the public repo after real receipt verification. No raw outputs, private inputs or new claims of approval are committed here.

Run the integration regression on a complete checkout with Node 22:

```sh
node --test tests/foundation-review-response-cli-test.mjs
```

Eight cases use synthetic local temp files only, including staged completion, preservation, incomplete sequence, duplicate keys, changed predecessors, invalid path/UTF-8 and symlink rejection (symlink case skipped on Windows). Authored here, not executed as a Node CLI locally; the new CI result must be checked on the exact new SHA. Zero actual responses. NOT APPROVED.
