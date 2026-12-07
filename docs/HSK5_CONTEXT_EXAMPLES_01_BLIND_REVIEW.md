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
