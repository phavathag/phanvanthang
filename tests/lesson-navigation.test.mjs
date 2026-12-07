import test from 'node:test';
import assert from 'node:assert/strict';
import {focusLessonHeading,focusRequestedLesson,focusStudyStatus,studyStatusTarget} from '../architecture-preview/src/lesson-navigation.ts';

function fixture({contained=true,heading=true,tabIndex=-1,focusWorks=true,expectedId=':r1:-practice'}={}){
  const calls=[],document={activeElement:null,getElementById(id){calls.push(['lookup',id]);return id===expectedId?target:null}};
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
test('study status target follows checkpoint availability and uses fixed heading IDs',()=>{
  for(const [available,kind,expectedId] of [[true,'save','study-save-heading'],[false,'backup','study-backup-heading']]){
    const {root,document,target,calls}=fixture({expectedId});
    assert.equal(studyStatusTarget(available),kind);
    assert.equal(focusStudyStatus(root,kind),true);
    assert.equal(document.activeElement,target);
    assert.deepEqual(calls[0],['lookup',expectedId]);
  }
});
test('study status rejects arbitrary route state and missing headings',()=>{
  const {root,calls}=fixture();
  for(const value of [undefined,null,'study-save-heading','main',{},42])assert.equal(focusStudyStatus(root,value),false);
  assert.deepEqual(calls,[]);
  assert.equal(focusStudyStatus(root,'save'),false);
  assert.deepEqual(calls,[['lookup','study-save-heading']]);
});

test('explicit lesson request waits for active content and is consumed once',()=>{
  const {root,calls,document,target}=fixture();const id=':r1:-practice';
  let handled=0;
  handled=focusRequestedLesson(root,id,true,0,handled);
  handled=focusRequestedLesson(root,id,false,1,handled);
  assert.equal(handled,0);assert.deepEqual(calls,[]);
  handled=focusRequestedLesson(root,id,true,1,handled);
  assert.equal(handled,1);assert.equal(document.activeElement,target);
  const first=structuredClone(calls);
  for(const active of [true,false,true]){
    handled=focusRequestedLesson(root,id,active,1,handled);
    assert.equal(handled,1);
  }
  assert.deepEqual(calls,first);
  handled=focusRequestedLesson(root,id,true,2,handled);
  assert.equal(handled,2);assert.deepEqual(calls,[...first,...first]);
});
test('an unsuccessful explicit request never refocuses on a later tab resume',()=>{
  for(const options of [{contained:false},{heading:false},{tabIndex:0},{focusWorks:false}]){
    const {root,calls}=fixture(options);const id=':r1:-practice';
    const handled=focusRequestedLesson(root,id,true,3,2),before=structuredClone(calls);
    assert.equal(handled,3);assert.ok(!calls.some(([kind])=>kind==='scroll'));
    assert.equal(focusRequestedLesson(root,id,false,3,handled),3);
    assert.equal(focusRequestedLesson(root,id,true,3,handled),3);
    assert.equal(focusRequestedLesson(root,id,true,2,handled),3);
    assert.deepEqual(calls,before);
  }
  assert.equal(focusRequestedLesson(null,'missing',true,1,0),1);
});
