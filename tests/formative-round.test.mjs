import test from 'node:test';
import assert from 'node:assert/strict';
import {practiceTasks,gradePractice} from '../src/core/learning.ts';
import {startFormative,answerFormative,nextFormative,chooseMatch,matchReady,appendOrder,orderDraftValid,orderReady} from '../architecture-preview/src/formative-round.ts';

const lesson=rows=>({id:'fixture',words:rows.map(([hanzi,pinyin,meaning],i)=>({id:'word-'+i,hanzi,pinyin,meaning}))});
const fixture=lesson([['甲','jiǎ','A'],['乙','yǐ','B'],['丙','bǐng','C']]);
const correct=t=>t.kind==='order'?t.expected.map(token=>t.tokens.indexOf(token)):t.kind==='match'?t.pairs.map(p=>t.options.indexOf(p.meaning)):t.kind==='pinyin'?t.answer:t.expected;

test('React pilot exposes generated match, Pinyin and type tasks when no sentence is present, with canonical answers',()=>{
  const original=structuredClone(fixture);
  for(let seed=0;seed<128;seed++){
    const round=startFormative(fixture,seed);
    assert.deepEqual(round.tasks,practiceTasks(fixture,seed).filter(t=>t.kind==='match'||t.kind==='pinyin'||t.kind==='type'||t.kind==='order'));
    assert.deepEqual(round.tasks.map(t=>t.kind),['match','pinyin','type']);
    assert.equal(round.correct,0);assert.equal(round.skipped,0);assert.equal(round.index,0);assert.equal(round.feedback,null);
    assert.ok(round.tasks.every(t=>gradePractice(t,correct(t)).correct));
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
  const pinyin=answerFormative(next,correct(next.tasks[1]));assert.equal(pinyin.correct,2);
  const typing=nextFormative(pinyin);assert.equal(typing.index,2);
  const wrong=answerFormative(typing,'错');assert.equal(wrong.feedback.correct,false);assert.equal(wrong.correct,2);
  const done=nextFormative(wrong);assert.equal(done.index,done.tasks.length);assert.equal(done.feedback,null);assert.equal(done.correct,2);
  assert.equal(nextFormative(done),done);assert.equal(answerFormative(done,0),done);
});
test('invalid matching, choices and blank or oversized typing cannot count or advance',()=>{
  const first=startFormative(fixture,0),copy=structuredClone(first);
  for(const value of [[],[0,1],[0,0,1],[0,1,99],[0,1,-1],[0,1,1.5],Array(3),0,'1'])assert.throws(()=>answerFormative(first,value));
  assert.deepEqual(first,copy);assert.equal(nextFormative(first),first);
  const second=nextFormative(answerFormative(first,correct(first.tasks[0]))),before=structuredClone(second);
  for(const value of [-1,99,'1',[]])assert.throws(()=>answerFormative(second,value));
  assert.deepEqual(second,before);
  const third=nextFormative(answerFormative(second,correct(second.tasks[1]))),beforeTyping=structuredClone(third);
  for(const value of ['', ' ',0,'甲'.repeat(201)])assert.throws(()=>answerFormative(third,value));
  assert.deepEqual(third,beforeTyping);assert.equal(nextFormative(third),third);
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
  assert.equal(fresh.seed,2);assert.equal(fresh.index,0);assert.equal(fresh.correct,0);assert.equal(fresh.skipped,0);assert.equal(fresh.feedback,null);assert.deepEqual(answered,copy);
  assert.throws(()=>startFormative(fixture,-1));
});
test('matching draft reserves each option once, allows clearing and does not mutate',()=>{
  const t=startFormative(fixture,0).tasks[0];
  const empty=[];
  const one=chooseMatch(t,empty,1,2);assert.deepEqual(one,[-1,2,-1]);assert.deepEqual(empty,[]);
  assert.equal(matchReady(t,one),false);
  assert.deepEqual(chooseMatch(t,one,0,2),one);
  const cleared=chooseMatch(t,one,1,-1);assert.deepEqual(cleared,[-1,-1,-1]);assert.deepEqual(one,[-1,2,-1]);
  const reassigned=chooseMatch(t,cleared,0,2);assert.deepEqual(reassigned,[2,-1,-1]);
  const two=chooseMatch(t,reassigned,1,0),full=chooseMatch(t,two,2,1);assert.equal(matchReady(t,full),true);
  assert.equal(matchReady(t,chooseMatch(t,full,1,-1)),false);
});
test('matching draft ignores invalid rows and options and readiness rejects malformed drafts',()=>{
  const t=startFormative(fixture,0).tasks[0],draft=[0,-1,-1];
  for(const [row,value] of [[-1,1],[3,1],[1.5,1],[0,-2],[0,3],[0,1.5],[0,NaN],[0,Infinity]])assert.deepEqual(chooseMatch(t,draft,row,value),draft);
  for(const value of [[],[0,1],[0,1,1],[0,1,-1],[0,1,3],[0,1,1.5],Array(3)])assert.equal(matchReady(t,value),false);
  assert.deepEqual(draft,[0,-1,-1]);
});
test('wrong complete matching counts once as incorrect; ambiguous Hanzi is excluded',()=>{
  const l=lesson([['甲','jiǎ','A'],['甲','jiǎ','B'],['乙','yǐ','C'],['丙','bǐng','D']]);
  for(let seed=0;seed<128;seed++){
    const round=startFormative(l,seed),t=round.tasks[0];
    assert.equal(t.kind,'match');assert.equal(t.pairs.length,2);assert.ok(t.pairs.every(p=>p.hanzi!=='甲'));
    const right=correct(t),wrong=[...right].reverse();assert.equal(matchReady(t,wrong),true);
    const answered=answerFormative(round,wrong);assert.equal(answered.feedback.correct,false);assert.equal(answered.correct,0);
    assert.equal(answerFormative(answered,right),answered);assert.equal(answerFormative(round,right).correct,1);
  }
});

const orderedFixture={...fixture,practiceSentences:[{id:'synthetic',tokens:['甲','乙','丙'],meaning:'Fixture',explanation:'Fixture'}]};
test('ordering is added only from generated eligible sentences and never exposes listening',()=>{
  const copy=structuredClone(orderedFixture);
  for(let seed=0;seed<128;seed++){
    const round=startFormative(orderedFixture,seed);
    assert.deepEqual(round.tasks,practiceTasks(orderedFixture,seed).filter(t=>t.kind!=='listen'));
    assert.deepEqual(round.tasks.map(t=>t.kind),['match','pinyin','type','order']);
    const t=round.tasks[3];assert.notDeepEqual(t.tokens,t.expected);assert.ok(gradePractice(t,correct(t)).correct);
  }
  assert.deepEqual(orderedFixture,copy);
  const repeated={...fixture,practiceSentences:[{id:'unsafe',tokens:['甲',' 甲 '],meaning:'Fixture',explanation:'Fixture'}]};
  assert.ok(startFormative(repeated,0).tasks.every(t=>t.kind!=='order'));
});
test('ordering draft accepts unique indices only, supports undo and clear without mutation',()=>{
  const t=startFormative(orderedFixture,0).tasks[3],empty=[];
  assert.equal(orderDraftValid(t,empty),true);assert.equal(orderReady(t,empty),false);
  const one=appendOrder(t,empty,1);assert.deepEqual(one,[1]);assert.deepEqual(empty,[]);
  for(const value of [1,-1,3,1.5,NaN,Infinity])assert.deepEqual(appendOrder(t,one,value),one);
  const two=appendOrder(t,one,0),undo=two.slice(0,-1);assert.deepEqual(two,[1,0]);assert.deepEqual(undo,one);
  const full=appendOrder(t,two,2);assert.equal(orderReady(t,full),true);assert.deepEqual(appendOrder(t,full,2),full);
  assert.equal(orderReady(t,[]),false);assert.deepEqual(two,[1,0]);
  for(const bad of [[0,0],[0,3],[0,1.5],[0,1,2,3],Array(3)])assert.equal(orderDraftValid(t,bad),false);
});
test('ordering rejects incomplete and malformed answers; complete wrong and correct count once',()=>{
  let round=startFormative(orderedFixture,1);
  for(let i=0;i<3;i++)round=nextFormative(answerFormative(round,correct(round.tasks[round.index])));
  const t=round.tasks[round.index],copy=structuredClone(round),right=correct(t);
  for(const bad of [[],[0,1],[0,1,1],[0,1,3],[0,1,-1],Array(3),'甲乙丙',0])assert.throws(()=>answerFormative(round,bad));
  assert.equal(nextFormative(round),round);assert.deepEqual(round,copy);
  const wrong=answerFormative(round,[...right].reverse());assert.equal(wrong.feedback.correct,false);assert.equal(wrong.correct,3);
  assert.equal(answerFormative(wrong,right),wrong);
  const good=answerFormative(round,right);assert.deepEqual(good.feedback,gradePractice(t,right));assert.equal(good.correct,4);
  const done=nextFormative(good);assert.equal(done.index,done.tasks.length);assert.equal(done.feedback,null);assert.equal(nextFormative(done),done);
  assert.deepEqual(round,copy);assert.equal(startFormative(orderedFixture,2).correct,0);
});
