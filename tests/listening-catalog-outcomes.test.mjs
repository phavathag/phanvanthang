import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {practiceTasks,gradePractice} from '../src/core/learning.ts';
import {startListening,listeningWord,beginListening,noticeListening,listeningReady,answerListening,skipListening,revealSkippedListening} from '../architecture-preview/src/listening-round.ts';

const catalog=JSON.parse(readFileSync(new URL('../content/foundation.json',import.meta.url),'utf8'));
const notice=(kind,active=false)=>({kind,active});
const key=text=>text.trim().normalize('NFC').toLowerCase().replace(/\s+/g,' ');
const readingKey=w=>key(w.pinyin).replace(/ /g,'');
function freeze(value){
  if(value&&typeof value==='object'&&!Object.isFrozen(value)){
    for(const child of Object.values(value))freeze(child);
    Object.freeze(value);
  }
  return value;
}
function assertTerminal(lesson,round){
  freeze(round);
  assert.equal(listeningReady(round),false);
  assert.equal(answerListening(round,round.task.answer),round);
  assert.equal(skipListening(round),round);
  assert.equal(beginListening(round),round);
  for(const n of [notice('playing',true),notice('completed'),notice('error'),notice('stopped')])assert.equal(noticeListening(round,n),round);
  assert.equal(revealSkippedListening(lesson,round),round);
}

test('Foundation listening targets, all choices, replay and skip references preserve round invariants',()=>{
  let rounds=0,graded=0,skips=0;
  for(const lesson of freeze(catalog.lessons)){
    for(const seed of [...Array.from({length:128},(_,i)=>i),65535,4294967295]){
      const initial=freeze(startListening(lesson,seed)),task=initial.task;
      assert.ok(task,`${lesson.id}: no listening task at seed ${seed}`);
      assert.deepEqual(task,practiceTasks(lesson,seed).find(t=>t.kind==='listen'));
      const word=listeningWord(lesson,initial);
      assert.ok(word);
      assert.equal(word.id,task.audioWordId);
      assert.equal(word.meaning,task.options[task.answer]);
      assert.equal(lesson.words.filter(w=>readingKey(w)===readingKey(word)).length,1);
      assert.equal(new Set(task.options.map(key)).size,task.options.length);
      assert.equal(revealSkippedListening(lesson,initial),initial);
      assert.equal(answerListening(initial,task.answer),initial);
      assert.equal(noticeListening(initial,notice('completed')),initial);
      const playing=freeze(noticeListening(beginListening(initial),notice('playing',true)));
      assert.equal(skipListening(playing),playing);
      assert.equal(answerListening(playing,task.answer),playing);
      const heard=freeze(noticeListening(playing,notice('completed')));
      assert.equal(listeningReady(heard),true);
      for(const [response] of task.options.entries()){
        const resolved=answerListening(heard,response);
        assert.deepEqual(resolved,{...heard,result:{kind:'graded',...gradePractice(task,response)}});
        assert.equal(resolved.result.correct,response===task.answer);
        assertTerminal(lesson,resolved);
        graded++;
      }
      const replay=freeze(beginListening(heard));
      assert.equal(listeningReady(replay),false);
      assert.equal(noticeListening(replay,notice('completed')),replay);
      const replaying=freeze(noticeListening(replay,notice('playing',true)));
      const failed=freeze(noticeListening(replaying,notice('stop-error',true)));
      assert.equal(skipListening(failed),failed);
      assert.equal(noticeListening(failed,notice('completed')),failed);
      const stopped=freeze(noticeListening(failed,notice('stopped')));
      const heardAgain=freeze(noticeListening(noticeListening(beginListening(stopped),notice('playing',true)),notice('completed')));
      assert.equal(listeningReady(heardAgain),true);
      for(const open of [initial,heard,replay,stopped,heardAgain,...['unsupported','unavailable','error'].map(kind=>freeze(noticeListening(replay,notice(kind))))]){
        const skipped=freeze(skipListening(open));
        assert.deepEqual(skipped,{...open,result:{kind:'skipped'}});
        assert.equal(listeningReady(skipped),false);
        assert.equal(answerListening(skipped,task.answer),skipped);
        const revealed=revealSkippedListening(lesson,skipped);
        assert.deepEqual(revealed,{...skipped,result:{kind:'skipped',referenceShown:true}});
        assert.equal(revealed.task,task);
        assert.equal(listeningWord(lesson,revealed),word);
        assert.equal(word.meaning,gradePractice(task,task.answer).expected);
        assertTerminal(lesson,revealed);
        skips++;
      }
      const fresh=startListening(lesson,(seed+1)>>>0);
      assert.equal(fresh.notice,null);assert.equal(fresh.result,null);
      rounds++;
    }
  }
  assert.equal(rounds,catalog.lessons.length*130);
  assert.equal(skips,rounds*8);
  assert.ok(graded>=rounds*2);
  console.log(`Checked ${rounds} seeded rounds, ${graded} graded choices and ${skips} skip/reveal paths.`);
});
