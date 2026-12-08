import test from 'node:test';
import assert from 'node:assert/strict';
import {createAssessmentSubmission} from '../architecture-preview/src/assessment-submission.ts';

test('one successful synchronous write per explicit attempt',()=>{
  const gate=createAssessmentSubmission();let writes=0;
  assert.equal(gate.canEdit(),true);
  assert.equal(gate.reset(),false);
  assert.deepEqual(gate.run(()=>++writes),{ok:true,result:1});
  assert.equal(gate.canEdit(),false);
  assert.deepEqual(gate.run(()=>++writes),{ok:false});
  assert.equal(writes,1);
  assert.equal(gate.reset(),true);
  assert.equal(gate.reset(),false);
  assert.deepEqual(gate.run(()=>++writes),{ok:true,result:2});
});
test('reentrant submit and reset cannot run during a write',()=>{
  const gate=createAssessmentSubmission();let writes=0;
  assert.deepEqual(gate.run(()=>{
    assert.equal(gate.canEdit(),false);
    assert.equal(gate.reset(),false);
    assert.deepEqual(gate.run(()=>++writes),{ok:false});
    return ++writes;
  }),{ok:true,result:1});
  assert.equal(writes,1);
});
test('failed write allows correction and retry without marking recorded',()=>{
  const gate=createAssessmentSubmission(),failure=Error('CAS conflict');
  assert.throws(()=>gate.run(()=>{throw failure}),e=>e===failure);
  assert.equal(gate.canEdit(),true);
  assert.equal(gate.reset(),false);
  assert.deepEqual(gate.run(()=>42),{ok:true,result:42});
  assert.equal(gate.canEdit(),false);
});
test('a new lesson or explicit remount has an independent gate',()=>{
  const first=createAssessmentSubmission(),second=createAssessmentSubmission();
  first.run(()=>1);
  assert.equal(second.canEdit(),true);
  assert.deepEqual(second.run(()=>2),{ok:true,result:2});
  assert.equal(first.reset(),true);
  assert.equal(second.canEdit(),false);
});
