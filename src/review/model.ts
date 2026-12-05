/** PVT persistence boundary. Independent of the scheduler; no invented history. */
export type LegacyReviewCard = { engine: 'legacy-v2'; due: number; stage: number };
export type FsrsReviewCard = {
  engine: 'fsrs-6'; version: '5.4.2'; due: number; last_review: number;
  stability: number; difficulty: number; elapsed_days: number; scheduled_days: number;
  learning_steps: number; reps: number; lapses: number; state: 1 | 2 | 3;
};
export type ReviewCard = LegacyReviewCard | FsrsReviewCard;
export const FSRS_PACKAGE_VERSION = '5.4.2' as const;
const record = (x: unknown): x is Record<string, unknown> => !!x && typeof x === 'object' && !Array.isArray(x);
const integer = (x: unknown, min = 0, max = Number.MAX_SAFE_INTEGER): x is number => typeof x === 'number' && Number.isSafeInteger(x) && x >= min && x <= max;
const finite = (x: unknown, min: number, max: number): x is number => typeof x === 'number' && Number.isFinite(x) && x >= min && x <= max;
export const validTime = (x: unknown): x is number => integer(x, 0, 8640000000000000);
function check(ok: unknown, message: string): asserts ok { if (!ok) throw new Error(message); }
export function preserveLegacy(input: unknown): LegacyReviewCard {
  check(record(input) && validTime(input.due) && integer(input.stage, 0, 4), 'Invalid legacy review card');
  return {engine:'legacy-v2', due:input.due, stage:input.stage};
}
export function readReviewCard(input: unknown): ReviewCard {
  check(record(input), 'Invalid review card');
  if (input.engine === 'legacy-v2') return preserveLegacy(input);
  check(input.engine === 'fsrs-6' && input.version === FSRS_PACKAGE_VERSION, 'Unknown review model');
  check(validTime(input.due) && validTime(input.last_review) && input.due >= input.last_review, 'Invalid review dates');
  check(finite(input.stability, 0.001, 36500) && finite(input.difficulty, 1, 10), 'Invalid memory state');
  check(integer(input.elapsed_days) && integer(input.scheduled_days) && integer(input.learning_steps) && integer(input.reps, 1) && integer(input.lapses, 0, input.reps), 'Invalid counters');
  check(input.state === 1 || input.state === 2 || input.state === 3, 'Invalid reviewed-card state');
  return {engine:'fsrs-6', version:FSRS_PACKAGE_VERSION, due:input.due, last_review:input.last_review,
    stability:input.stability, difficulty:input.difficulty, elapsed_days:input.elapsed_days,
    scheduled_days:input.scheduled_days, learning_steps:input.learning_steps,
    reps:input.reps, lapses:input.lapses, state:input.state};
}
/** Copy only V2 schedule data, never write or fabricate reviews. */
export function migrateLegacyCards(input: unknown): Record<string, LegacyReviewCard> {
  check(record(input), 'Invalid legacy review map');
  const result: Record<string, LegacyReviewCard> = {};
  for (const [key, value] of Object.entries(input)) {
    check(/^[a-z][a-z0-9-]*$/.test(key) && !['constructor','prototype'].includes(key), 'Invalid review ID');
    result[key] = preserveLegacy(value);
  }
  return result;
}
