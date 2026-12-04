import test from 'node:test';
import assert from 'node:assert/strict';
import {loadInterrogatives,validateInterrogatives,validateInterrogativeMarkdown,verifyInterrogativeReference} from '../scripts/check-hsk1-grammar-interrogative-supplement.mjs';
const mutations=[["approval",x=>x.status="approved"],
["stale audit",x=>x.wordAuditBlob="0".repeat(64)],
["remove target",x=>x.targets.pop()],
["missing example",x=>x.examples.pop()],
["wrong existing link",x=>x.existingTarget.exampleIds.pop()],
["wrong reading",x=>x.sentenceReadings["谁"]="shuí"],
["wrong target index",x=>x.examples[0].targetIndex=0],
["wrong Hanzi",x=>x.examples[0].hanzi="你多大？"],
["wrong Pinyin",x=>x.examples[0].pinyinStandard="Nǐmèimeiduōdà?"],
["wrong ID",x=>x.examples[0].tokens[0].referenceId=1],
["official number",x=>x.examples[0].tokens[0].officialNumber=1],
["wrong key",x=>x.examples[0].question.correctIndex=0],
["duplicate labels",x=>x.examples[0].question.options[0].labelVi=x.examples[0].question.options[1].labelVi],
["premature gate",x=>x.pendingGates[0].status="recorded"],
["premature record",x=>x.examples[0].status="recorded"],
["wrong function",x=>x.examples[0].kind="quantity"],
["unbalanced keys",x=>{let q=x.examples[0].question;[q.options[0],q.options[1]]=[q.options[1],q.options[0]];q.correctIndex=0}]];
test('exact interrogative draft, prior corpus, and Markdown',()=>{const {data,audit,auditPin,prior,markdown}=loadInterrogatives();assert.deepEqual(validateInterrogatives(data,audit,auditPin,prior),{"integrity":"PASS","examples":12,"questions":12,"targets":10,"tokens":59,"distinctReferenceIds":41,"priorExamples":149,"keyPositions":[4,4,4],"pendingRecords":24,"pendingGates":6,"approval":"NOT IMPORTED / NOT APPROVED","sourceCheck":"NOT_RUN"});assert.equal(validateInterrogativeMarkdown(data,markdown),true);});
for(const [name,mutate] of mutations)test('reject '+name,()=>{const {data,audit,auditPin,prior}=loadInterrogatives();mutate(data);assert.throws(()=>validateInterrogatives(data,audit,auditPin,prior));});
test('reject incomplete prior corpus',()=>{const {data,audit,auditPin,prior}=loadInterrogatives();assert.throws(()=>validateInterrogatives(data,audit,auditPin,prior.slice(1)),/prior corpus/);});
test('reject duplicate prior sentence',()=>{const {data,audit,auditPin,prior}=loadInterrogatives();prior[0].hanzi=data.examples[0].hanzi;assert.throws(()=>validateInterrogatives(data,audit,auditPin,prior),/duplicate sentence/);});
test('reject Markdown drift',()=>{const {data,markdown}=loadInterrogatives();assert.throws(()=>validateInterrogativeMarkdown(data,markdown.replace(data.examples[0].meaningVi,'Sai nội dung')));});
test('reject invalid source projection',()=>{const {data}=loadInterrogatives();assert.throws(()=>verifyInterrogativeReference(data,[]));});
