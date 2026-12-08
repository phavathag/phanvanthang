/** Read-only ownership checks; never unregister or replace another worker. */
type WorkerView={scriptURL:string};
type RegistrationView={scope:string;active:WorkerView|null;waiting:WorkerView|null;installing:WorkerView|null};

export function ownsPreviewRegistration<T extends RegistrationView>(reg:T|null|undefined,scope:string,worker:string):reg is T {
  if(!reg||reg.scope!==scope)return false;
  const workers=[reg.active,reg.waiting,reg.installing].filter(w=>w!==null);
  return workers.length>0&&workers.every(w=>w.scriptURL===worker);
}

export function acceptsPreviewController(controller:WorkerView|null,worker:string):boolean {
  return controller===null||controller.scriptURL===worker;
}

export function canCheckPreviewUpdate(reg:RegistrationView|null|undefined,controller:WorkerView|null,scope:string,worker:string):boolean {
  return ownsPreviewRegistration(reg,scope,worker)&&reg.active?.scriptURL===worker&&controller?.scriptURL===worker&&!reg.waiting;
}

/** Report readiness only when the same ownership guard permits a manual check. */
export type PreviewRegistrationStatus='preparing'|'ready'|'waiting'|'error';
export function previewRegistrationStatus(reg:RegistrationView|null|undefined,controller:WorkerView|null,scope:string,worker:string,observedState?:ServiceWorkerState):PreviewRegistrationStatus {
  if(!acceptsPreviewController(controller,worker)||(reg&&!ownsPreviewRegistration(reg,scope,worker)))return 'error';
  if(!reg)return 'preparing';
  if(reg.waiting)return 'waiting';
  if(canCheckPreviewUpdate(reg,controller,scope,worker))return 'ready';
  return observedState==='redundant'?'error':'preparing';
}

/** Before a manual check disables its button, recover only its current focus. */
export function focusPwaUpdateStatus(origin:HTMLButtonElement,status:HTMLElement|null):boolean {
  if(!origin.isConnected||origin.disabled||origin.matches(':disabled'))return false;
  const doc=origin.ownerDocument;
  const panel=origin.closest('aside');
  if(doc.activeElement!==origin||!panel||!status||!status.isConnected||status.ownerDocument!==doc||
    !panel.contains(status)||status.tabIndex!==-1||!status.matches('[role="status"]'))return false;
  status.focus({preventScroll:true});
  if(doc.activeElement!==status)return false;
  status.scrollIntoView({block:'nearest'});
  return true;
}

/** Acquire before focus or async work; a stale release cannot unlock a later check. */
export function createPwaUpdateGate(){
  let active:object|null=null;
  return {
    acquire():null|(()=>void){
      if(active)return null;
      const token={};
      active=token;
      return ()=>{if(active===token)active=null};
    }
  };
}
