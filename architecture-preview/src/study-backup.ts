/** Request a local JSON download synchronously in the user's click handler.
 * A returned anchor click is not evidence that the browser saved the file. */
export type BackupRequestOutcome='requested'|'requested-oversize'|'failed';
type BackupPlatform={
  doc:Pick<Document,'createElement'|'body'>;
  urls:Pick<typeof URL,'createObjectURL'|'revokeObjectURL'>;
  schedule:(callback:()=>void,delay:number)=>unknown;
};
export function requestStudyBackup(state:unknown,maxBytes:number,platform?:BackupPlatform):BackupRequestOutcome {
  const api=platform??{doc:document,urls:URL,schedule:(callback:()=>void,delay:number)=>window.setTimeout(callback,delay)};
  let anchor:HTMLAnchorElement|undefined;
  let url:string|undefined;
  let requested=false,oversize=false;
  try {
    if(!Number.isSafeInteger(maxBytes)||maxBytes<1)throw Error('Invalid backup byte limit');
    const pretty=JSON.stringify({app:'phanvanthang',state},null,2);
    let blob=new Blob([pretty],{type:'application/json'});
    if(blob.size>maxBytes){
      // Compact the already serialized snapshot, not the live state. Preserve
      // the full backup even if it still exceeds the reader's input limit.
      try{blob=new Blob([JSON.stringify(JSON.parse(pretty))],{type:'application/json'})}
      catch{/* Keep the original complete JSON if compaction fails. */}
    }
    oversize=blob.size>maxBytes;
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
  return requested?(oversize?'requested-oversize':'requested'):'failed';
}
