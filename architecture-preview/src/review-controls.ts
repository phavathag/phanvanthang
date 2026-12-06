/** UI guard only: an active round must be explicitly stopped before restart. */
export function reviewStartBlocked(view:{done:boolean}|null,stopped:boolean,busy:boolean):boolean {
  return busy||!!(view&&!view.done&&!stopped);
}

/** Never rebase an unfinished round after another study action changes RAM. */
export function reviewRoundStale(view:{done:boolean}|null,stopped:boolean,busy:boolean,roundRevision:number|null,currentRevision:number):boolean {
  return !!(view&&!view.done&&!stopped&&!busy&&roundRevision!==currentRevision);
}
