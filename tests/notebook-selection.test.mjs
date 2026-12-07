import test from 'node:test';
import assert from 'node:assert/strict';
import {notebookSelection} from '../architecture-preview/src/notebook-selection.ts';

const coverage=(id,count,recordedWrong,text)=>Object.freeze({lesson:Object.freeze({id}),detail:Object.freeze({count,recordedWrong,text})});
const item=(lessonId,id)=>Object.freeze({lessonId,question:Object.freeze({id})});
const rows=Object.freeze([coverage('a',3,2,'Hai câu sai đã ghi.'),coverage('b',1,1,'Một câu sai đã ghi.'),coverage('zero',1,0,'Đã ghi 0 câu sai.'),coverage('legacy',2,null,'Chưa có chi tiết lỗi sai.'),coverage('unrecorded',0,null,'Chưa có bản ghi.')]);
const items=Object.freeze([item('a','q2'),item('b','q3'),item('a','q1')]);

test('all lessons and valid filters preserve original item order without mutation',()=>{
  const before=structuredClone({rows,items});
  const all=notebookSelection(rows,items,'');
  assert.deepEqual(all,{lessonId:'',visible:[...items],countText:'Đang hiển thị 3/3 câu lỗi sai.',detailText:''});
  assert.notEqual(all.visible,items);
  const a=notebookSelection(rows,items,'a');
  assert.deepEqual(a,{lessonId:'a',visible:[items[0],items[2]],countText:'Đang hiển thị 2/3 câu lỗi sai.',detailText:'Hai câu sai đã ghi.'});
  assert.deepEqual(notebookSelection(rows,items,'b').visible,[items[1]]);
  assert.deepEqual({rows,items},before);
});

test('recorded zero and legacy unknown remain distinct when both lists are empty',()=>{
  for(const [id,detailText] of [['zero','Đã ghi 0 câu sai.'],['legacy','Chưa có chi tiết lỗi sai.']]){
    assert.deepEqual(notebookSelection(rows,items,id),{lessonId:id,visible:[],countText:'Đang hiển thị 0/3 câu lỗi sai.',detailText});
  }
});

test('stale, unrecorded and empty filters safely fall back to all lessons',()=>{
  for(const scope of ['missing','unrecorded','']){
    assert.deepEqual(notebookSelection(rows,items,scope),notebookSelection(rows,items,''));
  }
  assert.deepEqual(notebookSelection([],[],'a'),{lessonId:'',visible:[],countText:'Đang hiển thị 0/0 câu lỗi sai.',detailText:''});
});

test('exhaustive mixed lesson projections never expose items outside the selected lesson',()=>{
  const pool=[item('a','x'),item('b','y'),item('a','z')];
  let cases=0;
  for(let mask=0;mask<3**5;mask++){
    let n=mask;
    const sequence=Object.freeze(Array.from({length:5},()=>{const x=pool[n%3];n=Math.floor(n/3);return x}));
    for(const scope of ['','a','b','zero','legacy','unrecorded','missing']){
      const selected=notebookSelection(rows,sequence,scope);
      const expected=rows.some(r=>r.lesson.id===scope&&r.detail.count>0)?scope:'';
      assert.equal(selected.lessonId,expected);
      assert.deepEqual(selected.visible,expected?sequence.filter(i=>i.lessonId===expected):sequence);
      cases++;
    }
  }
  assert.equal(cases,1701);
});
