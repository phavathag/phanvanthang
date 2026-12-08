import test from 'node:test';
import assert from 'node:assert/strict';
import {mistakeRecallFeedback} from '../architecture-preview/src/mistake-recall.ts';

test('no feedback before explicit reveal, even when the selection is correct',()=>{
  for(const answer of [0,1,2,3])for(const choice of [null,0,1,2,3]){
    assert.equal(mistakeRecallFeedback(choice,answer,false),null);
  }
});

test('revealed self-check distinguishes correct, incorrect and no choice',()=>{
  for(const answer of [0,1,2,3]){
    assert.equal(mistakeRecallFeedback(null,answer,true),null);
    for(const choice of [0,1,2,3])assert.equal(mistakeRecallFeedback(choice,answer,true),choice===answer?'Bạn chọn đúng trong lượt tự luyện.':'Bạn chọn chưa đúng. Hãy xem giải thích và thử lại.');
  }
});
