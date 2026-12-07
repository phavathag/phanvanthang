import test from 'node:test';
import assert from 'node:assert/strict';
import {assessmentResultText} from '../architecture-preview/src/assessment-result.ts';

const prefix=(score,total)=>`Kết quả phiên: ${score}/${total} · `;
const passed='Lần này đạt ngưỡng kiểm tra.';
const failed='Lần này chưa đạt ngưỡng kiểm tra.';
const done=' Trạng thái bài đã ghi: Đã hoàn thành bài.';
const pending=' Trạng thái bài đã ghi: Chưa hoàn thành bài.';
const guidance=' Cần học đủ mẫu từ và đạt ngưỡng trong lần kiểm tra tiếp theo để ghi hoàn thành.';

test('new unsuccessful attempt does not erase a recorded completion',()=>{
  assert.equal(assessmentResultText({score:0,total:6,passed:false},true),prefix(0,6)+failed+done);
});
test('passing the assessment does not imply lesson completion',()=>{
  assert.equal(assessmentResultText({score:6,total:6,passed:true},false),prefix(6,6)+passed+pending+guidance);
});
test('ordinary first pass and incomplete failure remain distinct',()=>{
  assert.equal(assessmentResultText({score:5,total:6,passed:true},true),prefix(5,6)+passed+done);
  assert.equal(assessmentResultText({score:2,total:6,passed:false},false),prefix(2,6)+failed+pending);
});
test('all valid grade projections across totals 1-24 and thresholds retain both axes without mutation',()=>{
  let count=0;
  for(let total=1;total<=24;total++)for(let threshold=1;threshold<=total;threshold++)for(let score=0;score<=total;score++)for(const completed of [false,true]){
    const grade=Object.freeze({score,total,passed:score>=threshold});
    const before=structuredClone(grade);
    assert.equal(assessmentResultText(grade,completed),prefix(score,total)+(grade.passed?passed:failed)+(completed?done:pending)+(grade.passed&&!completed?guidance:''));
    assert.deepEqual(grade,before);
    count++;
  }
  assert.equal(count,10400);
});
