# Dev.20.20 — Separate full desktop QA kit

2026-12-05 · NOT APPROVED · Dev.20.19 remains the pinned acceptance candidate.

Exact parent `3a8fa363ff76f11c2278d1b50828f7f8273d15b6dceca11ad6ffcc37bf3f1cdb`: [push #380](https://github.com/phavathag/phanvanthang/actions/runs/47518765657) and [PR #381](https://github.com/phavathag/phanvanthang/actions/runs/47518770778) completed/success 4/4 jobs (test 145670148493/145670165866, browser 145670148316/145670165700). Both test jobs passed dev2020-device-qa-report-test.py; both browser jobs passed accessibility/learning and PWA seal/upload readback. No new artifact byte claim for #380/#381.

## Scope and exact inputs

This extends the previously verified [report-only kit](DEV2020_DEVICE_REPORT.md) without changing any historical candidate, report schema, learner data, deployed resources or release permission. Uses only #374/#375 artifacts from [PWA parity](DEV2020_PWA_PARITY.md), source commit 4ae1f416093f4865a96926637ab16349f438022622a08ecf488d070dbcb70adc and revision cf4af09f1644ca7edbd49fe8665444f8dc910acf5fd1a0a1b20965ae75eae725. Both original archives 333344 bytes, exact raw digests in parity evidence and builder. No mixing #368/#369 with #374/#375. Dev.20.19 original checker/kit/source manifest remain unchanged.

Actual local Python 3.13.5: checked prior report-only kit SHA-256 630f2dd6236c717b77bc45f902e9799f5568ceef335679403578c82c8626433c and CRC; copied three exact scripts, reconstructed existing launcher and six synthetic fixture bytes from exact GitHub source at parent, all ten verified by Git blob SHA-256. New [builder](../scripts/build-dev2020-desktop-kit.py) Git blob `63182ffcedcf18c60637e1287f1ba71c321ec562e07b1ce123e1b90205388298` (11510 bytes, exact local executed source). Pins all ten source blobs and both archive raw digests/size, rejects duplicate inputs, bounds reads, loads checker in a fresh temporary snapshot, generates blank from exact report wrapper and verifies pair against blank, checks all 16 expected blockers and NOT APPROVED status. Fixed sorted ZIP_STORED inventory/time/mode; checks bytes and CRC after packing. Output must be .zip outside checkout, not existing file. No network, npm, backend, private source or real learner data.

## Actual kit and checks

- `dev2020-desktop-qa-kit.zip`, 713744 bytes, raw SHA-256 `d1c91466a7478a12a80f9a3e134b5a731472d5a13ff00df00727917280743347`.
- 16 files: two original ZIPs, four original/pinned scripts, six exact synthetic backup fixtures, blank report, README-VI.md, VERIFY_RESULT.txt and SHA256SUMS.txt (15 checksum lines). README has concise offline D01-D10 instructions in unaccented Vietnamese. No complete synthetic report or real observations shipped.
- Built twice with Python -I -B -S; compared whole ZIP bytes identical. All entries readback and CRC PASS; checked all 15 checksums after extracting outer ZIP into fresh temp. Extracted checker real pair: exit1, VERIFIED IN THIS INVOCATION, 16 blockers, release_approved false. Expected blank state, not a device failure.
- Eight real builder CLI negative invocations exit1 and no new output for these cases: swapped pair, same archive twice, truncated archive, missing archive, existing output, inside-checkout output, wrong extension, changed fixture. No tests claiming resistance to storage failure; caller should discard incomplete output after an I/O error and rebuild.
- Executed launcher from fresh extracted kit: both CI ZIP digests, exact commit/revision and sealed inventory verified, 69 web files, loopback only. Python HTTP GET index exact sealed bytes PASS; HEAD length and empty body PASS; unknown path 404, lockfile path 404, wrong Host 400, 3/3 as expected. Ctrl+C exit0, no stderr. This is a bounded HTTP smoke, not a browser run on all 69 files.
- Actual Playwright system Chromium headless with new 390x844 context attempted navigation to launcher loopback; failed `net::ERR_BLOCKED_BY_ADMINISTRATOR` before UI. No route, SW controller, fixture, backup or offline assertions executed in this attempted kit smoke. Do not bypass admin policy. Prior CI browser evidence unchanged. No Windows, physical/native, actual audio or timing executed.

## Rebuild and use

Get [exact tooling source ZIP](https://github.com/phavathag/phanvanthang/archive/fd2337f35894f42e0cd55245ecdbcc55ff05f1341fb66af004e1e0982f95b290.zip) (all ten input blobs and both builders checked against the Git tree on 2026-12-06), and original #374/#375 ZIPs. Do not substitute the Dev.20.19 pair; keep LF bytes and original digests. From repo root, in PowerShell (replace paths with actual local paths; output directory must exist outside checkout):

```powershell
py -3 -I -B -S scripts/build-dev2020-desktop-kit.py --push C:\QA\dev2020-374-push.zip --pr C:\QA\dev2020-375-pr.zip --output C:\QA\dev2020-desktop-qa-kit.zip
```

Python 3.9+ intended; local validation used 3.13.5. On macOS/Linux use python3 and actual paths. Expected exit0 KIT_BUILT / NOT APPROVED, 16 entries and 16 blank blockers. For exact same builder, source and inputs the observed ZIP hash above is the known result; don't trust filename alone. Exit1 stop, do not bypass pins or overwrite a previous kit. Kit not committed; temporary download availability is not guaranteed; rebuild from pinned source and original ZIPs before expiry if needed.

After owner chooses this separate Dev.20.20 candidate, extract only outer verified kit into a new directory. Keep inner ZIPs unchanged, read README-VI.md and [DEVICE_QA](DEVICE_QA.md) / [DEV2020_DEVICE_REPORT](DEV2020_DEVICE_REPORT.md). Use fresh browser profile with sync off and synthetic data only; verify exact pair before loopback; do D08 last; use same origin; report outside repo; owner_approval remains PENDING. Exit0 of report checker means records complete only, NOT approval. No LAN/production or auto-repin. If admin blocks loopback, use an authorized environment, do not circumvent controls.

## Pending

New tooling/docs CI pending; no new CI step requires private ZIPs. HSK source local stat 238403584 bytes versus expected 395322335; partial, no fresh hash/member review. Foundation 05/06 and L3 independent review, physical D01-D10, native AT, audio/timing, PR1 native and owner decision pending. HSK1 40/40 draft slots +7 demos, 0 accepted listening/audio, 10 gates pending; 111 rehearsal records only, migration BLOCKED. Blueprint/runtime/catalog/schema/dependencies/learner data/main/production unchanged. 0đ, no merge/deploy/import.
