import {useRef} from 'react';
import type {Lesson,gradeLesson} from '../../src/core/learning';

/** Shared, memory-only question UI. Only the caller can grade or commit. */
export function AssessmentQuestions({lesson,answers,result,onAnswer,namePrefix=''}:{
  lesson:Lesson;answers:Record<string,number>;result:ReturnType<typeof gradeLesson>|null;
  onAnswer:(id:string,index:number)=>void;namePrefix?:string
}) {
  const fields=useRef<(HTMLFieldSetElement|null)[]>([]);
  const answered=lesson.questions.filter(q=>answers[q.id]!==undefined).length;
  const next=lesson.questions.findIndex(q=>answers[q.id]===undefined);
  function jump(){
    if(result!==null||next<0)return;
    fields.current[next]?.querySelector<HTMLInputElement>('input[type="radio"]:not(:disabled)')?.focus();
  }
  return <>
    {lesson.questions.map((q,i)=><fieldset className="panel" key={q.id} ref={el=>{fields.current[i]=el}} disabled={result!==null}>
      <legend>{i+1}. {q.prompt}</legend>
      {q.options.map((option,n)=><label className="option" key={n}>
        <input type="radio" name={namePrefix+q.id} value={n} checked={answers[q.id]===n} onChange={()=>onAnswer(q.id,n)}/>
        <span>{option}</span>
      </label>)}
      {result&&<>
        <p>{result.mistakes.includes(q.id)?'Chưa đúng. ':'Đúng. '}{q.explanation}</p>
        {result.mistakes.includes(q.id)&&<p><strong>Đáp án đúng:</strong> {q.options[q.answer]}</p>}
      </>}
    </fieldset>)}
    {result===null&&<div className="assessment-progress">
      <p aria-live="polite" aria-atomic="true" data-testid="assessment-progress">Đã trả lời {answered}/{lesson.questions.length} câu.</p>
      <button type="button" disabled={next<0} onClick={jump}>Tới câu chưa trả lời</button>
    </div>}
  </>;
}
