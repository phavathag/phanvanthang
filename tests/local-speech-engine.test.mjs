import test from 'node:test';
import assert from 'node:assert/strict';
import {createSpeechCoordinator} from '../architecture-preview/src/local-speech-engine.ts';

const local={lang:'zh-CN',localService:true,name:'local'};
const remote={lang:'zh-CN',localService:false,name:'remote'};
function fixture(){
  const state={voices:[local],calls:[],cancels:0,last:null,failCancel:false,failSpeak:false};
  class Utterance{constructor(text){this.text=text;this.voice=null;this.lang='';this.rate=1;}}
  const env={SpeechSynthesisUtterance:Utterance,speechSynthesis:{
    getVoices(){return state.voices.slice()},
    speak(u){state.calls.push(u);state.last=u;if(state.failSpeak)throw Error('speak failed')},
    cancel(){state.cancels++;if(state.failCancel)throw Error('cancel failed');state.last?.onerror?.()}
  }};
  const coordinator=createSpeechCoordinator(),a={},b={},an=[],bn=[];
  const play=(owner=a,notices=an,rate=1,text='\u4f60\u597d',environment=env)=>coordinator.play(owner,text,rate,n=>notices.push(n),environment);
  return {state,env,coordinator,a,b,an,bn,play};
}
const last=notices=>notices.at(-1);
const notice=(kind,active=false)=>({kind,active});

test('unsupported or no explicit local Mandarin voice refuses playback and refreshes voice list',()=>{
  const f=fixture();f.play(f.a,f.an,1,'hello',{});assert.deepEqual(last(f.an),notice('unsupported'));
  f.state.voices=[];f.play();assert.deepEqual(last(f.an),notice('unavailable'));
  f.state.voices=[remote,{lang:'zh',localService:true},{lang:'yue-HK',localService:true},{lang:'zh-CN'}];
  f.play();assert.deepEqual(last(f.an),notice('unavailable'));assert.equal(f.state.calls.length,0);
  const explicit={lang:'cmn_Hans_CN',localService:true};f.state.voices.push(explicit);
  f.play(f.a,f.an,0.75);assert.equal(f.state.last.voice,explicit);assert.equal(f.state.last.lang,explicit.lang);assert.equal(f.state.last.rate,0.75);
  assert.deepEqual(last(f.an),notice('playing',true));f.state.last.onend();assert.deepEqual(last(f.an),notice('completed'));
});
test('starting another owner cancels old queue and stale terminal events cannot change either owner',()=>{
  const f=fixture();f.play();const old=f.state.last;
  f.play(f.b,f.bn,0.75,'\u8c22\u8c22');const current=f.state.last;
  assert.equal(f.state.cancels,1);assert.deepEqual(f.an,[notice('playing',true),notice('stopped')]);
  assert.equal(current.text,'\u8c22\u8c22');assert.equal(current.rate,0.75);
  old.onend();old.onerror();assert.equal(f.an.length,2);assert.deepEqual(f.bn,[notice('playing',true)]);
  assert.equal(f.coordinator.stop(f.a),true);assert.equal(f.state.cancels,1);
  current.onend();current.onerror();assert.deepEqual(f.bn,[notice('playing',true),notice('completed')]);
});
test('same owner replay cancels before speaking and ignores canceled events',()=>{
  const f=fixture();f.play();const first=f.state.last;f.play(f.a,f.an,0.75);const second=f.state.last;
  assert.equal(f.state.cancels,1);assert.deepEqual(f.an,[notice('playing',true),notice('stopped'),notice('playing',true)]);
  first.onend();assert.deepEqual(last(f.an),notice('playing',true));
  assert.equal(f.coordinator.stop(f.a),true);second.onend();assert.deepEqual(last(f.an),notice('stopped'));assert.equal(f.state.cancels,2);
});
test('failed cancellation blocks another owner, never grants completion, then allows retry',()=>{
  const f=fixture();f.play();const old=f.state.last;f.state.failCancel=true;f.play(f.b,f.bn);
  assert.equal(f.state.calls.length,1);assert.deepEqual(last(f.an),notice('stop-error',true));assert.deepEqual(last(f.bn),notice('error'));
  old.onend();assert.deepEqual(last(f.an),notice('error'));
  f.state.failCancel=false;f.play(f.b,f.bn);assert.equal(f.state.calls.length,2);assert.deepEqual(last(f.bn),notice('playing',true));
});
test('failed same-owner stop retains ownership and can retry without touching another owner',()=>{
  const f=fixture();f.play();f.state.failCancel=true;assert.equal(f.coordinator.stop(f.a),false);assert.deepEqual(last(f.an),notice('stop-error',true));
  const cancels=f.state.cancels;assert.equal(f.coordinator.stop(f.b),true);assert.equal(f.state.cancels,cancels);
  f.state.failCancel=false;assert.equal(f.coordinator.stop(f.a),true);assert.deepEqual(last(f.an),notice('stopped'));
});
test('speak failure cancels owned job; late events are ignored',()=>{
  const f=fixture();f.state.failSpeak=true;f.play();assert.deepEqual(last(f.an),notice('error'));assert.equal(f.state.cancels,1);
  const count=f.an.length;f.state.last.onend();f.state.last.onerror();assert.equal(f.an.length,count);
  f.state.failSpeak=false;f.play();assert.deepEqual(last(f.an),notice('playing',true));
});
test('speak and cancel failure remain fail-closed until successful cleanup',()=>{
  const f=fixture();f.state.failSpeak=f.state.failCancel=true;f.play();assert.deepEqual(last(f.an),notice('error',true));
  f.play(f.b,f.bn);assert.equal(f.state.calls.length,1);assert.deepEqual(last(f.bn),notice('error'));
  f.state.failSpeak=f.state.failCancel=false;assert.equal(f.coordinator.stop(f.a),true);f.play(f.b,f.bn);assert.equal(f.state.calls.length,2);
});
test('silent unmount cleanup suppresses stale callbacks even when native cancellation throws',()=>{
  const f=fixture();f.play();const old=f.state.last,count=f.an.length;f.state.failCancel=true;
  assert.equal(f.coordinator.stop(f.a,true),false);assert.equal(f.an.length,count);
  old.onend();old.onerror();assert.equal(f.an.length,count);
  f.state.failCancel=false;f.play(f.b,f.bn);assert.deepEqual(last(f.bn),notice('playing',true));
  assert.equal(f.coordinator.stop(f.b,true),true);assert.equal(f.bn.length,1);
});
test('native error is terminal, invalid rate and empty text do not speak',()=>{
  const f=fixture();f.play();f.state.last.onerror();assert.deepEqual(last(f.an),notice('error'));f.state.last.onend();assert.deepEqual(last(f.an),notice('error'));
  for(const [rate,text] of [[2,'hi'],[1,' ']]){f.play(f.a,f.an,rate,text);assert.deepEqual(last(f.an),notice('error'));}
  assert.equal(f.state.calls.length,1);
});

function syncFixture(events,throws=false,cancelThrows=false){
  const coordinator=createSpeechCoordinator(),owner={},notices=[],during=[],state={last:null,cancels:0,cancelThrows};
  class Utterance{constructor(text){this.text=text;}}
  const env={SpeechSynthesisUtterance:Utterance,speechSynthesis:{
    getVoices(){return [local]},
    speak(u){state.last=u;for(const kind of events)u[kind]();during.push(notices.map(n=>n.kind));if(throws)throw Error('synthetic speak failure')},
    cancel(){state.cancels++;if(state.cancelThrows)throw Error('synthetic cancel failure');state.last?.onerror?.()}
  }};
  coordinator.play(owner,'\u4f60\u597d',1,n=>notices.push(n),env);
  return {coordinator,owner,notices,during,state};
}
test('synchronous end followed by a thrown speak never publishes completion',()=>{
 const f=syncFixture(['onend'],true);
 assert.deepEqual(f.during,[['playing']]);
 assert.deepEqual(f.notices.map(n=>n.kind),['playing','stopped','error']);
 assert.equal(f.state.cancels,1);
 f.state.last.onend();f.state.last.onerror();assert.equal(f.notices.length,3);
});
test('synchronous terminal notices wait for successful speak return and first event wins',()=>{
 for(const [events,kind] of [[['onend'],'completed'],[['onerror'],'error'],[['onerror','onend'],'error'],[['onend','onerror'],'completed']]){
  const f=syncFixture(events);
  assert.deepEqual(f.during,[['playing']]);
  assert.deepEqual(f.notices,[{kind:'playing',active:true},{kind,active:false}]);
  assert.equal(f.state.cancels,0);f.state.last.onend();f.state.last.onerror();assert.equal(f.notices.length,2);
 }
});
test('synchronous terminal plus both native failures keeps owner until explicit stop or late error',()=>{
 for(const mode of ['stop','late']){
  const f=syncFixture(['onend'],true,true);
  assert.deepEqual(f.during,[['playing']]);
  assert.deepEqual(f.notices,[{kind:'playing',active:true},{kind:'stop-error',active:true},{kind:'error',active:true}]);
  assert.equal(f.state.cancels,1);assert.equal(f.coordinator.stop({}),true);assert.equal(f.state.cancels,1);
  if(mode==='stop'){f.state.cancelThrows=false;assert.equal(f.coordinator.stop(f.owner),true);assert.deepEqual(f.notices.at(-1),{kind:'stopped',active:false});}
  else{f.state.last.onend();assert.deepEqual(f.notices.at(-1),{kind:'error',active:false});}
  const count=f.notices.length;f.state.last.onerror();assert.equal(f.notices.length,count);
 }
});
