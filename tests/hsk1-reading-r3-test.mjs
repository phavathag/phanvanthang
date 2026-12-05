import test from 'node:test';
import {loadR3,validateR3} from '../scripts/check-hsk1-reading-r3.mjs';
function cases(d,s,p){
 const copy=x=>JSON.parse(JSON.stringify(x));
 const req=v=>{if(!v)throw Error("assertion failed")};
 const reject=fn=>{const x=copy(d),y=copy(s),z=copy(p);fn(x,y,z);let bad=false;try{validateR3(x,y,z)}catch{bad=true}req(bad)};
 return [
 ["actual R3 and prior pilot, no mutations",()=>{const before=JSON.stringify([d,s,p]),r=validateR3(d,s,p);req(r.scoredItems===5&&r.examples===1&&r.combinedReadingItems===15&&r.textFields===12&&r.tokenOccurrences===47&&r.referenceIds===35&&r.missingReadingParts.join()==="1"&&r.integration==="BLOCKED"&&JSON.stringify([d,s,p])===before)}],
 ["reject missing blank",()=>reject(x=>x.part.items[0].prompt.zh=x.part.items[0].prompt.zh.replace("□",""))],
 ["reject duplicated blank",()=>reject(x=>x.part.items[0].prompt.zh+="□")],
 ["reject missing Pinyin blank",()=>reject(x=>x.part.items[0].prompt.pinyin=x.part.items[0].prompt.pinyin.replace("□",""))],
 ["reject misplaced blank in Hanzi",()=>reject(x=>x.part.items[0].prompt.zh="□"+x.part.items[0].prompt.zh.replace("□",""))],
 ["reject shifted token boundary",()=>reject(x=>x.part.items[0].prompt.blankAfterToken--)],
 ["reject unknown token",()=>reject(x=>x.part.items[0].prompt.referenceIds[0]=300)],
 ["reject token reconstruction drift",()=>reject(x=>x.part.items[0].prompt.zh+="书")],
 ["reject duplicate option",()=>reject(x=>x.part.options[1].text=copy(x.part.options[0].text))],
 ["reject wrong option ID",()=>reject(x=>x.part.options[0].id="G")],
 ["reject multi-token option",()=>reject(x=>x.part.options[0].text.referenceIds.push(x.part.options[0].text.referenceIds[0]))],
 ["reject reuse of demo key",()=>reject(x=>x.part.items[0].answerId=x.part.example.answerId)],
 ["reject reuse of scored key",()=>reject(x=>x.part.items[1].answerId=x.part.items[0].answerId)],
 ["reject missing example, item or invalid slot",()=>{reject(x=>delete x.part.example);reject(x=>x.part.items.pop());reject(x=>x.part.items[0].slot=30)}],
 ["reject prior slot drift and ID collision",()=>{reject((x,y,z)=>z.parts[0].items[0].slot=31);reject(x=>x.part.items[0].id=p.parts[0].items[0].id)}],
 ["reject bad inventory and locator",()=>{reject(x=>x.vocabulary.pop());reject(x=>x.vocabulary[1].referenceId=x.vocabulary[0].referenceId);reject(x=>x.vocabulary[0].syllabusPdfPage=79)}],
 ["reject approval and source evidence injection",()=>{reject(x=>x.approval="APPROVED");reject(x=>x.gates.languageReview="approved");reject(x=>x.sourceEvidence.fullSampleVerified=true);reject(x=>x.sourceEvidence.rawSourceIdentityVerified=true)}],
 ["reject changed source pins and snapshot",()=>{reject(x=>x.priorPilotBlob="0".repeat(64));reject(x=>x.snapshotBlob="0".repeat(64));reject((x,y)=>y.levels[0].main.reading=25)}],
 ["reject duplicate prompt",()=>reject(x=>x.part.items[1].prompt=copy(x.part.items[0].prompt))],
 ["report excludes answer, text, score or approval",()=>{const r=validateR3(d,s,p),out=JSON.stringify(r);req(!out.includes("answerId")&&!out.includes("feedbackVi")&&!out.includes(d.part.items[0].prompt.zh)&&r.scoreConversionAllowed===false&&r.approval==="NOT IMPORTED / NOT APPROVED")}]
 ];
}
const {draft,snapshot,prior}=loadR3();
for(const [name,run] of cases(draft,snapshot,prior))test(name,run);
