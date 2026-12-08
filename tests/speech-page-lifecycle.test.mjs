import test from 'node:test';
import assert from 'node:assert/strict';
import {bindSpeechPageLifecycle} from '../architecture-preview/src/speech-page-lifecycle.ts';

function fixture(){
  const page=new EventTarget(),doc=new EventTarget();
  doc.visibilityState='visible';page.document=doc;
  let hides=0;
  const cleanup=bindSpeechPageLifecycle(page,()=>hides++);
  const visibility=state=>{doc.visibilityState=state;doc.dispatchEvent(new Event('visibilitychange'))};
  const leave=()=>page.dispatchEvent(new Event('pagehide'));
  return {page,doc,cleanup,visibility,leave,count:()=>hides};
}

test('only hidden visibility changes invoke exit; returning does not resume',()=>{
  const f=fixture();f.visibility('visible');assert.equal(f.count(),0);
  f.visibility('hidden');assert.equal(f.count(),1);
  f.visibility('visible');assert.equal(f.count(),1);
  f.visibility('hidden');assert.equal(f.count(),2);
  f.cleanup();
});
test('pagehide still invokes exit regardless of visibility state',()=>{
  const f=fixture();f.leave();assert.equal(f.count(),1);
  f.visibility('hidden');f.leave();assert.equal(f.count(),3);
  f.cleanup();
});
test('cleanup removes both listeners, is repeatable, and does not invoke exit',()=>{
  const f=fixture();f.cleanup();f.cleanup();f.visibility('hidden');f.leave();
  assert.equal(f.count(),0);
});
test('cleanup for one owner does not affect another owner',()=>{
  const f=fixture();let other=0;
  const cleanup=bindSpeechPageLifecycle(f.page,()=>other++);
  f.visibility('hidden');assert.equal(f.count(),1);assert.equal(other,1);
  f.cleanup();f.leave();assert.equal(f.count(),1);assert.equal(other,2);
  cleanup();f.visibility('visible');f.visibility('hidden');f.leave();assert.equal(other,2);
});
