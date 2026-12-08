import test from 'node:test';
import assert from 'node:assert/strict';
import {reviewProgress,reviewOutcome,reviewUnfinished} from '../architecture-preview/src/review-presentation.ts';

test('due progress counts committed results, not the current revealed card',()=>{
  const v={mode:'due',index:2,total:6,results:[{},{}]},before=structuredClone(v);
  assert.deepEqual(reviewProgress(v),{completed:2,total:6,text:'Đã hoàn tất 2/6 thẻ.'});
  assert.equal(reviewOutcome(v),'Đã ghi 2 lượt đánh giá vào phiên thử. Hãy kiểm tra trạng thái lưu tiến độ hoặc tải JSON.');
  assert.deepEqual(v,before);
});
test('free practice counts advanced cards and never claims a recorded rating',()=>{
  const v={mode:'free',index:3,total:6,results:[]};
  assert.deepEqual(reviewProgress(v),{completed:3,total:6,text:'Đã hoàn tất 3/6 thẻ.'});
  assert.equal(reviewOutcome(v),'Đã hoàn tất 3 thẻ luyện tự do. Không thay đổi lịch ôn.');
});
test('empty, partial and complete review outcomes retain real counts',()=>{
  for(const mode of ['due','free'])for(const [index,total] of [[0,0],[0,6],[6,6]]){
    const v={mode,index,total,results:mode==='due'?Array(index).fill({}):[]};
    assert.equal(reviewProgress(v).completed,index);
    assert.equal(reviewProgress(v).total,total);
    assert.ok(reviewOutcome(v).includes(String(index)));
  }
});

test('unfinished due summary counts only committed ratings, not a revealed or advanced index',()=>{
  const view=Object.freeze({mode:'due',index:2,total:6,results:Object.freeze([{}])});
  const before=structuredClone(view);
  assert.equal(reviewUnfinished(view),'Còn 5 thẻ chưa hoàn tất trong lượt đã kết thúc. Lượt mới sẽ được xác định lại khi bắt đầu.');
  assert.deepEqual(view,before);
});

test('unfinished summaries preserve due and free counts across empty, partial and full rounds',()=>{
  let cases=0;
  for(const mode of ['due','free'])for(let total=0;total<=60;total++)for(let index=0;index<=total;index++){
    const view={mode,index,total,results:mode==='due'?Array(index).fill({}):[]};
    const remaining=total-index;
    const expected=remaining===0?null:`Còn ${remaining} thẻ chưa hoàn tất trong lượt đã kết thúc. Lượt mới sẽ được xác định lại khi bắt đầu.`;
    assert.equal(reviewUnfinished(view),expected);
    cases++;
  }
  assert.equal(cases,3782);
});
