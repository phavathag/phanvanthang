import test from 'node:test';
import assert from 'node:assert/strict';
import {assessmentHistory,assessmentHistoryPage} from '../architecture-preview/src/assessment-history.ts';
import {readCatalog,readBackup,recordAttempt,mistakeNotebook,emptyState,isUnlocked} from '../src/core/learning.ts';
import {readV3Backup} from '../src/review/state.ts';

const attempt=(lessonId,score,time,mistakes)=>Object.freeze({lessonId,score,total:6,time,
  ...(mistakes===undefined?{}:{mistakes:Object.freeze(mistakes)})});
const frozen=items=>Object.freeze(items);

test('empty history and unrelated records never fabricate a score',()=>{
  for(const rows of [[],[attempt('other',6,10,[])]]){
    assert.deepEqual(assessmentHistory('a',frozen(rows)),{
      count:0,recent:[],text:'Chưa có lần kiểm tra đã ghi.'});
  }
});

test('latest means last recorded, not highest score or newest clock; recent list is bounded',()=>{
  const rows=frozen([attempt('a',6,100,[]),attempt('b',5,200,['b1']),attempt('a',4,90,['a1','a2']),
    attempt('a',0,90),attempt('b',6,500,[]),attempt('a',2,1,['a1','a2','a3','a4'])]);
  const before=structuredClone(rows),summary=assessmentHistory('a',rows);
  assert.equal(summary.count,4);
  assert.equal(summary.text,'Đã ghi 4 lần kiểm tra · Kết quả ghi gần nhất: 2/6 câu.');
  assert.deepEqual(summary.recent.map(({number,score,total,hasDetails})=>[number,score,total,hasDetails]),
    [[4,2,6,true],[3,0,6,false],[2,4,6,true]]);
  assert.equal(summary.recent[1].text,'Lần 3: 0/6 câu · Bản ghi không có chi tiết lỗi sai');
  assert.deepEqual(assessmentHistory('b',rows).recent.map(r=>r.score),[6,5]);
  assert.deepEqual(rows,before);
});

test('legacy score-only records and detailed zero-mistake records stay distinct',()=>{
  const rows=frozen([attempt('a',6,1),attempt('a',6,1,[])]);
  const summary=assessmentHistory('a',rows);
  assert.deepEqual(summary.recent.map(r=>r.hasDetails),[true,false]);
  assert.equal(summary.recent[0].text,'Lần 2: 6/6 câu · Đã ghi 0 câu sai');
  assert.equal(summary.recent[1].text,'Lần 1: 6/6 câu · Bản ghi không có chi tiết lỗi sai');
  assert.ok(!JSON.stringify(summary).includes('mistakes'));
});

test('mixed record sequences preserve count, lesson isolation, order and immutable input',()=>{
  let cases=0;
  const options=[attempt('a',0,9),attempt('a',6,1,[]),attempt('b',5,9,['b1']),attempt('c',3,0)];
  for(let mask=0;mask<4**5;mask++){
    const rows=frozen(Array.from({length:5},(_,i)=>options[(mask>>>(i*2))&3]));
    const before=structuredClone(rows);
    for(const lessonId of ['a','b','c','missing']){
      const own=rows.filter(a=>a.lessonId===lessonId),actual=assessmentHistory(lessonId,rows);
      assert.equal(actual.count,own.length);
      assert.deepEqual(actual.recent.map(r=>[r.number,r.score,r.total,r.hasDetails]),
        own.slice(-3).reverse().map((a,i)=>[own.length-i,a.score,a.total,a.mistakes!==undefined]));
      assert.deepEqual(rows,before);cases++;
    }
  }
  assert.equal(cases,4096);
});

// Exercise the real V1/V2/V3 readers and assessment core with synthetic data only.
const compatCatalog=readCatalog({schema:1,sources:[{title:'Fixture',url:'https://example.invalid/'}],
  lessons:['foundation-01','foundation-02'].map((id,i)=>({id,title:'Fixture',objective:'Fixture',
    status:'ai-reviewed-draft',version:'fixture',passCount:2,
    words:[{id:`${id}-word`,hanzi:'A',pinyin:'a',meaning:'A',note:'Fixture',source:[0]}],
    questions:Array.from({length:3-i},(_,q)=>({id:`${id}-q${q+1}`,word:`${id}-word`,prompt:'Fixture',
      options:['A','B'],answer:0,explanation:'Fixture'}))}))});
const [first,second]=compatCatalog.lessons;
const envelope=state=>({app:'phanvanthang',state});
const roundTrip=state=>JSON.parse(JSON.stringify(envelope(state)));
const legacyFixture=()=>envelope({schema:1,seen:[first.words[0].id],
  cards:{[first.words[0].id]:{stage:2,due:1000}},completed:true,pinyin:false,minutes:20,
  attempts:[{time:100,score:3},{time:90,score:0}]});
const historyRows=(state,lesson)=>assessmentHistory(lesson.id,state.attempts).recent
  .map(r=>[r.number,r.score,r.total,r.hasDetails]);
const notebookIds=state=>mistakeNotebook(compatCatalog,state).map(r=>r.question.id);

test('real V1/V2/V3 readers preserve legacy scores, missing details, schedules and record order',()=>{
  const original=legacyFixture(),before=structuredClone(original);
  const v2=readBackup(original,compatCatalog),fromV1=readV3Backup(original,compatCatalog);
  assert.deepEqual(original,before);
  const fromV2=readV3Backup(roundTrip(v2),compatCatalog),fromV3=readV3Backup(roundTrip(fromV2),compatCatalog);
  assert.deepEqual(fromV1,fromV2);assert.deepEqual(fromV2,fromV3);
  for(const state of [v2,fromV1,fromV2,fromV3]){
    const saved=structuredClone(state);
    assert.deepEqual(historyRows(state,first),[[2,0,3,false],[1,3,3,false]]);
    assert.equal(assessmentHistory(first.id,state.attempts).count,2);
    assert.equal(assessmentHistory(second.id,state.attempts).count,0);
    assert.deepEqual(notebookIds(state),[]);
    assert.deepEqual(state.completed,[first.id]);
    assert.deepEqual(state,saved);
  }
  assert.deepEqual(fromV3.cards,{[first.words[0].id]:{engine:'legacy-v2',stage:2,due:1000}});
  assert.deepEqual(fromV3.reviewLog,[]);
  assert.deepEqual(original,before);
});

test('real grading and V3 readback preserve per-lesson history and latest detailed mistakes separately',()=>{
  const legacy=legacyFixture(),initial=readBackup(legacy,compatCatalog),before=structuredClone(initial);
  let state=recordAttempt(compatCatalog,initial,first.id,[1,1,1],90,true).state;
  assert.deepEqual(state.completed,[first.id]);
  state=recordAttempt(compatCatalog,state,second.id,[0,0],10,false).state;
  assert.deepEqual(historyRows(state,second),[[1,2,2,true]]);
  assert.deepEqual(notebookIds(state),first.questions.map(q=>q.id));
  // A score-only record can be last in an accepted V2 backup. It is not detailed evidence.
  const mixed={...state,attempts:[...state.attempts,{lessonId:first.id,time:1,score:3,total:3}]};
  const restored=readBackup(roundTrip(mixed),compatCatalog),v3=readV3Backup(roundTrip(restored),compatCatalog);
  assert.deepEqual(historyRows(v3,first),[[4,3,3,false],[3,0,3,true],[2,0,3,false]]);
  assert.equal(assessmentHistory(first.id,v3.attempts).count,4);
  assert.deepEqual(notebookIds(v3),first.questions.map(q=>q.id));
  assert.deepEqual(v3.completed,[first.id]);
  // A new detailed success clears the actual notebook without losing old scores.
  const next=recordAttempt(compatCatalog,restored,first.id,[0,0,0],1,true).state;
  const final=readV3Backup(roundTrip(next),compatCatalog),readback=readV3Backup(roundTrip(final),compatCatalog);
  const saved=structuredClone(readback);
  assert.deepEqual(readback,final);
  assert.deepEqual(historyRows(readback,first),[[5,3,3,true],[4,3,3,false],[3,0,3,true]]);
  assert.deepEqual(historyRows(readback,second),[[1,2,2,true]]);
  assert.equal(assessmentHistory(first.id,readback.attempts).count,5);
  assert.equal(readback.attempts.length,6);
  assert.deepEqual(notebookIds(readback),[]);
  assert.deepEqual(readback.completed,[first.id]);
  assert.deepEqual(readback.cards,v3.cards);assert.deepEqual(readback.reviewLog,v3.reviewLog);
  assert.deepEqual(readback,saved);assert.deepEqual(initial,before);
});

test('recorded perfect scores in quiz-only or incomplete learning never unlock the next lesson',()=>{
  const initial=emptyState(),before=structuredClone(initial);
  for(const learning of [false,true]){
    const next=recordAttempt(compatCatalog,initial,first.id,[0,0,0],0,learning).state;
    const restored=readV3Backup(roundTrip(next),compatCatalog);
    assert.deepEqual(historyRows(restored,first),[[1,3,3,true]]);
    assert.deepEqual(restored.completed,[]);
    assert.equal(isUnlocked(compatCatalog,next,second.id),false);
    assert.deepEqual(historyRows(restored,second),[]);
    assert.deepEqual(restored.cards,{});assert.deepEqual(restored.reviewLog,[]);
  }
  assert.deepEqual(initial,before);
});

test('invalid V2/V3 attempts fail before any history projection and leave input unchanged',()=>{
  const v2=readBackup(legacyFixture(),compatCatalog),v3=readV3Backup(roundTrip(v2),compatCatalog);
  const invalid=[{lessonId:first.id,time:0,score:4,total:3},
    {lessonId:first.id,time:0,score:2,total:3,mistakes:[second.questions[0].id]},
    {lessonId:first.id,time:0,score:3,total:3,mistakes:[first.questions[0].id]},
    {lessonId:'missing',time:0,score:0,total:1},
    {lessonId:second.id,time:0,score:2,total:3}];
  for(const state of [v2,v3])for(const attempt of invalid){
    const raw=roundTrip({...state,attempts:[...state.attempts,attempt]}),before=structuredClone(raw);
    assert.throws(()=>readV3Backup(raw,compatCatalog),/Invalid attempt|Invalid mistake/);
    assert.deepEqual(raw,before);
  }
});


test('all pages are bounded, contiguous and lesson-isolated; summary always describes last record',()=>{
  let cases=0;
  for(let count=0;count<=48;count++){
    const own=Array.from({length:count},(_,i)=>attempt('a',i%7,100-i,i%2?[]:undefined));
    const rows=frozen(own.flatMap((a,i)=>[attempt('b',i%7,200-i),a]));
    const before=structuredClone(rows),summary=assessmentHistory('a',rows);
    const pages=Math.ceil(count/3),all=[];
    for(let page=0;page<=pages+2;page++){
      const actual=assessmentHistoryPage('a',rows,page),index=Math.min(page,Math.max(0,pages-1));
      assert.equal(actual.page,index);assert.equal(actual.pageCount,pages);
      assert.equal(actual.text,summary.text);assert.equal(actual.count,count);
      const expected=own.slice().reverse().slice(index*3,index*3+3);
      assert.deepEqual(actual.recent.map(r=>[r.number,r.score,r.total,r.hasDetails]),
        expected.map((a,i)=>[count-index*3-i,a.score,a.total,a.mistakes!==undefined]));
      if(page<pages)all.push(...actual.recent.map(r=>r.number));
      assert.deepEqual(rows,before);cases++;
    }
    assert.deepEqual(all,Array.from({length:count},(_,i)=>count-i));
  }
  assert.ok(cases>500);
  console.log(`Assessment history paging: ${cases} bounded page projections`);
});

test('invalid page requests fall back to newest; oversize valid requests clamp to oldest',()=>{
  const rows=frozen(Array.from({length:7},(_,i)=>attempt('a',i,100-i,[])));
  const first=assessmentHistoryPage('a',rows);
  for(const invalid of [-1,1.5,NaN,Infinity,-Infinity,Number.MAX_SAFE_INTEGER+1,'1',null]){
    assert.deepEqual(assessmentHistoryPage('a',rows,invalid),first);
  }
  const last=assessmentHistoryPage('a',rows,Number.MAX_SAFE_INTEGER);
  assert.equal(last.page,2);assert.deepEqual(last.recent.map(r=>r.number),[1]);
  assert.deepEqual(assessmentHistoryPage('missing',rows,999),{
    ...assessmentHistory('missing',rows),page:0,pageCount:0});
});

test('paging actual restored legacy records preserves original JSON and unavailable details',()=>{
  const fixture=legacyFixture();
  fixture.state.attempts=Array.from({length:8},(_,i)=>({time:8-i,score:i%4}));
  const before=structuredClone(fixture),state=readV3Backup(fixture,compatCatalog),saved=structuredClone(state);
  const firstPage=assessmentHistoryPage(first.id,state.attempts),oldest=assessmentHistoryPage(first.id,state.attempts,2);
  assert.equal(firstPage.count,8);assert.equal(firstPage.pageCount,3);
  assert.deepEqual(firstPage.recent.map(r=>[r.number,r.score,r.hasDetails]),[[8,3,false],[7,2,false],[6,1,false]]);
  assert.deepEqual(oldest.recent.map(r=>[r.number,r.score,r.hasDetails]),[[2,1,false],[1,0,false]]);
  assert.equal(oldest.text,firstPage.text);
  assert.deepEqual(state,saved);assert.deepEqual(fixture,before);
  assert.deepEqual(readV3Backup(roundTrip(state),compatCatalog),state);
});

test('recorded mistake counts survive real partial grades, legacy rows and V2/V3 round trips',()=>{
  const raw=legacyFixture(),original=structuredClone(raw);
  let state=readBackup(raw,compatCatalog);
  const expected=new Map([[first.id,[{score:3},{score:0}]],[second.id,[]]]);
  const addGrade=(lesson,mask,time)=>{
    const picks=lesson.questions.map((q,i)=>(mask&(1<<i))?q.answer:(q.answer+1)%q.options.length);
    const wrong=lesson.questions.filter((_,i)=>!(mask&(1<<i))).map(q=>q.id);
    const prior=structuredClone(state);
    const next=recordAttempt(compatCatalog,state,lesson.id,picks,time,false);
    assert.deepEqual(state,prior);
    assert.deepEqual(next.grade.mistakes,wrong);
    expected.get(lesson.id).push({score:lesson.questions.length-wrong.length,wrong:wrong.length});
    state=next.state;
  };
  for(let mask=0;mask<8;mask++){
    addGrade(first,mask,20-mask);
    if(mask<4)addGrade(second,mask,20-mask);
  }
  // A later score-only import must not erase the last detailed record or
  // manufacture a mistake count, even when its score implies wrong answers.
  for(const lesson of [first,second]){
    state={...state,attempts:[...state.attempts,{lessonId:lesson.id,time:0,score:1,total:lesson.questions.length}]};
    expected.get(lesson.id).push({score:1});
  }
  const v2=readBackup(roundTrip(state),compatCatalog);
  const v3=readV3Backup(roundTrip(v2),compatCatalog);
  const restored=readV3Backup(roundTrip(v3),compatCatalog);
  assert.deepEqual(restored,v3);
  assert.deepEqual(restored.cards,{[first.words[0].id]:{engine:'legacy-v2',stage:2,due:1000}});
  assert.deepEqual(restored.reviewLog,[]);
  assert.deepEqual(restored.completed,[first.id]);
  assert.deepEqual(restored.attempts,v2.attempts);
  assert.deepEqual(notebookIds(restored),[]);
  let pages=0;
  for(const snapshot of [v2,v3,restored]){
    const before=structuredClone(snapshot);
    const exported=JSON.stringify(envelope(snapshot));
    for(const lesson of [first,second]){
      const rows=expected.get(lesson.id),count=rows.length,size=lesson.questions.length;
      for(let page=0;page<Math.ceil(count/3);page++){
        const history=assessmentHistoryPage(lesson.id,snapshot.attempts,page);
        assert.equal(history.count,count);
        assert.equal(history.text,`Đã ghi ${count} lần kiểm tra · Kết quả ghi gần nhất: 1/${size} câu.`);
        assert.deepEqual(history.recent.map(r=>r.text),rows.slice().reverse().slice(page*3,page*3+3).map((row,i)=>
          `Lần ${count-page*3-i}: ${row.score}/${size} câu`+(row.wrong===undefined?' · Bản ghi không có chi tiết lỗi sai':` · Đã ghi ${row.wrong} câu sai`)));
        pages++;
      }
    }
    assert.deepEqual(snapshot,before);
    assert.equal(JSON.stringify(envelope(snapshot)),exported);
    assert.deepEqual(notebookIds(snapshot),[]);
  }
  assert.equal(pages,18);
  assert.deepEqual(raw,original);
});
