import test from 'node:test';
import assert from 'node:assert/strict';
import {loadPronouns,validatePronouns,validatePronounMarkdown,verifyPronounReference} from '../scripts/check-hsk1-grammar-pronoun-supplement.mjs';
const mutations=[["approval",x=>x.status="approved"],
["wrong audit pin",x=>x.wordAuditBlob="0".repeat(64)],
["wrong interrogative pin",x=>x.interrogativeBlob="0".repeat(64)],
["missing group target",x=>x.groups[0].targets.pop()],
["wrong link",x=>x.existing[0].exampleIds=["fake"]],
["missing example",x=>x.examples.pop()],
["wrong function",x=>x.examples[0].kind="courteous"],
["wrong unit",x=>x.examples[0].unitId=x.groups[1].unitId],
["wrong target",x=>x.examples[0].targetIndex=1],
["wrong Hanzi",x=>x.examples[0].hanzi="我是老师。"],
["merged Pinyin",x=>x.examples[0].pinyinStandard=x.examples[0].pinyinStandard.replaceAll(" ","")],
["wrong reference",x=>x.examples[0].tokens[0].referenceId=1],
["official number",x=>x.examples[0].tokens[0].officialNumber=1],
["duplicate options",x=>x.examples[0].question.options[0]=x.examples[0].question.options[1]],
["invalid key",x=>x.examples[0].question.correctIndex=3],
["unbalanced keys",x=>x.examples.forEach(e=>e.question.correctIndex=0)],
["premature record",x=>x.examples[0].status="recorded"],
["premature gate",x=>x.pendingGates[0].status="recorded"]];
test('exact prior corpus, draft and Markdown',()=>{const {data,audit,actualPins,prior,markdown}=loadPronouns();assert.deepEqual(validatePronouns(data,audit,actualPins,prior),{"integrity":"PASS","examples":16,"questions":16,"targets":16,"linkedTargets":8,"tokens":71,"distinctReferenceIds":51,"priorExamples":161,"keyPositions":[6,5,5],"pendingRecords":32,"pendingGates":6,"approval":"NOT IMPORTED / NOT APPROVED","sourceCheck":"NOT_RUN"});assert.equal(validatePronounMarkdown(data,markdown),true);});
for(const [name,mutate] of mutations)test('reject '+name,()=>{const {data,audit,actualPins,prior}=loadPronouns();mutate(data);assert.throws(()=>validatePronouns(data,audit,actualPins,prior));});
test('reject missing prior example',()=>{const {data,audit,actualPins,prior}=loadPronouns();assert.throws(()=>validatePronouns(data,audit,actualPins,prior.slice(1)),/prior corpus/);});
test('reject duplicate old sentence',()=>{const {data,audit,actualPins,prior}=loadPronouns();prior[0].hanzi=data.examples[0].hanzi;assert.throws(()=>validatePronouns(data,audit,actualPins,prior),/duplicate sentence/);});
test('reject Markdown drift',()=>{const {data,markdown}=loadPronouns();assert.throws(()=>validatePronounMarkdown(data,markdown.replace(data.examples[0].meaningVi,'Sai nội dung')));});
test('reject missing source projection',()=>{const {data}=loadPronouns();assert.throws(()=>verifyPronounReference(data,[]));});
