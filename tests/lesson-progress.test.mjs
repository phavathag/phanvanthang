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

import {readFileSync} from 'node:fs';

test('Foundation roadmap isolates all current-lesson masks and recorded completion transitions',()=>{
  const {lessons}=JSON.parse(readFileSync(new URL('../content/foundation.json',import.meta.url),'utf8'));
  assert.equal(lessons.length,6);
  const words=lessons.map(l=>l.words.map(w=>w.id));
  assert.ok(words.every(ids=>ids.length===6));
  assert.equal(new Set(words.flat()).size,36);
  const card=Object.freeze({due:10});
  const select=(items,mask)=>items.filter((_,i)=>mask&(1<<i));
  const labels={locked:'Đang khóa',completed:'Hoàn thành',assessment:'Đã gặp đủ từ, chưa hoàn thành',learning:'Đang học',new:'Chưa bắt đầu'};
  let snapshots=0,transitions=0,summaries=0;
  for(let frontier=0;frontier<lessons.length;frontier++){
    const earlier=words.slice(0,frontier).flat();
    const earlierCards=words.slice(0,frontier).flatMap(ids=>select(ids,21));
    const laterCards=words.slice(frontier+1).flatMap(ids=>select(ids,42));
    const completed=Object.freeze(lessons.slice(0,frontier).map(l=>l.id));
    for(let seenMask=0;seenMask<64;seenMask++)for(let cardMask=0;cardMask<64;cardMask++){
      const state=Object.freeze({seen:Object.freeze([...earlier,...select(words[frontier],seenMask)]),
        cards:Object.freeze(Object.fromEntries([...earlierCards,...select(words[frontier],cardMask),...laterCards].map(id=>[id,card]))),completed});
      const before=JSON.stringify(state);
      function checkRoadmap(snapshot,advanced){
        for(const [i,l] of lessons.entries()){
          // Supply explicit expected unlock flags; the unlock engine is tested elsewhere.
          const unlocked=i<=frontier+(advanced?1:0);
          const status=i<frontier?'completed':i===frontier?(advanced?'completed':seenMask===63?'assessment':seenMask===0?'new':'learning'):unlocked?'new':'locked';
          const seen=i<frontier?6:i===frontier?pop(seenMask):0;
          const scheduled=i<frontier?3:i===frontier?pop(seenMask&cardMask):0;
          assert.deepEqual(lessonProgress(l,snapshot,unlocked),{total:6,seen,scheduled,status,
            text:`${labels[status]} · Đã gặp ${seen}/6 mẫu từ · Có thẻ ôn ${scheduled}/6.`});
          summaries++;
        }
      }
      checkRoadmap(state,false);snapshots++;
      if(seenMask===63){
        // Represent an already recorded pass; this presentation test never grades or writes it.
        const advanced=Object.freeze({...state,completed:Object.freeze([...completed,lessons[frontier].id])});
        const advancedBefore=JSON.stringify(advanced);
        checkRoadmap(advanced,true);transitions++;
        assert.equal(JSON.stringify(advanced),advancedBefore);
      }
      assert.equal(JSON.stringify(state),before);
    }
  }
  assert.equal(snapshots,24576);
  assert.equal(transitions,384);
  assert.equal(summaries,149760);
  console.log(`Foundation progress: ${snapshots} synthetic snapshots / ${transitions} recorded-completion transitions / ${summaries} read-only summaries`);
});
