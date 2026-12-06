/** Request a local JSON download synchronously in the user's click handler.
 * A returned anchor click is not evidence that the browser saved the file. */
export type BackupRequestOutcome='requested'|'failed';
type BackupPlatform={
  doc:Pick<Document,'createElement'|'body'>;
  urls:Pick<typeof URL,'createObjectURL'|'revokeObjectURL'>;
  schedule:(callback:()=>void,delay:number)=>unknown;
};
export function requestStudyBackup(state:unknown,platform?:BackupPlatform):BackupRequestOutcome {
  const api=platform??{doc:document,urls:URL,schedule:(callback:()=>void,delay:number)=>window.setTimeout(callback,delay)};
  let anchor:HTMLAnchorElement|undefined;
  let url:string|undefined;
  let requested=false;
  try {
    const blob=new Blob([JSON.stringify({app:'phanvanthang',state},null,2)],{type:'application/json'});
    url=api.urls.createObjectURL(blob);
    anchor=api.doc.createElement('a');
    anchor.href=url;anchor.download='pvt-study-v3.json';
    api.doc.body.appendChild(anchor);
    anchor.click();requested=true;
  }catch{
    // Do not expose exception text, which could contain backup data or URLs.
  }finally{
    try{anchor?.remove()}catch{/* Best-effort cleanup; still release the URL. */}
    if(url!==undefined){
      const objectUrl=url;
      const release=()=>{try{api.urls.revokeObjectURL(objectUrl)}catch{/* No retry or data write. */}};
      if(requested){
        // Retain the existing grace period after a successful click.
        try{api.schedule(release,1000)}catch{release()}
      }else release();
    }
  }
  return requested?'requested':'failed';
}
