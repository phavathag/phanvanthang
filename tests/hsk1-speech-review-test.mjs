import test from 'node:test';
import assert from 'node:assert/strict';
import {loadReview,validateReview,partsOf,reorderChoices,buildAudioReviewQueue} from '../scripts/check-hsk1-draft-review.mjs';
import {selectLocalVoice,createSpeechReviewFixture,makeFakePort} from './fixtures/hsk1-speech-review-fixture.mjs';
import {projectComposedSpeechQueue,compareQueues,projectionControls,loadComposedPacket} from './fixtures/hsk1-composed-speech-queue.mjs';
function fixtureCases(queue,d,m,partsOf,reorderChoices){
 const req=(v,m="assertion")=>{if(!v)throw Error(m)},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),copy=x=>JSON.parse(JSON.stringify(x));
 const local={voiceURI:"qa:mandarin",lang:"zh_CN",localService:true},remote={voiceURI:"qa:remote",lang:"zh-CN",localService:false},other={voiceURI:"qa:cantonese",lang:"yue-HK",localService:true},alternative={voiceURI:"qa:other-local",lang:"cmn-CN",localService:true};
 const mk=(voices=[remote,other,local])=>{const fake=makeFakePort(voices),fixture=createSpeechReviewFixture(queue,fake.port);return {fake,fixture}};
 const last=f=>f.spoken.at(-1);
 const invalid=q=>{let bad=false;try{createSpeechReviewFixture(q,makeFakePort([local]).port)}catch{bad=true}req(bad)};
 return [
 ["all 24 items and all 36 segments in exact order, without auto-start or auto-advance item",()=>{
  const {fake,fixture}=mk(),before=JSON.stringify(queue);req(fake.spoken.length===0&&fixture.snapshot().phase==="idle");
  for(const entry of queue){const at=fake.spoken.length;req(fixture.start(entry.itemId));for(const [i,s] of entry.segments.entries()){const u=last(fake);req(fake.spoken.length===at+i+1&&u.text===s.zh&&u.voice===local&&u.lang===local.lang&&fixture.snapshot().segmentIndex===i);u.onend()}req(fixture.snapshot().phase==="completed"&&fixture.snapshot().completedSegments===entry.segments.length&&fake.spoken.length===at+entry.segments.length)}
  req(fake.spoken.length===36&&fake.getCancelCount()===0&&JSON.stringify(queue)===before)
 }],
 ["strict local Mandarin voice allowlist, never default or remote",()=>{
  for(const lang of ["zh-CN","zh_Hans","zh-hans-cn","cmn","cmn-CN","cmn-Hans","cmn-Hans-CN"])req(selectLocalVoice([{...local,lang}])!==null);
  for(const v of [remote,other,{...local,lang:"zh"},{...local,lang:"zh-TW"},{...local,lang:"en-US"},{...local,lang:"yue"},{...local,localService:1},{...local,localService:undefined},{...local,lang:null},{...local,voiceURI:""},null])req(selectLocalVoice([v])===null);
  req(selectLocalVoice(null)===null&&selectLocalVoice([remote,local])===local)
 }],
 ["missing engine, missing port method, empty voices and remote only",()=>{
  for(const p of [null,{}]){const f=createSpeechReviewFixture(queue,p);req(!f.start(queue[0].itemId)&&f.snapshot().phase==="unsupported")}
  for(const voices of [[],[remote],[other]]){const {fake,fixture}=mk(voices);req(!fixture.start(queue[0].itemId)&&fixture.snapshot().phase==="unsupported"&&fake.spoken.length===0)}
 }],
 ["late local voice becomes available only after explicit retry",()=>{const {fake,fixture}=mk([]);req(!fixture.start(queue[0].itemId));fake.setVoices([local]);req(fake.spoken.length===0&&fixture.start(queue[0].itemId));last(fake).onend();req(fixture.snapshot().phase==="completed")}],
 ["voice disappears between segments, no local replacement or remote fallback",()=>{const {fake,fixture}=mk();req(fixture.start(queue[12].itemId));fake.setVoices([remote,alternative]);last(fake).onend();req(fake.spoken.length===1&&fixture.snapshot().phase==="error"&&fixture.snapshot().reason==="local-voice-unavailable"&&fake.getCancelCount()===1)}],
 ["voice with same URI becomes remote, rejected before next segment",()=>{const {fake,fixture}=mk();fixture.start(queue[18].itemId);fake.setVoices([{...local,localService:false}]);last(fake).onend();req(fake.spoken.length===1&&fixture.snapshot().phase==="error")}],
 ["no concurrent or replacement start during an active item",()=>{const {fake,fixture}=mk();req(fixture.start(queue[12].itemId)&&!fixture.start(queue[13].itemId)&&!fixture.start(queue[12].itemId));req(fake.spoken.length===1);last(fake).onend();last(fake).onend();req(fake.spoken.length===2&&fixture.snapshot().phase==="completed")}],
 ["duplicate end and stale error cannot advance a later utterance",()=>{const {fake,fixture}=mk();fixture.start(queue[12].itemId);const first=last(fake);first.onend();const second=last(fake);first.onend();first.onerror();req(fake.spoken.length===2&&fixture.snapshot().phase==="playing");second.onend();second.onend();second.onerror();req(fixture.snapshot().completedSegments===2&&fixture.snapshot().phase==="completed")}],
 ["stop invalidates old callbacks including synchronous cancel event",()=>{const {fake,fixture}=mk();fixture.start(queue[12].itemId);const first=last(fake);fake.setCancelCallback(()=>{first.onend();first.onerror()});req(fixture.stop()&&fixture.snapshot().phase==="stopped");first.onend();req(fake.spoken.length===1);fake.setCancelCallback(null);fixture.start(queue[18].itemId);first.onend();first.onerror();req(fake.spoken.length===2&&fixture.snapshot().phase==="playing");fixture.stop()}],
 ["pagehide during second segment cancels and does not resume",()=>{const {fake,fixture}=mk();fixture.start(queue[18].itemId);last(fake).onend();const u=last(fake);req(fixture.pageHide());u.onend();u.onerror();req(fake.spoken.length===2&&fixture.snapshot().phase==="stopped"&&fixture.snapshot().reason==="page-hide"&&fake.getCancelCount()===1)}],
 ["utterance error halts remaining segments, no implicit retry",()=>{const {fake,fixture}=mk();fixture.start(queue[12].itemId);const u=last(fake);u.onerror();u.onend();req(fake.spoken.length===1&&fixture.snapshot().phase==="error"&&fixture.snapshot().reason==="utterance-error"&&fake.getCancelCount()===1)}],
 ["throwing voice enumeration creates no utterance",()=>{const {fake,fixture}=mk();fake.setVoiceError(true);req(!fixture.start(queue[0].itemId)&&fixture.snapshot().reason==="voice-list-error"&&fake.spoken.length===0&&fake.getCancelCount()===0)}],
 ["create/speak exceptions fail closed",()=>{for(const field of ["setCreateError","setSpeakError"]){const {fake,fixture}=mk();fake[field](true);req(!fixture.start(queue[0].itemId)&&fixture.snapshot().phase==="error"&&fixture.snapshot().reason==="port-error"&&fake.spoken.length===0&&fake.getCancelCount()===1)}}],
 ["cancel failure locks playback, stale callbacks ignored, explicit successful stop recovers",()=>{const {fake,fixture}=mk();fixture.start(queue[12].itemId);const u=last(fake);fake.setCancelError(true);req(!fixture.stop()&&fixture.snapshot().blocked&&fixture.snapshot().phase==="blocked");u.onend();u.onerror();req(!fixture.start(queue[0].itemId)&&fake.spoken.length===1);fake.setCancelError(false);req(fixture.stop()&&!fixture.snapshot().blocked&&fixture.start(queue[0].itemId));last(fake).onend();req(fixture.snapshot().phase==="completed")}],
 ["cancel failure after utterance error also blocks new start",()=>{const {fake,fixture}=mk();fixture.start(queue[18].itemId);fake.setCancelError(true);last(fake).onerror();req(fixture.snapshot().blocked&&!fixture.start(queue[0].itemId));fake.setCancelError(false);req(fixture.stop())}],
 ["simulated stalled callback can be interrupted; no official timer assumed",()=>{const {fake,fixture}=mk();req(!fixture.simulateStall());fixture.start(queue[12].itemId);const u=last(fake);req(fixture.simulateStall()&&fixture.snapshot().reason==="simulated-stall");u.onend();req(fake.spoken.length===1&&fixture.snapshot().phase==="error")}],
 ["synchronous completion supported without extra segments",()=>{const {fake,fixture}=mk();fake.setAutoEnd(true);req(fixture.start(queue[18].itemId)&&fixture.snapshot().phase==="completed"&&fake.spoken.length===2&&fixture.snapshot().completedSegments===2)}],
 ["unknown item does not speak; explicit retry works",()=>{const {fake,fixture}=mk();req(!fixture.start("unknown")&&fixture.snapshot().reason==="unknown-item"&&fake.spoken.length===0);req(fixture.start(queue[0].itemId));last(fake).onend()}],
 ["invalid queue shape, extra answer field, duplicate ID, wrong role order or non-Hanzi rejected",()=>{invalid([]);invalid([...queue,queue[0]]);let q=copy(queue);q[0].answerId="B";invalid(q);q=copy(queue);q[12].segments.reverse();invalid(q);q=copy(queue);q[0].segments[0].zh="test";invalid(q);q=copy(queue);q[0].segments[0].pinyin="x";invalid(q)}],
 ["queue snapshot prevents post-construction mutation from altering speech",()=>{const q=copy(queue),fake=makeFakePort([local]),fixture=createSpeechReviewFixture(q,fake.port),expected=q[0].segments[0].zh;q[0].segments[0].zh="错误";fixture.start(q[0].itemId);req(last(fake).text===expected);last(fake).onend()}],
 ["four candidate changes preserve correct source content for all six permutations",()=>{const all=partsOf(d).flatMap(p=>p.items);for(const c of m.choiceOrderRevision.changes){const item=all.find(x=>x.id===c.itemId);for(const order of ["ABC","ACB","BAC","BCA","CAB","CBA"].map(x=>x.split(""))){const result=reorderChoices(item,order),correct=result.options.find(o=>o.displayId===result.correctDisplayId);req(correct.sourceOptionId===item.answerId&&eq(correct.option,item.options.find(o=>o.id===item.answerId)));req(new Set(result.options.map(o=>o.sourceOptionId)).size===3)}}}],
 ["candidate keys checked against actual four semantic targets, no source changes",()=>{const all=partsOf(d).flatMap(p=>p.items),expected=[[4,"A","Một cái cốc ở dưới mặt bàn, giữa hai chân bàn."],[5,"C","Một ổ bánh mì."],[17,"B","茶"],[19,"C","看电影"]];for(const [slot,label,value] of expected){const c=m.choiceOrderRevision.changes.find(x=>x.slot===slot),item=all.find(x=>x.id===c.itemId),r=reorderChoices(item,c.order),o=r.options.find(o=>o.displayId===r.correctDisplayId).option;req(r.correctDisplayId===label&&(o.text?.zh??o.altVi)===value)}}]
 ];
}
const {manifest,drafts,provenance,observed,pins,details,baseline}=loadReview();
const report=validateReview(manifest,drafts,provenance,observed,pins,details,baseline);
const queue=buildAudioReviewQueue(drafts);
for(const [name,run] of fixtureCases(queue,drafts,manifest,partsOf,reorderChoices))test(name,run);
test('pinned review loader does not authorize audio or scoring',()=>{assert.equal(report.audioQueueItems,24);assert.equal(report.spokenSegments,36);assert.equal(report.renderedAudioFiles,0);assert.equal(report.acceptedListeningItems,0);assert.equal(report.scoringAllowed,false);assert.equal(report.integration,'BLOCKED')});

// Keep the original source cases above. Re-run the state-machine cases against
// the current composed scripts (the two source-only choice cases remain above).
const composedPacket=loadComposedPacket(),composedQueue=projectComposedSpeechQueue(composedPacket);
test('composed projection matches exact 24 item identities and nine revised turns',()=>{
 assert.deepEqual(compareQueues(queue,composedQueue),{items:24,segments:36,changedItems:5,changedSegments:9,unchangedSegments:27});
});
test('composed projection rejects drift and isolates operator metadata',()=>{
 assert.deepEqual(projectionControls(composedPacket,queue,composedQueue),{rejected:17,isolation:2});
});
const composedCases=fixtureCases(composedQueue,drafts,manifest,partsOf,reorderChoices);
assert.equal(composedCases.length,22);
for(const [name,run] of composedCases.slice(0,20))test('composed: '+name,run);
