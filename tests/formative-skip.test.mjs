import test from 'node:test';
import assert from 'node:assert/strict';
import {answerFormative,skipFormative,nextFormative,formativeSummary} from '../architecture-preview/src/formative-round.ts';

// Synthetic state; no catalog, scheduler or storage is involved.
const task={id:'fixture',kind:'type',prompt:'Fixture',expected:'甲'};
const fresh=(total=3)=>({seed:42,tasks:Array.from({length:total},(_,i)=>({...task,id:'fixture-'+i})),index:0,correct:0,skipped:0,feedback:null});

test('skip records a separate resolution without grading, advancing or mutating',()=>{
  const round=fresh(),before=structuredClone(round),skipped=skipFormative(round);
  assert.deepEqual(round,before);assert.equal(skipped.tasks,round.tasks);assert.equal(skipped.index,0);
  assert.equal(skipped.correct,0);assert.equal(skipped.skipped,1);assert.deepEqual(skipped.feedback,{skipped:true});
  assert.equal(skipFormative(skipped),skipped);assert.equal(answerFormative(skipped,'甲'),skipped);
  const next=nextFormative(skipped);assert.equal(next.index,1);assert.equal(next.feedback,null);assert.equal(next.skipped,1);
  assert.equal(nextFormative(next),next);
});
test('graded, exhausted and empty rounds cannot acquire a skip',()=>{
  const graded={...fresh(),correct:1,feedback:{correct:true,expected:'甲'}};
  for(const round of [graded,{...graded,correct:0,feedback:{correct:false,expected:'甲'}},{...fresh(),index:3},fresh(0)]){
    assert.equal(skipFormative(round),round);
  }
});
test('mixed summary separates skipped items from the answered denominator',()=>{
  const round={...fresh(),index:3,correct:1,skipped:1};
  assert.equal(formativeSummary(round),'Hoàn thành lượt luyện: 1/2 câu đã trả lời đúng · Bỏ qua 1/3 câu');
  assert.equal(formativeSummary({...round,skipped:0}),'Hoàn thành lượt luyện: 1/3');
});
test('all skipped and no eligible tasks have distinct summaries',()=>{
  let round=fresh();
  for(let i=0;i<3;i++)round=nextFormative(skipFormative(round));
  assert.equal(round.index,3);assert.equal(round.correct,0);assert.equal(round.skipped,3);
  assert.equal(formativeSummary(round),'Hoàn thành lượt luyện: Không trả lời câu nào · Bỏ qua 3/3 câu');
  assert.equal(formativeSummary(fresh(0)),'Không có câu luyện phù hợp trong bài này.');
  assert.equal(skipFormative(round),round);
});
