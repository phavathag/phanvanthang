/** Test-only append rehearsal: these placeholders are NOT HSK content. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {readCatalog,readBackup,emptyState,isUnlocked,planSession,recordAttempt,mistakeNotebook} from '../src/core/learning.ts';
import {readV3Backup,enrollWord,applyDueReview,reviewStats} from '../src/review/state.ts';
import {createReviewStore} from '../src/review/storage.ts';
import {validatePreserved} from '../src/backup-input.ts';
import {guardPreviewBackend} from '../architecture-preview/src/checkpoint-validation.ts';
import {inspectBackup} from '../scripts/backup-preflight.mjs';

const load=path=>JSON.parse(readFileSync(new URL(path,import.meta.url),'utf8'));
const foundation=readCatalog(load('../content/foundation.json'));
const sourceIndex=foundation.sources.length;
const now=1767227400000;
const envelope=state=>({app:'phanvanthang',state});
const words=lesson=>lesson.words.map(w=>w.id);
const answers=lesson=>lesson.questions.map(q=>q.answer);
function fakeLesson(n){
  const id='test-append-'+n;
  const vocab=Array.from({length:6},(_,i)=>({
    id:id+'-word-'+i,hanzi:'fixture-hanzi-'+n+'-'+i,pinyin:'fixture-pinyin-'+n+'-'+i,
    meaning:'fixture-meaning-'+n+'-'+i,note:'Synthetic placeholder; never publish',source:[sourceIndex]
  }));
  return {id,title:'Synthetic session '+n,objective:'Test only',status:'ai-reviewed-draft',
    version:'0.0.0-test',words:vocab,passCount:5,
    questions:vocab.map((w,i)=>{
      const options=[w.hanzi,'fixture-distractor-a-'+i,'fixture-distractor-b-'+i];
      const answer=i%3;[options[0],options[answer]]=[options[answer],options[0]];
      return {id:id+'-question-'+i,word:w.id,prompt:'Synthetic question',options,answer,explanation:'Synthetic explanation'};
    })};
}
function expandedInput(){
  const input=structuredClone(foundation);
  input.sources.push({title:'Test-only source (not linguistic evidence)',url:'https://example.invalid/test-only'});
  input.lessons.push(fakeLesson(7),fakeLesson(8));
  return input;
}
const expanded=readCatalog(expandedInput());
const [seventh,eighth]=expanded.lessons.slice(6);
const complete=(catalog,state,lesson,time=now)=>{
  const result=recordAttempt(catalog,state,lesson.id,answers(lesson),time,true);
  assert.equal(result.grade.passed,true);
  return {...state,completed:result.state.completed,attempts:result.state.attempts};
};
function completeFoundationV2(){
  let state=emptyState();
  for(const lesson of foundation.lessons){
    state={...state,seen:[...state.seen,...words(lesson)]};
    state=complete(foundation,state,lesson);
  }
  return state;
}
function completeFoundationV3(){
  // Preserve the existing synthetic device-QA history, not learner data.
  let state=validatePreserved(load('./fixtures/device-qa/synthetic-v3.json'),foundation);
  for(const lesson of foundation.lessons.slice(1)){
    for(const id of words(lesson))state=enrollWord(foundation,state,id,now);
    state=complete(foundation,state,lesson);
  }
  return validatePreserved(envelope(state),foundation);
}

test('synthetic append preserves the exact six-lesson baseline and rejects invalid candidate shapes',()=>{
  assert.equal(foundation.lessons.length,6);
  assert.equal(foundation.lessons.flatMap(l=>l.words).length,36);
  assert.equal(expanded.lessons.length,8);
  assert.equal(expanded.lessons.flatMap(l=>l.words).length,48);
  assert.deepEqual(expanded.sources.slice(0,sourceIndex),foundation.sources);
  assert.deepEqual(expanded.lessons.slice(0,6),foundation.lessons);
  assert.deepEqual(expanded.lessons.slice(6).map(l=>[l.words.length,l.questions.length]),[[6,6],[6,6]]);
  assert.equal(new Set(expanded.lessons.flatMap(l=>l.words.map(w=>w.id))).size,48);
  assert.deepEqual(foundation,readCatalog(load('../content/foundation.json')));
  for(const mutate of [
    c=>{c.lessons[6].status='draft'},
    c=>{c.lessons[6].id=c.lessons[0].id},
    c=>{c.lessons[6].words[0].id=c.lessons[0].words[0].id},
    c=>{c.lessons[6].questions[0].id=c.lessons[0].questions[0].id},
    c=>{c.lessons[6].words[0].source=[c.sources.length]},
    c=>{c.lessons[6].questions[0].word=c.lessons[0].words[0].id},
    c=>{c.lessons[6].questions[0].answer=3}
  ]){
    const bad=expandedInput();mutate(bad);assert.throws(()=>readCatalog(bad));
  }
});

test('strict V1/V2/V3 restore is identical with appended sessions, preserving FSRS log and mistakes',()=>{
  const backups=[1,2,3].map(n=>load('./fixtures/device-qa/synthetic-v'+n+'.json'));
  backups.push(envelope(completeFoundationV2()),envelope(completeFoundationV3()));
  for(const input of backups){
    const original=structuredClone(input),before=validatePreserved(input,foundation);
    assert.deepEqual(validatePreserved(input,expanded),before);
    assert.deepEqual(input,original);
    assert.deepEqual(validatePreserved(JSON.parse(JSON.stringify(envelope(before))),expanded),before);
    const report=inspectBackup(input,expanded,foundation);
    assert.equal(report.earlierCatalog,'compatible');
    assert.equal(report.activationApproved,false);
    assert.equal(report.reviews,before.reviewLog.length);
    if(input.state.schema===1||input.state.schema===2)assert.deepEqual(readBackup(input,expanded),readBackup(input,foundation));
  }
  const old=completeFoundationV3();
  assert.equal(old.reviewLog.length,1);
  assert.equal(old.cards['f01-nihao'].engine,'fsrs-6');
  assert.deepEqual(mistakeNotebook(expanded,{...old,schema:2,cards:{}}),
                   mistakeNotebook(foundation,{...old,schema:2,cards:{}}));
  assert.ok(mistakeNotebook(foundation,{...old,schema:2,cards:{}}).length>0);
});

test('planner drains old due backlog before new words and respects sequential unlock',()=>{
  const old=completeFoundationV2(),ids=foundation.lessons.flatMap(words);
  const due={...old,minutes:10,cards:Object.fromEntries(ids.map(id=>[id,{stage:2,due:now-1}]))};
  const snapshot=structuredClone(due),plan=planSession(expanded,due,now);
  assert.equal(plan.reviewIds.length,20);
  assert.equal(plan.remainingDue,16);
  assert.ok(plan.reviewIds.every(id=>ids.includes(id)));
  assert.deepEqual(plan.newIds,[]);
  assert.equal(plan.lessonId,null);
  assert.deepEqual(due,snapshot);
  const ready={...due,cards:Object.fromEntries(ids.map(id=>[id,{stage:2,due:now+1}]))};
  assert.equal(isUnlocked(expanded,ready,seventh.id),true);
  assert.equal(isUnlocked(expanded,ready,eighth.id),false);
  assert.deepEqual(planSession(expanded,ready,now),
    {reviewIds:[],remainingDue:0,newIds:words(seventh),lessonId:seventh.id});
  assert.throws(()=>recordAttempt(expanded,ready,eighth.id,answers(eighth),now,true));
  // Correct answers alone cannot unlock the next lesson before all words are seen.
  const unstudied=complete(expanded,ready,seventh);
  assert.equal(isUnlocked(expanded,unstudied,eighth.id),false);
  const studied={...unstudied,seen:[...unstudied.seen,...words(seventh)]};
  const incorrect=seventh.questions.map(q=>(q.answer+1)%q.options.length);
  const failed=recordAttempt(expanded,studied,seventh.id,incorrect,now,true).state;
  assert.equal(isUnlocked(expanded,failed,eighth.id),false);
  const passed=complete(expanded,failed,seventh);
  assert.equal(isUnlocked(expanded,passed,eighth.id),true);
  assert.deepEqual(planSession(expanded,passed,now).newIds,words(eighth));
  const done=complete(expanded,{...passed,seen:[...passed.seen,...words(eighth)]},eighth);
  assert.equal(planSession(expanded,done,now).lessonId,null);
  assert.deepEqual(done.attempts.slice(0,old.attempts.length),old.attempts);
  assert.deepEqual(readBackup(envelope(done),expanded),done);
  assert.throws(()=>readBackup(envelope(done),foundation));
});

test('V3 enrollment preserves existing schedules and blocks unsafe rollback without modifying backups',()=>{
  const old=completeFoundationV3(),before=structuredClone(old),id=seventh.words[0].id;
  assert.throws(()=>enrollWord(expanded,old,eighth.words[0].id,now));
  assert.throws(()=>enrollWord(foundation,old,id,now));
  const next=enrollWord(expanded,old,id,now);
  assert.deepEqual(next.seen,[...old.seen,id]);
  assert.deepEqual(next.cards,{...old.cards,[id]:{engine:'legacy-v2',stage:0,due:now}});
  assert.deepEqual(next.reviewLog,old.reviewLog);
  assert.deepEqual(next.attempts,old.attempts);
  assert.equal(reviewStats(next,now).total,reviewStats(old,now).total+1);
  assert.equal(enrollWord(expanded,next,id,now+1),next);
  assert.deepEqual(validatePreserved(envelope(next),expanded),next);
  assert.throws(()=>validatePreserved(envelope(next),foundation));
  const report=inspectBackup(envelope(next),expanded,foundation);
  assert.equal(report.earlierCatalog,'blocked');
  assert.equal(report.originalRequiredForRollback,true);
  assert.equal(report.activationApproved,false);
  assert.deepEqual(old,before);
  assert.deepEqual(validatePreserved(envelope(old),foundation),old);
});

test('an injected review transaction for a new synthetic word leaves the old FSRS chain untouched',()=>{
  const old=completeFoundationV3(),id=seventh.words[0].id;
  const enrolled=enrollWord(expanded,old,id,now),before=structuredClone(enrolled);
  let calls=0;
  // Deliberately artificial scheduler; tests transaction/history, not FSRS math.
  const next=applyDueReview(expanded,enrolled,id,3,now,(card,rating,at)=>{
    calls++;assert.equal(card.engine,'legacy-v2');assert.equal(rating,3);assert.equal(at,now);
    return {card:{engine:'fsrs-6',version:'5.4.2',due:at+60000,last_review:at,
      stability:2,difficulty:5,elapsed_days:0,scheduled_days:0,learning_steps:0,reps:1,lapses:0,state:1},
      log:{engine:'fsrs-6',version:'5.4.2',previousEngine:card.engine,previousDue:card.due,
        rating,state:0,due:at,review:at,stability:0,difficulty:0,elapsed_days:0,last_elapsed_days:0,
        scheduled_days:0,learning_steps:0}};
  });
  assert.equal(calls,1);
  assert.equal(next.reviewLog.length,old.reviewLog.length+1);
  assert.deepEqual(next.reviewLog.slice(0,old.reviewLog.length),old.reviewLog);
  for(const [oldId,card] of Object.entries(old.cards))assert.deepEqual(next.cards[oldId],card);
  assert.equal(next.reviewLog.at(-1).wordId,id);
  assert.deepEqual(validatePreserved(envelope(next),expanded),next);
  assert.deepEqual(enrolled,before);
});

test('guarded in-memory checkpoint accepts old snapshot but refuses stale write or rollback after new enrollment',async()=>{
  const old=completeFoundationV3(),original={format:'pvt-review-v3',revision:7,state:old};
  let raw=structuredClone(original),writes=0,legacyReads=0;
  const backend={
    async read(){return structuredClone(raw)},
    async change(update){const next=update(structuredClone(raw));raw=structuredClone(next);writes++;return structuredClone(raw)},
    close(){}
  };
  const readLegacy=async()=>{legacyReads++;throw Error('Unexpected legacy fallback')};
  const current=createReviewStore(expanded,guardPreviewBackend(expanded,backend));
  const previous=createReviewStore(foundation,guardPreviewBackend(foundation,backend));
  const opened=await current.load(readLegacy),oldOpened=await previous.load(readLegacy);
  assert.deepEqual(opened,{revision:7,state:old});
  assert.deepEqual(oldOpened,opened);
  assert.equal(writes,0);
  const next=await current.update(opened,s=>enrollWord(expanded,s,seventh.words[0].id,now));
  assert.equal(next.revision,8);
  assert.equal(writes,1);
  assert.deepEqual(raw,{format:original.format,...next});
  assert.deepEqual(next.state.reviewLog,old.reviewLog);
  const saved=structuredClone(raw);
  await assert.rejects(current.update(opened,s=>({...s,minutes:25})),{name:'RevisionConflict'});
  await assert.rejects(previous.load(readLegacy));
  await assert.rejects(previous.restore(oldOpened,envelope(old)));
  assert.deepEqual(raw,saved);
  assert.equal(writes,1);
  assert.equal(legacyReads,0);
  assert.deepEqual(await current.load(readLegacy),next);
  current.close();previous.close();
  assert.deepEqual(validatePreserved(envelope(old),foundation),original.state);
});
