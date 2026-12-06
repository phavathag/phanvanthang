import test from 'node:test';
import assert from 'node:assert/strict';
import {practiceTasks,gradePractice} from '../src/core/learning.ts';
import {startListening,listeningWord,beginListening,noticeListening,listeningReady,answerListening,skipListening,revealSkippedListening} from '../architecture-preview/src/listening-round.ts';
import {createSpeechCoordinator} from '../architecture-preview/src/local-speech-engine.ts';
const lesson=rows=>({id:'fixture',words:rows.map(([hanzi,pinyin,meaning],i)=>({id:'word-'+i,hanzi,pinyin,meaning}))});
const fixture=lesson([['甲','jiǎ','A'],['乙','yǐ','B'],['丙','bǐng','C']]);
const notice=(kind,active=false)=>({kind,active});
const playing=r=>noticeListening(beginListening(r),notice('playing',true));
const heard=r=>noticeListening(playing(r),notice('completed'));
test('canonical listening targets and grading match core on 128 seeds',()=>{
  const copy=structuredClone(fixture);
  for(let seed=0;seed<128;seed++){
    const r=startListening(fixture,seed),t=r.task;
    assert.deepEqual(t,practiceTasks(fixture,seed).find(t=>t.kind==='listen'));
    const word=listeningWord(fixture,r);assert.equal(word.id,t.audioWordId);assert.equal(word.meaning,t.options[t.answer]);
    const h=heard(r),a=answerListening(h,t.answer);assert.deepEqual(a.result,{kind:'graded',...gradePractice(t,t.answer)});
    assert.equal(answerListening(a,t.answer),a);assert.equal(skipListening(a),a);
    const skipped=skipListening(r),revealed=revealSkippedListening(fixture,skipped);
    assert.deepEqual(revealed,{...skipped,result:{kind:'skipped',referenceShown:true}});
    assert.equal(listeningWord(fixture,revealed),word);
    assert.equal(word.meaning,gradePractice(t,t.answer).expected);
    assert.equal(answerListening(revealed,t.answer),revealed);
    assert.equal(revealSkippedListening(fixture,revealed),revealed);
  }
  assert.deepEqual(fixture,copy);
});
test('missing or ambiguous targets are not invented, and mismatched catalog lookup fails',()=>{
  for(const l of [lesson([['甲','jiǎ','A']]),lesson([['甲','jiǎ','A'],['甲','jià','A'],['乙','yǐ','B'],['乙','yì','B']])]){
    const r=startListening(l,0);assert.equal(r.task,null);assert.equal(listeningWord(l,r),undefined);assert.equal(answerListening(r,0),r);assert.equal(skipListening(r),r);
  }
  const r=startListening(fixture,0);assert.equal(listeningWord({...fixture,words:[]},r),undefined);
});
test('only a completed current playback after playing unlocks grading',()=>{
  const r=startListening(fixture,1),t=r.task;
  assert.equal(noticeListening(r,notice('completed')),r);assert.equal(answerListening(r,t.answer),r);
  const p=playing(r);assert.equal(listeningReady(p),false);assert.equal(answerListening(p,t.answer),p);
  assert.equal(noticeListening(p,notice('completed',true)),p);
  const h=noticeListening(p,notice('completed'));assert.equal(listeningReady(h),true);
  assert.equal(answerListening(h,(t.answer+1)%t.options.length).result.correct,false);
  for(const bad of [-1,99,1.5,'0'])assert.throws(()=>answerListening(h,bad));
});
test('replay, errors, stopping and failed cancellation revoke eligibility',()=>{
  const r=startListening(fixture,1),t=r.task,h=heard(r);
  for(const n of [notice('unsupported'),notice('unavailable'),notice('error'),notice('stopped'),notice('stop-error',true)]){
    const failed=noticeListening(h,n);assert.equal(listeningReady(failed),false);assert.equal(answerListening(failed,t.answer),failed);
  }
  const reset=beginListening(h);assert.equal(listeningReady(reset),false);assert.equal(noticeListening(reset,notice('completed')),reset);
  const blocked=noticeListening(playing(r),notice('stop-error',true));assert.equal(skipListening(blocked),blocked);
  assert.equal(noticeListening(blocked,notice('completed')),blocked);
});
test('skipping is ungraded, only after no active playback; a new attempt resets',()=>{
  const r=startListening(fixture,1),p=playing(r);assert.equal(skipListening(p),p);
  const stopped=noticeListening(p,notice('stopped')),skipped=skipListening(stopped);
  assert.deepEqual(skipped.result,{kind:'skipped'});assert.equal(answerListening(skipped,r.task.answer),skipped);assert.equal(noticeListening(skipped,notice('playing',true)),skipped);
  const fresh=startListening(fixture,2);assert.equal(fresh.result,null);assert.equal(fresh.notice,null);
});
test('shared coordinator preemption and stale callbacks never unlock listening',()=>{
  const c=createSpeechCoordinator(),owner={},other={};let r=startListening(fixture,1),last=null;
  class Utterance{constructor(text){this.text=text}}
  const env={SpeechSynthesisUtterance:Utterance,speechSynthesis:{getVoices:()=>[{lang:'zh-CN',localService:true}],speak:u=>{last=u},cancel:()=>last?.onerror?.()}};
  const update=n=>{r=noticeListening(r,n)};
  c.play(owner,listeningWord(fixture,r).hanzi,1,update,env);const old=last;
  c.play(other,'other',1,()=>{},env);old.onend();assert.equal(listeningReady(r),false);
  c.play(owner,listeningWord(fixture,r).hanzi,0.75,update,env);last.onend();assert.equal(listeningReady(r),true);
  r=beginListening(r);c.play(owner,listeningWord(fixture,r).hanzi,1,update,env);c.stop(owner);last.onend();assert.equal(listeningReady(r),false);
});
