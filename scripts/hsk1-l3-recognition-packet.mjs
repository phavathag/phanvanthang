// QA-only, operator-generated blinded visual worksheet; not learner runtime.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
function packet(d,assets,form,width){
 const req=(ok,msg)=>{if(!ok)throw Error("L3 recognition: "+msg)};
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const ids=["A","B","C","D","E","F"];
 const orders={A:["D","A","F","C","E","B"],B:["C","B","E","A","F","D"]};
 req(Object.hasOwn(orders,form)&&[120,160].includes(width),"invalid form/width");
 req(d.status==="draft"&&d.approval==="NOT IMPORTED / NOT APPROVED"&&d.part.part===3&&d.audioPolicy.status==="script-only"&&d.audioPolicy.remoteFallbackAllowed===false,"boundary");
 req(Object.keys(d.gates).sort().join("|")==="accessibility|audioReview|fullSample|languageReview|owner|pinyinReview|rights|visualReview"&&Object.values(d.gates).every(x=>x==="pending"),"gates");
 req(eq(d.part.options.map(x=>x.id),ids)&&eq(assets.map(x=>x.id),ids),"coverage");
 for(const [i,o] of d.part.options.entries()){
   const a=assets[i];
   req(o.path==="docs/hsk1-listening-l3-assets/"+o.id.toLowerCase()+".svg"&&o.gitBlob===a.sha&&o.origin==="original-ai-vector-code"&&o.rights==="pending-owner-review"&&o.width===240&&o.height===200,"asset metadata");
   req(typeof a.raw==="string"&&/^[\x09\x0a\x0d\x20-\x7e]+$/.test(a.raw)&&a.raw.length===o.bytes,"bytes");
   req(a.raw.startsWith('<svg xmlns="http://www.w3.org/2000/svg" width="240" height="200" viewBox="0 0 240 200">')&&a.raw.trimEnd().endsWith("</svg>"),"SVG root");
   const tags=[...a.raw.matchAll(/<\s*\/?\s*([A-Za-z][\w:-]*)/g)].map(m=>m[1]);
   req(tags.length>1&&tags.every(t=>["svg","rect","g","path","ellipse","circle"].includes(t))&&!/<!|<\?|&|(?:\s|<)(?:on\w+|href|xlink:href|style|id|class|aria-[\w-]+)\s*=|url\s*\(/i.test(a.raw),"SVG isolation");
 }
 const order=orders[form];
 const cards=order.map((id,i)=>`<figure><img alt="" width="240" height="200" src="data:image/svg+xml,${encodeURIComponent(assets[ids.indexOf(id)].raw)}"><figcaption>Hình ${i+1}</figcaption></figure>`).join("\n");
 return `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"><title>Phiếu nhận diện hình — ${form}</title><style>*{box-sizing:border-box}body{margin:0 auto;padding:16px;max-width:640px;font:1rem/1.5 system-ui,sans-serif}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,${width+24}px),1fr));gap:12px}figure{margin:0;border:1px solid #667;padding:8px;text-align:center;break-inside:avoid}img{display:block;width:${width}px;max-width:100%;height:auto;margin:auto}figcaption{margin-top:6px;font-weight:600}p{max-width:60ch}</style></head><body><h1>Phiếu nhận diện hình — ${form}</h1><p>Không phải đề thi. Quan sát từng hình, tự ghi vào giấy: số hình, vật hoặc tình huống nhìn thấy, số lượng nếu thấy rõ, mức chắc chắn (cao/vừa/thấp) và điều gây nhầm lẫn. Không tra đáp án hoặc xem phiếu khác. Không cần ghi tên hay thông tin cá nhân. Đây là kiểm tra nhận diện bằng mắt; chưa đánh giá khả năng tiếp cận phi thị giác.</p><main>${cards}</main></body></html>\n`;
}
function selfTest(d,a){
 const req=(ok,msg)=>{if(!ok)throw Error(msg)};
 const copy=x=>JSON.parse(JSON.stringify(x));
 let positives=0;
 for(const form of ["A","B"])for(const width of [120,160]){
   const h=packet(d,a,form,width);
   const encoded=[...h.matchAll(/src="data:image\/svg\+xml,([^"]+)"/g)].map(m=>decodeURIComponent(m[1]));
   const mapped=encoded.map(x=>a.find(v=>v.raw===x)?.id).join("");
   req(mapped===(form==="A"?"DAFCEB":"CBEAFD"),"wrong order");
   req((h.match(/<img alt=""/g)||[]).length===6&&[1,2,3,4,5,6].every(i=>h.includes(`<figcaption>Hình ${i}</figcaption>`)),"labels");
   req(!/sourceId|answerId|feedbackVi|referenceIds|altVi|<script|<form|<input|https?:\/\/|src="[^d]/.test(h),"leak or remote");
   req(h.includes(`width:${width}px`)&&h.includes("default-src 'none'"),"layout/CSP");
   req(h===packet(d,a,form,width),"nondeterminism");positives++;
 }
 const mutants=[
  (d,a)=>d.approval="APPROVED",
  (d,a)=>d.gates.visualReview="pass",
  (d,a)=>delete d.gates.owner,
  (d,a)=>d.audioPolicy.remoteFallbackAllowed=true,
  (d,a)=>d.part.options[0].id="B",
  (d,a)=>d.part.options[0].rights="approved",
  (d,a)=>d.part.options[0].path="other.svg",
  (d,a)=>a[0].sha="wrong",
  (d,a)=>a[0].raw+=" ",
  (d,a)=>{a[0].raw=a[0].raw.replace("<g ","<g onload=\"x\" ");d.part.options[0].bytes=a[0].raw.length},
  (d,a)=>{a[0].raw=a[0].raw.replace("</svg>","<text>dog</text></svg>");d.part.options[0].bytes=a[0].raw.length},
  (d,a)=>a.reverse()
 ];
 let rejects=0;for(const m of mutants){const x=copy(d),y=copy(a);m(x,y);let failed=false;try{packet(x,y,"A",120)}catch{failed=true}req(failed,"negative accepted");rejects++}
 for(const [form,width] of [["C",120],["A",90]]){let failed=false;try{packet(d,a,form,width)}catch{failed=true}req(failed,"invalid input accepted");rejects++}
 return {forms:positives,panels:positives*6,rejected:rejects,recognition:"NOT RUN",approval:"NOT IMPORTED / NOT APPROVED"};
}
function readPinned(path,sha){
 const raw=readFileSync(new URL('../'+path,import.meta.url));
 if(createHash('sha256').update('blob '+raw.length+'\0').update(raw).digest('hex')!==sha)throw Error('pin mismatch: '+path);
 return new TextDecoder('utf-8',{fatal:true}).decode(raw);
}
try{
 const d=JSON.parse(readPinned('docs/HSK1_LISTENING_PILOT_03.json','6a0fe1f4d90b7fe8faabbacd837cb35323c35c2a0e1f3b6d3c058371d9964d75'));
 const pins=["69dd265568018afe3092a30759640baf0b92aa445af0691cb874dcacc525591c","e01cdd328e0401d9c754201f5b018d108f3509b1d2177fcab08f498c8434e465","242c7ee38cc021ee7cf5257369019a6b00042ac7505cbb9625fb9b22fa2177c7","20e2dccd1626b456308e2d63f4ff7129eca737576ad25c7f872dcf65f0cf92e9","0a3f735c2e67b438ea0881b5874ce68269a83ce0cfe0d55bfc41d34b5b6f7e9f","24be6d217a44143ddd8be0fbcbf931261a82a006f23c0701239f4ad24d2ffcba"];
 const assets=pins.map((sha,i)=>({id:'ABCDEF'[i],sha,raw:readPinned('docs/hsk1-listening-l3-assets/'+'abcdef'[i]+'.svg',sha)}));
 const args=process.argv.slice(2);
 if(args.length===1&&args[0]==='--self-test')console.log(JSON.stringify(selfTest(d,assets),null,2));
 else if(args.length===4&&args[0]==='--form'&&args[2]==='--width'&&['120','160'].includes(args[3]))process.stdout.write(packet(d,assets,args[1],Number(args[3])));
 else throw Error('usage: --self-test OR --form A|B --width 120|160');
}catch(e){console.error('FAIL: '+e.message);process.exitCode=2;}
