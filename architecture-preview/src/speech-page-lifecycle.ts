/** Stop local speech when the document is hidden or the page is leaving.
 * Never start speech on visibility changes. One cleanup per mounted owner. */
type SpeechPage = Pick<Window,'addEventListener'|'removeEventListener'> & {
  document:Pick<Document,'visibilityState'|'addEventListener'|'removeEventListener'>;
};

export function bindSpeechPageLifecycle(page:SpeechPage,hide:()=>void):()=>void {
  const doc=page.document;
  const visibility=()=>{if(doc.visibilityState==='hidden')hide()};
  page.addEventListener('pagehide',hide);
  doc.addEventListener('visibilitychange',visibility);
  return ()=>{
    page.removeEventListener('pagehide',hide);
    doc.removeEventListener('visibilitychange',visibility);
  };
}
