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


## Private receipt intake — 2026-12-07

The receipt is a manually transcribed index of an actual separately obtained response, not a review generator. Keep the neutral packet, raw response and completed receipt in three distinct private files outside the checkout. Do not send this checkpoint, prior findings or the answer key to the reviewer before obtaining the response. Only use the materials where source rights permit.

From the trusted checkout (macOS/Linux; substitute real paths and use new filenames):

```sh
python3 -I -B -S scripts/check-grammar-mcq-receipt.py --self-test
python3 -I -B -S scripts/check-grammar-mcq-receipt.py --template /private/hsk_grammar_mcq_blind_review_01.json > /private/receipt-template.json
sha256sum /private/response.txt
python3 -I -B -S scripts/check-grammar-mcq-receipt.py --check /private/hsk_grammar_mcq_blind_review_01.json /private/response.txt /private/receipt.json
```

On Windows use py -3 -I -B -S and actual paths; preserve UTF-8 bytes (cmd.exe or PowerShell 7.4+ for native stdout redirection), obtain the raw hash with Get-FileHash -Algorithm SHA256. Do not normalize the preserved raw response. Copy the template to a new receipt.json only after an actual response has been captured.

| Field | How to populate from actual evidence |
|---|---|
| status | RESPONSE_UNVERIFIED_NOT_APPROVED only after actual capture; blank template remains TEMPLATE_NOT_SUBMITTED |
| packetSha256 / rawResponseSha256 | Keep exact packet pin; use the actual preserved raw response digest |
| reviewerType / priorExposure | separate-ai-session / human / unknown; not-seen / seen / unknown, respectively. Do not assume independence. |
| provenanceNoteVi | Truthful note without personal identifiers |
| responses | Q01–Q16 in packet order, each with four ordered positions (1–4) |
| options[].status | acceptable / unacceptable / context-dependent / unresolved; positions refer to original option order; paired options assessed together |
| options[].reasonVi | Actual reason; explicitly record missing evidence as unresolved, not invented reasoning |
| mostNaturalPositions | Sorted distinct list of zero or more positions declared acceptable or context-dependent; [] if none is stated; no forced unique answer |
| contextVi / uncertaintyVi | Actual contextual observation and uncertainty; explicitly state when not supplied |
| repairZh | Actual proposed Chinese repair or null; no changes to source |
| sourcesConsulted | Actual declared source locators, [] if none; not verified by checker |

Non-null text fields are trimmed, single-line and at most 4000 characters. Preserve full multi-line text in raw response; index it faithfully in the receipt without inventing information. The report counts declarations only; a context-dependent option is counted as plausible, not confirmed correct. No declared plausible option does not prove the question has no answer. Empty preferred positions and unresolved options are allowed. Source declarations do not establish source access or validity. The owner must compare every indexed observation to the raw response before any linguistic judgment, investigate disagreements and check scope/rights separately. No score, approval, import, or release operation exists.

Inputs: exact packet 3985 bytes; raw UTF-8 response at most 1 MiB; receipt UTF-8 JSON at most 256 KiB. Reject duplicate keys, direct symlinks, files resolved inside checkout, pairwise same-file paths (including hard links), and exact packet bytes reused as the response. These are process safeguards for trusted directories, not an adversarial filesystem security boundary. Exit 0 on valid structure only, 2 on invalid inputs; output always STRUCTURE_ONLY_NOT_APPROVED / approved:false for --check. Blank template is not a submission. No writes or network calls by checker. Keep all actual inputs and outputs private.

### Validation

HSK1/2 grammar MCQ private receipt intake (editorial QA only; runtime Dev.20.86 unchanged): verified actual 3985-byte private neutral packet SHA-256 3ab28c556ccd1226fd2f7bdfd1339783b1638312c2ee64892e2dd27ae5f2b279, exact 16 items / 64 options. New read-only Python receipt checker pins packet and original response hashes, requires ordered Q01–Q16 and four option positions per item with acceptability/context/unresolved declarations and reasons, permits zero or multiple preferred plausible positions, preserves uncertainty/source/provenance declarations, rejects exact packet reuse, same-file aliases including hard links, duplicate JSON keys and invalid structure. Output aggregates only, approved:false; not semantic scoring, authentication, transcription validation, evidence of independence or approval. Actual Python 3.13.5 isolated 7/7 self-tests PASS, actual blank template 9886 bytes SHA-256 0e13e0a26745aab7520bedd93e0d84dbfc92a94ced7b9513abc2547dc6719dc1, synthetic complete CLI exit0, 8 negative CLI controls exit2/no stdout (blank template, changed packet/raw, hard link, copied packet reused as response, duplicate keys, direct symlink, inside checkout). Exact tested 12264-byte Git blob c7b0a544e0b9ec200605cbc9052cf3202de43500414506893ffe8979abf05b3e matches created blob. Add isolated synthetic self-test to CI; no private packet, responses, template or source content committed. Zero actual independent responses received; no new gate promotion or changes to staged review dispatchers. Exact parent 4d3e7af7e04fa93fdee190d592e914a3514086bf6f4dee9f619b61ecb8d502eb [#732](https://github.com/phavathag/phanvanthang/actions/runs/47777260357)/[#733](https://github.com/phavathag/phanvanthang/actions/runs/47777268051) both test jobs 146487389633/146487416730 completed/success, actual logs each 276/276 core, exporter 6/6 OK and npm audit zero vulnerabilities; browser jobs 146487390178/146487417198 in progress at observation, learning-browser and PWA readback pending. Prior exact #730/#731 4/4 jobs success as recorded, not attributed to new SHA. New exact CI pending. Local git ls-remote failed DNS; no full local app/build/browser/device run. MASTER BLUEPRINT, runtime, owner-pinned candidate, private sources, catalog/IDs, learner data/FSRS/schema/dependencies and production unchanged. No approval/import/migrate/merge/deploy; 0 VND. Next verify exact CI, obtain separate review of all 16 items without showing prior assessment, preserve raw response, manually index actual findings in receipt and compare against raw, then separately review six rewrites and verify official scope/rights/device evidence.
