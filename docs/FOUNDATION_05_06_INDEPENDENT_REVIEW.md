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