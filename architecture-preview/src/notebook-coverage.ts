/** Read-only coverage of the same latest-detailed-record rule as mistakeNotebook. */
type AttemptInput={lessonId:string;mistakes?:readonly string[]};

export function notebookCoverage(lessonId:string,attempts:readonly AttemptInput[]){
  let count=0,latestDetailed=0,recordedWrong:number|null=null;
  // The array is in record order, not clock order.
  for(const attempt of attempts){
    if(attempt.lessonId!==lessonId)continue;
    count++;
    if(attempt.mistakes!==undefined){
      latestDetailed=count;
      recordedWrong=attempt.mistakes.length;
    }
  }
  const laterWithoutDetail=count-latestDetailed;
  const text=count===0?'Chưa có lần kiểm tra đã ghi.':recordedWrong===null?
    `Có ${count} bản ghi nhưng chưa có chi tiết lỗi sai.`:
    `Lần ${latestDetailed}/${count}: đã ghi ${recordedWrong} câu sai.`+
    (laterWithoutDetail?` Có ${laterWithoutDetail} bản ghi mới hơn không có chi tiết lỗi sai.`:'');
  return {count,latestDetailed,recordedWrong,laterWithoutDetail,text};
}
