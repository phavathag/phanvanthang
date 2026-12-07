/** Recover keyboard focus only when clearing a focused listening-choice button. */
export function focusClearedListeningChoice(origin:HTMLButtonElement):boolean {
  if(!origin.isConnected||origin.disabled)return false;
  const doc=origin.ownerDocument;
  if(doc.activeElement!==origin)return false;
  const group=origin.closest('fieldset');
  const target=group?.querySelector<HTMLInputElement>('input[type="radio"]:not(:disabled)');
  if(!group||!target||!target.isConnected||target.ownerDocument!==doc||!group.contains(target)||target.matches(':disabled'))return false;
  target.focus({preventScroll:true});
  if(doc.activeElement!==target)return false;
  target.scrollIntoView({block:'nearest'});
  return true;
}
