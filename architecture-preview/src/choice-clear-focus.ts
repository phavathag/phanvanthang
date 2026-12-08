/** Restore focus before a successful clear disables its focused button. */
export type ClearFocusTarget='radio'|'matching'|'typed';
const targets:Record<ClearFocusTarget,readonly [string,string]>={
  radio:['fieldset','input[type="radio"]:not(:disabled)'],
  matching:['fieldset','select:not(:disabled)'],
  typed:['form','input.formative-input:not(:disabled)']
};
export function focusClearedChoice(origin:HTMLButtonElement,kind:ClearFocusTarget):boolean {
  if(!origin.isConnected||origin.disabled||origin.matches(':disabled'))return false;
  const doc=origin.ownerDocument;
  if(doc.activeElement!==origin)return false;
  const [scope,selector]=targets[kind];
  const group=origin.closest(scope);
  const target=group?.querySelector<HTMLElement>(selector);
  if(!group||!target||!target.isConnected||target.ownerDocument!==doc||!group.contains(target)||target.matches(':disabled'))return false;
  target.focus({preventScroll:true});
  if(doc.activeElement!==target)return false;
  target.scrollIntoView({block:'nearest'});
  return true;
}
