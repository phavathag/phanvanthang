import test from 'node:test';
import assert from 'node:assert/strict';
import {loadWordAudit,validateWordAudit,validateWordMarkdown,verifyWords,buildWordEvidence} from '../scripts/check-hsk1-grammar-word-class-audit.mjs';
test('word-class audit exact snapshots and Markdown',()=>{const {data,base,actualPins,evidence,markdown}=loadWordAudit();const result=validateWordAudit(data,base,actualPins,evidence);assert.equal(result.terms,43);assert.equal(result.inUnit,12);assert.equal(result.notInUnit,31);assert.equal(result.approval,'NOT IMPORTED / NOT APPROVED');assert.equal(validateWordMarkdown(data,markdown),true);});
const mutations=[["approved",d=>d.status="approved"],
["wrong group order",d=>d.groups[0].terms.reverse()],
["missing term",d=>d.rows.pop()],
["false target",d=>d.rows[0].inUnitTargets=true],
["fabricated token evidence",d=>d.rows[0].partialIds.push("invented")],
["wrong source ID",d=>d.rows[0].referenceId=d.rows[1].referenceId],
["incorrect source evidence category",d=>d.rows[0].sourceEvidence="approved"],
["wrong pin",d=>d.pins[Object.keys(d.pins)[0]]="0".repeat(64)],
["wrong inventory",d=>d.inventory.notInUnit=0],
["wrong reverse status",d=>d.approval="APPROVED"],
["invalid grammar reference",d=>d.rows[0].grammarRefs=["HSK1-G99"]]];
for(const [name,mutate] of mutations)test('reject '+name,()=>{const {data,base,actualPins,evidence}=loadWordAudit();mutate(data);assert.throws(()=>validateWordAudit(data,base,actualPins,evidence));});
test('reject wrong Markdown evidence',()=>{const {data,markdown}=loadWordAudit();assert.throws(()=>validateWordMarkdown(data,markdown.replace(data.rows[0].note,'leaked text')));});
test('reject duplicate corpus IDs and substring matching',()=>{const groups=[{terms:['个','这个']}],example={id:'one',tokens:[{hanzi:'这个'}]};const r=buildWordEvidence(groups,[example],[],[],[]);assert.deepEqual(r.rows[0].partialIds,[]);assert.deepEqual(r.rows[1].partialIds,['one']);assert.throws(()=>buildWordEvidence(groups,[example],[example],[],[]));});
test('reject missing source projection',()=>{const {data}=loadWordAudit();assert.throws(()=>verifyWords(data,[]));});
