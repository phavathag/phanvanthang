import test from 'node:test';
import assert from 'node:assert/strict';
import {loadEditorial,validateEditorial,validateEditorialMarkdown,verifyEditorialReference} from '../scripts/check-hsk1-grammar-supplement-editorial-review.mjs';
const mutations=[["approval",x=>x.status="approved"],
["false independent review",x=>x.reviewMode="independent"],
["wrong pin",x=>x.pins[Object.keys(x.pins)[0]]="0".repeat(64)],
["close sense mapping",x=>x.source.numberedSenseDefinitions="verified"],
["leak translation",x=>x.assessmentPolicy.beforeAnswer.push("meaningVi")],
["fake exam score",x=>x.assessmentPolicy.score="hsk-exam"],
["missing row",x=>x.rows.pop()],
["wrong question ID",x=>x.rows[0].questionId=x.rows[1].questionId],
["wrong in-range answer",x=>x.rows[0].answerIndex=0],
["wrong answer label",x=>x.rows[0].answerLabel="学校"],
["blank review",x=>x.rows[0].noteVi=" "],
["premature row",x=>x.rows[0].status="recorded"],
["drop revision",x=>x.rows[1].patches=[]],
["change immutable Hanzi",x=>x.rows[1].patches[0].field="hanzi"],
["stale before",x=>x.rows[1].patches[0].before="old"],
["no-op patch",x=>x.rows[1].patches[0].after=x.rows[1].patches[0].before],
["duplicate option",x=>x.rows[6].patches[0].after[0]=x.rows[6].patches[0].after[1]],
["change correct option",x=>x.rows[6].patches[0].after[2].labelVi="Số học sinh"],
["premature gate",x=>x.pendingGates[0].status="recorded"]];
test('exact editorial proposals and Markdown',()=>{const {data,drafts,sense,pins,markdown}=loadEditorial();assert.deepEqual(validateEditorial(data,drafts,sense,pins).report,{"integrity":"PASS","examples":38,"questions":38,"proposedRevisions":9,"retainedDrafts":29,"tokens":178,"distinctReferenceIds":87,"sourceCheck":"NOT_RUN","approval":"NOT IMPORTED / NOT APPROVED"});assert.equal(validateEditorialMarkdown(data,markdown),true);});
for(const [name,mutate] of mutations)test('reject '+name,()=>{const {data,drafts,sense,pins}=loadEditorial();mutate(data);assert.throws(()=>validateEditorial(data,drafts,sense,pins));});
test('preview hides keys and explanations, does not modify drafts',()=>{const {data,drafts,sense,pins}=loadEditorial(),before=JSON.stringify(drafts),{preview}=validateEditorial(data,drafts,sense,pins);assert.equal(preview.length,38);for(const p of preview)assert.deepEqual(Object.keys(p).sort(),['contextVi','exampleId','hanzi','options','promptVi','questionId']);assert.equal(JSON.stringify(drafts),before);assert.deepEqual(validateEditorial(data,drafts,sense,pins).preview,preview);});
test('reject Markdown drift',()=>{const {data,markdown}=loadEditorial();assert.throws(()=>validateEditorialMarkdown(data,markdown.replace(data.rows[0].noteVi,'Sai nội dung')));});
test('reject missing source projection',()=>{const {drafts}=loadEditorial();assert.throws(()=>verifyEditorialReference(drafts,[]));});
