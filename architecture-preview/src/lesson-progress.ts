/** Read-only presentation of an existing validated study snapshot. */
type LessonInput={id:string;words:readonly {id:string}[]};
type ProgressInput={seen:readonly string[];cards:Readonly<Record<string,unknown>>;completed:readonly string[]};
export function lessonProgress(lesson:LessonInput,state:ProgressInput,unlocked:boolean){
  const total=lesson.words.length,seenIds=new Set(state.seen);
  let seen=0,scheduled=0;
  for(const word of lesson.words){
    if(!seenIds.has(word.id))continue;
    seen++;
    if(Object.hasOwn(state.cards,word.id))scheduled++;
  }
  // Completion comes only from the recorded lesson status, never from counts.
  const status=!unlocked?'locked':state.completed.includes(lesson.id)?'completed':seen===total?'assessment':seen>0?'learning':'new';
  const labels={locked:'Đang khóa',completed:'Hoàn thành',assessment:'Đã gặp đủ từ, chưa hoàn thành',learning:'Đang học',new:'Chưa bắt đầu'};
  return {total,seen,scheduled,status,text:`${labels[status]} · Đã gặp ${seen}/${total} mẫu từ · Có thẻ ôn ${scheduled}/${total}.`};
}
