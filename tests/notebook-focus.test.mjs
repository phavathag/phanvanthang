import test from 'node:test';
import assert from 'node:assert/strict';
import {notebookFocus,captureNotebookMoveFocus,restoreNotebookMoveFocus} from '../architecture-preview/src/notebook-focus.ts';

const items=Object.freeze(Array.from({length:8},(_,i)=>Object.freeze({lessonId:'l'+Math.floor(i/3),question:{id:'q'+i}})));

test('empty and singleton cursors have no navigation',()=>{
  assert.deepEqual(notebookFocus([],17),{index:0,total:0,item:undefined,canPrevious:false,canNext:false});
  assert.deepEqual(notebookFocus(items.slice(0,1),17),{index:0,total:1,item:items[0],canPrevious:false,canNext:false});
});

test('valid cursors retain source order and identity without mutating items',()=>{
  const before=structuredClone(items);
  for(let i=0;i<items.length;i++){
    const result=notebookFocus(items,i);
    assert.deepEqual(result,{index:i,total:items.length,item:items[i],canPrevious:i>0,canNext:i<items.length-1});
    assert.equal(result.item,items[i]);
  }
  assert.deepEqual(items,before);
});

test('invalid cursors reset and stale large cursors clamp to the last item',()=>{
  for(const index of [-1,-0.5,0.5,NaN,Infinity,-Infinity,Number.MAX_SAFE_INTEGER+1]){
    assert.deepEqual(notebookFocus(items,index),notebookFocus(items,0));
  }
  for(const index of [8,99,Number.MAX_SAFE_INTEGER]){
    assert.deepEqual(notebookFocus(items,index),notebookFocus(items,7));
  }
});

test('bounded navigation for every small list size and stale cursor',()=>{
  let cases=0;
  for(let size=0;size<=50;size++){
    const list=Object.freeze(Array.from({length:size},(_,i)=>i));
    for(let index=-2;index<=size+2;index++){
      const row=notebookFocus(list,index);
      const expected=Math.min(Math.max(index,0),Math.max(size-1,0));
      assert.equal(row.index,expected);
      assert.equal(row.total,size);
      assert.equal(row.item,list[expected]);
      assert.equal(row.canPrevious,expected>0);
      assert.equal(row.canNext,expected+1<size);
      cases++;
    }
  }
  assert.equal(cases,1530);
});

function focusFixture(){
  const calls=[],doc={activeElement:null,body:{}};
  const origin={ownerDocument:doc,isConnected:true,disabled:false,matches(s){return s===':disabled'&&this.disabled}};
  const choice={ownerDocument:doc,isConnected:true,disabled:false,matches(s){return s===':disabled'&&this.disabled}};
  const card={ownerDocument:doc,isConnected:true,contains:n=>n===choice};
  const other={ownerDocument:doc,isConnected:true,matches:()=>false};
  const status={ownerDocument:doc,isConnected:true,tabIndex:-1,matches:s=>s==='[role="status"]',focus(o){calls.push(['focus',o]);doc.activeElement=status},scrollIntoView(o){calls.push(['scroll',o])}};
  return {calls,doc,origin,choice,card,other,status};
}

test('capture preserves unrelated focus and includes only the moving button or outgoing card',()=>{
  const {doc,origin,choice,card,other,calls}=focusFixture();
  for(const [active,expected] of [[origin,origin],[choice,choice],[other,null],[doc.body,null],[null,null]]){
    doc.activeElement=active;
    assert.equal(captureNotebookMoveFocus(origin,card),expected);
    assert.equal(doc.activeElement,active);
  }
  doc.activeElement=choice;
  assert.equal(captureNotebookMoveFocus(origin,null),null);
  card.isConnected=false;
  assert.equal(captureNotebookMoveFocus(origin,card),null);
  card.isConnected=true;card.ownerDocument={};
  assert.equal(captureNotebookMoveFocus(origin,card),null);
  doc.activeElement=origin;origin.disabled=true;
  assert.equal(captureNotebookMoveFocus(origin,card),null);
  origin.disabled=false;origin.isConnected=false;
  assert.equal(captureNotebookMoveFocus(origin,card),null);
  origin.isConnected=true;origin.matches=s=>s===':disabled';
  assert.equal(captureNotebookMoveFocus(origin,card),null);
  assert.deepEqual(calls,[]);
});

test('a still-focused navigation button transfers focus to the committed status',()=>{
  const {doc,origin,card,status,calls}=focusFixture();
  doc.activeElement=origin;
  const previous=captureNotebookMoveFocus(origin,card);
  assert.equal(restoreNotebookMoveFocus(status,previous),true);
  assert.equal(doc.activeElement,status);
  assert.deepEqual(calls,[['focus',{preventScroll:true}],['scroll',{block:'nearest'}]]);
  assert.equal(restoreNotebookMoveFocus(status,previous),false);
  assert.equal(calls.length,2);
});

test('body fallback recovers only a removed card control or disabled navigation control',()=>{
  for(const kind of ['removed','disabled','still-enabled']){
    const {doc,origin,choice,card,status,calls}=focusFixture();
    doc.activeElement=kind==='removed'?choice:origin;
    const previous=captureNotebookMoveFocus(origin,card);
    if(kind==='removed')choice.isConnected=false;
    if(kind==='disabled')origin.disabled=true;
    doc.activeElement=doc.body;
    const recover=kind!=='still-enabled';
    assert.equal(restoreNotebookMoveFocus(status,previous),recover);
    assert.equal(doc.activeElement,recover?status:doc.body);
    assert.equal(calls.length,recover?2:0);
  }
});

test('a later focus change cancels the recovery even if the old control disappears',()=>{
  for(const kind of ['button','card']){
    const {doc,origin,choice,card,other,status,calls}=focusFixture();
    doc.activeElement=kind==='button'?origin:choice;
    const previous=captureNotebookMoveFocus(origin,card);
    previous.isConnected=false;
    doc.activeElement=other;
    assert.equal(restoreNotebookMoveFocus(status,previous),false);
    assert.equal(doc.activeElement,other);
    assert.deepEqual(calls,[]);
  }
});

test('missing, invalid or unfocusable status targets cannot steal focus or scroll',()=>{
  for(const kind of ['missing','previous','detached','foreign','tabindex','role','failed']){
    const {doc,origin,status,calls}=focusFixture();
    doc.activeElement=origin;
    if(kind==='detached')status.isConnected=false;
    if(kind==='foreign')status.ownerDocument={};
    if(kind==='tabindex')status.tabIndex=0;
    if(kind==='role')status.matches=()=>false;
    if(kind==='failed')status.focus=o=>calls.push(['focus',o]);
    assert.equal(restoreNotebookMoveFocus(kind==='missing'?null:status,kind==='previous'?null:origin),false);
    assert.equal(doc.activeElement,origin);
    assert.deepEqual(calls,kind==='failed'?[['focus',{preventScroll:true}]]:[]);
  }
});
