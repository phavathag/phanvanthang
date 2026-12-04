import test from 'node:test';
import assert from 'node:assert/strict';
import {loadReviewPacket,packetFromLoaded,checkReviewResponse} from '../scripts/check-hsk1-grammar-supplement-review-packet.mjs';
const clone=x=>JSON.parse(JSON.stringify(x)),packet=()=>packetFromLoaded(loadReviewPacket());
test('exact source pins, deterministic projections and all gates blocked',()=>{const w=loadReviewPacket(),before=JSON.stringify(w.drafts),p=packetFromLoaded(w);assert.deepEqual(p.report,{"integrity":"PASS","examples":38,"questions":38,"proposedRevisions":9,"reviewRecords":76,"submittedRecords":0,"pendingGates":6,"integration":"BLOCKED","approval":"NOT IMPORTED / NOT APPROVED"});assert.deepEqual(packetFromLoaded(w),p);assert.equal(JSON.stringify(w.drafts),before);assert.equal(p.phaseA.items.length,38);assert.equal(p.phaseB.items.length,38);for(const x of p.phaseA.items)assert.deepEqual(Object.keys(x).sort(),['contextVi','exampleId','hanzi','options','promptVi','questionId']);for(const x of p.phaseB.items)assert.deepEqual(Object.keys(x).sort(),['contextVi','exampleId','explanationVi','hanzi','meaningVi','pinyin','tokens']);assert.equal(p.phaseB.items.find(x=>x.exampleId==='hsk1-grammar-pronoun-supplement-11').explanationVi.includes('yì'),true);assert.equal(p.phaseB.items.find(x=>x.exampleId==='hsk1-grammar-classifier-supplement-05').meaningVi,'Chiếc bánh mì này giá sáu tệ.');});
test('empty template stays empty and blocked',()=>{const p=packet();assert.deepEqual(checkReviewResponse(p.template,p),{"integrity":"PASS","recordState":"EMPTY","records":76,"recorded":0,"pending":76,"needsFix":0,"uncertain":0,"selectedQuestions":0,"disagreementQuestionIds":[],"unresolvedRecordIds":[],"independenceVerified":false,"evidenceVerified":false,"pendingGates":6,"integration":"BLOCKED","approval":"NOT IMPORTED / NOT APPROVED"});});
test('partial response detects disagreement without trusting evidence',()=>{const p=packet(),x=clone(p.template);x.rows[0].question={verdict:'needs-fix',selectedIndex:(p.keys[0].index+1)%3,noteVi:'Synthetic test only',evidence:['Synthetic fixture only']};x.rows[0].example={verdict:'retain',noteVi:'Synthetic test only',evidence:['Synthetic fixture only']};assert.deepEqual(checkReviewResponse(x,p),{"integrity":"PASS","recordState":"PARTIAL","records":76,"recorded":2,"pending":74,"needsFix":1,"uncertain":0,"selectedQuestions":1,"disagreementQuestionIds":["hsk1-grammar-predicate-supplement-01-q"],"unresolvedRecordIds":["hsk1-grammar-predicate-supplement-01-q"],"independenceVerified":false,"evidenceVerified":false,"pendingGates":6,"integration":"BLOCKED","approval":"NOT IMPORTED / NOT APPROVED"});});
test('all synthetic records completed still cannot approve integration',()=>{const p=packet(),x=clone(p.template);for(let i=0;i<38;i++){x.rows[i].example={verdict:'retain',noteVi:'Synthetic fixture only',evidence:['Synthetic fixture only']};x.rows[i].question={verdict:'retain',selectedIndex:p.keys[i].index,noteVi:'Synthetic fixture only',evidence:['Synthetic fixture only']};}assert.deepEqual(checkReviewResponse(x,p),{"integrity":"PASS","recordState":"RECORDS_COMPLETE","records":76,"recorded":76,"pending":0,"needsFix":0,"uncertain":0,"selectedQuestions":38,"disagreementQuestionIds":[],"unresolvedRecordIds":[],"independenceVerified":false,"evidenceVerified":false,"pendingGates":6,"integration":"BLOCKED","approval":"NOT IMPORTED / NOT APPROVED"});});
const manifestMutations=[["approval",x=>x.status="approved"],
["stale revision",x=>x.revision="0".repeat(64)],
["stale pin",x=>x.pins[Object.keys(x.pins)[0]]="0".repeat(64)],
["missing scope",x=>x.scope.examples=37],
["resolved senses",x=>x.scope.numberedDefinitionsVerified=7],
["fake gate",x=>x.gates[0].status="recorded"],
["gate evidence",x=>x.gates[1].evidence=["invented"]],
["open integration",x=>x.policy.integration="READY"]];
for(const [name,mutate] of manifestMutations)test('reject manifest '+name,()=>{const w=loadReviewPacket();mutate(w.manifest);assert.throws(()=>packetFromLoaded(w));});
const responseMutations=[["stale response",x=>x.revision="0".repeat(64)],
["missing row",x=>x.rows.pop()],
["duplicate row",x=>x.rows[1]=x.rows[0]],
["reordered rows",x=>x.rows.reverse()],
["approval field",x=>x.approved=true],
["unknown status",x=>x.rows[0].example.verdict="approved"],
["pending evidence",x=>x.rows[0].example.evidence=["fake"]],
["pending answer",x=>x.rows[0].question.selectedIndex=1],
["out-of-range answer",x=>x.rows[0].question.selectedIndex=3],
["retained without answer",x=>x.rows[0].question={verdict:"retain",selectedIndex:null,noteVi:"test",evidence:["test"]}],
["no evidence",x=>x.rows[0].example={verdict:"retain",noteVi:"test",evidence:[]}],
["blank note",x=>x.rows[0].example={verdict:"retain",noteVi:" ",evidence:["test"]}],
["duplicate evidence",x=>x.rows[0].example={verdict:"uncertain",noteVi:"test",evidence:["test","test"]}]];
for(const [name,mutate] of responseMutations)test('reject response '+name,()=>{const p=packet(),x=clone(p.template);mutate(x);assert.throws(()=>checkReviewResponse(x,p));});
