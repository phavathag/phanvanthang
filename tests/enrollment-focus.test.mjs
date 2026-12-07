import test from 'node:test';
import assert from 'node:assert/strict';
import {focusEnrolledWord} from '../architecture-preview/src/enrollment-focus.ts';

function fixture({active='origin',disabled=false,contained=true,targetContained=true,eligible=true,missing=false,tabIndex=-1,focusWorks=true}={}){
  const calls=[],body={},elsewhere={},doc={body,activeElement:null};
  const target={tabIndex,focus(options){calls.push(['focus',options]);if(focusWorks)doc.activeElement=target},scrollIntoView(options){calls.push(['scroll',options])}};
  const article={querySelector(selector){calls.push(['query',selector]);return missing?null:target}};
  const origin={disabled,matches(selector){calls.push(['matches',selector]);return eligible},closest(selector){calls.push(['closest',selector]);return article}};
  const root={ownerDocument:doc,contains(node){return node===origin?contained:node===target&&targetContained}};
  doc.activeElement=active==='origin'?origin:active==='body'?body:elsewhere;
  return {root,origin,target,doc,calls};
}
test('focused enrollment returns to the same word and scrolls only as needed',()=>{
  for(const options of [{},{active:'body',disabled:true}]){
    const {root,origin,target,doc,calls}=fixture(options);
    assert.equal(focusEnrolledWord(root,origin,true),true);
    assert.equal(doc.activeElement,target);
    assert.deepEqual(calls,[['matches','button[data-word-enrollment]'],['closest','article.study-word'],['query','strong[data-enrollment-focus]'],['focus',{preventScroll:true}],['scroll',{block:'nearest'}]]);
  }
});
test('unfocused activation, other controls and unrelated body focus never steal focus',()=>{
  const f=fixture();assert.equal(focusEnrolledWord(f.root,f.origin,false),false);assert.deepEqual(f.calls,[]);
  for(const options of [{active:'elsewhere'},{active:'elsewhere',disabled:true},{active:'body',disabled:false}]){
    const {root,origin,doc,calls}=fixture(options),before=doc.activeElement;
    assert.equal(focusEnrolledWord(root,origin,true),false);assert.equal(doc.activeElement,before);
    assert.ok(!calls.some(([name])=>name==='focus'||name==='scroll'));
  }
});
test('reject missing, external or ineligible origin or target',()=>{
  const f=fixture();assert.equal(focusEnrolledWord(null,f.origin,true),false);
  for(const options of [{contained:false},{eligible:false},{missing:true},{targetContained:false},{tabIndex:0}]){
    const {root,origin,calls}=fixture(options);
    assert.equal(focusEnrolledWord(root,origin,true),false);assert.ok(!calls.some(([name])=>name==='focus'||name==='scroll'));
  }
});
test('a target that refuses focus is never scrolled',()=>{
  const {root,origin,calls}=fixture({focusWorks:false});
  assert.equal(focusEnrolledWord(root,origin,true),false);
  assert.ok(calls.some(([name])=>name==='focus'));assert.ok(!calls.some(([name])=>name==='scroll'));
});
