import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { readCatalog, emptyState, migrateV1Backup, planSession, gradeLesson, isUnlocked, readBackup, recordAttempt, mistakeNotebook } from '../src/core/learning.ts';
const raw = JSON.parse(readFileSync(new URL('../content/foundation.json', import.meta.url), 'utf8'));
const catalog = readCatalog(raw), lesson = catalog.lessons[0], ids = lesson.words.map(w => w.id);
const backup = () => ({app:'phanvanthang',state:{schema:1,seen:ids.slice(),cards:{[ids[0]]:{stage:2,due:1000}},completed:true,attempts:[{time:123,score:5}],pinyin:false,minutes:20}});
const mutate = fn => { const x = structuredClone(raw); fn(x); return x; };
test('catalog embedded in HTML matches JSON exactly', () => {
  const html = readFileSync(new URL('../index.html',import.meta.url),'utf8');
  const code = html.match(/<script type="module">([\s\S]*?)<\/script>/)[1].split('\nconst DAY=')[0];
  const ctx=vm.createContext({}); vm.runInContext(code+'\nObject.assign(globalThis,{catalogData});',ctx);
  assert.deepEqual(raw,JSON.parse(JSON.stringify(ctx.catalogData)));
});
test('catalog rejects invalid IDs and duplicates', () => {
  assert.throws(()=>readCatalog(mutate(x=>x.lessons[0].words[0].id='__proto__')));
  assert.throws(()=>readCatalog(mutate(x=>x.lessons[0].words.push(x.lessons[0].words[0]))));
  assert.throws(()=>readCatalog(mutate(x=>x.lessons.push(x.lessons[0]))));
});
test('catalog rejects draft status, missing source and ambiguous exact options', () => {
  assert.throws(()=>readCatalog(mutate(x=>x.lessons[0].status='draft')));
  assert.throws(()=>readCatalog(mutate(x=>x.lessons[0].words[0].source=[99])));
  assert.throws(()=>readCatalog(mutate(x=>x.lessons[0].questions[0].options=['a',' a '])));
});
test('catalog rejects broken question reference or answer', () => {
  assert.throws(()=>readCatalog(mutate(x=>x.lessons[0].questions[0].word='unknown')));
  assert.throws(()=>readCatalog(mutate(x=>x.lessons[0].questions[0].answer=99)));
});
test('v1 migration preserves progress, schedule, attempts and settings without mutating input', () => {
  const b=backup(), original=structuredClone(b);const s=migrateV1Backup(b,catalog);
  assert.deepEqual(b,original);assert.equal(s.schema,2);assert.deepEqual(s.seen,ids);assert.deepEqual(s.cards,b.state.cards);assert.deepEqual(s.completed,[lesson.id]);assert.deepEqual(s.attempts,[{lessonId:lesson.id,time:123,score:5,total:6}]);assert.equal(s.pinyin,false);assert.equal(s.minutes,20);
});
test('migration refuses unknown IDs, impossible completion and invalid schedule',()=>{
  let b=backup();b.state.seen.push('unknown');assert.throws(()=>migrateV1Backup(b,catalog));
  b=backup();b.state.attempts=[];assert.throws(()=>migrateV1Backup(b,catalog));
  b=backup();b.state.cards[ids[0]].stage=5;assert.throws(()=>migrateV1Backup(b,catalog));
});
test('new learner gets only first available lesson and no fake review',()=>{
  assert.deepEqual(planSession(catalog,emptyState(),0),{reviewIds:[],remainingDue:0,newIds:ids,lessonId:lesson.id});
});
test('due items are sorted, future cards excluded, review backlog blocks new words',()=>{
  const s=emptyState();s.minutes=1;s.seen=ids.slice(0,4);s.cards={[ids[0]]:{stage:1,due:30},[ids[1]]:{stage:0,due:10},[ids[2]]:{stage:0,due:20},[ids[3]]:{stage:1,due:101}};
  assert.deepEqual(planSession(catalog,s,100),{reviewIds:[ids[1],ids[2]],remainingDue:1,newIds:[],lessonId:null});
});
test('daily plan never suggests already seen words',()=>{
  const s=emptyState();s.seen=[ids[0],ids[1]];assert.deepEqual(planSession(catalog,s,0).newIds,ids.slice(2));s.seen=ids;assert.equal(planSession(catalog,s,0).lessonId,null);
});
test('quiz scores and mistake IDs; reject incomplete answers',()=>{
  const a=lesson.questions.map(q=>q.answer);a[0]=(a[0]+1)%lesson.questions[0].options.length;
  assert.deepEqual(gradeLesson(lesson,a),{score:5,total:6,passed:true,mistakes:[lesson.questions[0].id]});assert.throws(()=>gradeLesson(lesson,a.slice(1)));a[0]=99;assert.throws(()=>gradeLesson(lesson,a));
});

test('second lesson locked until first lesson passes with all words seen',()=>{
  const next=catalog.lessons[1], s=emptyState(), correct=lesson.questions.map(q=>q.answer);
  assert.equal(isUnlocked(catalog,s,next.id),false);
  assert.throws(()=>recordAttempt(catalog,s,next.id,next.questions.map(q=>q.answer),1,true));
  const quizOnly=recordAttempt(catalog,s,lesson.id,correct,1,false).state;
  assert.equal(isUnlocked(catalog,quizOnly,next.id),false);
  const incomplete=recordAttempt(catalog,s,lesson.id,correct,1,true).state;
  assert.equal(isUnlocked(catalog,incomplete,next.id),false);
  s.seen=ids;
  const completed=recordAttempt(catalog,s,lesson.id,correct,1,true).state;
  assert.equal(isUnlocked(catalog,completed,next.id),true);
  assert.equal(planSession(catalog,completed,0).lessonId,next.id);
  assert.equal(planSession(catalog,completed,0).newIds.length,6);
  assert.deepEqual(s.completed,[]);
});
test('mistake notebook retains latest detailed attempt, not fabricated v1 errors',()=>{
  const s=migrateV1Backup(backup(),catalog), correct=lesson.questions.map(q=>q.answer), wrong=[...correct]; wrong[0]=0;
  assert.deepEqual(mistakeNotebook(catalog,s),[]);
  const one=recordAttempt(catalog,s,lesson.id,wrong,2,false).state;
  assert.deepEqual(mistakeNotebook(catalog,one).map(x=>x.question.id),['q1']);
  const two=recordAttempt(catalog,one,lesson.id,correct,3,false).state;
  assert.deepEqual(mistakeNotebook(catalog,two),[]);
  assert.equal(one.attempts.length,2);
});
test('readBackup accepts V1 and V2; round-trip V2 preserves second lesson and error history',()=>{
  let s=readBackup(backup(),catalog), l=catalog.lessons[1];
  s.seen.push(...l.words.map(w=>w.id));s.cards[l.words[0].id]={stage:0,due:1};
  s=recordAttempt(catalog,s,l.id,l.questions.map(q=>q.answer),100,true).state;
  const restored=readBackup(JSON.parse(JSON.stringify({app:'phanvanthang',state:s})),catalog);
  assert.deepEqual(restored,s);assert.equal(restored.completed.length,2);
});
test('reject invalid v2 completion, foreign error IDs, mismatched score, sparse answers',()=>{
  let s=emptyState();s.completed=['foundation-02'];assert.throws(()=>readBackup({app:'phanvanthang',state:s},catalog));
  s=emptyState();s.attempts=[{lessonId:lesson.id,time:0,score:5,total:6,mistakes:['f02-q1']}];assert.throws(()=>readBackup({app:'phanvanthang',state:s},catalog));
  s.attempts[0].mistakes=[];assert.throws(()=>readBackup({app:'phanvanthang',state:s},catalog));
  assert.throws(()=>gradeLesson(lesson,Array(6)));
});
