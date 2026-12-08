import test from 'node:test';
import assert from 'node:assert/strict';
import {assessmentHistory,assessmentHistoryPage} from '../architecture-preview/src/assessment-history.ts';

const legacy=' · Bản ghi không có chi tiết lỗi sai';
const detailed=n=>` · Đã ghi ${n} câu sai`;
const attempt=(score,mistakes,lessonId='a')=>Object.freeze({lessonId,score,total:6,
  ...(mistakes===undefined?{}:{mistakes:Object.freeze(mistakes)})});

test('explicit recorded zero, nonzero and unknown detail are not conflated',()=>{
  const rows=Object.freeze([attempt(6),attempt(6,[]),attempt(0),attempt(0,['q1','q2','q3','q4','q5','q6'])]);
  const before=structuredClone(rows);
  assert.deepEqual(assessmentHistoryPage('a',rows).recent.map(r=>r.text),[
    'Lần 4: 0/6 câu'+detailed(6),'Lần 3: 0/6 câu'+legacy,'Lần 2: 6/6 câu'+detailed(0)]);
  assert.deepEqual(assessmentHistoryPage('a',rows,1).recent.map(r=>r.text),['Lần 1: 6/6 câu'+legacy]);
  assert.deepEqual(rows,before);
});

test('every page preserves recorded detail count, record order, isolation and immutable input',()=>{
  let cases=0;
  for(let count=0;count<=48;count++){
    const own=Array.from({length:count},(_,i)=>attempt(i%7,i%3===0?undefined:Array.from({length:6-i%7},(_,j)=>`private-id-${j}`)));
    const rows=Object.freeze(own.flatMap(a=>[attempt(0,undefined,'other'),a]));
    const before=structuredClone(rows);
    const summary=assessmentHistory('a',rows);
    for(let p=0;p<=Math.ceil(count/3)+2;p++){
      const actual=assessmentHistoryPage('a',rows,p);
      const expected=own.slice().reverse().slice(actual.page*3,actual.page*3+3);
      assert.deepEqual(actual.recent.map(r=>r.text),expected.map((a,i)=>
        `Lần ${count-actual.page*3-i}: ${a.score}/6 câu`+(a.mistakes===undefined?legacy:detailed(a.mistakes.length))));
      assert.equal(actual.text,summary.text);
      assert.ok(!JSON.stringify(actual).includes('private-id-'));
      assert.deepEqual(rows,before);cases++;
    }
  }
  assert.equal(cases,555);
});
