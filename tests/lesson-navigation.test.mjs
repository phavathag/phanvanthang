import test from 'node:test';
import assert from 'node:assert/strict';
import {focusLessonHeading,focusRequestedLesson,focusStudyStatus,studyStatusTarget,focusHistoryBoundary} from '../architecture-preview/src/lesson-navigation.ts';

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

function historyFixture({focused=true,disabled=false,connected=true,statusConnected=true,sameDocument=true,tabIndex=-1,focusWorks=true}={}){
  const calls=[],doc={activeElement:null};
  const origin={ownerDocument:doc,disabled,isConnected:connected};
  const status={ownerDocument:sameDocument?doc:{},tabIndex,isConnected:statusConnected,
    focus(options){calls.push(['focus',options]);if(focusWorks)doc.activeElement=status},
    scrollIntoView(options){calls.push(['scroll',options])}};
  doc.activeElement=focused?origin:{};
  return {origin,status,doc,calls};
}
test('history navigation moves focus only when the focused control reaches a page edge',()=>{
  let cases=0;
  for(let count=0;count<=32;count++)for(let page=-1;page<=count;page++)for(const step of [-1,1]){
    const {origin,status,doc,calls}=historyFixture();
    const next=page+step,valid=page>=0&&page<count&&next>=0&&next<count;
    const expected=valid&&(step===-1?next===0:next===count-1);
    assert.equal(focusHistoryBoundary(status,origin,page,count,step),expected);
    assert.equal(doc.activeElement,expected?status:origin);
    assert.deepEqual(calls,expected?[['focus',{preventScroll:true}],['scroll',{block:'nearest'}]]:[]);
    cases++;
  }
  assert.equal(cases,1188);
});
test('history boundary focus rejects invalid coordinates and unrelated or unavailable controls',()=>{
  for(const [page,count,step] of [[NaN,3,1],[1,Infinity,1],[1.5,3,1],[1,3,0],[1,3,2]]){
    const {origin,status,calls}=historyFixture();
    assert.equal(focusHistoryBoundary(status,origin,page,count,step),false);
    assert.deepEqual(calls,[]);
  }
  for(const options of [{focused:false},{disabled:true},{connected:false},{statusConnected:false},{sameDocument:false},{tabIndex:0}]){
    const {origin,status,doc,calls}=historyFixture(options),before=doc.activeElement;
    assert.equal(focusHistoryBoundary(status,origin,1,2,-1),false);
    assert.equal(doc.activeElement,before);assert.deepEqual(calls,[]);
  }
  const {origin,calls}=historyFixture();
  assert.equal(focusHistoryBoundary(null,origin,0,2,1),false);assert.deepEqual(calls,[]);
});
test('history boundary focus never scrolls if the status refuses focus',()=>{
  const {origin,status,doc,calls}=historyFixture({focusWorks:false});
  assert.equal(focusHistoryBoundary(status,origin,0,2,1),false);
  assert.equal(doc.activeElement,origin);
  assert.deepEqual(calls,[['focus',{preventScroll:true}]]);
});
