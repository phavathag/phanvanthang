/** Local isolated build registration. No force-update or automatic reload. */
import {useEffect,useRef,useState} from 'react';
import {ownsPreviewRegistration,acceptsPreviewController,canCheckPreviewUpdate,focusPwaUpdateStatus,createPwaUpdateGate} from './pwa-registration';
declare const __PVT_PWA_BUILD_ID__:string;
type Status='preparing'|'ready'|'waiting'|'error'|'unsupported';
const messages:Record<Status,string>={
  preparing:'Đang chuẩn bị Service Worker. Cần kết nối lần đầu.',
  ready:'Service Worker đang điều khiển bản thử nghiệm. Có thể kiểm tra ngoại tuyến; bộ nhớ đệm vẫn có thể bị trình duyệt xóa.',
  waiting:'Có bản cập nhật đang chờ. Hãy lưu và xuất JSON, đóng mọi tab preview rồi mở lại. Không tự tải lại phiên đang học.',
  error:'Chưa thiết lập được Service Worker. Giữ bản sao JSON; không coi ứng dụng đã sẵn sàng ngoại tuyến.',
  unsupported:'PWA thử nghiệm chỉ bật trên localhost, trong đường dẫn riêng /dist-pwa/.'
};
export function PwaStatus(){
  const [status,setStatus]=useState<Status>('preparing');
  const [checking,setChecking]=useState(false);
  const [checkMessage,setCheckMessage]=useState('');
  const statusRef=useRef<HTMLParagraphElement>(null);
  const updateGate=useRef(createPwaUpdateGate());
  async function checkUpdate(origin:HTMLButtonElement){
    if(checking||status!=='ready')return;
    const release=updateGate.current.acquire();
    if(!release)return;
    try{
      focusPwaUpdateStatus(origin,statusRef.current);
      setChecking(true);setCheckMessage('');
      const scope=new URL('./',location.href);
      const worker=new URL('pvt-architecture-sw.js',scope).href;
      const reg=await navigator.serviceWorker.getRegistration(scope.href);
      if(!reg||!canCheckPreviewUpdate(reg,navigator.serviceWorker.controller,scope.href,worker))throw Error('Unexpected registration or controller');
      await reg.update();
      setCheckMessage('Đã kiểm tra. Nếu có phiên bản mới, Service Worker sẽ chuẩn bị bản cập nhật.');
    }catch{setCheckMessage('Không kiểm tra được cập nhật. Bản hiện tại không bị buộc tải lại.')}
    finally{release();setChecking(false)}
  }
  useEffect(()=>{
    const scope=new URL('./',location.href);
    if(!isSecureContext||!['localhost','127.0.0.1'].includes(location.hostname)||
      !scope.pathname.endsWith('/dist-pwa/')||!['', 'index.html'].includes(location.pathname.slice(scope.pathname.length))||
      !('serviceWorker' in navigator)){
      setStatus('unsupported');return;
    }
    const worker=new URL('pvt-architecture-sw.js',scope).href;
    const sw=navigator.serviceWorker;
    let cancelled=false;
    let registration:ServiceWorkerRegistration|undefined;
    let observed:ServiceWorker|null=null;
    const refresh=()=>{
      if(cancelled)return;
      if(!acceptsPreviewController(sw.controller,worker)||
        (registration&&!ownsPreviewRegistration(registration,scope.href,worker))){setStatus('error');return}
      if(!registration){setStatus('preparing');return}
      if(registration.waiting){setStatus('waiting');return}
      if(sw.controller?.scriptURL===worker){setStatus('ready');return}
      if(observed?.state==='redundant'){setStatus('error');return}
      setStatus('preparing');
    };
    function observe(){
      observed?.removeEventListener('statechange',refresh);
      observed=ownsPreviewRegistration(registration,scope.href,worker)
        ?registration.installing??registration.waiting??registration.active:null;
      observed?.addEventListener('statechange',refresh);
      refresh();
    }
    sw.addEventListener('controllerchange',refresh);
    void (async()=>{
      try{
        const existing=await sw.getRegistration(scope.href);
        if(cancelled)return;
        if(existing&&!ownsPreviewRegistration(existing,scope.href,worker)){
          throw Error('Unexpected service worker registration');
        }
        if(!acceptsPreviewController(sw.controller,worker))throw Error('Unexpected controlling worker');
        const next=existing??await sw.register(worker,{scope:scope.href,updateViaCache:'none'});
        if(cancelled)return;
        if(!ownsPreviewRegistration(next,scope.href,worker)||!acceptsPreviewController(sw.controller,worker))throw Error('Unexpected service worker registration');
        registration=next;
        registration.addEventListener('updatefound',observe);
        observe();
      }catch{
        if(!cancelled)setStatus('error');
      }
    })();
    return ()=>{
      cancelled=true;
      sw.removeEventListener('controllerchange',refresh);
      registration?.removeEventListener('updatefound',observe);
      observed?.removeEventListener('statechange',refresh);
    };
  },[]);
  return <aside className="notice">
    <p data-testid="pwa-build-id">PWA build: {__PVT_PWA_BUILD_ID__}</p>
    <p ref={statusRef} role="status" aria-live="polite" aria-atomic="true" tabIndex={-1} data-testid="pwa-state">{checking&&status==='ready'?'Đang kiểm tra cập nhật. Bản hiện tại không bị buộc tải lại.':messages[status]}</p>
    {status==='ready'&&<button type="button" disabled={checking} onClick={event=>void checkUpdate(event.currentTarget)}>Kiểm tra cập nhật</button>}
    {checkMessage&&<p role="status">{checkMessage}</p>}
  </aside>;
}
