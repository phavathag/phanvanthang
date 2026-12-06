import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {practiceTasks,gradePractice} from '../src/core/learning.ts';
import {startListening,listeningWord,beginListening,noticeListening,listeningReady,answerListening,skipListening,revealSkippedListening,clearListeningChoice} from '../architecture-preview/src/listening-round.ts';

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

test('Foundation listening clear/reselect after first or repeated completion preserves grade and skip outcomes',()=>{
  let rounds=0,completions=0,clears=0,graded=0,correct=0,skips=0,replayPaths=0;
  let expectedClears=0,expectedGrades=0;
  const finish=round=>freeze(noticeListening(noticeListening(beginListening(round),notice('playing',true)),notice('completed')));
  for(const lesson of freeze(catalog.lessons))for(const seed of [...Array.from({length:128},(_,i)=>i),65535,4294967295]){
    const initial=freeze(startListening(lesson,seed)),task=initial.task;
    assert.ok(task);
    const word=listeningWord(lesson,initial);
    assert.ok(word);
    const heard=finish(initial),heardAgain=finish(heard);
    assert.notEqual(heard,heardAgain);
    expectedClears+=2*task.options.length;
    expectedGrades+=2*task.options.length**2;
    for(const round of [heard,heardAgain]){
      assert.equal(round.task,task);
      assert.equal(listeningReady(round),true);
      for(const choice of task.options.keys()){
        const selected=freeze({round,choice});
        const cleared=freeze(clearListeningChoice(selected,round));
        assert.deepEqual(cleared,{round,choice:null});
        assert.equal(cleared.round,round);
        assert.equal(cleared.round.notice,round.notice);
        assert.equal(cleared.round.seed,seed);
        assert.equal(listeningWord(lesson,cleared.round),word);
        assert.equal(selected.choice,choice);
        assert.equal(clearListeningChoice(cleared,round),null);
        assert.equal(clearListeningChoice(selected,round===heard?heardAgain:heard),null);
        for(const replacement of task.options.keys()){
          const reselected=freeze({...cleared,choice:replacement});
          const result=freeze(answerListening(reselected.round,reselected.choice));
          assert.deepEqual(result,answerListening(round,replacement));
          assert.deepEqual(result.result,{kind:'graded',...gradePractice(task,replacement)});
          assert.equal(result.result.correct,replacement===task.answer);
          assert.equal(clearListeningChoice({round:result,choice:replacement},result),null);
          assertTerminal(lesson,result);
          graded++;correct+=Number(result.result.correct);
        }
        const skipped=freeze(skipListening(cleared.round));
        assert.deepEqual(skipped,skipListening(round));
        const revealed=freeze(revealSkippedListening(lesson,skipped));
        assert.deepEqual(revealed,{...skipped,result:{kind:'skipped',referenceShown:true}});
        assert.equal(listeningWord(lesson,revealed),word);
        for(const terminal of [skipped,revealed])assert.equal(clearListeningChoice({round:terminal,choice},terminal),null);
        assertTerminal(lesson,revealed);
        skips++;
        const replay=freeze(beginListening(cleared.round));
        assert.equal(replay.task,task);
        assert.equal(listeningReady(replay),false);
        assert.equal(noticeListening(replay,notice('completed')),replay);
        assert.equal(answerListening(replay,choice),replay);
        assert.equal(clearListeningChoice({round:replay,choice},round),null);
        assert.equal(clearListeningChoice({round:replay,choice},replay),null);
        const replayed=finish(replay);
        assert.equal(listeningReady(replayed),true);
        assert.equal(clearListeningChoice({round:replayed,choice},round),null);
        assert.deepEqual(clearListeningChoice({round:replayed,choice},replayed),{round:replayed,choice:null});
        replayPaths++;clears++;
      }
      completions++;
    }
    rounds++;
  }
  assert.equal(rounds,catalog.lessons.length*130);
  assert.equal(completions,rounds*2);
  assert.equal(clears,expectedClears);
  assert.equal(graded,expectedGrades);
  assert.equal(correct,clears);
  assert.equal(skips,clears);
  assert.equal(replayPaths,clears);
  assert.ok(clears>=completions*2&&graded>=clears*2);
  console.log(`Checked listening clear: ${rounds} rounds, ${completions} completions, ${clears} initial clears, ${graded} graded reselections (${correct} correct), ${skips} skip/reveal and ${replayPaths} replay paths.`);
});
