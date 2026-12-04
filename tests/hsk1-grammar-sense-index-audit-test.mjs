import test from 'node:test';
import assert from 'node:assert/strict';
import {loadSenseAudit,validateSenseAudit,validateSenseMarkdown} from '../scripts/check-hsk1-grammar-sense-index-audit.mjs';
const mutations=[["approved",x=>x.status="approved"],
["fake definition table",x=>x.source.definitionTable="VERIFIED"],
["false definition",x=>x.groups[0].officialDefinitionVerified=true],
["assign 呢 indices",x=>x.groups[4].mapping="category-aligned"],
["swap 呢 numbers",x=>x.groups[4].labels.reverse()],
["wrong category",x=>x.groups[1].category="时间副词"],
["wrong later index",x=>x.groups[0].later=["再2：HSK1"]],
["invented function",x=>x.groups[0].examples[0].function="sequence"],
["wrong question",x=>x.groups[0].examples[0].questionId="fake"],
["invented related evidence",x=>x.groups[1].relatedIds.push("fake")],
["missing token evidence",x=>x.groups[2].tokenIds.pop()],
["missing group",x=>x.groups.pop()],
["wrong pin",x=>x.pins[Object.keys(x.pins)[0]]="0".repeat(64)],
["false verified inventory",x=>x.inventory.verifiedDefinitions=7]];
test('exact evidence, unresolved definitions, and Markdown',()=>{const {data,base,units,prior,pins,markdown}=loadSenseAudit();assert.deepEqual(validateSenseAudit(data,base,units,prior,pins),{"integrity":"PASS","groups":5,"labels":7,"primaryExamples":12,"primaryQuestions":12,"categoryAlignedLabels":3,"candidateOnlyLabels":1,"unmappedLabels":3,"verifiedDefinitions":0,"corpusExamples":183,"approval":"NOT IMPORTED / NOT APPROVED"});assert.equal(validateSenseMarkdown(data,markdown),true);});
for(const [name,mutate] of mutations)test('reject '+name,()=>{const {data,base,units,prior,pins}=loadSenseAudit();mutate(data);assert.throws(()=>validateSenseAudit(data,base,units,prior,pins));});
test('reject missing corpus evidence',()=>{const {data,base,units,prior,pins}=loadSenseAudit();assert.throws(()=>validateSenseAudit(data,base,units,prior.slice(1),pins),/corpus scope/);});
test('reject missing exact token in primary',()=>{const {data,base,units,prior,pins}=loadSenseAudit();units.find(u=>u.id==='hsk1-grammar-partial-10').examples[0].tokens=[];assert.throws(()=>validateSenseAudit(data,base,units,prior,pins),/primary evidence/);});
test('reject Markdown drift',()=>{const {data,markdown}=loadSenseAudit();assert.throws(()=>validateSenseMarkdown(data,markdown.replace(data.groups[0].note,'Sai nội dung')));});
