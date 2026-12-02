/** Generate an isolated full V3 preview. Never overwrite the published V2 files. */
import {readFileSync,writeFileSync,mkdirSync,mkdtempSync,rmSync,existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {join,resolve} from 'node:path';
import {tmpdir} from 'node:os';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {createPreviewRelease,PREVIEW_VERSION} from './preview-release.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
const read=p=>readFileSync(join(root,p),'utf8');
const out=resolve(process.argv[2]??'preview-v3');
if(existsSync(out))throw Error('Output directory must not exist');
function once(s,from,to){if(s.split(from).length!==2)throw Error('Missing or duplicate preview anchor: '+from.slice(0,80));return s.replace(from,to)}
function between(s,start,end,value){const a=s.indexOf(start),b=s.indexOf(end,a+start.length);if(a<0||b<a||s.indexOf(start,a+start.length)>=0)throw Error('Preview anchor mismatch: '+start);return s.slice(0,a)+value+'\n'+s.slice(b)}
const tmp=mkdtempSync(join(tmpdir(),'pvt-preview-'));
try{
  execFileSync(process.execPath,['scripts/sync-core.mjs','--check'],{cwd:root,stdio:'inherit'});
  execFileSync(process.execPath,['scripts/test-fsrs.mjs','--bundle',join(tmp,'review-runtime.js')],{cwd:root,stdio:'inherit'});
  let page=read('index.html');
  const runtime=readFileSync(join(tmp,'review-runtime.js'));
  const integrity='sha256-'+createHash('sha256').update(runtime).digest('base64');
  page=once(page,'<script type="module">','<script src="./review-runtime.js" integrity="'+integrity+'"></script>\n<script type="module">');
  page=between(page,'const DAY=86400000;','const $=s=>',read('src/preview/bootstrap.js'));
  page=once(page,'let writes=Promise.resolve();','');
  page=between(page,'function persist(){','function route(){','');
  page=between(page,'function reviewView(){','function profile(){','function reviewView(){return smartReviewView()}');
  page=once(page,'function render(){const r=route();','function render(){reviewPanel?.destroy();reviewPanel=null;const r=route();');
  page=once(page,'practice:practiceView})[r]();}','practice:practiceView})[r]();afterRender();}');
  page=between(page,'function addSeen(w){','if(!validateContent())',read('src/preview/events.js'));
  page=once(page,'Schema v2 dùng kho riêng; dữ liệu v1 được giữ nguyên. Khi quay lại Alpha cũ, dữ liệu mới không được đồng bộ ngược. Xóa tiến độ trong bản này không xóa kho v1.','Bản thử nghiệm V3 dùng kho riêng; dữ liệu V1/V2 được giữ nguyên. Không đồng bộ ngược. Hãy xuất JSON trước khi chuyển phiên bản.');
  page=once(page,'v0.2.0-dev.4',PREVIEW_VERSION);
  page=once(page,'<main','<aside class="alert" style="margin:8px">Bản thử nghiệm V3 · Dữ liệu không đồng bộ ngược V2.</aside><main');
  const js=page.match(/<script type="module">([\s\S]*?)<\/script>/)?.[1];
  if(!js)throw Error('Missing preview module');
  execFileSync(process.execPath,['--input-type=module','--check'],{input:js});
  const manifest=JSON.parse(read('manifest.webmanifest'));manifest.name+=' (V3 Preview)';manifest.short_name='PVT V3 Preview';
  const assets={'index.html':page,'review-runtime.js':runtime,'manifest.webmanifest':JSON.stringify(manifest,null,2)+'\n','assets/app-icon.svg':readFileSync(join(root,'assets/app-icon.svg'))};
  const release=createPreviewRelease(assets);
  mkdirSync(out);mkdirSync(join(out,'assets'));
  for(const [path,bytes] of Object.entries(assets))writeFileSync(join(out,path),bytes);
  writeFileSync(join(out,'sw.js'),release.worker);
  writeFileSync(join(out,'release.json'),JSON.stringify(release.manifest,null,2)+'\n');
  console.log('Isolated preview: '+out);
}finally{rmSync(tmp,{recursive:true,force:true})}
