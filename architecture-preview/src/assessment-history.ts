/** Read-only summary of recorded assessment attempts in a validated snapshot. */
type AttemptInput={lessonId:string;score:number;total:number;mistakes?:readonly string[]};

const PAGE_SIZE=3;
const describeAttempt=(a:AttemptInput,number:number)=>({number:number,score:a.score,total:a.total,
    hasDetails:a.mistakes!==undefined,
    text:`Lần ${number}: ${a.score}/${a.total} câu${a.mistakes===undefined?' · Bản ghi không có chi tiết lỗi sai':` · Đã ghi ${a.mistakes.length} câu sai`}`});

export function assessmentHistory(lessonId:string,attempts:readonly AttemptInput[]){
  let count=0;
  const latest:AttemptInput[]=[];
  // Array order is the record order; clocks can move backwards or repeat.
  for(let i=attempts.length-1;i>=0;i--){
    const attempt=attempts[i];
    if(attempt.lessonId!==lessonId)continue;
    count++;
    if(latest.length<PAGE_SIZE)latest.push(attempt);
  }
  const recent=latest.map((a,index)=>describeAttempt(a,count-index));
  const text=count===0?'Chưa có lần kiểm tra đã ghi.':
    `Đã ghi ${count} lần kiểm tra · Kết quả ghi gần nhất: ${recent[0].score}/${recent[0].total} câu.`;
  return {count,recent,text};
}

/** Older pages remain bounded and never alter the latest-record summary. */
export function assessmentHistoryPage(lessonId:string,attempts:readonly AttemptInput[],requestedPage=0){
  const summary=assessmentHistory(lessonId,attempts);
  const pageCount=Math.ceil(summary.count/PAGE_SIZE);
  const page=Number.isSafeInteger(requestedPage)&&requestedPage>=0?
    Math.min(requestedPage,Math.max(0,pageCount-1)):0;
  if(page===0)return {...summary,page,pageCount};
  const recent:ReturnType<typeof describeAttempt>[]=[];
  let skipped=0;
  for(let i=attempts.length-1;i>=0;i--){
    const attempt=attempts[i];
    if(attempt.lessonId!==lessonId)continue;
    if(skipped>=page*PAGE_SIZE)recent.push(describeAttempt(attempt,summary.count-skipped));
    skipped++;
    if(recent.length===PAGE_SIZE)break;
  }
  return {...summary,recent,page,pageCount};
}
