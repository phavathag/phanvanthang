/** Pure learning core. No browser, storage or network side effects. */
export type Source = { title: string; url: string };
export type Word = { id: string; hanzi: string; pinyin: string; meaning: string; note: string; source: number[] };
export type Question = { id: string; word: string; prompt: string; options: string[]; answer: number; explanation: string };
export type PracticeSentence = { id: string; tokens: string[]; meaning: string; explanation: string };
export type Lesson = { id: string; title: string; objective: string; status: string; version: string; words: Word[]; questions: Question[]; passCount: number; intro?: string[]; practiceSentences?: PracticeSentence[] };
export type Catalog = { schema: 1; sources: Source[]; lessons: Lesson[] };
export type Card = { stage: number; due: number };
export type Attempt = { lessonId: string; time: number; score: number; total: number; mistakes?: string[] };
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
    requireThat(l.intro === undefined || (Array.isArray(l.intro) && l.intro.every(str)), 'Invalid lesson intro');
    requireThat(l.practiceSentences === undefined || (Array.isArray(l.practiceSentences) && l.practiceSentences.every(s => record(s) && id(s.id) && str(s.meaning) && str(s.explanation) && Array.isArray(s.tokens) && s.tokens.length >= 2 && s.tokens.length <= 8 && s.tokens.every(str) && unique(s.tokens)) && unique(l.practiceSentences.map(s => s.id))), 'Invalid practice sentence');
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
  const lesson = catalog.lessons.find(l => isUnlocked(catalog,state,l.id) && l.words.some(w => !seen.has(w.id)));
  const newIds = (lesson?.words.filter(w => !seen.has(w.id)) ?? []).slice(0, newLimit).map(w => w.id);
  return { reviewIds, remainingDue, newIds, lessonId: newIds.length ? lesson!.id : null };
}
export function gradeLesson(lesson: Lesson, answers: readonly number[]) {
  requireThat(answers.length === lesson.questions.length && Array.from(answers).every((a,i) => num(a, 0, lesson.questions[i].options.length - 1)), 'Invalid answers');
  const mistakes = lesson.questions.filter((q,i) => q.answer !== answers[i]).map(q => q.id);
  const score = answers.length - mistakes.length;
  return { score, total: answers.length, passed: score >= lesson.passCount, mistakes };
}

/** Sequential unlock; prior lessons remain available. */
export function isUnlocked(catalog: Catalog, state: State, lessonId: string): boolean {
  const index = catalog.lessons.findIndex(l => l.id === lessonId);
  return index >= 0 && catalog.lessons.slice(0,index).every(l => state.completed.includes(l.id));
}
/** Accept legacy exports, validate V2 before use, and copy only documented fields. */
export function readBackup(input: unknown, catalog: Catalog): State {
  requireThat(record(input) && input.app === 'phanvanthang' && record(input.state), 'Invalid backup envelope');
  const s = input.state;
  if (s.schema === 1) return migrateV1Backup(input,catalog);
  requireThat(s.schema === 2 && Array.isArray(s.seen) && unique(s.seen) && record(s.cards) && Array.isArray(s.completed) && unique(s.completed) && Array.isArray(s.attempts) && typeof s.pinyin === 'boolean' && num(s.minutes) && [10,15,20,25,30].includes(s.minutes), 'Invalid v2 state');
  const allIds = new Set(catalog.lessons.flatMap(l => l.words.map(w => w.id)));
  requireThat(s.seen.every(x => typeof x === 'string' && allIds.has(x)), 'Unknown word');
  const seen = new Set<string>(s.seen), cards: Record<string, Card> = {};
  for (const [key,c] of Object.entries(s.cards)) {
    requireThat(allIds.has(key) && record(c) && num(c.stage,0,4) && num(c.due), 'Invalid review card');
    cards[key] = {stage:c.stage,due:c.due};
  }
  const attempts: Attempt[] = s.attempts.map(a => {
    requireThat(record(a) && str(a.lessonId) && num(a.time) && num(a.score) && num(a.total), 'Invalid attempt');
    const l = catalog.lessons.find(l => l.id === a.lessonId);
    requireThat(l && a.total === l.questions.length && a.score <= a.total, 'Invalid attempt score');
    const result: Attempt = {lessonId:l.id,time:a.time,score:a.score,total:a.total};
    if (a.mistakes !== undefined) {
      const qs = new Set(l.questions.map(q => q.id));
      requireThat(Array.isArray(a.mistakes) && unique(a.mistakes) && a.mistakes.length === a.total-a.score && a.mistakes.every(x => typeof x === 'string' && qs.has(x)), 'Invalid mistake IDs');
      result.mistakes = [...a.mistakes];
    }
    return result;
  });
  const completed: string[] = [];
  for (const l of catalog.lessons) {
    if (!s.completed.includes(l.id)) continue;
    requireThat(catalog.lessons.slice(0,catalog.lessons.indexOf(l)).every(x => completed.includes(x.id)) && l.words.every(w => seen.has(w.id)) && attempts.some(a => a.lessonId === l.id && a.score >= l.passCount), 'Invalid completion');
    completed.push(l.id);
  }
  requireThat(completed.length === s.completed.length, 'Unknown completed lesson');
  return {schema:2,seen:[...seen],cards,completed,attempts,pinyin:s.pinyin,minutes:s.minutes};
}
/** Complete a full quiz, preserve detailed error history. No fake mistakes for migrated V1 attempts. */
export function recordAttempt(catalog: Catalog, state: State, lessonId: string, answers: readonly number[], now: number, learning: boolean) {
  const lesson = catalog.lessons.find(l => l.id === lessonId);
  requireThat(lesson && isUnlocked(catalog,state,lessonId) && num(now), 'Unavailable lesson');
  const grade = gradeLesson(lesson,answers);
  const attempt: Attempt = {lessonId,time:now,score:grade.score,total:grade.total,mistakes:grade.mistakes};
  const completed = learning && grade.passed && lesson.words.every(w => state.seen.includes(w.id)) && !state.completed.includes(lessonId) ? [...state.completed,lessonId] : [...state.completed];
  return {grade,state:{...state,completed,attempts:[...state.attempts,attempt]}};
}
/** Latest detailed attempt for each lesson; correct answers remove earlier mistakes. */
export function mistakeNotebook(catalog: Catalog, state: State) {
  return catalog.lessons.flatMap(lesson => {
    const latest = [...state.attempts].reverse().find(a => a.lessonId === lesson.id && a.mistakes !== undefined);
    return lesson.questions.filter(q => latest?.mistakes?.includes(q.id)).map(q => ({lessonId:lesson.id,lessonTitle:lesson.title,question:q}));
  });
}

/** Formative practice is intentionally separate from assessment and persisted progress. */
export type PracticeTask =
  | { id: string; kind: 'match'; pairs: {hanzi:string; meaning:string}[]; options: string[] }
  | { id: string; kind: 'pinyin' | 'listen'; prompt: string; options: string[]; answer: number; audioWordId?: string }
  | { id: string; kind: 'type'; prompt: string; expected: string }
  | { id: string; kind: 'order'; prompt: string; tokens: string[]; expected: string[] };
export type PracticeAnswer = number | string | number[];
export function practiceTasks(lesson: Lesson, seed: number): PracticeTask[] {
  requireThat(num(seed,0,4294967295), 'Invalid practice seed');
  let n=seed;
  const random=()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};
  function shuffle<T>(items: readonly T[]): T[] {
    const out=[...items];for(let i=out.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;
  }
  const distinct=(words: Word[], key: (w: Word)=>string)=>words.filter((w,i)=>words.findIndex(x=>key(x)===key(w))===i);
  const words=shuffle(lesson.words), tasks:PracticeTask[]=[];
  // Compare display keys conservatively; keep original strings for display/grading.
  // Bare prompts lack context, so omit conflicting senses/readings rather than
  // choosing one arbitrary entry. This is not a linguistic synonym detector.
  const key=(text:string)=>text.trim().normalize('NFC').toLowerCase().replace(/\s+/g,' ');
  const hanziKey=(w:Word)=>w.hanzi.trim().normalize('NFC');
  const meaningKey=(w:Word)=>key(w.meaning);
  const readingKey=(w:Word)=>key(w.pinyin).replace(/ /g,'');
  const unambiguous=(w:Word,prompt:(x:Word)=>string,answer:(x:Word)=>string)=>
    words.every(x=>prompt(x)!==prompt(w)||answer(x)===answer(w));
  const meanings=distinct(distinct(words.filter(w=>unambiguous(w,hanziKey,meaningKey)),hanziKey),meaningKey);
  if(meanings.length>=2){
    const pairs=meanings.slice(0,Math.min(3,meanings.length)).map(w=>({hanzi:w.hanzi,meaning:w.meaning}));
    tasks.push({id:lesson.id+'-match',kind:'match',pairs,options:shuffle(pairs.map(w=>w.meaning))});
  }
  const readings=distinct(words.filter(w=>unambiguous(w,hanziKey,readingKey)),readingKey);
  if(readings.length>=2){
    const target=readings[0], options=shuffle(readings.slice(0,3).map(w=>w.pinyin));
    tasks.push({id:target.id+'-pinyin',kind:'pinyin',prompt:target.hanzi,options,answer:options.indexOf(target.pinyin)});
  }
  // A prompt with multiple written answers is not appropriate for exact typing.
  const uniqueMeaning=words.find(w=>hanziKey(w).length<=200&&words.filter(x=>meaningKey(x)===meaningKey(w)).length===1);
  if(uniqueMeaning)tasks.push({id:uniqueMeaning.id+'-type',kind:'type',prompt:uniqueMeaning.meaning,expected:uniqueMeaning.hanzi});
  // Visually identical tokens cannot be scored as distinct positions.
  const sentence=lesson.practiceSentences?.find(s=>new Set(s.tokens.map(key)).size===s.tokens.length);
  if(sentence){
    let tokens=shuffle(sentence.tokens);
    if(tokens.every((t,i)=>t===sentence.tokens[i]))tokens=[...tokens.slice(1),tokens[0]];
    tasks.push({id:lesson.id+'-'+sentence.id,kind:'order',prompt:sentence.meaning,tokens,expected:[...sentence.tokens]});
  }
  // TTS receives Hanzi, not a selected dictionary reading. Exclude ambiguous
  // written forms as well as homophones elsewhere in this lesson.
  const target=meanings.find(w=>unambiguous(w,hanziKey,readingKey)&&words.filter(x=>readingKey(x)===readingKey(w)).length===1);
  if(target && meanings.length>=2){
    const options=shuffle([target,...meanings.filter(w=>w.id!==target.id).slice(0,2)].map(w=>w.meaning));
    tasks.push({id:target.id+'-listen',kind:'listen',prompt:'',options,answer:options.indexOf(target.meaning),audioWordId:target.id});
  }
  return tasks;
}
export function gradePractice(task: PracticeTask, response: PracticeAnswer): {correct:boolean; expected:string} {
  if(task.kind==='match'){
    requireThat(Array.isArray(response)&&response.length===task.pairs.length&&unique(response)&&Array.from(response).every(i=>num(i,0,task.options.length-1)), 'Invalid matching answer');
    return {correct:task.pairs.every((p,i)=>task.options[response[i]]===p.meaning),expected:task.pairs.map(p=>p.hanzi+' = '+p.meaning).join('; ')};
  }
  if(task.kind==='order'){
    requireThat(Array.isArray(response)&&response.length===task.tokens.length&&unique(response)&&Array.from(response).every(i=>num(i,0,task.tokens.length-1)), 'Invalid ordering answer');
    return {correct:task.expected.every((t,i)=>task.tokens[response[i]]===t),expected:task.expected.join('')};
  }
  if(task.kind==='type'){
    requireThat(typeof response==='string'&&response.trim().length>0&&response.length<=200, 'Invalid typed answer');
    return {correct:response.trim().normalize('NFC')===task.expected.trim().normalize('NFC'),expected:task.expected};
  }
  requireThat(num(response,0,task.options.length-1), 'Invalid choice answer');
  return {correct:response===task.answer,expected:task.options[task.answer]};
}
