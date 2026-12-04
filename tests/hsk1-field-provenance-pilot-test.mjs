import test from 'node:test';
import assert from 'node:assert/strict';
import {loadFieldPilot,validateFieldPilot,verifyFieldReference,validateFieldMarkdown} from '../scripts/check-hsk1-field-provenance-pilot.mjs';
const mutations=[["approve",x=>x.status="approved"],
["gate",x=>x.gates[2].status="recorded"],
["official ordinal",x=>x.ordinalPolicy="official-id"],
["stale pin",x=>x.pins[Object.keys(x.pins)[0]]="0".repeat(64)],
["copy source POS policy",x=>x.fields[3].policy="copy-source"],
["claim independent",x=>x.rows[0].meaningOrigin="independent"],
["rights approved",x=>x.rows[0].rights="approved"],
["reference ID",x=>x.rows[0].referenceId=47],
["Pinyin mutation",x=>x.rows[0].pinyin="duó"],
["raw source field",x=>x.rows[0].meaning_vi="private"],
["official number field",x=>x.rows[0].officialNumber=46],
["missing word",x=>x.rows.pop()],
["merge 块 senses",x=>x.rows[4].senses.pop()],
["missing link",x=>x.rows[11].senses[0].exampleIds.pop()],
["wrong link",x=>x.rows[0].senses[0].exampleIds=[x.rows[1].senses[0].exampleIds[0]]],
["duplicate link",x=>x.rows[0].senses[1].exampleIds=x.rows[0].senses[0].exampleIds.slice()],
["empty gloss",x=>x.rows[0].senses[0].glossVi=" "],
["duplicate gloss",x=>x.rows[0].senses[1].glossVi=x.rows[0].senses[0].glossVi],
["wrong dictionary",x=>x.rows[0].webUrl="https://example.com"],
["ignore POS discrepancy",x=>x.rows[0].readingOrPosNote="context-only"]];
test('exact pilot, identity and Markdown',()=>{const {data,inputs,pins,markdown}=loadFieldPilot();assert.deepEqual(validateFieldPilot(data,inputs,pins),{"integrity":"PASS","sourceWords":300,"examples":38,"questions":38,"tokens":178,"distinctReferenceIds":87,"pilotWords":12,"contextualSenses":16,"linkedExamples":17,"remainingTokenIds":75,"remainingSourceWords":288,"sourceCheck":"NOT_RUN","rights":"pending","migration":"BLOCKED","approval":"NOT IMPORTED / NOT APPROVED"});assert.equal(validateFieldMarkdown(data,markdown),true);});
for(const [name,mutate] of mutations)test('reject '+name,()=>{const {data,inputs,pins}=loadFieldPilot();mutate(data);assert.throws(()=>validateFieldPilot(data,inputs,pins));});
test('reject missing source projection',()=>{const {data,inputs}=loadFieldPilot();assert.throws(()=>verifyFieldReference(data,inputs,[]));});
test('reject Markdown drift',()=>{const {data,markdown}=loadFieldPilot();assert.throws(()=>validateFieldMarkdown(data,markdown.replace(data.rows[0].senses[0].glossVi,'Sai nội dung')));});
test('reject swapped examples for distinct meanings of 块',()=>{const {data,inputs,pins}=loadFieldPilot(),s=data.rows[4].senses;[s[0].exampleIds,s[1].exampleIds]=[s[1].exampleIds,s[0].exampleIds];assert.throws(()=>validateFieldPilot(data,inputs,pins),/exact contextual evidence/);});
test('reject changed CC-CEDICT locator',()=>{const {data,inputs,pins}=loadFieldPilot();data.rows[0].cedictLines=[1];assert.throws(()=>validateFieldPilot(data,inputs,pins),/exact contextual evidence/);});
