import test from 'node:test';
import assert from 'node:assert/strict';
import {loadL2,validateL2,previewProjection,listeningFields} from '../scripts/check-hsk1-listening-l2.mjs';
function cases(d,s,p,pins){
 const copy=x=>JSON.parse(JSON.stringify(x)),req=v=>{if(!v)throw Error("assertion")};
 const reject=fn=>{const x=copy(d),y=copy(s),z=copy(p);fn(x,y,z);let bad=false;try{validateL2(x,y,z,pins)}catch{bad=true}req(bad)};
 return [
 ["actual draft and immutable inputs",()=>{const before=JSON.stringify([d,s,p]);const o=validateL2(d,s,p,pins);req(o.scoredDraftItems===5&&o.options===18&&o.textFields===24&&o.tokenOccurrences===78&&o.referenceIds===50&&o.combinedListeningScriptItems===10&&o.integration==="BLOCKED"&&JSON.stringify([d,s,p])===before)}],
 ["preview includes only visible responses, excludes scripts and keys",()=>{const q=previewProjection(d),out=JSON.stringify(q);req(q.items.length===6&&q.items[0].example&&!q.items[1].example&&!q.playable&&!q.scoringAllowed&&q.items.every(x=>x.options.length===3)&&!["script","answerId","feedbackVi","referenceIds","audio","今天星期几？"].some(k=>out.includes(k))&&q.items[1].options[1].zh===d.part.items[0].options[1].text.zh)}],
 ["reject ready audio and remote fallback",()=>{reject(x=>x.audioPolicy.renderedAudio=true);reject(x=>x.audioPolicy.remoteFallbackAllowed=true);reject(x=>x.audioPolicy.localVoiceVerified=true);reject(x=>x.part.example.audio="demo.wav")}],
 ["reject guessed repetition and timing",()=>{reject(x=>x.audioPolicy.playbackCount=2);reject(x=>x.audioPolicy.timingVerified=true)}],
 ["reject missing example or item",()=>{reject(x=>delete x.part.example);reject(x=>x.part.items.pop())}],
 ["reject ID collision and slot drift",()=>{reject(x=>x.part.items[0].slot=1);reject((x,y,z)=>x.part.items[0].id=z.part.items[0].id)}],
 ["reject altered answer or option count/ID",()=>{reject(x=>x.part.items[0].answerId="AA");reject(x=>x.part.items[0].options.pop());reject(x=>x.part.items[0].options[1].id="A")}],
 ["reject duplicate or echoed option",()=>{reject(x=>x.part.items[0].options[1].text=copy(x.part.items[0].options[0].text));reject(x=>x.part.items[0].options[1].text=copy(x.part.items[0].script))}],
 ["reject prompt repetition and nonquestion",()=>{reject(x=>x.part.items[1].script=copy(x.part.items[0].script));reject(x=>x.part.items[0].script.zh=x.part.items[0].script.zh.replace("？","。"))}],
 ["reject unknown token and reconstructed Hanzi drift",()=>{reject(x=>x.part.items[0].script.referenceIds[0]=300);reject(x=>x.part.items[0].options[1].text.zh+="书")}],
 ["reject invalid Pinyin, including choice Pinyin",()=>{reject(x=>x.part.items[0].script.pinyin="");reject(x=>x.part.items[0].options[1].text.pinyin+="书")}],
 ["reject invalid source inventory",()=>{reject(x=>x.vocabulary.pop());reject(x=>x.vocabulary[0].syllabusPdfPage=88);reject(x=>x.vocabulary[1].referenceId=x.vocabulary[0].referenceId)}],
 ["reject fabricated rights, approval or source proof",()=>{reject(x=>x.gates.rights="approved");reject(x=>x.gates.audioReview="approved");reject(x=>x.approval="APPROVED");reject(x=>x.sourceEvidence.fullSampleVerified=true);reject(x=>x.sourceEvidence.rawSourceIdentityVerified=true)}],
 ["reject changed snapshot, prior L1 and pin",()=>{reject((x,y)=>y.levels[0].main.listening=25);reject((x,y,z)=>z.part.items[0].slot=6);reject(x=>x.priorL1Blob="0".repeat(64))}],
 ["collect all L2 lexical fields",()=>{const f=listeningFields(d);req(f.length===24&&f.reduce((n,x)=>n+x.referenceIds.length,0)===78)}],
 ["report excludes text, keys, scores and approvals",()=>{const o=validateL2(d,s,p,pins),out=JSON.stringify(o);req(!["answerId","feedbackVi","referenceIds\": [","今天星期几","坐车去"].some(w=>out.includes(w))&&o.scoreConversionAllowed===false&&o.fullSampleVerified===false&&o.approval==="NOT IMPORTED / NOT APPROVED")}]
 ];
}
const {draft,snapshot,prior,pins}=loadL2();
for(const [name,run] of cases(draft,snapshot,prior,pins))test(name,run);
test('prior pinned loader and distinct IDs',()=>{assert.deepEqual(prior.part.items.map(x=>x.slot),[1,2,3,4,5]);assert.equal(new Set([...prior.part.items,...draft.part.items].map(x=>x.id)).size,10)});
