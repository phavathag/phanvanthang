import test from 'node:test';
import assert from 'node:assert/strict';
import {notebookCoverage} from '../architecture-preview/src/notebook-coverage.ts';

const row=(lessonId,mistakes,time=0)=>Object.freeze({lessonId,time,
  ...(mistakes===undefined?{}:{mistakes:Object.freeze(mistakes)})});

test('no record, legacy only and recorded zero are distinct',()=>{
  assert.deepEqual(notebookCoverage('a',[]),{count:0,latestDetailed:0,recordedWrong:null,laterWithoutDetail:0,text:'Chưa có lần kiểm tra đã ghi.'});
  assert.deepEqual(notebookCoverage('a',[row('a',undefined)]),{count:1,latestDetailed:0,recordedWrong:null,laterWithoutDetail:1,text:'Có 1 bản ghi nhưng chưa có chi tiết lỗi sai.'});
  assert.deepEqual(notebookCoverage('a',[row('a',[])]),{count:1,latestDetailed:1,recordedWrong:0,laterWithoutDetail:0,text:'Lần 1/1: đã ghi 0 câu sai.'});
});

test('later legacy records do not erase prior recorded errors and a detailed zero resets them',()=>{
  const attempts=Object.freeze([row('a',['q1','q2'],90),row('b',[],20),row('a',undefined,1),row('a',undefined,1)]);
  const before=structuredClone(attempts);
  assert.deepEqual(notebookCoverage('a',attempts),{count:3,latestDetailed:1,recordedWrong:2,laterWithoutDetail:2,text:'Lần 1/3: đã ghi 2 câu sai. Có 2 bản ghi mới hơn không có chi tiết lỗi sai.'});
  assert.equal(notebookCoverage('b',attempts).recordedWrong,0);
  assert.deepEqual(notebookCoverage('a',[...attempts,row('a',[],0)]),{count:4,latestDetailed:4,recordedWrong:0,laterWithoutDetail:0,text:'Lần 4/4: đã ghi 0 câu sai.'});
  assert.deepEqual(attempts,before);
});

test('4096 mixed lesson projections preserve order, isolate details and never expose question IDs',()=>{
  const options=[row('a',undefined,9),row('a',[],1),row('a',['private-question-id'],0),row('b',undefined,4)];
  let cases=0;
  for(let mask=0;mask<4**5;mask++){
    const attempts=Object.freeze(Array.from({length:5},(_,i)=>options[(mask>>>(i*2))&3]));
    const before=structuredClone(attempts);
    for(const id of ['a','b','c','missing']){
      const own=attempts.filter(a=>a.lessonId===id);
      const index=own.findLastIndex(a=>a.mistakes!==undefined);
      const actual=notebookCoverage(id,attempts);
      assert.equal(actual.count,own.length);
      assert.equal(actual.latestDetailed,index+1);
      assert.equal(actual.recordedWrong,index<0?null:own[index].mistakes.length);
      assert.equal(actual.laterWithoutDetail,own.length-index-1);
      assert.ok(!JSON.stringify(actual).includes('private-question-id'));
      assert.deepEqual(attempts,before);cases++;
    }
  }
  assert.equal(cases,4096);
});
