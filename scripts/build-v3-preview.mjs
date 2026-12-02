/** Generate an isolated full V3 preview. Never overwrite the published V2 files. */
import {readFileSync,writeFileSync,mkdirSync,copyFileSync,mkdtempSync,rmSync,existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {join,resolve} from 'node:path';
import {tmpdir} from 'node:os';
import {fileURLToPath} from 'node:url';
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
  page=once(page,'<script type="module">','<script src="./review-runtime.js"></script>\n<script type="module">');
  page=between(page,'const DAY=86400000;','const $=s=>',read('src/preview/bootstrap.js'));
  page=once(page,'let writes=Promise.resolve();','');
  page=between(page,'function persist(){','function route(){','');
  page=between(page,'function reviewView(){','function profile(){','function reviewView(){return smartReviewView()}');
  page=once(page,'function render(){const r=route();','function render(){reviewPanel?.destroy();reviewPanel=null;const r=route();');
  page=once(page,'practice:practiceView})[r]();}','practice:practiceView})[r]();afterRender();}');
  page=between(page,'function addSeen(w){','if(!validateContent())',read('src/preview/events.js'));
  page=once(page,'Schema v2 dùng kho riêng; dữ liệu v1 được giữ nguyên. Khi quay lại Alpha cũ, dữ liệu mới không được đồng bộ ngược. Xóa tiến độ trong bản này không xóa kho v1.','Bản thử nghiệm V3 dùng kho riêng; dữ liệu V1/V2 được giữ nguyên. Không đồng bộ ngược. Hãy xuất JSON trước khi chuyển phiên bản.');
  page=once(page,'v0.2.0-dev.4','v0.2.0-dev.11-preview');
  page=once(page,'<main','<aside class="alert" style="margin:8px">Bản thử nghiệm V3 · Dữ liệu không đồng bộ ngược V2.</aside><main');
  const js=page.match(/<script type="module">([\s\S]*?)<\/script>/)?.[1];
  if(!js)throw Error('Missing preview module');
  execFileSync(process.execPath,['--input-type=module','--check'],{input:js});
  let sw=read('sw.js');sw=once(sw,'v0.2.0-dev.4','v0.2.0-dev.11-preview');sw=once(sw,"'index.html', 'manifest.webmanifest'","'index.html', 'review-runtime.js', 'manifest.webmanifest'");
  const manifest=JSON.parse(read('manifest.webmanifest'));manifest.name+=' (V3 Preview)';manifest.short_name='PVT V3 Preview';
  mkdirSync(out);mkdirSync(join(out,'assets'));
  writeFileSync(join(out,'index.html'),page);writeFileSync(join(out,'sw.js'),sw);writeFileSync(join(out,'manifest.webmanifest'),JSON.stringify(manifest,null,2)+'\n');
  copyFileSync(join(root,'assets/app-icon.svg'),join(out,'assets/app-icon.svg'));copyFileSync(join(tmp,'review-runtime.js'),join(out,'review-runtime.js'));
  console.log('Isolated preview: '+out);
}finally{rmSync(tmp,{recursive:true,force:true})}
