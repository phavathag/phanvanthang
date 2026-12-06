import test from 'node:test';
import assert from 'node:assert/strict';
import {clearAssessmentChoice} from '../architecture-preview/src/assessment-draft.ts';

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
