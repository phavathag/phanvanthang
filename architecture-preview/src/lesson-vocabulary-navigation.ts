/** Read-only navigation to vocabulary that still needs explicit enrollment. */
type EnrollmentState={seen:readonly string[];cards:Readonly<Record<string,unknown>>};
export function wordEnrolled(state:EnrollmentState,id:string):boolean {
  return state.seen.includes(id)&&Object.hasOwn(state.cards,id);
}
export function nextEnrollmentWord(words:readonly {id:string}[],state:EnrollmentState):string|null {
  return words.find(word=>!wordEnrolled(state,word.id))?.id??null;
}
export function focusWordEnrollment(root:HTMLElement|null,id:string):boolean {
  if(!root)return false;
  const target=root.ownerDocument.getElementById(id);
  if(!target||!root.contains(target)||!target.matches('button[data-word-enrollment]:enabled'))return false;
  target.focus({preventScroll:true});
  if(root.ownerDocument.activeElement!==target)return false;
  target.scrollIntoView({block:'center'});
  return true;
}
