import test from 'node:test';
import assert from 'node:assert/strict';
import {nextLessonAfterAssessment} from '../architecture-preview/src/next-lesson.ts';

const lessons=Object.freeze(Array.from({length:6},(_,i)=>Object.freeze({id:'lesson-'+i,title:'Lesson '+i})));
const ids=lessons.map(l=>l.id);
const selected=mask=>ids.filter((_,i)=>mask&(1<<i));

test('next lesson requires current recorded completion, displayed result and actual unlock',()=>{
  let cases=0;
  for(let done=0;done<64;done++)for(let allowed=0;allowed<64;allowed++){
    const completed=Object.freeze(selected(done));
    for(let index=0;index<6;index++)for(const hasResult of [false,true]){
      const calls=[];
      const next=nextLessonAfterAssessment(lessons,ids[index],completed,hasResult,id=>{
        calls.push(id);return Boolean(allowed&(1<<ids.indexOf(id)));
      });
      const eligible=hasResult&&Boolean(done&(1<<index))&&index<5;
      assert.equal(next,eligible&&Boolean(allowed&(1<<(index+1)))?lessons[index+1]:null);
      assert.deepEqual(calls,eligible?[ids[index+1]]:[]);
      cases++;
    }
    assert.deepEqual(completed,selected(done));
  }
  assert.equal(cases,49152);
});

test('unknown, empty, and final lesson never wrap or consult unlock',()=>{
  const unexpected=()=>{throw Error('unlock should not be consulted')};
  assert.equal(nextLessonAfterAssessment([],ids[0],ids,true,unexpected),null);
  assert.equal(nextLessonAfterAssessment(lessons,'missing',['missing'],true,unexpected),null);
  assert.equal(nextLessonAfterAssessment(lessons,ids[5],ids,true,unexpected),null);
});

test('a locked immediate successor cannot be bypassed for another unlocked lesson',()=>{
  const calls=[];
  assert.equal(nextLessonAfterAssessment(lessons,ids[0],[ids[0]],true,id=>{
    calls.push(id);return id===ids[2];
  }),null);
  assert.deepEqual(calls,[ids[1]]);
});

test('a previous recorded completion is not removed by the presentation helper',()=>{
  const completed=Object.freeze([ids[0],ids[1]]);
  assert.equal(nextLessonAfterAssessment(lessons,ids[0],completed,true,()=>true),lessons[1]);
  assert.equal(nextLessonAfterAssessment(lessons,ids[0],completed,false,()=>true),null);
  assert.deepEqual(completed,[ids[0],ids[1]]);
});
