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

/** Consume an explicit lesson-open request once; ordinary tab resumes do not focus. */
export function focusRequestedLesson(root:HTMLElement|null,id:string,active:boolean,request:number,handled:number):number {
  if(!active||request<=handled)return handled;
  focusLessonHeading(root,id);
  // A missing or unfocusable target must not cause a later unsolicited focus.
  return request;
}

/** Move focus before a focused history control becomes disabled at a page edge. */
export function focusHistoryBoundary(status:HTMLElement|null,origin:HTMLButtonElement,page:number,pageCount:number,step:-1|1):boolean {
  if(!Number.isSafeInteger(page)||!Number.isSafeInteger(pageCount)||pageCount<2||page<0||page>=pageCount||(step!==-1&&step!==1))return false;
  const next=page+step;
  if(next<0||next>=pageCount||next!==(step===-1?0:pageCount-1))return false;
  const doc=origin.ownerDocument;
  if(!status||status.ownerDocument!==doc||status.tabIndex!==-1||!status.isConnected||!origin.isConnected||origin.disabled||doc.activeElement!==origin)return false;
  status.focus({preventScroll:true});
  if(doc.activeElement!==status)return false;
  status.scrollIntoView({block:'nearest'});
  return true;
}
