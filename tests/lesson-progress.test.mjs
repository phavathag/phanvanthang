import test from 'node:test';
import assert from 'node:assert/strict';
import {lessonProgress} from '../architecture-preview/src/lesson-progress.ts';

const lesson=Object.freeze({id:'lesson-a',words:Object.freeze(['a','b','c','d'].map(id=>Object.freeze({id})))});
const ids=lesson.words.map(w=>w.id);
const selected=mask=>ids.filter((_,i)=>mask&(1<<i));
const pop=mask=>mask.toString(2).replaceAll('0','').length;

test('all seen/card masks and recorded completion/unlock combinations count only current lesson IDs',()=>{
  let cases=0;
  for(let seenMask=0;seenMask<16;seenMask++)for(let cardMask=0;cardMask<16;cardMask++)for(const completed of [false,true])for(const unlocked of [false,true]){
    const state=Object.freeze({seen:Object.freeze([...selected(seenMask),'other']),cards:Object.freeze(Object.fromEntries([...selected(cardMask),'other'].map(id=>[id,Object.freeze({due:10})]))),completed:Object.freeze(completed?['lesson-a']:['other-lesson'])});
    const before=structuredClone(state),result=lessonProgress(lesson,state,unlocked);
    assert.equal(result.total,4);assert.equal(result.seen,pop(seenMask));assert.equal(result.scheduled,pop(seenMask&cardMask));
    const expected=!unlocked?'locked':completed?'completed':seenMask===15?'assessment':seenMask===0?'new':'learning';
    assert.equal(result.status,expected);
    assert.ok(result.text.includes(`Đã gặp ${pop(seenMask)}/4 mẫu từ · Có thẻ ôn ${pop(seenMask&cardMask)}/4.`));
    assert.deepEqual(state,before);cases++;
  }
  assert.equal(cases,1024);
});

test('a card without a seen record and inherited card properties are not counted as enrolled',()=>{
  const cards=Object.assign(Object.create({a:{due:10}}),{b:{due:10},c:{due:10}});
  const state={seen:['a','b','b'],cards,completed:[]};
  const actual=lessonProgress(lesson,state,true);
  assert.deepEqual(actual,{total:4,seen:2,scheduled:1,status:'learning',text:'Đang học · Đã gặp 2/4 mẫu từ · Có thẻ ôn 1/4.'});
  assert.deepEqual(Object.keys(cards),['b','c']);assert.deepEqual(state.seen,['a','b','b']);
});

test('all words seen does not fabricate a pass or unlock a locked lesson',()=>{
  const state={seen:ids,cards:{},completed:[]};
  assert.equal(lessonProgress(lesson,state,true).text,'Đã gặp đủ từ, chưa hoàn thành · Đã gặp 4/4 mẫu từ · Có thẻ ôn 0/4.');
  assert.equal(lessonProgress(lesson,state,false).status,'locked');
  assert.equal(lessonProgress(lesson,{...state,completed:['lesson-a']},true).text,'Hoàn thành · Đã gặp 4/4 mẫu từ · Có thẻ ôn 0/4.');
  assert.deepEqual(state.completed,[]);
});
