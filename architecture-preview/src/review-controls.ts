/** UI guard only: an active round must be explicitly stopped before restart. */
export function reviewStartBlocked(view:{done:boolean}|null,stopped:boolean,busy:boolean):boolean {
  return busy||!!(view&&!view.done&&!stopped);
}
