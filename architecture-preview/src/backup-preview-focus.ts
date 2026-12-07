/** Capture only the focused dismissal control in the same backup viewer. */
export type BackupDismissFocus={origin:HTMLButtonElement;field:HTMLInputElement};
export function captureBackupDismissFocus(origin:HTMLButtonElement,field:HTMLInputElement|null):BackupDismissFocus|null {
  if(!field||!field.isConnected||!field.matches('input[type="file"]')||!origin.isConnected||origin.disabled||origin.matches(':disabled'))return null;
  const doc=origin.ownerDocument;
  const section=origin.closest('section');
  if(field.ownerDocument!==doc||doc.activeElement!==origin||!section||!section.contains(field))return null;
  return {origin,field};
}

/** After dismissal, recover lost focus only to the original enabled file input. */
export function restoreBackupDismissFocus(field:HTMLInputElement|null,request:BackupDismissFocus|null):boolean {
  if(!field||!request||request.field!==field||!field.isConnected||field.disabled||!field.matches('input[type="file"]:enabled'))return false;
  const {origin}=request,doc=field.ownerDocument;
  if(origin.ownerDocument!==doc||origin.isConnected||doc.activeElement!==doc.body)return false;
  field.focus({preventScroll:true});
  if(doc.activeElement!==field)return false;
  field.scrollIntoView({block:'nearest'});
  return true;
}
