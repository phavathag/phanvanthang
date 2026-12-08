import test from 'node:test';
import assert from 'node:assert/strict';
import {loadClassifiers,validateClassifiers,validateClassifierMarkdown,verifyClassifierReference} from '../scripts/check-hsk1-grammar-classifier-supplement.mjs';
const mutations=[["approval",x=>x.status="approved"],
["stale word audit",x=>x.wordAuditBlob="0".repeat(64)],
["stale interrogative",x=>x.interrogativeBlob="0".repeat(64)],
["stale pronoun",x=>x.pronounBlob="0".repeat(64)],
["missing target",x=>x.group.targets.pop()],
["wrong reverse ID",x=>x.group.reverseId="R1-386-12"],
["wrong existing link",x=>x.existing[0].exampleIds=["fake"]],
["missing example",x=>x.examples.pop()],
["merge two senses of 块",x=>x.examples[4].kind="piece"],
["wrong target index",x=>x.examples[0].targetIndex=0],
["wrong frame",x=>{const e=x.examples[3];e.tokens[e.targetIndex+1]={...x.examples[4].tokens.at(-1)};e.hanzi=e.tokens.map(t=>t.hanzi).join("")+"。";e.pinyinStandard="Wǒ xiǎng chī yī kuài qián."}],
["wrong Hanzi",x=>x.examples[0].hanzi="妹妹有书。"],
["merged Pinyin",x=>x.examples[0].pinyinStandard=x.examples[0].pinyinStandard.replaceAll(" ","")],
["reference ID conflict",x=>x.examples[0].tokens[0].referenceId=221],
["official number",x=>x.examples[0].tokens[0].officialNumber=1],
["wrong key in bounds",x=>x.examples[0].question.correctIndex=0],
["duplicate labels",x=>x.examples[0].question.options[0].labelVi=x.examples[0].question.options[1].labelVi],
["unbalanced keys",x=>{const q=x.examples[0].question;[q.options[0],q.options[1]]=[q.options[1],q.options[0]];q.correctIndex=0}],
["premature record",x=>x.examples[0].status="recorded"],
["premature gate",x=>x.pendingGates[0].status="recorded"]];
test('exact classifier targets, prior corpus and Markdown',()=>{const {data,audit,actualPins,prior,markdown}=loadClassifiers();assert.deepEqual(validateClassifiers(data,audit,actualPins,prior),{"integrity":"PASS","examples":6,"questions":6,"targets":5,"linkedTargets":3,"tokens":34,"distinctReferenceIds":27,"priorExamples":177,"keyPositions":[2,2,2],"pendingRecords":12,"pendingGates":6,"approval":"NOT IMPORTED / NOT APPROVED","sourceCheck":"NOT_RUN"});assert.equal(validateClassifierMarkdown(data,markdown),true);});
for(const [name,mutate] of mutations)test('reject '+name,()=>{const {data,audit,actualPins,prior}=loadClassifiers();mutate(data);assert.throws(()=>validateClassifiers(data,audit,actualPins,prior));});
test('reject missing prior example',()=>{const {data,audit,actualPins,prior}=loadClassifiers();assert.throws(()=>validateClassifiers(data,audit,actualPins,prior.slice(1)),/prior corpus/);});
test('reject duplicate old sentence',()=>{const {data,audit,actualPins,prior}=loadClassifiers();prior[0].hanzi=data.examples[0].hanzi;assert.throws(()=>validateClassifiers(data,audit,actualPins,prior),/duplicate sentence/);});
test('reject Markdown drift',()=>{const {data,markdown}=loadClassifiers();assert.throws(()=>validateClassifierMarkdown(data,markdown.replace(data.examples[0].meaningVi,'Sai nội dung')));});
test('reject invalid source projection',()=>{const {data}=loadClassifiers();assert.throws(()=>verifyClassifierReference(data,[]));});
