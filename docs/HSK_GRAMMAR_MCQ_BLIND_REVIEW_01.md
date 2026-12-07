# HSK 1–2 grammar MCQ — neutral review packet 01

2026-12-07 · REVIEW REQUEST ONLY / NOT IMPORTED / NOT APPROVED / NO SCORE.

This is preparation for a genuinely separate AI review of all 16 original Part B items, including the ten not flagged during the previous screen. It does not approve any item, establish independent review, or change the original questions or proposed rewrites.

## Private export

From a trusted checkout, with both exact source files in a directory outside the repository, run:

```sh
python3 -I -B -S scripts/export-grammar-mcq-blind01.py --self-test
python3 -I -B -S scripts/export-grammar-mcq-blind01.py --private-dir /path/to/private-hsk > /path/to/private-hsk/hsk_grammar_mcq_blind_review_01.json
```

On Windows use py -3 and a private directory. Use cmd.exe or PowerShell 7.4+ native stdout redirection to preserve bytes. Use a new output filename, not an existing source or response file. Do not redirect the output into the public repository.

The exporter requires the exact two private source pins in [screening report](HSK_GRAMMAR_MCQ_SCREEN_01.md). It validates ordered exercise IDs and option shape, and projects only itemId, question and options, preserving original strings and choice order (including paired options). The source-level mapping is Q01–Q08 = EX-B01–B08 and Q09–Q16 = EX2-B01–B08. This mapping is for the owner after the review; do not send it to the reviewer. No keys, explanations, prior assessments, level labels, original IDs, grammar refs or source hashes are included. Output is deterministic UTF-8 with LF. Private packet pin: 3985 bytes, SHA-256 `3ab28c556ccd1226fd2f7bdfd1339783b1638312c2ee64892e2dd27ae5f2b279`.

Only share privately where permitted by source rights. The script writes to stdout only; it is a process safeguard for trusted directories, not a filesystem privacy boundary. Exit 0 means successful export only, 2 invalid/changed input. Do not normalize or regenerate source bytes to bypass pins.

## Separate review procedure

1. Open a separate AI session without access to earlier PVT analysis or this repository checkpoint; send only the private packet, not source keys, screen report, the six earlier rewrites or mapping. Record prior exposure as declared, including unknown or seen. Do not call a same-session review blind.
2. Request Q01–Q16 in order, with an evaluation of each of the four options (paired options evaluated jointly), most natural choice versus every acceptable alternative, context and ambiguity, possible repair, actual source locators and remaining uncertainty. A response may be unresolved; do not force a single answer.
3. Preserve the verbatim response as a new private UTF-8 file before revealing any earlier answers, record packet and response digests and actual provenance. Compare with the original key and previous findings only after response capture; investigate disagreement, do not vote for a key on AI agreement alone.
4. Review the six proposed rewrites in a distinct follow-up, including any new ambiguities or scope mismatches. Keep the original reference and earlier private rewrite report unchanged. No automatic scoring, official scope assignment, source-rights approval, runtime import, or gate promotion.

Zero independent responses have been received in this checkpoint. No source text or actual packet is committed. This remains separate from the existing staged review dispatchers.

## Actual validation

HSK1/2 grammar MCQ neutral review packet batch 01 (editorial QA only; runtime Dev.20.86 unchanged): reopened both private Part B source files, exact pinned bytes unchanged; exported every question and all four original options (16/16 prompts, 64/64 options) under neutral Q01–Q16 IDs, no key, explanation, grammar reference, level metadata, source locator/hash, earlier flags or proposals. Do not assume unique answers; assess every option and paired blanks, naturalness, meaning, context, actual consulted sources and uncertainty, record prior exposure. Actual local Python 3.13.5 isolated self-tests 6/6 PASS, five negative CLI controls exit2/no stdout (missing file, same-size mutation, size mutation, direct symlink, inside checkout); two actual private exports byte-identical, 3985 bytes SHA-256 3ab28c556ccd1226fd2f7bdfd1339783b1638312c2ee64892e2dd27ae5f2b279. Exact 8482-byte tested exporter Git blob a43ed5c124d0a64d09a8015a9875d4208752788531e4840502fcfcf3aee53776 matches created blob. Add isolated synthetic self-test to CI; no real packet/source text committed. A review request, not evidence of independence, linguistic correctness or approval; six private rewrites remain separate, zero new independent responses, no change to existing staged review dispatchers. Exact parent 0ead191be8bc4500b54038d738cb29706d651d2b1d16462a207c01c94f450cb1 [#730](https://github.com/phavathag/phanvanthang/actions/runs/47775468431)/[#731](https://github.com/phavathag/phanvanthang/actions/runs/47775474298) 4/4 jobs completed/success; actual test logs 146481574203/146481593624 each 276/276 core, grammar screening 4/4 tests OK, npm audit zero vulnerabilities. Browser logs 146481573794/146481593084 confirm history-boundary focus, middle controls and backup parity in Chromium and WebKit; PWA downloaded artifact readback success. Exact runtime #728/#729 also 4/4 jobs completed/success, both logs 146478185340/146478201736 contain same two-engine markers and PWA readback success. New exact CI pending, no full local checkout/build/browser/PWA/device test this turn. No cross-SHA PASS. No runtime, catalog/IDs, FSRS, schema, learner data, private source, candidate, MASTER BLUEPRINT or main/production change; no approval/import/migrate/merge/deploy; 0 VND additional. Next verify exact new CI, obtain actual separate AI review of all 16 original items before revealing prior findings, then separately review six rewrites; official scope/rights and physical-device/audio/IME/native accessibility gates remain open. 
