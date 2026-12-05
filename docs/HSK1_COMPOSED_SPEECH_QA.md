# HSK1 — Composed speech queue regression (QA-only)

2026-12-05 · NOT IMPORTED / NOT APPROVED.

## Verified baseline

`372a44d221661cf3d586cafa01e7238e2b978376b9b8b8e59eba9af9510a2888`: [push #348](https://github.com/phavathag/phanvanthang/actions/runs/47481112975) / [PR #349](https://github.com/phavathag/phanvanthang/actions/runs/47481116693) completed/success; all 4 jobs completed/success. Both listening-composed CLI steps, original speech-review Node tests and Chromium/WebKit fake-port steps passed. #346/#347 also completed/success. These are baseline results, not results of the new modes.

## Projection and delta

New `tests/fixtures/hsk1-composed-speech-queue.mjs` blob `5dd712506bf93c99da628f18b81109f2def9a9d3d56e27126fb3ba2a3a1c2f45`. Pins the exact operator packet `66b561c53b0269e61bb0e42d7e07b087601c44d20e1fd62b0aa0bbf28ba5cbf2`. The adapter validates status and pending gates, disabled audio/timing, four parts, exact slots and IDs, demo and speaker order, and each stored spoken segment against its corresponding item field including the lexical Pinyin. For the existing fixture, a single L1/L2 narration maps to prompt; L3 speaker1/speaker2 and L4 narration/question retain their original roles. It projects fresh objects with only itemId, example and segments (role, zh). No Pinyin, options, keys, feedback, references or asset metadata are included.

Comparison with the original pinned L1–L4 drafts: 24 items (20 scored, 4 examples), 36 segments, all IDs and order unchanged. Five L3 items have nine changed turns (both turns for slots 11–14, first turn for slot15); the other 27 segments are unchanged. The previous source queue and its regression remain in place. No operator content or learner data is modified.

The projection prevents unrelated operator fields from entering this simulated speech queue; it does not validate every operator field, provide a production security boundary, or keep publicly committed answer data secret. The composed packet checker remains the full structural validation step. Never use this QA artifact as a live exam or distribute the full operator packet in a learner preview.

## Evidence and CI extension

- Executed the adapter core on exact fetched packet and four original JSON drafts, then reopened the adapter blob and executed its function bodies together with the pinned fake-port fixture and the existing test-case bodies. 17/17 malformed projection controls rejected; two isolation checks passed (operator-only sentinel and output mutation); 20/20 existing state-machine cases passed on the composed queue.
- All 24 items/36 segments exercised without actual speech: no auto-start/advance, strict Mandarin local voice metadata, no remote fallback, missing/changed voice, stale and duplicate callbacks, concurrent start refusal, cancellation including synchronous callbacks/exception lock and explicit recovery, manual simulated stall, page-hide simulation and snapshot integrity.
- `tests/hsk1-speech-review-test.mjs` retains 23 original tests and adds 22 (20 state cases + 2 projection tests), expected total 45. `tests/hsk1-speech-review-browser.py` keeps source default and adds explicit composed mode. Both use exact projected queue shape and the same browser assertions for keyboard, live status, reflow, network isolation, remote refusal, cancel recovery and trusted pagehide. CI retains both original engine steps and adds two composed engine steps.
- New Node runner, filesystem packet hash loader and Python/Playwright composed modes have not run locally this turn. In-memory JS evidence is not a Node or browser result. New exact SHA CI pending.

```sh
node --test tests/hsk1-speech-review-test.mjs
python tests/hsk1-speech-review-browser.py --engine chromium
python tests/hsk1-speech-review-browser.py --engine chromium --queue composed
python tests/hsk1-speech-review-browser.py --engine webkit
python tests/hsk1-speech-review-browser.py --engine webkit --queue composed
```

## Remaining gates

No actual TTS, audio files, spoken timing, voice rights, physical offline verification or scoring. Browser emulation is not native Safari, AT or a real listener test. No new lexical/private ZIP check this turn; prior evidence retained. 40/40 draft slots +7 demos; 0 audio/0 listening accepted; ZIP/migration BLOCKED, NOT IMPORTED / NOT APPROVED. Dev.20.19, MASTER BLUEPRINT V1.0 FINAL, runtime, source/catalog/schema, learner data, dependencies, ledger, main and production unchanged. Incremental cost 0đ.

Next: verify exact CI, fix any failures without bypassing checks, then create/audit a minimal learner-preview projection that excludes operator keys, feedback and transcripts before responses. Preserve all pending gates. No merge/deploy/import.
