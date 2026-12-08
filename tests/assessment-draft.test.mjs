import test from 'node:test';
import assert from 'node:assert/strict';
import {clearAssessmentChoice,assessmentDraftNavigation,focusAssessmentQuestion} from '../architecture-preview/src/assessment-draft.ts';

test('clear removes a canonical zero choice, preserving other choices and the original draft',()=>{
  const draft=Object.freeze({'q-one':0,'q-two':2,'q-three':1});
  const next=clearAssessmentChoice(draft,'q-one');
  assert.notEqual(next,draft);
  assert.deepEqual(next,{'q-two':2,'q-three':1});
  assert.equal(Object.hasOwn(next,'q-one'),false);
  assert.deepEqual(draft,{'q-one':0,'q-two':2,'q-three':1});
  assert.equal(clearAssessmentChoice(next,'q-one'),next);
});

test('unknown, inherited and already absent choices are no-ops',()=>{
  const draft=Object.freeze({'q-one':1});
  for(const id of ['q-missing','constructor','toString','__proto__',''])assert.equal(clearAssessmentChoice(draft,id),draft);
  const inherited=Object.create({'q-inherited':2});
  assert.equal(clearAssessmentChoice(inherited,'q-inherited'),inherited);
  const empty=Object.freeze({});
  assert.equal(clearAssessmentChoice(empty,'q-one'),empty);
});

test('clearing the final choice leaves an empty draft and permits a new choice',()=>{
  const draft=Object.freeze({'q-one':3});
  const empty=clearAssessmentChoice(draft,'q-one');
  assert.deepEqual(empty,{});
  const reselected={...empty,'q-one':0};
  assert.deepEqual(reselected,{'q-one':0});
  assert.deepEqual(clearAssessmentChoice(reselected,'q-one'),{});
  assert.deepEqual(draft,{'q-one':3});
});

import {readFileSync} from 'node:fs';
import {optionOrder,canonicalIndex} from '../architecture-preview/src/assessment-order.ts';
import {createAssessmentSubmission} from '../architecture-preview/src/assessment-submission.ts';

// Clear a displayed answer near the pass boundary, then reselect every displayed
// option. This exercises the composition of helpers, not the React or DB layers.
function exerciseClear(lesson,seeds,grade){
  let clears=0,paths=0,passed=0,failed=0;
  const qs=lesson.questions;
  assert.ok(lesson.passCount>=1&&lesson.passCount<=qs.length);
  const snapshot=JSON.stringify(lesson);
  for(const seed of seeds){
    const orders=qs.map(q=>Object.freeze(optionOrder(lesson.id,q.id,q.options.length,seed)));
    for(const [i,q] of qs.entries()){
      const order=orders[i];
      // Exactly passCount-1 other questions correct; the target decides the result.
      let remaining=lesson.passCount-1;
      const baseline=qs.map((other,j)=>j===i?other.answer:remaining-->0?other.answer:(other.answer+1)%other.options.length);
      const otherMistakes=qs.filter((other,j)=>j!==i&&baseline[j]!==other.answer).map(other=>other.id);
      for(const initial of order.keys()){
        const selected=Object.freeze(Object.fromEntries(qs.map((other,j)=>[other.id,j===i?canonicalIndex(order,initial):canonicalIndex(orders[j],orders[j].indexOf(baseline[j]))])));
        const cleared=Object.freeze(clearAssessmentChoice(selected,q.id));
        assert.notEqual(cleared,selected);
        assert.equal(Object.hasOwn(cleared,q.id),false);
        assert.equal(Object.keys(cleared).length,qs.length-1);
        for(const [j,other] of qs.entries())if(j!==i)assert.equal(cleared[other.id],baseline[j]);
        assert.equal(selected[q.id],order[initial]);
        assert.equal(clearAssessmentChoice(cleared,q.id),cleared);
        assert.deepEqual(optionOrder(lesson.id,q.id,q.options.length,seed),order);
        for(const replacement of order.keys()){
          const gate=createAssessmentSubmission();
          const canonical=canonicalIndex(order,replacement);
          const expected=baseline.map((answer,j)=>j===i?order[replacement]:answer);
          const correct=order[replacement]===q.answer;
          const expectedGrade={score:lesson.passCount-1+Number(correct),total:qs.length,passed:correct,mistakes:qs.filter(other=>other.id===q.id?!correct:otherMistakes.includes(other.id)).map(other=>other.id)};
          let writes=0;
          // The gate does not itself validate completeness: grading must reject.
          assert.throws(()=>gate.run(()=>{const result=grade(lesson,qs.map(other=>cleared[other.id]));writes++;return result;}));
          assert.equal(writes,0);
          assert.equal(gate.canEdit(),true);
          assert.equal(gate.reset(),false);
          const reselected=Object.freeze({...cleared,[q.id]:canonical});
          const answers=qs.map(other=>reselected[other.id]);
          assert.deepEqual(answers,expected);
          assert.deepEqual(grade(lesson,expected),expectedGrade);
          assert.deepEqual(gate.run(()=>{
            assert.equal(gate.canEdit(),false);
            const result=grade(lesson,answers);writes++;return result;
          }),{ok:true,result:expectedGrade});
          assert.equal(gate.canEdit(),false);
          assert.deepEqual(gate.run(()=>++writes),{ok:false});
          assert.equal(writes,1);
          assert.equal(gate.reset(),true);
          assert.equal(gate.canEdit(),true);
          assert.equal(Object.hasOwn(cleared,q.id),false);
          paths++;if(correct)passed++;else failed++;
        }
        clears++;
      }
    }
  }
  assert.equal(JSON.stringify(lesson),snapshot);
  assert.equal(paths,passed+failed);
  assert.equal(clears,seeds.length*qs.reduce((n,q)=>n+q.options.length,0));
  assert.equal(paths,seeds.length*qs.reduce((n,q)=>n+q.options.length**2,0));
  assert.equal(passed,clears);
  return {clears,paths,passed,failed};
}

const seeds=[...Array.from({length:128},(_,i)=>i),65535,4294967295];

test('synthetic mixed option counts: shuffled assessment clear/reselect and submission boundary',()=>{
  const lesson={id:'synthetic-lesson',passCount:2,questions:[2,3,5].map((count,i)=>({id:`q-${i}`,options:Array.from({length:count},(_,j)=>String(j)),answer:i}))};
  // Explicit synthetic grader; this is not the application grader.
  function syntheticGrade(l,answers){
    assert.equal(answers.length,l.questions.length);
    for(const [i,a] of answers.entries())assert.ok(Number.isInteger(a)&&a>=0&&a<l.questions[i].options.length);
    const mistakes=l.questions.filter((q,i)=>q.answer!==answers[i]).map(q=>q.id);
    const score=answers.length-mistakes.length;
    return {score,total:answers.length,passed:score>=l.passCount,mistakes};
  }
  const result=exerciseClear(lesson,seeds,syntheticGrade);
  assert.deepEqual(result,{clears:1300,paths:4940,passed:1300,failed:3640});
  console.log('Synthetic assessment paths:',JSON.stringify(result));
});

test('real Foundation catalog: shuffled assessment clear/reselect preserves grade and mistake IDs',async()=>{
  const {readCatalog,gradeLesson}=await import('../src/core/learning.ts');
  const catalog=readCatalog(JSON.parse(readFileSync(new URL('../content/foundation.json',import.meta.url),'utf8')));
  const total={clears:0,paths:0,passed:0,failed:0};
  assert.ok(catalog.lessons.length>0);
  for(const lesson of catalog.lessons){
    const result=exerciseClear(lesson,seeds,gradeLesson);
    for(const key of Object.keys(total))total[key]+=result[key];
  }
  assert.ok(total.paths>0&&total.passed>0&&total.failed>0);
  console.log('Real Foundation assessment paths:',JSON.stringify(total));
});

test('assessment navigation covers every partial draft without changing its choices',()=>{
  let cases=0;
  for(let size=0;size<=12;size++){
    const qs=Object.freeze(Array.from({length:size},(_,i)=>Object.freeze({id:'q-'+i})));
    for(let mask=0;mask<(1<<size);mask++){
      const choices=Object.freeze(Object.fromEntries(qs.flatMap((q,i)=>mask&(1<<i)?[[q.id,i%3]]:[])));
      const before=JSON.stringify(choices);
      const expected=qs.filter(q=>choices[q.id]!==undefined).length;
      assert.deepEqual(assessmentDraftNavigation(qs,choices),{answered:expected,next:qs.findIndex(q=>choices[q.id]===undefined),remaining:size-expected,last:size-1});
      assert.equal(JSON.stringify(choices),before);cases++;
    }
  }
  assert.equal(cases,8191);
});
test('assessment navigation does not count off-roster choices and handles clearing or canonical zero',()=>{
  const qs=[{id:'q-a'},{id:'q-b'}],draft=Object.freeze({'q-a':0,'other':2});
  assert.deepEqual(assessmentDraftNavigation(qs,draft),{answered:1,next:1,remaining:1,last:1});
  assert.deepEqual(assessmentDraftNavigation(qs,clearAssessmentChoice(draft,'q-a')),{answered:0,next:0,remaining:2,last:1});
});
test('assessment focus stays within target field and prefers a checked radio only when requested',()=>{
  const doc={activeElement:null};let calls=0;
  const first={ownerDocument:doc,focus(){doc.activeElement=this;calls++;}};
  const checked={ownerDocument:doc,focus(){doc.activeElement=this;calls++;}};
  const selectors=[];
  const field={disabled:false,querySelector(s){selectors.push(s);return s.includes(':checked')?checked:first;}};
  assert.equal(focusAssessmentQuestion([null,field],1),true);
  assert.equal(doc.activeElement,first);
  assert.equal(focusAssessmentQuestion([null,field],1,true),true);
  assert.equal(doc.activeElement,checked);
  assert.equal(calls,2);
  assert.deepEqual(selectors,['input[type="radio"]:not(:disabled)','input[type="radio"]:checked:not(:disabled)']);
});
test('assessment focus falls back to first enabled radio and rejects absent or disabled fields',()=>{
  const doc={activeElement:null};let calls=0;
  const first={ownerDocument:doc,focus(){doc.activeElement=this;calls++;}};
  const field={disabled:false,querySelector(s){return s.includes(':checked')?null:first;}};
  assert.equal(focusAssessmentQuestion([field],0,true),true);
  const disabled={disabled:true,querySelector(){throw Error('disabled field queried');}};
  for(const index of [-1,1,0.5,NaN,Infinity])assert.equal(focusAssessmentQuestion([field],index),false);
  assert.equal(focusAssessmentQuestion([null],0),false);
  assert.equal(focusAssessmentQuestion([disabled],0),false);
  assert.equal(focusAssessmentQuestion([{disabled:false,querySelector:()=>null}],0,true),false);
  assert.equal(calls,1);
  const noFocus={ownerDocument:doc,focus(){}};
  assert.equal(focusAssessmentQuestion([{disabled:false,querySelector:()=>noFocus}],0),false);
  assert.equal(doc.activeElement,first);
});
