import test from 'node:test';
import assert from 'node:assert/strict';
import {answerListening,beginListening,listeningReady,listeningWord,noticeListening,skipListening,revealSkippedListening,clearListeningChoice} from '../architecture-preview/src/listening-round.ts';

const target={id:'target',hanzi:'\u7532',pinyin:'ji\u01ce',meaning:'A'};
const lesson={id:'fixture',words:[target,{id:'other',hanzi:'\u4e59',pinyin:'y\u01d0',meaning:'B'}]};
const task={id:'fixture-listen',kind:'listen',prompt:'',audioWordId:'target',options:['B','A'],answer:1};
const fresh=()=>({seed:42,task,notice:null,result:null});
const notice=(kind,active=false)=>({kind,active});

test('reference reveal requires an explicit skip and preserves the original round',()=>{
  for(const n of [null,notice('unavailable'),notice('unsupported'),notice('error'),notice('stopped'),notice('completed')]){
    const round={...fresh(),notice:n};
    assert.equal(revealSkippedListening(lesson,round),round);
    const skipped=skipListening(round),before=structuredClone(skipped);
    assert.deepEqual(skipped.result,{kind:'skipped'});
    Object.freeze(skipped.result);Object.freeze(skipped);
    const revealed=revealSkippedListening(lesson,skipped);
    assert.deepEqual(skipped,before);
    assert.deepEqual(revealed,{...skipped,result:{kind:'skipped',referenceShown:true}});
    assert.equal(revealed.task,task);assert.equal(revealed.notice,n);
    assert.equal(listeningWord(lesson,revealed),target);
    assert.equal(listeningReady(revealed),false);
    assert.equal(revealSkippedListening(lesson,revealed),revealed);
    assert.equal(skipListening(revealed),revealed);
    assert.equal(answerListening(revealed,task.answer),revealed);
    assert.equal(beginListening(revealed),revealed);
    for(const event of [notice('playing',true),notice('completed'),notice('error')])assert.equal(noticeListening(revealed,event),revealed);
  }
});
test('unresolved, graded, active and missing-task rounds cannot reveal a skipped reference',()=>{
  const r=fresh();
  for(const round of [r,{...r,result:{kind:'graded',correct:true,expected:'A'}},{...r,result:{kind:'graded',correct:false,expected:'A'}},{...r,task:null,result:{kind:'skipped'}},{...r,notice:notice('playing',true),result:{kind:'skipped'}},{...r,notice:notice('stop-error',true),result:{kind:'skipped'}}]){
    assert.equal(revealSkippedListening(lesson,round),round);
  }
});
test('invalid catalog lookup never reveals another word or a mismatched meaning',()=>{
  const skipped=skipListening(fresh());
  for(const mismatched of [{...lesson,words:[]},{...lesson,words:[{...target,id:'wrong'}]},{...lesson,words:[{...target,meaning:'B'}]}]){
    assert.equal(listeningWord(mismatched,skipped),undefined);
    assert.equal(revealSkippedListening(mismatched,skipped),skipped);
  }
  const wrongTask={...skipped,task:{...task,answer:99}};
  assert.equal(revealSkippedListening(lesson,wrongTask),wrongTask);
});
test('active playback and cancellation failure still prevent skip; stopped playback allows reveal',()=>{
  const playing=noticeListening(beginListening(fresh()),notice('playing',true));
  const failed=noticeListening(playing,notice('stop-error',true));
  assert.equal(skipListening(playing),playing);
  assert.equal(skipListening(failed),failed);
  assert.equal(revealSkippedListening(lesson,failed),failed);
  const stopped=noticeListening(failed,notice('stopped'));
  const skipped=skipListening(stopped);
  assert.equal(skipped.result.kind,'skipped');
  assert.deepEqual(revealSkippedListening(lesson,skipped).result,{kind:'skipped',referenceShown:true});
  assert.equal(fresh().result,null);
});

const heard=()=>noticeListening(noticeListening(beginListening(fresh()),notice('playing',true)),notice('completed'));
test('clear each listening choice preserves playback eligibility, round identity and option order',()=>{
  const round=heard();Object.freeze(round.notice);Object.freeze(round);
  const snapshot=structuredClone(round);
  for(const choice of task.options.keys()){
    const state=Object.freeze({round,choice});
    const cleared=Object.freeze(clearListeningChoice(state,round));
    assert.deepEqual(cleared,{round,choice:null});
    assert.equal(cleared.round,round);
    assert.equal(cleared.round.task,task);
    assert.equal(cleared.round.notice,round.notice);
    assert.equal(listeningReady(cleared.round),true);
    assert.equal(state.choice,choice);
    assert.equal(clearListeningChoice(cleared,round),null);
    for(const replacement of task.options.keys()){
      const reselected={...cleared,choice:replacement};
      assert.deepEqual(clearListeningChoice(reselected,round),cleared);
    }
  }
  assert.deepEqual(round,snapshot);
});
test('clear rejects stale, empty, playing, failed, skipped and graded listening drafts',()=>{
  const round=heard(),state={round,choice:0};
  assert.equal(clearListeningChoice(state,heard()),null);
  assert.equal(clearListeningChoice({round:null,choice:0},round),null);
  assert.equal(clearListeningChoice({round,choice:null},round),null);
  const blocked=[fresh(),beginListening(round),{...round,task:null},
    ...[notice('playing',true),notice('completed',true),notice('unsupported'),notice('unavailable'),notice('error'),notice('stopped'),notice('stop-error',true)].map(n=>({...round,notice:n})),
    skipListening(round),revealSkippedListening(lesson,skipListening(round)),
    {...round,result:{kind:'graded',correct:true,expected:'A'}},
    {...round,result:{kind:'graded',correct:false,expected:'A'}}];
  for(const current of blocked){
    const draft=Object.freeze({round:current,choice:1});
    assert.equal(clearListeningChoice(draft,current),null);
    assert.equal(draft.choice,1);
  }
});
