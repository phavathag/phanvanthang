/** Remove one explicit choice from the unsubmitted, memory-only draft. */
export function clearAssessmentChoice(answers:Record<string,number>,questionId:string):Record<string,number> {
  if(!Object.hasOwn(answers,questionId))return answers;
  const next={...answers};
  delete next[questionId];
  return next;
}
