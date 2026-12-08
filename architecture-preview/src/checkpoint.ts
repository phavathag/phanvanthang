/** Explicit device-local checkpoint; load Dexie/Zod only after user action. */
import {emptyState,type Catalog} from '../../src/core/learning';
import {createReviewStore,type Snapshot} from '../../src/review/storage';
import type {StateV3} from '../../src/review/state';
import {validatePreserved} from '../../src/backup-input';
import {guardPreviewBackend} from './checkpoint-validation';

export function checkpointAvailable():boolean {
  return typeof location!=='undefined' && ['localhost','127.0.0.1'].includes(location.hostname);
}
async function openStore(catalog:Catalog) {
  if(!checkpointAvailable())throw Error('Checkpoint only available on localhost preview');
  const {openDexiePreviewBackend}=await import('../data-layer/src/backend');
  return createReviewStore(catalog,guardPreviewBackend(catalog,await openDexiePreviewBackend()));
}
export async function loadCheckpoint(catalog:Catalog):Promise<Snapshot|null>{
  const store=await openStore(catalog);
  try{
    // No implicit import from, or access to, the legacy learner databases.
    const saved=await store.load(async()=>({app:'phanvanthang',state:emptyState()}));
    return saved.revision===0?null:saved;
  }finally{store.close()}
}
export async function saveCheckpoint(catalog:Catalog,expectedRevision:number,state:StateV3):Promise<Snapshot>{
  if(state.schema!==3)throw Error('Expected V3 checkpoint');
  const candidate=validatePreserved({app:'phanvanthang',state},catalog);
  const store=await openStore(catalog);
  try{
    // A fresh session has expectedRevision=0. Existing checkpoints cannot be
    // overwritten unless the user explicitly loaded that checkpoint first.
    return await store.restore({revision:expectedRevision,state:candidate},{app:'phanvanthang',state:candidate});
  }finally{store.close()}
}
