import test from 'node:test';
import assert from 'node:assert/strict';
import {practiceTasks,gradePractice} from '../src/core/learning.ts';
import {startFormative,answerFormative,nextFormative} from '../architecture-preview/src/formative-round.ts';

const lesson=rows=>({id:'fixture',words:rows.map(([hanzi,pinyin,meaning],i)=>({id:'word-'+i,hanzi,pinyin,meaning}))});
const fixture=lesson([['甲','jiǎ','A'],['乙','yǐ','B'],['丙','bǐng','C']]);
const correct=t=>t.kind==='pinyin'?t.answer:t.expected;

test('React pilot exposes only generated Pinyin and type tasks, with canonical answers',()=>{
  const original=structuredClone(fixture);
  for(let seed=0;seed<128;seed++){
    const round=startFormative(fixture,seed);
    assert.deepEqual(round.tasks,practiceTasks(fixture,seed).filter(t=>t.kind==='pinyin'||t.kind==='type'));
    assert.deepEqual(round.tasks.map(t=>t.kind),['pinyin','type']);
    assert.equal(round.correct,0);assert.equal(round.index,0);assert.equal(round.feedback,null);
  }
  assert.deepEqual(fixture,original);
});
test('answer and next use shared grader and do not mutate or double-count a round',()=>{
  const initial=startFormative(fixture,42),copy=structuredClone(initial);
  assert.equal(nextFormative(initial),initial);
  const task=initial.tasks[0],answered=answerFormative(initial,correct(task));
  assert.deepEqual(answered.feedback,gradePractice(task,correct(task)));assert.equal(answered.correct,1);assert.equal(answered.index,0);
  assert.equal(answerFormative(answered,correct(task)),answered);assert.deepEqual(initial,copy);
  const next=nextFormative(answered);assert.equal(next.index,1);assert.equal(next.feedback,null);assert.equal(next.correct,1);
  const wrong=answerFormative(next,'错');assert.equal(wrong.feedback.correct,false);assert.equal(wrong.correct,1);
  const done=nextFormative(wrong);assert.equal(done.index,done.tasks.length);assert.equal(done.feedback,null);assert.equal(done.correct,1);
  assert.equal(nextFormative(done),done);assert.equal(answerFormative(done,0),done);
});
test('invalid choices and blank or oversized typing cannot count or advance',()=>{
  const first=startFormative(fixture,0),copy=structuredClone(first);
  for(const value of [-1,99,'1'])assert.throws(()=>answerFormative(first,value));
  assert.deepEqual(first,copy);
  const second=nextFormative(answerFormative(first,correct(first.tasks[0]))),before=structuredClone(second);
  for(const value of ['', ' ',0,'甲'.repeat(201)])assert.throws(()=>answerFormative(second,value));
  assert.deepEqual(second,before);assert.equal(nextFormative(second),second);
});
test('ambiguous lessons can yield one or zero eligible tasks without inventing answers',()=>{
  const one=startFormative(lesson([['甲','jiǎ','A']]),0);
  assert.deepEqual(one.tasks.map(t=>t.kind),['type']);
  const none=startFormative(lesson([['甲','jiǎ','A'],['甲','jià','A']]),0);
  assert.equal(none.tasks.length,0);assert.equal(nextFormative(none),none);assert.equal(answerFormative(none,0),none);
});
test('a fresh round discards prior feedback and points without changing source or earlier round',()=>{
  const initial=startFormative(fixture,1),answered=answerFormative(initial,correct(initial.tasks[0])),copy=structuredClone(answered);
  const fresh=startFormative(fixture,2);
  assert.equal(fresh.seed,2);assert.equal(fresh.index,0);assert.equal(fresh.correct,0);assert.equal(fresh.feedback,null);assert.deepEqual(answered,copy);
  assert.throws(()=>startFormative(fixture,-1));
});
