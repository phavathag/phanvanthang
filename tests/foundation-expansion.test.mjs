import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {readCatalog,readBackup,emptyState,isUnlocked,planSession,recordAttempt,gradeLesson,practiceTasks,gradePractice} from '../src/core/learning.ts';
import {readV3Backup,enrollWord} from '../src/review/state.ts';
const read=p=>readCatalog(JSON.parse(readFileSync(new URL(p,import.meta.url),'utf8')));
const before=read('./fixtures/foundation-dev19.1.json');
const after=read('../content/foundation.json');
const envelope=state=>({app:'phanvanthang',state});
const words=l=>l.words.map(w=>w.id);
const answers=l=>l.questions.map(q=>q.answer);
const complete=(catalog,s,l)=>recordAttempt(catalog,{...s,seen:[...new Set([...s.seen,...words(l)])]},l.id,answers(l),100,true).state;

test('catalog expansion is append-only, preserves original source indices and historical quiz structure',()=>{
  assert.deepEqual(after.sources.slice(0,before.sources.length),before.sources);
  assert.deepEqual(after.lessons.slice(0,before.lessons.length),before.lessons);
  assert.equal(after.lessons.length,4);
  assert.equal(after.lessons.flatMap(l=>l.words).length,24);
  assert.equal(new Set(after.lessons.flatMap(l=>l.words.flatMap(w=>Array.from(w.hanzi)))).size,30);
  assert.deepEqual(after.lessons.slice(2).flatMap(l=>l.words.map(w=>[w.hanzi,w.pinyin])),[
    ['零','líng'],['一','yī'],['二','èr'],['三','sān'],['四','sì'],['五','wǔ'],
    ['六','liù'],['七','qī'],['八','bā'],['九','jiǔ'],['十','shí'],['十一','shíyī']
  ]);
  for(const l of after.lessons.slice(2)){
    assert.equal(l.status,'source-checked');
    assert.equal(l.words.length,6);assert.equal(l.questions.length,6);
    assert.deepEqual(new Set(l.questions.map(q=>q.word)),new Set(words(l)));
    assert.equal(gradeLesson(l,answers(l)).score,6);
    for(let seed=0;seed<30;seed++){
      const tasks=practiceTasks(l,seed);
      assert.deepEqual(tasks.map(t=>t.kind),['match','pinyin','type','listen']);
      for(const t of tasks){
        const answer=t.kind==='match'?t.pairs.map(p=>t.options.indexOf(p.meaning)):t.kind==='type'?t.expected:t.answer;
        assert.equal(gradePractice(t,answer).correct,true);
      }
    }
  }
});
test('V1 and V2 historical backups are identical before and after catalog append',()=>{
  const first=before.lessons[0],v1={schema:1,seen:words(first),cards:{[first.words[0].id]:{stage:2,due:1000}},completed:true,attempts:[{time:100,score:5}],pinyin:false,minutes:20};
  const original=structuredClone(v1);
  assert.deepEqual(readBackup(envelope(v1),after),readBackup(envelope(v1),before));
  assert.deepEqual(readV3Backup(envelope(v1),after),readV3Backup(envelope(v1),before));
  assert.deepEqual(v1,original);
  let v2=complete(before,readBackup(envelope(v1),before),before.lessons[1]);
  const saved=structuredClone(v2);
  assert.deepEqual(readBackup(envelope(v2),after),v2);
  assert.deepEqual(readV3Backup(envelope(v2),after),readV3Backup(envelope(v2),before));
  assert.deepEqual(v2,saved);
});
test('old learner unlocks new units in order, planner resumes at third, no premature enrollment',()=>{
  let s=before.lessons.reduce((state,l)=>complete(before,state,l),emptyState());
  const third=after.lessons[2],fourth=after.lessons[3];
  assert.equal(isUnlocked(after,s,third.id),true);
  assert.equal(isUnlocked(after,s,fourth.id),false);
  assert.equal(planSession(after,s,200).lessonId,third.id);
  assert.deepEqual(planSession(after,s,200).newIds,words(third));
  let v3=readV3Backup(envelope(s),after);
  assert.throws(()=>enrollWord(after,v3,fourth.words[0].id,200));
  const next=enrollWord(after,v3,third.words[0].id,200);
  assert.deepEqual(next.seen,[...v3.seen,third.words[0].id]);
  assert.throws(()=>readV3Backup(envelope(next),before),'old catalog must reject unknown new IDs');
  s=complete(after,s,third);
  assert.equal(isUnlocked(after,s,fourth.id),true);
  assert.equal(planSession(after,s,200).lessonId,fourth.id);
  s=complete(after,s,fourth);
  assert.equal(planSession(after,s,200).lessonId,null);
  assert.deepEqual(readBackup(envelope(s),after),s);
});
