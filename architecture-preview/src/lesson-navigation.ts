/** Jump within the current lesson, without changing HashRouter or study state. */
export function focusLessonHeading(root:HTMLElement|null,id:string):boolean {
  if(!root)return false;
  const heading=root.ownerDocument.getElementById(id);
  if(!heading||!root.contains(heading)||!heading.matches('h2,h3')||heading.tabIndex!==-1)return false;
  heading.focus({preventScroll:true});
  if(root.ownerDocument.activeElement!==heading)return false;
  heading.scrollIntoView({block:'start'});
  return true;
}

/** The status shortcut never exposes arbitrary focus targets from router state. */
export function studyStatusTarget(available:boolean):'save'|'backup' {
  return available?'save':'backup';
}
export function focusStudyStatus(root:HTMLElement|null,target:unknown):boolean {
  if(target!=='save'&&target!=='backup')return false;
  return focusLessonHeading(root,target==='save'?'study-save-heading':'study-backup-heading');
}
