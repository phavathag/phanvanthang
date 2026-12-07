/** A terminal speech notice can disable the currently focused Stop button. */
export function focusSpeechTerminal(origin:HTMLButtonElement|null,status:HTMLElement|null,active:boolean):boolean {
  if(active||!origin||!status||origin.disabled||!origin.isConnected||!status.isConnected)return false;
  const doc=origin.ownerDocument;
  if(doc.activeElement!==origin||status.ownerDocument!==doc||status.tabIndex!==-1||!status.matches('[role="status"]'))return false;
  status.focus({preventScroll:true});
  if(doc.activeElement!==status)return false;
  status.scrollIntoView({block:'nearest'});
  return true;
}
