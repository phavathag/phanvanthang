import test from 'node:test';
import assert from 'node:assert/strict';
import {loadL3,validateL3,previewProjection,listeningFields,combinedFields,readPinnedAsset,gitBlob} from '../scripts/check-hsk1-listening-l3.mjs';
function cases(d,s,l1,l2,pins,sourcePins){
 const copy=x=>JSON.parse(JSON.stringify(x)),req=v=>{if(!v)throw Error("assertion")};
 const reject=fn=>{const x=copy(d),y=copy(s),z=copy(l1),w=copy(l2),a=copy(pins);fn(x,y,z,w,a);let bad=false;try{validateL3(x,y,z,w,a,pins,sourcePins)}catch{bad=true}req(bad)};
 return [
 ["actual draft and immutable inputs",()=>{const before=JSON.stringify([d,s,l1,l2,pins]);const o=validateL3(d,s,l1,l2,pins,pins,sourcePins);req(o.scoredDraftItems===5&&o.pictureAssets===6&&o.textFields===12&&o.tokenOccurrences===52&&o.referenceIds===27&&o.combinedListeningScriptItems===15&&o.integration==="BLOCKED"&&JSON.stringify([d,s,l1,l2,pins])===before)}],
 ["preview excludes dialogue, keys, feedback, audio and descriptive alt",()=>{const q=previewProjection(d),v=JSON.stringify(q);req(q.items.length===6&&q.options.length===6&&q.items[0].example&&!q.items[1].example&&!q.playable&&!q.scoringAllowed&&!["turns","speaker","pinyin","answerId","feedbackVi","referenceIds","audio","altVi","米饭"].some(k=>v.includes(k)))}],
 ["reject ready audio or remote fallback",()=>{reject(x=>x.audioPolicy.renderedAudio=true);reject(x=>x.audioPolicy.remoteFallbackAllowed=true);reject(x=>x.audioPolicy.localVoiceVerified=true);reject(x=>x.part.example.audio="demo.wav")}],
 ["reject guessed repetition or timing",()=>{reject(x=>x.audioPolicy.playbackCount=2);reject(x=>x.audioPolicy.timingVerified=true)}],
 ["reject missing example or item",()=>{reject(x=>delete x.part.example);reject(x=>x.part.items.pop())}],
 ["reject slot drift or ID collision",()=>{reject(x=>x.part.items[0].slot=6);reject((x,y,z,w)=>x.part.items[0].id=w.part.items[0].id)}],
 ["reject missing/reversed speakers, extra transcript fields",()=>{reject(x=>x.part.items[0].turns.pop());reject(x=>x.part.items[0].turns.reverse());reject(x=>x.part.items[0].turns[0].speaker="speaker2");reject(x=>x.part.items[0].turns[0].translated="extra")}],
 ["reject nonquestion or echoed dialogue",()=>{reject(x=>x.part.items[0].turns[0].text.zh=x.part.items[0].turns[0].text.zh.replace("？","。"));reject(x=>x.part.items[1].turns=copy(x.part.items[0].turns));reject(x=>x.part.items[0].turns[1].text={...copy(x.part.items[0].turns[0].text),zh:x.part.items[0].turns[0].text.zh.replace("？","。")})}],
 ["reject key reuse including demo and invalid key",()=>{reject(x=>x.part.items[0].answerId=x.part.example.answerId);reject(x=>x.part.items[1].answerId=x.part.items[0].answerId);reject(x=>x.part.items[0].answerId="G")}],
 ["reject missing or duplicate bank choices",()=>{reject(x=>x.part.options.pop());reject(x=>x.part.options[1].id="A");reject(x=>x.part.options[1]=copy(x.part.options[0]))}],
 ["reject path traversal or changed asset pins",()=>{reject(x=>x.part.options[0].path="../a.svg");reject(x=>x.part.options[0].gitBlob="0".repeat(64));reject((x,y,z,w,a)=>a[0][2]++);reject((x,y,z,w,a)=>a.pop())}],
 ["reject invalid provenance, dimensions or alt",()=>{reject(x=>x.part.options[0].rights="approved");reject(x=>x.part.options[0].width=120);reject(x=>x.part.options[0].altVi="");reject(x=>x.part.options[1].altVi=x.part.options[0].altVi)}],
 ["reject unknown ID or Hanzi reconstruction drift",()=>{reject(x=>x.part.items[0].turns[0].text.referenceIds[0]=300);reject(x=>x.part.items[0].turns[1].text.zh+="书")}],
 ["reject absent or non-Pinyin field",()=>{reject(x=>x.part.items[0].turns[0].text.pinyin="");reject(x=>x.part.items[0].turns[1].text.pinyin+="书")}],
 ["reject source inventory drift",()=>{reject(x=>x.vocabulary.pop());reject(x=>x.vocabulary[0].syllabusPdfPage=88);reject(x=>x.vocabulary[1].referenceId=x.vocabulary[0].referenceId)}],
 ["reject fabricated approval, rights, source or timing proof",()=>{reject(x=>x.gates.visualReview="approved");reject(x=>x.gates.rights="approved");reject(x=>x.approval="APPROVED");reject(x=>x.sourceEvidence.fullSampleVerified=true);reject(x=>x.sourceEvidence.rawSourceIdentityVerified=true)}],
 ["reject snapshot, prior slot or source pin drift",()=>{reject((x,y)=>y.levels[0].main.listening=25);reject((x,y,z)=>z.part.items[0].slot=11);reject((x,y,z,w)=>w.part.items[0].slot=11);reject(x=>x.priorL2Blob="0".repeat(64))}],
 ["collect all dialogue and combined lexical fields",()=>{const f=combinedFields(l1,l2,d);req(listeningFields(d).length===12&&f.length===42&&f.reduce((n,x)=>n+x.referenceIds.length,0)===147)}],
 ["report only aggregates and pending approval",()=>{const o=validateL3(d,s,l1,l2,pins,pins,sourcePins),v=JSON.stringify(o);req(!["answerId","feedbackVi","altVi","米饭",".svg"].some(k=>v.includes(k))&&o.scoreConversionAllowed===false&&o.fullSampleVerified===false)}]
 ];
}
const {draft,snapshot,l1,l2,observed,pins,sourcePins}=loadL3();
assert.deepEqual(observed,pins);
for(const [name,run] of cases(draft,snapshot,l1,l2,pins,sourcePins))test(name,run);
test('pinned asset loader rejects unlisted paths',()=>{assert.deepEqual(readPinnedAsset(pins[0][0]),pins[0]);for(const path of ['../a.svg','docs/hsk1-listening-l3-assets/unknown.svg','https://example.org/a.svg'])assert.throws(()=>readPinnedAsset(path));assert.notEqual(gitBlob(Buffer.from('altered')),pins[0][1])});
