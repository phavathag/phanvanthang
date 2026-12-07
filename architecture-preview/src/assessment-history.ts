/** Read-only summary of recorded assessment attempts in a validated snapshot. */
type AttemptInput={lessonId:string;score:number;total:number;mistakes?:readonly string[]};

export function assessmentHistory(lessonId:string,attempts:readonly AttemptInput[]){
  let count=0;
  const latest:AttemptInput[]=[];
  // Array order is the record order; clocks can move backwards or repeat.
  for(let i=attempts.length-1;i>=0;i--){
    const attempt=attempts[i];
    if(attempt.lessonId!==lessonId)continue;
    count++;
    if(latest.length<3)latest.push(attempt);
  }
  const recent=latest.map((a,index)=>({number:count-index,score:a.score,total:a.total,
    hasDetails:a.mistakes!==undefined,
    text:`Lần ${count-index}: ${a.score}/${a.total} câu${a.mistakes===undefined?' · Bản ghi không có chi tiết lỗi sai':''}`}));
  const text=count===0?'Chưa có lần kiểm tra đã ghi.':
    `Đã ghi ${count} lần kiểm tra · Kết quả ghi gần nhất: ${recent[0].score}/${recent[0].total} câu.`;
  return {count,recent,text};
}
