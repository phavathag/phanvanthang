/** Restore keyboard focus to the same vocabulary item only after successful enrollment. */
export function focusEnrolledWord(root:HTMLElement|null,origin:HTMLButtonElement,wasFocused:boolean):boolean {
  if(!wasFocused||!root||!root.contains(origin)||!origin.matches('button[data-word-enrollment]'))return false;
  const doc=root.ownerDocument;
  // A successful render may already have disabled and blurred the original button.
  // Never steal focus from another control, and never focus another word's button.
  if(doc.activeElement!==origin&&!(origin.disabled&&doc.activeElement===doc.body))return false;
  const target=origin.closest('article.study-word')?.querySelector<HTMLElement>('strong[data-enrollment-focus]');
  if(!target||!root.contains(target)||target.tabIndex!==-1)return false;
  target.focus({preventScroll:true});
  if(doc.activeElement!==target)return false;
  target.scrollIntoView({block:'nearest'});
  return true;
}
