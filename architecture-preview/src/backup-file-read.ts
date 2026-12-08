/** Bound the file read separately from JSON/schema validation. No storage writes. */
export type BackupFileRead={kind:'oversize'}|{kind:'read';bytes:Uint8Array};
export async function readBackupFileBytes(file:Pick<File,'size'|'arrayBuffer'>,maxBytes:number):Promise<BackupFileRead> {
  const size=file.size;
  if(!Number.isSafeInteger(maxBytes)||maxBytes<1||!Number.isSafeInteger(size)||size<0)throw Error('Invalid backup file size');
  // A known oversize File must never be read into memory.
  if(size>maxBytes)return {kind:'oversize'};
  const buffer=await file.arrayBuffer();
  if(buffer.byteLength>maxBytes)return {kind:'oversize'};
  if(buffer.byteLength!==size)throw Error('Backup file size mismatch');
  return {kind:'read',bytes:new Uint8Array(buffer)};
}

export type BackupPreviewOutcome<T>={kind:'ready';preview:T}|{kind:'oversize'}|{kind:'invalid'};
/** Cancel only the pending result, not the underlying native File read. */
export function createBackupPreviewReader(){
  let generation=0;
  let pending=false;
  function cancel():boolean {
    if(!pending)return false;
    generation++;pending=false;return true;
  }
  async function open<T>(file:Pick<File,'size'|'arrayBuffer'>,maxBytes:number,validate:(bytes:Uint8Array)=>T,publish:(outcome:BackupPreviewOutcome<T>)=>void):Promise<void> {
    const id=++generation;
    pending=true;
    let outcome:BackupPreviewOutcome<T>;
    try{
      const result=await readBackupFileBytes(file,maxBytes);
      if(id!==generation)return;
      outcome=result.kind==='oversize'?result:{kind:'ready',preview:validate(result.bytes)};
    }catch{
      outcome={kind:'invalid'};
    }
    if(id!==generation)return;
    pending=false;
    publish(outcome);
  }
  return {open,cancel};
}
