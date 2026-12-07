/** Offer navigation only after a recorded completion; never unlock or write. */
export function nextLessonAfterAssessment<T extends {id:string}>(
  lessons:readonly T[],currentId:string,completed:readonly string[],hasResult:boolean,
  unlocked:(id:string)=>boolean
):T|null {
  if(!hasResult||!completed.includes(currentId))return null;
  const index=lessons.findIndex(lesson=>lesson.id===currentId);
  if(index<0)return null;
  const next=lessons[index+1];
  return next&&unlocked(next.id)?next:null;
}
