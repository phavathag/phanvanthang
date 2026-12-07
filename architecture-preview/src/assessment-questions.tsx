import {useEffect,useId,useRef} from 'react';
import {optionOrder,canonicalIndex} from './assessment-order';
import {focusClearedChoice} from './choice-clear-focus';
import {assessmentDraftNavigation,focusAssessmentQuestion} from './assessment-draft';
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
  const navDescription=useId();
  useEffect(()=>{
    const reset=wasGraded.current&&result===null;
    wasGraded.current=result!==null;
    // Only an explicit reset of this mounted assessment moves focus.
    // Merely opening a lesson or changing unrelated state does not.
    if(reset)focusAssessmentQuestion(fields.current,0);
  },[result]);
  const {answered,next,remaining,last}=assessmentDraftNavigation(lesson.questions,answers);
  function jump(){
    if(result!==null||next<0)return;
    focusAssessmentQuestion(fields.current,next);
  }
  function jumpLast(){
    if(result!==null||last<0)return;
    focusAssessmentQuestion(fields.current,last,true);
  }
  return <>
    {result===null&&<div className="assessment-progress" data-testid="assessment-start-navigation">
      <p id={navDescription}>Còn {remaining}/{lesson.questions.length} câu chưa trả lời. Đi nhanh không chọn đáp án hoặc nộp bài.</p>
      <div className="study-actions" role="group" aria-label="Đi nhanh từ đầu bài kiểm tra" aria-describedby={navDescription}>
        <button type="button" disabled={next<0} onClick={jump}>Tới câu chưa trả lời từ đầu</button>
        <button type="button" disabled={last<0} onClick={jumpLast}>Tới câu cuối</button>
      </div>
    </div>}
    {lesson.questions.map((q,i)=><fieldset className="panel" key={q.id} ref={el=>{fields.current[i]=el}} disabled={result!==null}>
      <legend>{i+1}. {q.prompt}</legend>
      {optionOrder(lesson.id,q.id,q.options.length,seed).map((n,displayIndex,order)=><label className="option" key={n}>
        <input type="radio" name={namePrefix+q.id} value={n} checked={answers[q.id]===n} onChange={()=>onAnswer(q.id,canonicalIndex(order,displayIndex))}/>
        <span>{q.options[n]}</span>
      </label>)}
      {result===null&&<button type="button" disabled={answers[q.id]===undefined} onClick={e=>{
        if(result!==null||answers[q.id]===undefined)return;
        focusClearedChoice(e.currentTarget,'radio');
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
