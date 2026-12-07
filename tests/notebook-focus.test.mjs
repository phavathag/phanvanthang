import test from 'node:test';
import assert from 'node:assert/strict';
import {notebookFocus} from '../architecture-preview/src/notebook-focus.ts';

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
