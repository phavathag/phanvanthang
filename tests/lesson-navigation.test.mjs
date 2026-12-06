import test from 'node:test';
import assert from 'node:assert/strict';
import {focusLessonHeading} from '../architecture-preview/src/lesson-navigation.ts';

function fixture({contained=true,heading=true,tabIndex=-1,focusWorks=true}={}){
  const calls=[],document={activeElement:null,getElementById(id){calls.push(['lookup',id]);return id===':r1:-practice'?target:null}};
  const target={tabIndex,matches(selector){calls.push(['matches',selector]);return heading},focus(options){calls.push(['focus',options]);if(focusWorks)document.activeElement=target},scrollIntoView(options){calls.push(['scroll',options])}};
  const root={ownerDocument:document,contains(node){return contained&&node===target}};
  return {root,document,target,calls};
}
test('lesson jump resolves literal React id, focuses then scrolls',()=>{
  const {root,document,target,calls}=fixture();
  assert.equal(focusLessonHeading(root,':r1:-practice'),true);
  assert.equal(document.activeElement,target);
  assert.deepEqual(calls,[['lookup',':r1:-practice'],['matches','h2,h3'],['focus',{preventScroll:true}],['scroll',{block:'start'}]]);
});
test('missing, outside, non-heading and non-programmatic targets are rejected',()=>{
  assert.equal(focusLessonHeading(null,'missing'),false);
  const missing=fixture();assert.equal(focusLessonHeading(missing.root,'missing'),false);
  assert.deepEqual(missing.calls,[['lookup','missing']]);
  for(const options of [{contained:false},{heading:false},{tabIndex:0}]){
    const {root,calls}=fixture(options);assert.equal(focusLessonHeading(root,':r1:-practice'),false);
    assert.ok(!calls.some(([kind])=>kind==='focus'||kind==='scroll'));
  }
});
test('failed focus does not scroll to an unfocused section',()=>{
  const {root,calls}=fixture({focusWorks:false});
  assert.equal(focusLessonHeading(root,':r1:-practice'),false);
  assert.ok(calls.some(([kind])=>kind==='focus'));
  assert.ok(!calls.some(([kind])=>kind==='scroll'));
});
