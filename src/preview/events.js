main.addEventListener('click',async e=>{
  const el=e.target.closest('[data-action]');if(!el||el.disabled)return;
  const a=el.dataset.action;
  if(a==='reload'){location.reload();return}
  if(!canWrite())return;
  if(a.startsWith('practice-')){practiceAction(a,el);return}
  switch(a){
    case 'start-learn':session={kind:'learn',step:'words',i:0};render();break;
    case 'prev-word':session.i--;render();break;
    case 'next-word':{
      const current=session,w=lesson.words[current.i];
      if(await saveChange(s=>runtime.enrollWord(catalogData,s,w.id,Date.now()))&&session===current){if(current.i===lesson.words.length-1)startQuiz('learn');else{current.i++;render()}}
      else if(stale||session!==current)render();break;
    }
    case 'start-exam':if(selectLesson(el.dataset.lesson))startQuiz('exam');break;
    case 'answer':if(session.answer!==null)return;session.answer=Number(el.dataset.index);session.answers.push(session.answer);if(session.answer===questions[session.i].answer)session.score++;render();break;
    case 'next-question':{
      if(session.answer===null)return;
      if(session.i!==questions.length-1){session.i++;session.answer=null;render();break}
      const current=session,id=lesson.id,answers=[...current.answers];let grade;
      const saved=await saveChange(s=>{const r=learningCore.recordAttempt(catalogData,s,id,answers,Date.now(),current.kind==='learn');grade=r.grade;return r.state});
      if(saved&&session===current){session.score=grade.score;session.mistakes=grade.mistakes;session.step='result';render()}
      else if(stale||session!==current)render();break;
    }
    case 'retry-quiz':startQuiz(session.kind);break;
    case 'speak':speak(el.dataset.word);break;
    case 'start-review':openSmartReview('due');break;
    case 'free-review':openSmartReview('free');break;
    case 'backup':{
      const b=new Blob([JSON.stringify({app:'phanvanthang',exportedAt:new Date().toISOString(),state},null,2)],{type:'application/json'});
      const url=URL.createObjectURL(b),anchor=document.createElement('a');anchor.href=url;anchor.download='pvt-v3-backup-'+new Date().toISOString().slice(0,10)+'.json';anchor.click();setTimeout(()=>URL.revokeObjectURL(url),1000);break;
    }
    case 'import':$('#import-file').click();break;
    case 'reset':if(confirm('Xóa tiến độ V3? Dữ liệu V1/V2 không bị xóa.')&&await saveChange(()=>fresh())){session=null;review=null;practice=null;render();notify('Đã đặt lại và lưu V3.')}else if(stale)render();break;
  }
});
// Only the latest file selection may reach confirmation. Do not cancel a
// transaction that has already been explicitly confirmed and started.
let importRequest=0;
main.addEventListener('change',async e=>{
  if(e.target.id==='import-file'){
    const request=++importRequest,file=e.target.files[0],sourceHash=location.hash;
    e.target.value='';
    if(!file||!canWrite())return;
    const baseRevision=snapshot.revision;
    const isCurrent=()=>request===importRequest&&(location.hash===sourceHash||location.hash==='#main');
    try{if(file.size>runtime.MAX_BACKUP_BYTES)throw Error('file too large');
      const bytes=await file.arrayBuffer();
      if(!isCurrent())return;
      if(!canWrite()||snapshot.revision!==baseRevision){notify('Tiến độ đã thay đổi khi đọc tệp. Hãy chọn lại bản sao lưu.');return}
      const data=runtime.parseStrict(new Uint8Array(bytes)),restored=runtime.validatePreserved(data,catalogData);
      if(confirm('Khôi phục '+restored.seen.length+' mẫu từ đã xem? Tiến độ V3 hiện tại sẽ bị ghi đè.')&&await saveChange(()=>restored)){session=null;review=null;practice=null;render();notify('Đã khôi phục và lưu V3.')}else if(stale)render();
    }catch{if(isCurrent())notify('Tệp sao lưu không hợp lệ hoặc không đọc được.')}
    return;
  }
  if(!canWrite())return;
  if(e.target.id==='minutes'||e.target.id==='pinyin'){
    const key=e.target.id,value=key==='minutes'?Number(e.target.value):e.target.checked;
    await saveChange(s=>({...s,[key]:value}));render();return;
  }
});
window.addEventListener('hashchange',()=>{if(location.hash==='#main')return;importRequest++;session=null;review=null;practice=null;if('speechSynthesis' in window)speechSynthesis.cancel();render();window.scrollTo(0,0);main.focus({preventScroll:true})});
