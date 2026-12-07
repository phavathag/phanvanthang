import test from 'node:test';
import assert from 'node:assert/strict';
import {assessmentHistory} from '../architecture-preview/src/assessment-history.ts';

const attempt=(lessonId,score,time,mistakes)=>Object.freeze({lessonId,score,total:6,time,
  ...(mistakes===undefined?{}:{mistakes:Object.freeze(mistakes)})});
const frozen=items=>Object.freeze(items);

test('empty history and unrelated records never fabricate a score',()=>{
  for(const rows of [[],[attempt('other',6,10,[])]]){
    assert.deepEqual(assessmentHistory('a',frozen(rows)),{
      count:0,recent:[],text:'Chưa có lần kiểm tra đã ghi.'});
  }
});

test('latest means last recorded, not highest score or newest clock; recent list is bounded',()=>{
  const rows=frozen([attempt('a',6,100,[]),attempt('b',5,200,['b1']),attempt('a',4,90,['a1','a2']),
    attempt('a',0,90),attempt('b',6,500,[]),attempt('a',2,1,['a1','a2','a3','a4'])]);
  const before=structuredClone(rows),summary=assessmentHistory('a',rows);
  assert.equal(summary.count,4);
  assert.equal(summary.text,'Đã ghi 4 lần kiểm tra · Kết quả ghi gần nhất: 2/6 câu.');
  assert.deepEqual(summary.recent.map(({number,score,total,hasDetails})=>[number,score,total,hasDetails]),
    [[4,2,6,true],[3,0,6,false],[2,4,6,true]]);
  assert.equal(summary.recent[1].text,'Lần 3: 0/6 câu · Bản ghi không có chi tiết lỗi sai');
  assert.deepEqual(assessmentHistory('b',rows).recent.map(r=>r.score),[6,5]);
  assert.deepEqual(rows,before);
});

test('legacy score-only records and detailed zero-mistake records stay distinct',()=>{
  const rows=frozen([attempt('a',6,1),attempt('a',6,1,[])]);
  const summary=assessmentHistory('a',rows);
  assert.deepEqual(summary.recent.map(r=>r.hasDetails),[true,false]);
  assert.equal(summary.recent[0].text,'Lần 2: 6/6 câu');
  assert.equal(summary.recent[1].text,'Lần 1: 6/6 câu · Bản ghi không có chi tiết lỗi sai');
  assert.ok(!JSON.stringify(summary).includes('mistakes'));
});

test('mixed record sequences preserve count, lesson isolation, order and immutable input',()=>{
  let cases=0;
  const options=[attempt('a',0,9),attempt('a',6,1,[]),attempt('b',5,9,['b1']),attempt('c',3,0)];
  for(let mask=0;mask<4**5;mask++){
    const rows=frozen(Array.from({length:5},(_,i)=>options[(mask>>>(i*2))&3]));
    const before=structuredClone(rows);
    for(const lessonId of ['a','b','c','missing']){
      const own=rows.filter(a=>a.lessonId===lessonId),actual=assessmentHistory(lessonId,rows);
      assert.equal(actual.count,own.length);
      assert.deepEqual(actual.recent.map(r=>[r.number,r.score,r.total,r.hasDetails]),
        own.slice(-3).reverse().map((a,i)=>[own.length-i,a.score,a.total,a.mistakes!==undefined]));
      assert.deepEqual(rows,before);cases++;
    }
  }
  assert.equal(cases,4096);
});
