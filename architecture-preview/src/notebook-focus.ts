/** A bounded, read-only cursor for optional one-question notebook practice. */
export function notebookFocus<T>(items:readonly T[],requestedIndex:number){
  const total=items.length;
  const index=Number.isSafeInteger(requestedIndex)&&requestedIndex>=0?
    Math.min(requestedIndex,Math.max(0,total-1)):0;
  return {index,total,item:items[index],canPrevious:index>0,canNext:index+1<total};
}

/** Capture only navigation focus or focus inside the question that will disappear. */
export function captureNotebookMoveFocus(origin:HTMLButtonElement,card:HTMLElement|null):Element|null {
  if(!origin.isConnected||origin.disabled||origin.matches(':disabled'))return null;
  const doc=origin.ownerDocument,active=doc.activeElement;
  if(!active)return null;
  if(active===origin)return active;
  return card&&card.isConnected&&card.ownerDocument===doc&&card.contains(active)?active:null;
}

/** After navigation commits, recover lost focus but never steal newly moved focus. */
export function restoreNotebookMoveFocus(status:HTMLElement|null,previous:Element|null):boolean {
  if(!status||!previous||!status.isConnected||status.tabIndex!==-1||!status.matches('[role="status"]'))return false;
  const doc=status.ownerDocument;
  if(previous.ownerDocument!==doc)return false;
  if(doc.activeElement!==previous&&!(doc.activeElement===doc.body&&(!previous.isConnected||previous.matches(':disabled'))))return false;
  status.focus({preventScroll:true});
  if(doc.activeElement!==status)return false;
  status.scrollIntoView({block:'nearest'});
  return true;
}
