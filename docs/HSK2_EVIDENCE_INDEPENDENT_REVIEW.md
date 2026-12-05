# HSK2 supplemental evidence — staged review intake

2026-12-05 · HSK2-EVIDENCE-REVIEW-20261205-V1 · PACKAGE ONLY / NO RESPONSES / NOT APPROVED.

Scope: two AABB evidence examples plus six unindexed usage examples, seven historical HOLD units. These are existing AI-authored sentences, no new content or official index mappings. Keep all six source Git blobs and the 101-unit historical inventory unchanged. Source blobs are SHA-256 Git object IDs, not raw private-file hashes:

- [HSK2_GRAMMAR_AABB_EVIDENCE.json](HSK2_GRAMMAR_AABB_EVIDENCE.json): `8f7bb937d68547a246582cc1c77d2c57e1cd0e1060d7eb489df2528af902b380`
- [HSK2_GRAMMAR_INDEXED_SENSE_EVIDENCE.json](HSK2_GRAMMAR_INDEXED_SENSE_EVIDENCE.json): `5a8f07fd812ce3018877ab2d7e1c2d45c8801e060643cf2f9cf9a9669ccb85fa`
- [HSK2_GRAMMAR_REVERSE.json](HSK2_GRAMMAR_REVERSE.json): `d893433038a33d73bbc91aa00240a5e6e0b37756e990b37548019f46d47becbe`
- [HSK2_GRAMMAR_DIRECT_REVIEW_01.json](HSK2_GRAMMAR_DIRECT_REVIEW_01.json): `fe9887d55594c55c1279a2c69fb66673c001a5452307ca265826cd9b3a87662f`
- [HSK2_GRAMMAR_PARTIAL_REVIEW_01.json](HSK2_GRAMMAR_PARTIAL_REVIEW_01.json): `7f734afc8304ecd10bb308f477f150c2508a753144636976b10fe2082441151a`
- [HSK2_GRAMMAR_TRANSFER_REVIEW.json](HSK2_GRAMMAR_TRANSFER_REVIEW.json): `3001d68d5800841d7b64dfea646117173481c9460d64b74ad32cb4e0c0140578`

## Operator instructions

Send only one stage at a time, as text or separate file, without the guide or repository links. All files are public; separation is a process aid, not secrecy. Use a separate session without prior exposure if possible. Record actual review type/prior exposure and source access; do not assert independent expert approval. Do not send private data beyond what is required or upload reviewer identity, private source bytes, or review records to the repo.

1. [A — sentences](hsk2-evidence-independent-review/01-sentences.md): only example IDs/Hanzi, no context, label, author Pinyin, translation or candidate interpretation. Independently analyze eight sentences. Save original A outside repo.
2. [B — context/scope](hsk2-evidence-independent-review/02-context-scope.md): exact Hanzi, label and source page, six existing context strings, two explicitly missing contexts (AABB). Provide private original reference files separately only if permitted. Require actual source evidence or SOURCE UNAVAILABLE. Distinguish grammatical category from indexed sense. Save original B outside repo before C.
3. [C — reconciliation](hsk2-evidence-independent-review/03-reconciliation.md): original author analysis, token IDs, scope/boundaries, pronunciation variants, access status and pending gates. Compare A/B; record corrections and evidence by stable ID. Never alter A/B or original pinned JSON. No auto approval.

Record ledger separately: A 0/8 examples; B 0/7 units and 0/8 examples; C 0/7 units and 0/8 examples; verified official index mappings 0/6. No response obtained. The operator may record unresolved/insufficient-evidence; not required to force a verdict. Source revision precedence, rights, real speech/audio, physical-device and import gates remain blocked/pending. AI cross-check is not independent publisher evidence.

## Reproducibility

```sh
node scripts/check-hsk2-evidence-review-package.mjs
node scripts/check-hsk2-evidence-review-package.mjs --phase A
node scripts/check-hsk2-evidence-review-package.mjs --phase B
# C only after A and B originals are saved:
node scripts/check-hsk2-evidence-review-package.mjs --phase C
```

Read-only validator pins six Git snapshots, preserves seven HOLDs, compares all three phase files byte-for-byte against deterministic projections, rejects author-answer fields in A/B, validates historical source links, unique examples and token boundaries (57 ordinary occurrences plus two explicit derived tokens), and checks that no index has been assigned or approved. Two deterministic generations matched; 25/25 negative controls rejected in executed JavaScript against the actual fetched inputs. Default CLI emits aggregate statistics only; each phase prints only its own verified file. Exit 2 on any mismatch. New Node CLI not run locally; CI integrity step added. No fresh private PDF/vocabulary/CEDICT or external page verification; no independent response, semantic/rights/audio/device approval.
