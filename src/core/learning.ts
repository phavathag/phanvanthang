/** Pure learning core. No browser, storage or network side effects. */
export type Source = { title: string; url: string };
export type Word = { id: string; hanzi: string; pinyin: string; meaning: string; note: string; source: number[] };
export type Question = { id: string; word: string; prompt: string; options: string[]; answer: number; explanation: string };
export type Lesson = { id: string; title: string; objective: string; status: string; version: string; words: Word[]; questions: Question[]; passCount: number };
export type Catalog = { schema: 1; sources: Source[]; lessons: Lesson[] };
export type Card = { stage: number; due: number };
export type Attempt = { lessonId: string; time: number; score: number; total: number };
export type State = { schema: 2; seen: string[]; cards: Record<string, Card>; completed: string[]; attempts: Attempt[]; pinyin: boolean; minutes: number };
const record = (x: unknown): x is Record<string, unknown> => !!x && typeof x === 'object' && !Array.isArray(x);
const str = (x: unknown): x is string => typeof x === 'string' && x.trim().length > 0;
const id = (x: unknown): x is string => str(x) && /^[a-z][a-z0-9-]*$/.test(x) && !['constructor', 'prototype'].includes(x);
const num = (x: unknown, min = 0, max = Number.MAX_SAFE_INTEGER): x is number => typeof x === 'number' && Number.isSafeInteger(x) && x >= min && x <= max;
const unique = (xs: unknown[]) => new Set(xs).size === xs.length;
function requireThat(ok: unknown, message: string): asserts ok { if (!ok) throw new Error(message); }
export function readCatalog(input: unknown): Catalog {
  requireThat(record(input) && input.schema === 1 && Array.isArray(input.sources) && Array.isArray(input.lessons) && input.lessons.length > 0, 'Invalid catalog');
  const { sources, lessons } = input;
  requireThat(sources.length > 0 && sources.every(s => record(s) && str(s.title) && str(s.url) && /^https:\/\//.test(s.url)), 'Invalid sources');
  const lessonIds = new Set<string>(), wordIds = new Set<string>(), questionIds = new Set<string>();
  for (const l of lessons) {
    requireThat(record(l) && id(l.id) && !lessonIds.has(l.id) && str(l.title) && str(l.objective) && str(l.version) && str(l.status) && ['ai-reviewed-draft','source-checked','published-alpha'].includes(l.status), 'Invalid lesson');
    lessonIds.add(l.id);
    requireThat(Array.isArray(l.words) && l.words.length > 0 && Array.isArray(l.questions) && l.questions.length > 0 && num(l.passCount, 1, l.questions.length), 'Invalid lesson size');
    const local = new Set<string>();
    for (const w of l.words) {
      requireThat(record(w) && id(w.id) && !wordIds.has(w.id) && str(w.hanzi) && str(w.pinyin) && str(w.meaning) && str(w.note) && Array.isArray(w.source) && w.source.length > 0 && unique(w.source) && w.source.every(s => num(s, 0, sources.length - 1)), 'Invalid word or source');
      wordIds.add(w.id); local.add(w.id);
    }
    for (const q of l.questions) {
      requireThat(record(q) && id(q.id) && !questionIds.has(q.id) && id(q.word) && local.has(q.word) && str(q.prompt) && str(q.explanation) && Array.isArray(q.options) && q.options.length >= 2 && q.options.every(str) && unique(q.options.map(s => s.trim().normalize('NFC'))) && num(q.answer, 0, q.options.length - 1), 'Invalid question');
      questionIds.add(q.id);
    }
  }
  return structuredClone(input) as unknown as Catalog;
}
export function emptyState(): State { return { schema: 2, seen: [], cards: {}, completed: [], attempts: [], pinyin: true, minutes: 15 }; }
/** Import old backups without replacing persistent data. Throw on unknown or invalid fields. */
export function migrateV1Backup(input: unknown, catalog: Catalog): State {
  requireThat(record(input) && input.app === 'phanvanthang' && record(input.state), 'Invalid backup envelope');
  const s = input.state, lesson = catalog.lessons.find(l => l.id === 'foundation-01');
  requireThat(lesson && s.schema === 1 && typeof s.completed === 'boolean' && typeof s.pinyin === 'boolean' && num(s.minutes) && [10,15,20,25,30].includes(s.minutes) && Array.isArray(s.seen) && unique(s.seen) && record(s.cards) && Array.isArray(s.attempts), 'Invalid v1 state');
  const ids = new Set(lesson.words.map(w => w.id));
  requireThat(s.seen.every(x => typeof x === 'string' && ids.has(x)), 'Unknown seen word');
  const cards: Record<string, Card> = {};
  for (const [key, c] of Object.entries(s.cards)) {
    requireThat(ids.has(key) && record(c) && num(c.stage, 0, 4) && num(c.due), 'Invalid review card');
    cards[key] = { stage: c.stage, due: c.due };
  }
  const attempts: Attempt[] = s.attempts.map(a => {
    requireThat(record(a) && num(a.time) && num(a.score, 0, lesson.questions.length), 'Invalid attempt');
    return { lessonId: lesson.id, time: a.time, score: a.score, total: lesson.questions.length };
  });
  requireThat(!s.completed || (s.seen.length === lesson.words.length && attempts.some(a => a.score >= lesson.passCount)), 'Invalid completion');
  return { schema: 2, seen: [...s.seen], cards, completed: s.completed ? [lesson.id] : [], attempts, pinyin: s.pinyin, minutes: s.minutes };
}
/** Deterministic daily plan, with conservative capacity estimates, not a proficiency score. */
export function planSession(catalog: Catalog, state: State, now: number) {
  requireThat(num(now) && num(state.minutes, 1, 120), 'Invalid session settings');
  const words = catalog.lessons.flatMap(l => l.words);
  const due = words.filter(w => Object.hasOwn(state.cards, w.id) && state.cards[w.id].due <= now).sort((a,b) => state.cards[a.id].due - state.cards[b.id].due || a.id.localeCompare(b.id));
  const reviewIds = due.slice(0, Math.floor(state.minutes * 2)).map(w => w.id);
  const remainingDue = due.length - reviewIds.length;
  const remainingMinutes = state.minutes - reviewIds.length * 0.5;
  const newLimit = remainingDue ? 0 : Math.min(10, Math.floor(remainingMinutes / 1.5));
  const seen = new Set(state.seen);
  const lesson = catalog.lessons.find(l => l.words.some(w => !seen.has(w.id)));
  const newIds = (lesson?.words.filter(w => !seen.has(w.id)) ?? []).slice(0, newLimit).map(w => w.id);
  return { reviewIds, remainingDue, newIds, lessonId: newIds.length ? lesson!.id : null };
}
export function gradeLesson(lesson: Lesson, answers: readonly number[]) {
  requireThat(answers.length === lesson.questions.length && answers.every((a,i) => num(a, 0, lesson.questions[i].options.length - 1)), 'Invalid answers');
  const mistakes = lesson.questions.filter((q,i) => q.answer !== answers[i]).map(q => q.id);
  const score = answers.length - mistakes.length;
  return { score, total: answers.length, passed: score >= lesson.passCount, mistakes };
}
