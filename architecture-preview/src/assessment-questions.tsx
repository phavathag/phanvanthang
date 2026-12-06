import {useEffect,useRef} from 'react';
import {optionOrder,canonicalIndex} from './assessment-order';
import type {Lesson,gradeLesson} from '../../src/core/learning';

type AssessmentGrade=ReturnType<typeof gradeLesson>;

/** Focus a newly rendered result without adding another Tab stop. */
export function useAssessmentResultFocus<T extends HTMLElement>(result:AssessmentGrade|null){
  const summary=useRef<T>(null);
  useEffect(()=>{
    if(result!==null)summary.current?.focus();
  },[result]);
  return summary;
}

/** Shared, memory-only question UI. Only the caller can grade or commit. */
export function AssessmentQuestions({lesson,answers,result,onAnswer,onClear,seed,namePrefix=''}:{
  lesson:Lesson;answers:Record<string,number>;result:ReturnType<typeof gradeLesson>|null;
  onAnswer:(id:string,index:number)=>void;onClear:(id:string)=>void;seed:number;namePrefix?:string
}) {
  const fields=useRef<(HTMLFieldSetElement|null)[]>([]);
  const wasGraded=useRef(false);
  useEffect(()=>{
    const reset=wasGraded.current&&result===null;
    wasGraded.current=result!==null;
    // Only an explicit reset of this mounted assessment moves focus.
    // Merely opening a lesson or changing unrelated state does not.
    if(reset)fields.current[0]?.querySelector<HTMLInputElement>('input[type="radio"]:not(:disabled)')?.focus();
  },[result]);
  const answered=lesson.questions.filter(q=>answers[q.id]!==undefined).length;
  const next=lesson.questions.findIndex(q=>answers[q.id]===undefined);
  function jump(){
    if(result!==null||next<0)return;
    fields.current[next]?.querySelector<HTMLInputElement>('input[type="radio"]:not(:disabled)')?.focus();
  }
  return <>
    {lesson.questions.map((q,i)=><fieldset className="panel" key={q.id} ref={el=>{fields.current[i]=el}} disabled={result!==null}>
      <legend>{i+1}. {q.prompt}</legend>
      {optionOrder(lesson.id,q.id,q.options.length,seed).map((n,displayIndex,order)=><label className="option" key={n}>
        <input type="radio" name={namePrefix+q.id} value={n} checked={answers[q.id]===n} onChange={()=>onAnswer(q.id,canonicalIndex(order,displayIndex))}/>
        <span>{q.options[n]}</span>
      </label>)}
      {result===null&&<button type="button" disabled={answers[q.id]===undefined} onClick={()=>{
        if(result!==null||answers[q.id]===undefined)return;
        // Move focus before clearing disables the button.
        fields.current[i]?.querySelector<HTMLInputElement>('input[type="radio"]:not(:disabled)')?.focus();
        onClear(q.id);
      }}>Bỏ chọn câu {i+1}</button>}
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
