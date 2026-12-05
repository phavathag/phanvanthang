# HSK2 evidence responses — local receipt intake

2026-12-05 · HSK2-EVIDENCE-REVIEW-20261205-V1 · TOOLING ONLY / ZERO REAL RESPONSES / NOT APPROVED.

This read-only utility complements [the staged review package](HSK2_EVIDENCE_INDEPENDENT_REVIEW.md). It checks whether original responses and structured receipts are internally consistent, complete per stage and bound to the exact packet revision. It never evaluates whether a response is linguistically correct, independent, authentic, or actually written before the next stage. A hash chain detects changes against its recorded digests; an operator can regenerate the entire chain, so it is not a trusted timestamp, signature or proof of reviewer independence. Keep original copies separately.

## Operating procedure

1. Use a new private local folder **outside the repository** (not synced or shared). Do not commit any original response, receipt, reviewer identifier or private source file. Obtain A in the separate review session as described in the original package; save the untouched text as UTF-8 `A.txt`. Do not show B/C until previous replies are saved.
2. From the repo root using Node 22, print the template: `node scripts/check-hsk2-evidence-review-responses.mjs --template A /path/to/private-review`. Copy its JSON output (not the terminal command or an error message) into `A.json` in that private folder. Do not redirect directly onto an existing receipt: shell redirection could truncate it before the script checks it. Fill the declared review type, prior exposure and every row from the actual response; do not invent missing findings or sources. If the response lacks a requested item, use unresolved with an explicit finding, or keep the stage incomplete until a clarification is received. Preserve the original raw text.
3. Run `node scripts/check-hsk2-evidence-review-responses.mjs --check /path/to/private-review`. A valid A prefix reports 8 records and B/C missing. Save B in `B.txt` only after A is locked; repeat with `--template B`, save `B.json`, and check. Repeat for C only after B is locked. A/B/C have 8/15/15 rows (B/C each 7 units + 8 examples), total 38 structured records, not 38 approvals. Each next receipt references the preceding receipt's raw SHA-256. Do not modify an earlier receipt after preparing a later stage; preserve history and start a new review folder if a revision is necessary.
4. Compare original responses manually to structured receipts; verify source access separately. A complete chain is **receipt integrity only**. Retain all HOLDs and import/release gates. Record only a non-identifying aggregate checkpoint in repo after actual verification.

### Receipt fields

- `reviewType`: separate-ai, same-session-ai, human, unknown; `priorExposure`: yes, no, unknown. Both are declarations, not validated identities.
- Each row uses `assessment`: issue-noted, no-issue-noted, unresolved; `sourceAccess`: consulted, unavailable, not-consulted. `finding` records the actual reviewer observation (including a missing finding explicitly marked unresolved); `evidence` lists source locators actually supplied if consulted, otherwise empty. A "no issue noted" assessment is not approval. No personal fields, grade or approved flag in a receipt.
- Template mode binds packet/response/prior receipt digests but intentionally leaves the assessment fields empty. Unfilled templates fail verification. Exact IDs must be present once; order may vary. File paths fixed to A/B/C.txt and .json; files must be nonempty UTF-8 regular files at most 2 MiB, no symlink files. Directory checked against this checkout's real root. No writes, network, or raw response output. This is a local guard, not a sandbox against concurrent filesystem changes; use an ordinary private directory under the operator's control. Script cannot prevent manual sharing or validate free-text privacy. Errors print only a generic message, not private contents.
- Missing stages are allowed only as a contiguous prefix; orphan pairs or later stages without prior receipts fail closed. The script never generates a real response or receipt from test fixtures.

## Reproduce

```sh
node scripts/check-hsk2-evidence-review-responses.mjs
node scripts/check-hsk2-evidence-review-responses.mjs --template A /path/to/private-review
node scripts/check-hsk2-evidence-review-responses.mjs --check /path/to/private-review
```

Default mode reads five pinned Git blobs (two evidence JSONs and three packet phases) and runs synthetic in-memory controls only; it accesses no reviewer folder. Exact JavaScript makePlan/makeTemplate/checkChain/selfTest executed in authoring against the fetched pinned evidence: 5/5 positive and 25/25 invalid controls rejected as expected. Includes prefix counts, unresolved summaries, changed predecessor/packet/raw digests, duplicate/missing/out-of-scope rows, missing source locator, false approval, unexpected personal field, and malformed review declarations. New Node CLI and filesystem path handling not run locally; CI step added for default controls. No actual A/B/C reply received or tested. No fresh private HSK source audit. 101 historical units/124 historical examples/29 unscored checks/7 HOLD +1 synthesis and eight additional evidence examples unchanged. No official sense key, source authority, rights, audio/device, migration or release approval.

## 2026-12-06 — receipt duplicate-key fix and CLI regression

The previous receipt reader used JSON.parse, which accepts duplicate keys (last value wins). This allowed conflicting phase/assessment/exposure declarations to be hidden. It now reuses the existing strict parseReviewJson with the same 2 MiB cap and fatal UTF-8 checks; raw SHA-256 chaining and no-output/error privacy behavior are unchanged. Duplicate keys at any object depth, including escape-equivalent names, are rejected. No schema, runtime, approval policy or pinned input changed.

Actual local reproduction: Node 22.16.0, Linux; direct GitHub DNS unavailable. Original checker/helper Git blob hashes verified against fetched exact text; local scratch used minimal synthetic evidence and phase files with only the five pins substituted (not the committed pins). Before fix 8/11 PASS, three failures for root/nested/escape-equivalent keys; after fix 11/11 PASS, zero skips. Regression uses actual child Node CLI and temp directories, checks no response marker output and file byte preservation. No real review response tested. Exact repository pins and new regression run in CI; pending at commit. Reproduce from an actual checkout with `node --test tests/hsk2-evidence-response-cli-test.mjs`. Hashes and tests establish integrity only, not independent or semantic approval.
