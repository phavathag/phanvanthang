import test from 'node:test';
import assert from 'node:assert/strict';
import {loadL1,validateL1,previewProjection,readPinnedAsset,gitBlob} from '../scripts/check-hsk1-listening-l1.mjs';
function cases(d,s,r,pins,sourcePins){
 const copy=x=>JSON.parse(JSON.stringify(x)),req=v=>{if(!v)throw Error("assertion")};
 const reject=fn=>{const x=copy(d),y=copy(s),z=copy(r),a=copy(pins);fn(x,y,z,a);let bad=false;try{validateL1(x,y,z,a,pins,sourcePins)}catch{bad=true}req(bad)};
 return [
 ["actual draft, exact inventory, immutable",()=>{const before=JSON.stringify([d,s,r,pins]);const o=validateL1(d,s,r,pins,pins,sourcePins);req(o.scoredDraftItems===5&&o.pictureAssets===18&&o.tokenOccurrences===17&&o.integration==="BLOCKED"&&JSON.stringify([d,s,r,pins])===before)}],
 ["preview excludes transcript, alt descriptions, keys, feedback and audio",()=>{const p=previewProjection(d);const out=JSON.stringify(p);req(p.items.length===6&&p.items.every(x=>x.options.length===3)&&p.items[0].example&&!p.items[1].example&&!p.playable&&!p.scoringAllowed&&!["script","pinyin","referenceIds","answerId","feedbackVi","altVi","audio","鸡蛋","Bốn quả trứng"].some(w=>out.includes(w)))}],
 ["reject ready audio or remote fallback",()=>{reject(x=>x.audioPolicy.renderedAudio=true);reject(x=>x.audioPolicy.localVoiceVerified=true);reject(x=>x.audioPolicy.remoteFallbackAllowed=true);reject(x=>x.part.items[0].audio="fake.mp3")}],
 ["reject guessed repeat count/timing",()=>{reject(x=>x.audioPolicy.playbackCount=2);reject(x=>x.audioPolicy.timingVerified=true)}],
 ["reject slot and ID drift",()=>{reject(x=>x.part.items[0].slot=21);reject(x=>x.part.items[0].id=r.part.items[0].id)}],
 ["reject missing example or item",()=>{reject(x=>delete x.part.example);reject(x=>x.part.items.pop())}],
 ["reject bad answer or option set",()=>{reject(x=>x.part.items[0].answerId="D");reject(x=>x.part.items[0].options.pop());reject(x=>x.part.items[0].options[1].id="A")}],
 ["reject unexpected path or pin",()=>{reject(x=>x.part.example.options[0].path="../a.svg");reject(x=>x.part.example.options[0].gitBlob="0".repeat(64));reject((x,y,z,a)=>a[0][2]++)}],
 ["reject invalid visual metadata",()=>{reject(x=>x.part.example.options[0].width=120);reject(x=>x.part.example.options[0].altVi="");reject(x=>x.part.example.options[1].altVi=x.part.example.options[0].altVi)}],
 ["reject fabricated approval, rights or source proof",()=>{reject(x=>x.gates.audioReview="approved");reject(x=>x.part.example.options[0].rights="approved");reject(x=>x.approval="APPROVED");reject(x=>x.sourceEvidence.fullSampleVerified=true)}],
 ["reject altered snapshot or reading boundary",()=>{reject((x,y)=>y.levels[0].main.listening=25);reject((x,y,z)=>z.part.items[0].slot=1);reject(x=>x.readingR1Blob="0".repeat(64))}],
 ["reject unknown token, Hanzi or missing Pinyin",()=>{reject(x=>x.part.items[0].script.referenceIds[0]=300);reject(x=>x.part.items[0].script.zh+="书");reject(x=>x.part.items[0].script.pinyin="")}],
 ["reject duplicate prompt/inventory drift",()=>{reject(x=>x.part.items[1].script=copy(x.part.items[0].script));reject(x=>x.vocabulary.pop());reject(x=>x.vocabulary[0].syllabusPdfPage=88)}],
 ["report only aggregates, no key or source text",()=>{const o=validateL1(d,s,r,pins,pins,sourcePins);const out=JSON.stringify(o);req(!["answerId","feedbackVi","altVi","鸡蛋",".svg"].some(w=>out.includes(w))&&o.scoreConversionAllowed===false&&o.fullSampleVerified===false)}]
 ];
}
const {draft,snapshot,reading,observed,pins,sourcePins}=loadL1();
assert.deepEqual(observed,pins);
for(const [name,run] of cases(draft,snapshot,reading,pins,sourcePins))test(name,run);
test('asset loader requires exact allowlisted path and hash',()=>{assert.deepEqual(readPinnedAsset(pins[0][0]),pins[0]);for(const path of ['../a.svg','docs/hsk1-listening-l1-assets/unknown.svg','https://example.org/a.svg'])assert.throws(()=>readPinnedAsset(path));assert.notEqual(gitBlob(Buffer.from('altered')),pins[0][1])});
