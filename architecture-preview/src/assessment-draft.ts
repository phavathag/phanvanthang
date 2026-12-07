/** Remove one explicit choice from the unsubmitted, memory-only draft. */
export function clearAssessmentChoice(answers:Record<string,number>,questionId:string):Record<string,number> {
  if(!Object.hasOwn(answers,questionId))return answers;
  const next={...answers};
  delete next[questionId];
  return next;
}

/** Read-only navigation over the displayed question roster, including canonical answer zero. */
export function assessmentDraftNavigation(questions:readonly {id:string}[],answers:Readonly<Record<string,number>>) {
  let answered=0,next=-1;
  for(const [i,q] of questions.entries()){
    if(answers[q.id]!==undefined)answered++;
    else if(next===-1)next=i;
  }
  return {answered,next,remaining:questions.length-answered,last:questions.length-1};
}

/** Focus only a radio in the requested question; no synthetic click or selection. */
export function focusAssessmentQuestion(fields:readonly (HTMLFieldSetElement|null)[],index:number,preferSelected=false):boolean {
  if(!Number.isInteger(index)||index<0||index>=fields.length)return false;
  const field=fields[index];
  if(!field||field.disabled)return false;
  const target=(preferSelected?field.querySelector<HTMLInputElement>('input[type="radio"]:checked:not(:disabled)'):null)
    ??field.querySelector<HTMLInputElement>('input[type="radio"]:not(:disabled)');
  if(!target)return false;
  target.focus();
  return target.ownerDocument.activeElement===target;
}
