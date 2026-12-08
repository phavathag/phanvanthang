/** Read-only lesson filtering; coverage, record order and grading remain unchanged. */
type CoverageRow={lesson:{id:string};detail:{count:number;recordedWrong:number|null;text:string}};
type NotebookItem={lessonId:string};

export function notebookSelection<T extends NotebookItem>(coverage:readonly CoverageRow[],items:readonly T[],requestedLessonId:string){
  const selected=requestedLessonId?coverage.find(row=>row.lesson.id===requestedLessonId&&row.detail.count>0):undefined;
  const lessonId=selected?.lesson.id??'';
  const visible=lessonId?items.filter(item=>item.lessonId===lessonId):[...items];
  const countText=`Đang hiển thị ${visible.length}/${items.length} câu lỗi sai.`;
  const detailText=selected?.detail.text??'';
  return {lessonId,visible,countText,detailText};
}
