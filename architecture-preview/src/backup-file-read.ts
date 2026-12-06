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
