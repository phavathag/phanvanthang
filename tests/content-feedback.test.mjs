import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {contentIssueUrl,PREVIEW_BUILD_ID} from '../architecture-preview/src/content-feedback.ts';

const catalog=JSON.parse(readFileSync(new URL('../content/foundation.json',import.meta.url),'utf8'));
const lesson=catalog.lessons.find(l=>l.id==='foundation-06');
function check(kind,id,type){
  const url=new URL(contentIssueUrl(lesson,kind,id));
  assert.equal(url.origin,'https://github.com');
  assert.equal(url.pathname,'/phavathag/phanvanthang/issues/new');
  assert.equal(url.hash,'');
  assert.deepEqual([...url.searchParams.keys()],['title','body']);
  assert.equal(url.searchParams.get('title'),'[Giáo trình] '+lesson.id+(id?' / '+id:''));
  assert.equal(url.searchParams.get('body'),[
    'Phiên bản preview: '+PREVIEW_BUILD_ID,'Bài: '+lesson.id,'Loại: '+type,'ID: '+(id||lesson.id),
    '', 'Mô tả lỗi:', '', 'Nguồn đối chiếu (nếu có):', '',
    'Chỉ gửi thông tin giáo trình công khai. Không đính kèm dữ liệu học, bản sao lưu hoặc thông tin cá nhân.'
  ].join('\n'));
}
test('issue draft uses only fixed destination, build and catalog IDs',()=>{
  check('word','','Bài học');
  check('word','f06-nver','Từ vựng');
  check('question','f06-q1','Câu hỏi');
  for(const l of catalog.lessons){
    for(const w of l.words)assert.equal(new URL(contentIssueUrl(l,'word',w.id)).searchParams.get('title'),'[Giáo trình] '+l.id+' / '+w.id);
    for(const q of l.questions)assert.equal(new URL(contentIssueUrl(l,'question',q.id)).searchParams.get('title'),'[Giáo trình] '+l.id+' / '+q.id);
  }
});
test('unrecognized, cross-lesson and cross-kind IDs cannot become issue drafts',()=>{
  for(const [kind,id] of [['word','f01-nihao'],['word','f06-q1'],['question','f06-nver'],['question','private-backup.json'],['word','x&body=private'],['other','']]){
    assert.throws(()=>contentIssueUrl(lesson,kind,id));
  }
});
test('creating a report does not mutate the catalog or serialize extra properties',()=>{
  const input={...structuredClone(lesson),privateFixture:'synthetic-personal-data'};
  const before=structuredClone(input);
  const url=contentIssueUrl(input,'word','f06-nver');
  assert.deepEqual(input,before);
  assert.ok(!decodeURIComponent(url).includes(input.privateFixture));
});
