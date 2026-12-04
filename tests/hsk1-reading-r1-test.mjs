import test from 'node:test';
import assert from 'node:assert/strict';
import {loadR1,validateR1,combinedFields,readPinnedAsset,gitBlob} from '../scripts/check-hsk1-reading-r1.mjs';
function cases(d,s,p,r,pins,sourcePins){
 const copy=x=>JSON.parse(JSON.stringify(x)),req=v=>{if(!v)throw Error("assertion")};
 const reject=fn=>{const x=copy(d),y=copy(s),z=copy(p),w=copy(r),a=copy(pins);fn(x,y,z,w,a);let bad=false;try{validateR1(x,y,z,w,a,pins,sourcePins)}catch{bad=true}req(bad)};
 return [
 ["actual R1 draft, immutable inputs",()=>{const before=JSON.stringify([d,s,p,r,pins]),o=validateR1(d,s,p,r,pins,pins,sourcePins);req(o.scoredItems===5&&o.examples===1&&o.pictureAssets===6&&o.assetBytes===6252&&o.referenceIds===19&&o.tokenOccurrences===32&&o.combinedReadingItems===20&&o.integration==="BLOCKED"&&JSON.stringify([d,s,p,r,pins])===before)}],
 ["reject duplicate key including example",()=>{reject(x=>x.part.items[0].answerId=x.part.example.answerId);reject(x=>x.part.items[1].answerId=x.part.items[0].answerId)}],
 ["reject malformed key",()=>reject(x=>x.part.items[0].answerId="AA")],
 ["reject slot and ID drift",()=>{reject(x=>x.part.items[0].slot=26);reject(x=>x.part.items[0].id=p.parts[0].items[0].id)}],
 ["reject missing demo/item/option",()=>{reject(x=>delete x.part.example);reject(x=>x.part.items.pop());reject(x=>x.part.options.pop())}],
 ["reject duplicate option ID",()=>reject(x=>x.part.options[1].id="A")],
 ["reject external or traversal path",()=>{reject(x=>x.part.options[0].path="https://example.org/a.svg");reject(x=>x.part.options[0].path="../a.svg")}],
 ["reject mutated manifest asset metadata",()=>{reject(x=>x.part.options[0].gitBlob="0".repeat(64));reject(x=>x.part.options[0].bytes++);reject(x=>x.part.options[0].width=100)}],
 ["reject observed asset pin mismatch",()=>{reject((x,y,z,w,a)=>a[0][1]="0".repeat(64));reject((x,y,z,w,a)=>a[0][2]++);reject((x,y,z,w,a)=>a.pop())}],
 ["reject missing/duplicate/markup alt",()=>{reject(x=>x.part.options[0].altVi="");reject(x=>x.part.options[1].altVi=x.part.options[0].altVi);reject(x=>x.part.options[0].altVi="<img>")}],
 ["reject rights and approval injection",()=>{reject(x=>x.part.options[0].rights="approved");reject(x=>x.gates.visualReview="approved");reject(x=>x.gates.accessibility="approved");reject(x=>x.approval="APPROVED")}],
 ["reject prior and snapshot drift",()=>{reject((x,y)=>y.levels[0].main.reading=25);reject((x,y,z)=>z.parts[0].items[0].slot=21);reject((x,y,z,w)=>w.part.items[0].slot=21);reject(x=>x.r3Blob="0".repeat(64))}],
 ["reject invented full sample proof",()=>{reject(x=>x.sourceEvidence.fullSampleVerified=true);reject(x=>x.sourceEvidence.rawSourceIdentityVerified=true)}],
 ["reject unknown token or Hanzi drift",()=>{reject(x=>x.part.items[0].prompt.referenceIds[0]=300);reject(x=>x.part.items[0].prompt.zh+="书")}],
 ["reject missing or invalid pinyin",()=>{reject(x=>x.part.items[0].prompt.pinyin="");reject(x=>x.part.items[0].prompt.pinyin+="猫")}],
 ["reject duplicate prompt and inventory drift",()=>{reject(x=>x.part.items[1].prompt=copy(x.part.items[0].prompt));reject(x=>x.vocabulary.pop());reject(x=>x.vocabulary[0].syllabusPdfPage=88)}],
 ["report no keys, asset paths, content or score",()=>{const o=validateR1(d,s,p,r,pins,pins,sourcePins),v=JSON.stringify(o);req(!v.includes("answerId")&&!v.includes("altVi")&&!v.includes(d.part.items[0].prompt.zh)&&!v.includes(".svg")&&o.scoreConversionAllowed===false)}]
 ];
}
const {draft,snapshot,prior,r3,observed,pins,sourcePins}=loadR1();
assert.deepEqual(observed,pins);
for(const [name,run] of cases(draft,snapshot,prior,r3,pins,sourcePins))test(name,run);
test('combined reading field collection',()=>{const f=combinedFields(prior,r3,draft);assert.equal(f.length,55);assert.equal(f.reduce((n,x)=>n+x.referenceIds.length,0),201)});
test('asset loader accepts only fixed IDs and exact pins',()=>{assert.deepEqual(readPinnedAsset('A'),pins[0]);for(const id of ['../a','a','G','AA'])assert.throws(()=>readPinnedAsset(id));assert.notEqual(gitBlob(Buffer.from('altered')),pins[0][1])});
