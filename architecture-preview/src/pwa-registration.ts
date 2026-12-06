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
