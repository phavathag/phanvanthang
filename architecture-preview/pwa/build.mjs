/** Build a distinct, portable PWA preview without modifying the normal dist. */
import {build} from 'vite';
import {VitePWA} from 'vite-plugin-pwa';
import {cpSync,copyFileSync,existsSync,mkdirSync,rmSync,readFileSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import baseConfig from '../vite.config.mjs';
import {pwaBuildId} from './build-id.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const stage=fileURLToPath(new URL('./.public/',import.meta.url));
const variant=process.env.PVT_PWA_QA_UPDATE;
const buildId=pwaBuildId(readFileSync(new URL('../src/content-feedback.ts',import.meta.url),'utf8'),variant);
const output=join(root,variant==='1'?'dist-pwa-update':'dist-pwa');
execFileSync('npm',['run','prebuild'],{cwd:root,stdio:'inherit'});
execFileSync('npm',['run','typecheck'],{cwd:root,stdio:'inherit'});
rmSync(stage,{recursive:true,force:true});
try {
  cpSync(join(root,'public'),stage,{recursive:true});
  copyFileSync(new URL('../../assets/app-icon.svg',import.meta.url),join(stage,'pvt-icon.svg'));
  mkdirSync(join(stage,'licenses'),{recursive:true});
  for(const name of ['vite-plugin-pwa','workbox-core','workbox-precaching','workbox-routing','workbox-strategies']){
    const license=['LICENSE','LICENSE.md','LICENSE.txt','license','license.md'].map(file=>new URL('./node_modules/'+name+'/'+file,import.meta.url)).find(file=>existsSync(file));
    if(!license)throw Error('Missing PWA dependency license: '+name);
    copyFileSync(license,join(stage,'licenses',name+'.txt'));
  }
  writeFileSync(join(stage,'manifest.webmanifest'),JSON.stringify({
    id:'./',name:'PHAN VĂN THẮNG – Học tiếng Trung (Preview)',short_name:'PVT Preview',
    lang:'vi',start_url:'./#/',scope:'./',display:'standalone',
    background_color:'#FAF7F2',theme_color:'#FFF3E2',
    icons:[{src:'./pvt-icon.svg',sizes:'any',type:'image/svg+xml',purpose:'any'}]
  },null,2)+'\n');
  await build({
    ...baseConfig,configFile:false,root,mode:'pwa',base:'./',publicDir:stage,
    define:{...baseConfig.define,__PVT_PWA_BUILD_ID__:JSON.stringify(buildId)},
    build:{...baseConfig.build,outDir:output,emptyOutDir:true},
    plugins:[
      {name:'pvt-relative-manifest',transformIndexHtml(){return [{tag:'link',attrs:{rel:'manifest',href:'./manifest.webmanifest'},injectTo:'head'}]}},
      VitePWA({
        strategies:'generateSW',filename:'pvt-architecture-sw.js',manifest:false,
        injectRegister:false,registerType:'prompt',scope:'./',devOptions:{enabled:false},
        workbox:{
          cacheId:'pvt-react-preview',cleanupOutdatedCaches:false,
          skipWaiting:false,clientsClaim:true,inlineWorkboxRuntime:true,
          globPatterns:['**/*.{html,js,css,svg,webmanifest,txt,TXT,json}'],
          globIgnores:['**/pvt-architecture-sw.js'],
          maximumFileSizeToCacheInBytes:4*1024*1024,
          navigateFallback:'index.html',
          navigateFallbackAllowlist:[/\/(?:index\.html)?(?:\?.*)?$/],
          runtimeCaching:[],sourcemap:false,mode:'production'
        }
      })
    ]
  });
} finally {rmSync(stage,{recursive:true,force:true})}
