# HSK5 batch 01 — neutral independent-review packet

2026-12-07 · REVIEW REQUEST ONLY / NOT IMPORTED / NOT APPROVED

The packet is a practical handoff to a different reviewer/session. It is not a new content batch, a completed receipt, evidence of independence, expert review, or a decision to apply the earlier orthography proposal.

## Reproduce from exact checkout

```sh
python3 -I -B -S scripts/export-hsk5-context-blind01.py --self-test
python3 -I -B -S scripts/export-hsk5-context-blind01.py > /private/hsk5_context_blind_review_01.json
```

On Windows use `py -3 -I -B -S` and a private output path. Keep the UTF-8 JSON outside the repository. The exporter reads only the exact pinned 4090-byte authored draft, rejects changed bytes, and emits only a fixed neutral instruction, local item IDs Q01–Q10, target words and sentences. It requires neither the private HSK course/vocabulary nor the dictionary. It has no import or approval operation. Use a trusted checkout, not an adversarial filesystem. The packet does not contain source identifiers, original readings/translations/usage notes, or the orthography proposal.

## Owner procedure

1. Preserve the exact exported packet separately. Send only that JSON to a genuinely separate reviewer or clean chat outside the HSK Project, without the source draft, prior review, proposal, repository link or this checkpoint.
2. Ask for all ten item IDs, independent standard Pinyin and spoken notes, Vietnamese translation, contextual target meaning and function, naturalness/grammar, possible correction, actual consulted sources and uncertainty. If the reviewer already saw the prior analysis, record that limitation instead of calling it blind. Sources may be checked independently, not the original project draft.
3. Save the raw response and its provenance locally before revealing the original assessment. Keep the item order and map Q01–Q10 to the original pinned draft order for comparison. Do not commit private responses. The owner must assess provenance, disagreements and source support; do not infer approval from a structurally complete response.
4. Keep all existing release and source/rights gates closed. This is separate from the existing 223-record dispatcher; no totals or statuses there change. The exact earlier draft and proposal stay immutable.

## Actual validation

HSK5 batch 01 neutral review packet (QA/content tooling only; runtime Dev.20.80 unchanged): exported all ten exact authored sentences and target words as Q01–Q10, allowlisted fields only, no prior Pinyin, translations, usage notes, reference IDs, CEDICT locators, source hash or orthography proposal. Original draft raw SHA-256 6f48bd18b3cb81ce74f12b8f010d07fb0b4cc9b8e8274d34a1659798e36e59a0 verified locally; original draft and proposal unchanged. Actual Python 3.13.5 isolated self-test 5/5 PASS (exact projection, allowlist, absence of prior answers/locators, deterministic UTF-8, five altered-byte cases rejected); two private exports byte-identical, 2147 bytes SHA-256 9b242e52a57e51063a3ac3814af78ad985c8eb3a32f2f468c4a69d38de118812. Exact 4453-byte exporter Git blob e36b412cc5bcc2e582fd184109fd788b8bb1d8f280b453eb2c818239a33b1d2e matches locally tested code. Added self-test to existing CI; new exact CI pending. Packet provided privately, not a receipt, not an importer; 0 genuine independent responses, no expert/scope/rights approval and no addition to 223-record dispatcher. Exact parent a44806d327dabf6b2124d222db30d27bcca68d30aba3adb8697af8811aeab78e [#710](https://github.com/phavathag/phanvanthang/actions/runs/47756450012)/[#711](https://github.com/phavathag/phanvanthang/actions/runs/47756454933) 4/4 jobs success: actual test logs 146420807040/146420823448 each 253/253 core, zero npm audit vulnerabilities; browser logs 146420806613/146420823211 explicitly confirm Chromium and WebKit plan refresh, due boundary/rollback, active free-round isolation, focus, route/JSON parity; PWA normal/update/seal/downloaded artifact readback steps success. Prior #700/#701 and #708/#709 completed/success, not attributed to new SHA. Local git ls-remote failed DNS exit128; full local app/browser/device/audio/IME not run. No cross-SHA PASS. MASTER BLUEPRINT, runtime, production/main, owner-pinned Dev.20.19, learner data/catalog/IDs/schema/FSRS/dependencies and private sources unchanged. No import/migrate/merge/deploy; 0 VND. Next verify exact new CI, obtain actual separate review of packet without prior analysis; retain responses outside repo and compare with original draft and proposal only after capture. Prior [exact checkpoint](https://github.com/phavathag/phanvanthang/blob/a44806d327dabf6b2124d222db30d27bcca68d30aba3adb8697af8811aeab78e/docs/HANDOFF.md) preserved.

See [original authored draft](HSK5_CONTEXT_EXAMPLES_01.md) and [prior linguistic review](HSK5_CONTEXT_EXAMPLES_01_LINGUISTIC_REVIEW.md) only after the response is captured.

## Private receipt intake — 2026-12-07

After a genuinely separate reviewer has responded to the exact packet, preserve the verbatim UTF-8 response as a **new private file** outside the repository. Do not ask the current authoring chat to fill this as an independent review. The receipt is a manual index of actual observations, not a new linguistic review. The blank template has no answers and is NOT SUBMITTED.

On macOS/Linux, in the trusted repository checkout (use an existing private directory and new filenames):

```sh
python3 -I -B -S scripts/check-hsk5-context-receipt.py --self-test
python3 -I -B -S scripts/check-hsk5-context-receipt.py --template /private/hsk5_context_blind_review_01.json > /private/receipt-template.json
sha256sum /private/response.txt
python3 -I -B -S scripts/check-hsk5-context-receipt.py --check /private/hsk5_context_blind_review_01.json /private/response.txt /private/receipt.json
```

On Windows use `py -3 -I -B -S`, actual private paths and `(Get-FileHash -Algorithm SHA256 'D:\pvt-review\response.txt').Hash.ToLowerInvariant()`. Keep the exact UTF-8 packet and raw bytes; PowerShell redirection encoding may differ by version, so generate the template with UTF-8 (e.g. PowerShell 7.4+ native stdout redirection or cmd.exe). Do not regenerate or normalize the captured raw response just to make a hash match.

Copy the blank template to receipt.json only after receiving the actual response, then manually transcribe observations from that response. Retain the raw bytes and provenance before showing the reviewer the earlier authoring material. Fields:

| Field | Fill from actual evidence only |
|---|---|
| status | RESPONSE_UNVERIFIED_NOT_APPROVED |
| packetSha256 | Keep the generated pin |
| rawResponseSha256 | SHA-256 of the preserved raw file |
| reviewerType | separate-ai-session / human / unknown |
| priorExposure | not-seen / seen / unknown; never assume independence |
| provenanceNoteVi | Brief truthful note, omit personal identifiers |
| responses | Exactly Q01–Q10 in packet order |
| verdict | issue-noted / unresolved / no-issue-noted |
| pinyin, translationVi, targetUsageVi, naturalnessVi | Non-empty single-line strings or null; missing any means unresolved |
| speechNotesVi, correctionZh | Actual note/correction or null |
| sourcesConsulted | Concrete source locators actually declared, no invented sources; [] when none |
| uncertaintyVi | Actual uncertainty, including explicit statement if none was noted |

A successful check emits only `STRUCTURE_ONLY_NOT_APPROVED`, `approved:false` and aggregate counts plus the declared prior-exposure value. An item with source locators is not a verified source. Unknown and unresolved are allowed; counts do not measure accuracy. Exit 2 means malformed or changed input and no report. Do not edit raw text, fabricate fields, suppress uncertainty or retry with invented sources to obtain a successful check. The owner must manually compare every field against the raw response, assess provenance and verify linguistic claims and actual source access before considering any correction. Keep all files and report outputs private; no import or release decision is implied.

Bounds: exact packet bytes, raw response at most 1 MiB, receipt at most 128 KiB, no duplicate JSON keys, no direct symlink or resolved input inside checkout. Use trusted files and directories, not an adversarial filesystem. These are process safeguards, not a privacy/security boundary. No writes/network, no proof of authenticity or independence. This batch remains separate from the 223-record A/B/C dispatcher.

### Actual validation

HSK5 batch 01 private review receipt (QA/content tooling only; runtime Dev.20.85 unchanged): new read-only Python CLI validates the exact 2147-byte neutral packet SHA-256 9b242e52a57e51063a3ac3814af78ad985c8eb3a32f2f468c4a69d38de118812, requires an unverified receipt with exactly Q01–Q10 in packet order, binds the preserved raw UTF-8 response SHA-256, checks field types and declarations, allows unresolved items with null core fields, and reports aggregate declarations only with approved:false. Does not validate linguistic meaning, source access, transcription fidelity, reviewer identity/independence or approval. Prior exposure seen/unknown remains explicit; no real independent response, no gate promotion or change to 223-record dispatcher. Actual Python 3.13.5 local isolated --self-test 5/5 PASS including 14 receipt mutations, changed raw/packet and duplicate JSON keys. Actual exact --template output 3084 bytes / 10 blank records, synthetic CLI --check exit0 only structure, six negative CLI controls exit2 with no stdout (blank template, changed raw, changed packet, direct symlink, receipt inside checkout, duplicate key). Exact tested Git blob 1e51cb1221a9756c719d577ca644900b58c59043d037c559bcc8f01df154ff91 (8358 bytes) matches created blob. No real receipt committed, no publication of private responses. Added isolated self-test and exact exported-packet template smoke to CI; new exact CI pending. Exact parent 4354b223639e177e88a8967c4c8449d953fb54e685e2ad17fe74f8d7db186eb6 [#722](https://github.com/phavathag/phanvanthang/actions/runs/47770884687)/[#723](https://github.com/phavathag/phanvanthang/actions/runs/47770890060) test jobs 146466818306/146466837116 completed/success, actual logs each 273/273 core and npm audit zero vulnerabilities, enrollment focus helper marker; browser jobs 146466817994/146466836767 in progress, learning-browser and artifact readback pending at observation. Prior #720/#721 all 4/4 success as recorded in current runtime milestone. No cross-SHA PASS. Actual git ls-remote failed DNS exit128; full app/build/browser/device/audio/IME not run locally. MASTER BLUEPRINT, runtime build ID, learner data/catalog/IDs/FSRS/schema/dependencies, owner-pinned Dev.20.19, production/main, exact authored draft, orthography proposal, neutral exporter and private HSK sources unchanged. No import/migrate/merge/deploy/approval; 0 VND. Next verify #722/#723 browser results and exact new CI, obtain genuine separate review using neutral packet only, retain raw response outside repo before completing receipt, manually compare receipt against raw and verify sources/uncertainty; device and all release gates remain open. [Prior exact HANDOFF](https://github.com/phavathag/phanvanthang/blob/4354b223639e177e88a8967c4c8449d953fb54e685e2ad17fe74f8d7db186eb6/docs/HANDOFF.md).

## Input separation — 2026-12-07

Use three distinct files for `--check`. Exact packet bytes cannot serve as the raw response; same-file aliases (including hard links) are rejected. This is a process safeguard, not authentication or a filesystem security boundary.

HSK5 batch 01 receipt input separation (QA only; runtime Dev.20.85 unchanged): reject exact packet bytes as raw response, and require all three input files pairwise distinct via samefile, including hard links. Reproduced previous acceptance of packet-hash reuse with synthetic data; actual isolated Python 3.13.5 7/7 self-tests PASS, synthetic main template/valid receipt PASS and seven negative controls exit2/no stdout. Exact tested 9768-byte Git blob 5a459021b6d13c725fcdbc28d5315768cf41f7631384f11864cbbe7add8b6a7d matches created blob. Not proof of authenticity, independence or semantic correctness; no actual receipt or approval. Exact parent aafecb6be720a49b5498eb265e18697a6fa2f580b2eb95b74c36b64c95036efe CI [#724](https://github.com/phavathag/phanvanthang/actions/runs/47771556913)/[#725](https://github.com/phavathag/phanvanthang/actions/runs/47771564028) 4/4 jobs success; actual test logs 146468976238/146468999000 each 273/273 core and zero npm audit vulnerabilities, receipt self-test and packet/template smoke steps success. Browser logs 146468976557/146468998728 confirm same-word enrollment focus and repeated Enter invariance in both Chromium and WebKit; PWA readback success. Exact runtime #722/#723 also 4/4 success with same browser markers. New exact CI pending; local git DNS exit128, no full local build/browser/device test. No source, schema, learner data, runtime, candidate, main, approval, import, migration, merge or deploy changes; 0 VND. Next verify new CI and obtain real separate review and physical device acceptance.
