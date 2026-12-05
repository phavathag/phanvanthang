# Dev.20.20 — Separate desktop QA report (not candidate promotion)

2026-12-05 · NOT APPROVED · Dev.20.19 remains the pinned desktop candidate.

Exact parent `ac487b9bc23257ad711e4fbf00af7698070a65a63f9bce03d954996351829a20`: [push #378](https://github.com/phavathag/phanvanthang/actions/runs/47517262058) and [PR #379](https://github.com/phavathag/phanvanthang/actions/runs/47517266464) completed/success 4/4 jobs (test 145665506044/145665520082, browser 145665506254/145665519892). Both archive guard self-tests, accessibility/learning and PWA seal/readback steps PASS. No new artifact byte claim for #378/#379.

## Problem and change

The existing `scripts/check-device-qa.py` is intentionally pinned to Dev.20.19; a Dev.20.20 report must not reuse those candidate identifiers. New [check-dev2020-device-qa.py](../scripts/check-dev2020-device-qa.py), blob `8f8c91a157e4014f92a5a4e2ab87feb683bdb6e9c08bf62950fdf23a95ab0aa9`, supplies an explicit fixed candidate identity to the existing validator. It accepts only the exact #374/#375 pair in [DEV2020_PWA_PARITY](DEV2020_PWA_PARITY.md), not #368/#369 or Dev.20.19. The original report schema, D01–D10 and audio/timing checks, code and old kit pins are unchanged. Verifies both dependency Git blobs before executing either (old checker `223c03eef0acd7f78d494fa9defb7c44cd61817a5d904a914327dec0e4f4bd94`, PWA verifier `03ccd10729e32f5d0e69ebeb4e78fd0e7629d93363327285ef660c838ac86ef5`); temporary exact-byte snapshot rather than importing unverified adjacent code. No arbitrary pin input, no report persistence, no network or learner data. Validation does not authenticate human observations.

## Executed local evidence

Python 3.13.5 in container, `-I -B -S` subprocesses. Copied exact checker and verifier bytes and verified Git SHA-256 blobs. New script and regression source blobs matched executed bytes. Test `tests/dev2020-device-qa-report-test.py` blob `a2aac0a48d1cca5c55f2533a32a064f31103a3f483b33f1f5b68657f34ebbf43`.

| Test | Exit / result |
|---|---|
| Blank template, previous template, candidate separation | 0; exact versions, no recorded observations |
| Blank report without pair | 1; 17 blockers |
| Complete invented report without pair | 1; only external-verify-pair; no identifying notes echoed |
| 14 malformed/mismatched synthetic controls | 14/14 exit2 (including old candidate, owner approval, wrong revision, ordering, isolation, timing, duplicate key, missing ZIP, changed dependencies, old checker refusing new report) |
| Blank with both actual #374/#375 archives | 1; pair VERIFIED IN THIS INVOCATION, 16 blockers, release_approved false |
| Complete invented records with real pair | 0; RECORDS COMPLETE / NOT APPROVAL, owner PENDING, release_approved false |
| Wrong actual pair inputs | 3/3 exit2 (swap, repeated path, truncated ZIP) |

All assertions executed locally. New CI step runs only synthetic tests without archive downloads or physical reports; its result pending. Actual device, audio, timing, native assistive tech and Windows execution NOT RUN. A complete synthetic test is never actual evidence.

## Separate report kit and desktop use

`dev2020-device-report-kit.zip` created outside repo, 661212 bytes, SHA-256 `630f2dd6236c717b77bc45f902e9799f5568ceef335679403578c82c8626433c`. 8 entries: two original #374/#375 ZIPs, three pinned checker/verifier scripts (new wrapper and existing dependencies), blank report, README.txt, SHA256SUMS.txt. CRC + byte readback 8/8; extracted kit into fresh temp and repeated blank-pair check: exit1, pair verified, 16 blockers. No complete invented report included, no binaries committed. This is report-only, not the full desktop QA kit; launcher and six backup fixtures remain in repository. Rebuild template locally rather than relying on temporary download availability.

PowerShell in a fresh local directory after obtaining both original artifacts and exact checker scripts (macOS/Linux: python3):

```powershell
py -3 -I -B -S scripts/check-dev2020-device-qa.py --report QA-REPORT-BLANK.json --push dev2020-374-push.zip --pr dev2020-375-pr.zip
```

Exit1 on blank is expected (16 blockers); exit2 invalid; exit0 only records complete, NOT approval. Generate blank with --template (redirect using UTF-8 without BOM; alternatively copy the provided template). Keep the owner field PENDING and copy a blank for each profile, reports outside repo. Do not use learner data or personal information. For actual testing use [DEVICE_QA](DEVICE_QA.md) D01–D10 and exact existing launcher/fixture sources, only if owner selects this separate candidate. D01 expects dev.20.20 rather than dev.20.19; D02/D04 include explicit retry/keyboard canonical grade and unchanged backup before submit. D08 last; do not change origin, do not expose LAN. Before launching verify exact pair via:

```powershell
py -3 scripts/serve-verified-pwa.py dev2020-374-push.zip --compare dev2020-375-pr.zip --commit 4ae1f416093f4865a96926637ab16349f438022622a08ecf488d070dbcb70adc --revision cf4af09f1644ca7edbd49fe8665444f8dc910acf5fd1a0a1b20965ae75eae725 --archive-sha256 c55bd2516831851a5173415eebd60136671d60a0fef7d8b452766e3c0b28e0fb --compare-sha256 0c0640a1182bf17f74b901d6134c63a01bdf34e1cb797c5000b85aebdea2db9f
```

The launcher is not executed this milestone; no full device kit or automatic switch. Do not merge or deploy. Current local private HSK3.0.zip stat 238403584 bytes, smaller than 395322335-byte pin; no rehash or sample access. All HSK1 gates pending; 40/40 draft slots+7 demos, 0 accepted listening/audio, ZIP review and migration BLOCKED. Foundation 05/06 and L3 independent responses not received. Blueprint/runtime/catalog/schema/dependencies/learner data/main/production unchanged, 0đ.

## Follow-up — separate full desktop kit

Exact parent `3a8fa363ff76f11c2278d1b50828f7f8273d15b6dceca11ad6ffcc37bf3f1cdb`: [push #380](https://github.com/phavathag/phanvanthang/actions/runs/47518765657) and [PR #381](https://github.com/phavathag/phanvanthang/actions/runs/47518770778) completed/success 4/4 jobs (test 145670148493/145670165866, browser 145670148316/145670165700). Both test jobs passed dev2020-device-qa-report-test.py; both browser jobs passed accessibility/learning and PWA seal/upload readback. No new artifact byte claim for #380/#381.
[DEV2020_DESKTOP_QA_KIT](DEV2020_DESKTOP_QA_KIT.md) adds exact launcher, six fixtures, deterministic builder and offline checklist; both actual builds and bounded HTTP smoke PASS. Browser attempt blocked at localhost navigation; no physical approval. Original report-only kit and Dev.20.19 pins unchanged.
