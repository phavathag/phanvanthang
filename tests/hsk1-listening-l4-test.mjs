import test from 'node:test';
import assert from 'node:assert/strict';
import {loadL4,validateL4,validateCoverage,previewProjection,listeningFields} from '../scripts/check-hsk1-listening-l4.mjs';
function cases(d,s,l1,l2,l3,pins,r1,r24,r3){
 const copy=x=>JSON.parse(JSON.stringify(x)),req=v=>{if(!v)throw Error("assertion")};
 const reject=fn=>{const a=copy(d),b=copy(s),c=copy(l1),e=copy(l2),f=copy(l3);fn(a,b,c,e,f);let bad=false;try{validateL4(a,b,c,e,f,pins)}catch{bad=true}req(bad)};
 const rejectCoverage=fn=>{const a=[r1,r24,r3,l1,l2,l3,d].map(copy);fn(a);let bad=false;try{validateCoverage(...a)}catch{bad=true}req(bad)};
 return [
 ["actual L4 immutable and complete 40-slot draft coverage",()=>{const before=JSON.stringify([d,s,l1,l2,l3,r1,r24,r3]);const o=validateL4(d,s,l1,l2,l3,pins),c=validateCoverage(r1,r24,r3,l1,l2,l3,d);req(o.scoredDraftItems===5&&o.textFields===30&&o.tokenOccurrences===135&&o.referenceIds===53&&c.totalDraftSlots===40&&c.examples===7&&c.uniqueItemIds===47&&!c.scoringAllowed&&JSON.stringify([d,s,l1,l2,l3,r1,r24,r3])===before)}],
 ["preview omits spoken passage, question, keys and feedback",()=>{const v=previewProjection(d),out=JSON.stringify(v);const forbidden=new Set(["passage","question","answerId","feedbackVi","referenceIds","audio"]);function noForbiddenKeys(x){return !x||typeof x!=="object"||Object.keys(x).every(k=>!forbidden.has(k)&&noForbiddenKeys(x[k]));}req(v.items.length===6&&v.items[0].example&&!v.items[1].example&&!v.playable&&!v.scoringAllowed&&v.items.every(x=>x.options.length===3)&&noForbiddenKeys(v)&&!out.includes("说话人")&&!out.includes("我哥哥"))}],
 ["reject audio/fallback/timing/repetition claims",()=>{reject(x=>x.audioPolicy.renderedAudio=true);reject(x=>x.audioPolicy.remoteFallbackAllowed=true);reject(x=>x.audioPolicy.localVoiceVerified=true);reject(x=>x.audioPolicy.playbackCount=2);reject(x=>x.audioPolicy.timingVerified=true);reject(x=>x.part.example.audio="demo.mp3")}],
 ["reject missing example or item",()=>{reject(x=>delete x.part.example);reject(x=>x.part.items.pop())}],
 ["reject slot drift or cross-part ID collision",()=>{reject(x=>x.part.items[0].slot=11);reject((x,y,z)=>x.part.items[0].id=z.part.items[0].id)}],
 ["reject swapped or absent passage/question",()=>{reject(x=>delete x.part.items[0].question);reject(x=>{const i=x.part.items[0];[i.passage,i.question]=[i.question,i.passage]});reject(x=>x.part.items[0].question.zh=x.part.items[0].question.zh.replace("？","。"))}],
 ["reject repeated passage or question",()=>{reject(x=>x.part.items[1].passage=copy(x.part.items[0].passage));reject(x=>x.part.items[1].question=copy(x.part.items[0].question))}],
 ["reject echo/duplicate option and invalid key",()=>{reject(x=>x.part.items[0].options[1].text=copy(x.part.items[0].options[0].text));reject(x=>x.part.items[0].options[0].text=copy(x.part.items[0].passage));reject(x=>x.part.items[0].answerId="D")}],
 ["reject missing or malformed options",()=>{reject(x=>x.part.items[0].options.pop());reject(x=>x.part.items[0].options[1].id="A")}],
 ["reject ID or Hanzi reconstruction drift",()=>{reject(x=>x.part.items[0].passage.referenceIds[0]=300);reject(x=>x.part.items[0].question.zh+="书")}],
 ["reject invalid Pinyin in any spoken/visible field",()=>{reject(x=>x.part.items[0].passage.pinyin="");reject(x=>x.part.items[0].question.pinyin+="书");reject(x=>x.part.items[0].options[0].text.pinyin="")}],
 ["reject vocabulary inventory/locator drift",()=>{reject(x=>x.vocabulary.pop());reject(x=>x.vocabulary[0].syllabusPdfPage=88);reject(x=>x.vocabulary[1].referenceId=x.vocabulary[0].referenceId)}],
 ["reject fabricated full sample/rights/approval",()=>{reject(x=>x.gates.rights="approved");reject(x=>x.approval="APPROVED");reject(x=>x.sourceEvidence.fullSampleVerified=true);reject(x=>x.sourceEvidence.rawSourceIdentityVerified=true)}],
 ["reject altered snapshot, prior and pin",()=>{reject((x,y)=>y.levels[0].main.reading=25);reject((x,y,z)=>z.part.items[0].slot=16);reject((x,y,z,w,e)=>e.part.items[0].slot=16);reject(x=>x.priorL3Blob="0".repeat(64))}],
 ["aggregate rejects missing slot or duplicate reading ID",()=>{rejectCoverage(a=>a[0].part.items.pop());rejectCoverage(a=>a[0].part.items[0].id=a[3].part.items[0].id);rejectCoverage(a=>a[6].part.items[0].slot=15)}],
 ["aggregate rejects scored example, extra example and accidental audio",()=>{rejectCoverage(a=>a[6].part.example.slot=16);rejectCoverage(a=>a[1].parts[1].example=copy(a[0].part.example));rejectCoverage(a=>a[4].part.items[0].audio="test.wav");rejectCoverage(a=>a[4].audioPolicy.localVoiceVerified=true)}],
 ["aggregate rejects imported or approved content",()=>{rejectCoverage(a=>a[0].approval="APPROVED");rejectCoverage(a=>a[6].status="published");rejectCoverage(a=>a[6].gates.owner="approved")}],
 ["lexical field collection and aggregate-only report",()=>{const f=listeningFields(d),o=validateL4(d,s,l1,l2,l3,pins);req(f.length===30&&f.reduce((n,x)=>n+x.referenceIds.length,0)===135&&!["answerId","feedbackVi","说话人","pinyin"].some(k=>JSON.stringify(o).includes(k))&&!o.scoreConversionAllowed)}]
 ];
}
const {draft,snapshot,l1,l2,l3,pins,r1,r24,r3}=loadL4();
for(const [name,run] of cases(draft,snapshot,l1,l2,l3,pins,r1,r24,r3))test(name,run);
test('pinned loader covers all slots without authorizing runtime',()=>{const r=validateCoverage(r1,r24,r3,l1,l2,l3,draft);assert.equal(r.totalDraftSlots,40);assert.equal(r.uniqueItemIds,47);assert.equal(r.integration,'BLOCKED');assert.equal(r.renderedAudioFiles,0)});
