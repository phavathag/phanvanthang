import test from 'node:test';
import assert from 'node:assert/strict';
import {loadReview,validateReview,validateReviewMarkdown} from '../scripts/check-hsk1-grammar-predicate-review.mjs';
function mutations(){return [
 ["approval escalation",v=>v.status="approved"],["fake independent review",v=>v.reviewMode="independent"],["stale baseline",v=>v.baseAuditRevision="0".repeat(64)],["stale draft pin",v=>v.pins.draft="0".repeat(64)],["drop row",v=>v.rows.pop()],["wrong example ID",v=>v.rows[0].exampleId=v.rows[1].exampleId],["wrong question ID",v=>v.rows[0].questionId=v.rows[1].questionId],["close row",v=>v.rows[0].exampleStatus="recorded"],["close gate",v=>v.gates[0].status="recorded"],["close coverage",v=>v.inventory.coverageState="complete"],["combine pending",v=>v.inventory.basePending=302],["blank finding",v=>v.rows[0].finding=" "],["extra approval flag",v=>v.approved=true]
]}
test('exact bytes, separate inventory and review table',()=>{const {review,audit,draft,actualPins,reviewMarkdown}=loadReview();assert.deepEqual(validateReview(review,audit,draft,actualPins),{integrity:'PASS',basePending:288,overlayPending:14,rows:4,coverage:'focus-gap retained',approval:'NOT IMPORTED / NOT APPROVED'});assert.equal(validateReviewMarkdown(review,reviewMarkdown),true);});
for(const [name,mutate] of mutations())test('reject '+name,()=>{const {review,audit,draft,actualPins}=loadReview();mutate(review);assert.throws(()=>validateReview(review,audit,draft,actualPins));});
test('reject changed file bytes',()=>{const {review,audit,draft,actualPins}=loadReview();actualPins.markdown='0'.repeat(64);assert.throws(()=>validateReview(review,audit,draft,actualPins),/file pin mismatch/);});

test('reject review table content drift',()=>{const {review,reviewMarkdown}=loadReview();assert.throws(()=>validateReviewMarkdown(review,reviewMarkdown.replace(review.rows[0].finding,'Đã lệch nội dung')),/Markdown section content mismatch/);});
test('reject duplicate review section heading',()=>{const {review,reviewMarkdown}=loadReview();for(const heading of ['Rà soát theo ID','Biên giới kiểm duyệt'])assert.throws(()=>validateReviewMarkdown(review,reviewMarkdown+'\n## '+heading+'\n'),/Markdown section boundary mismatch/);});
