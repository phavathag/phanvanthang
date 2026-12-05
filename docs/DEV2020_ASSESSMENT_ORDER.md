# Dev.20.20 — Assessment display order (DEV only)

2026-12-05 · Not a release, not owner approval.

Exact parent `19e4497981ef818ab6e19481555c60c16fa7986d0e3999bf83ebe3e21ae7bff5`: [push #366](https://github.com/phavathag/phanvanthang/actions/runs/47512882311) and [PR #367](https://github.com/phavathag/phanvanthang/actions/runs/47512887392); test jobs 145651929721/145651946342 completed/success. Both logs verify exact SHA and 4608 permutations, 13824 mappings, 2304 actual TypeScript gradeLesson comparisons, 12/12 rejects. Browser jobs 145651929442/145651946144 still in progress at last observation; no overall PASS asserted.

## Implementation

Extracted the already verified deterministic permutation into `architecture-preview/src/assessment-order.ts`. Free Quiz and StudyLesson generate a session-local seed on mount and explicit retry; collision advances modulo uint32. No external service, storage or personal seed. StrictMode may call initializer more than once before mount; committed state is stable. A new seed need not change every permutation; formative practice, not anti-cheating security. Shared AssessmentQuestions displays seeded order but keeps canonical values, checked state, submitted index and answer feedback. Grading, IDs, mistake history, unlock, free vs learning write boundary and schemas unchanged. Route/lesson remount discards memory-only attempt; grading, rerender and focus jumps do not reset seed. Retry resets seed/answers/result together.

PWA build and content feedback ID dev.20.20, update fixture dev.20.20-update-qa. Dev.20.19 historical artifact digests and source manifest untouched; source parity expected DRIFT. Do not reseal old ZIP as new candidate.

## QA and limitations

CLI now exercises actual runtime TypeScript, exact catalog pin, source lifecycle checks and four valid/three invalid seed controls. Four browser scripts choose canonical radio value, not display index; free verifies label/value correspondence and stable order through selection/result, study verifies order through selection/export/result. Existing keyboard focus, progress, reset, mistake and backup assertions retained. PWA update version expectations revised. Source inspection and anchor/selector checks executed; corrected a transcribed historical UI pin by parsing the actual pinned line. Node/TS/Playwright/build/archive sealing not locally run in this turn. CI pending, no physical/native approval. No merge/deploy/migration/import.
