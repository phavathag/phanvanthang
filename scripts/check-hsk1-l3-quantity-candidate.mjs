// Read-only QA candidate check; no runtime import or gate promotion.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
function makeSvg(svg) {
 const m=svg.match(/^(<svg[^>]+><rect[^>]+\/><g[^>]+>)<g transform="translate\(14 44\)">([\s\S]*?)<\/g><g transform="translate\(123 44\)">([\s\S]*?)<\/g><\/g><\/svg>\n?$/);
 if(!m||m[2]!==m[3]||!m[1].includes('viewBox="0 0 240 200"')||!m[1].includes('width="240" height="200"'))throw Error("dog geometry changed");
 return m[1]+'<g transform="translate(68 44)">'+m[2]+'</g></g></svg>\n';
}
function diagnose(part, bankTokens) {
 const choices=part.bank.map(b=>b.id);
 const getEdges=item=>choices.filter(c=>item.turns.some(t=>t.text.zh.includes(bankTokens[c])));
 const demo=getEdges(part.example);
 if(demo.length!==1||demo[0]!==part.example.correctDisplayId)throw Error("example ambiguity");
 const edges=part.items.map(item=>getEdges(item).filter(c=>!demo.includes(c)));
 const matches=[];
 function rec(i,used,values){if(i===edges.length){matches.push(values);return}for(const c of edges[i])if(!used.includes(c))rec(i+1,[...used,c],[...values,c]);}
 rec(0,[],[]);
 const keys=part.items.map(i=>i.correctDisplayId);
 if(!matches.some(m=>m.every((c,i)=>c===keys[i])))throw Error("intended assignment unavailable");
 return {edges:part.items.map((i,k)=>({slot:i.slot,choices:edges[k]})),assignments:matches.length,forcedSlots:part.items.filter((i,k)=>matches.every(m=>m[k]===keys[k])).map(i=>i.slot)};
}
function derive(source,svg,pins,newAssetSha) {
 const a=source.parts.find(p=>p.part===3),pending=source.gates;
 if(source.approval!=="NOT IMPORTED / NOT APPROVED"||!a||a.bank.map(b=>b.id).join("")!=="ABCDEF"||a.items.map(i=>i.slot).join(",")!=="11,12,13,14,15"||a.items.map(i=>i.correctDisplayId).join("")!=="DABFC"||Object.keys(pending).length!==10||Object.values(pending).some(v=>v!=="pending"))throw Error("source changed");
 if([a.example,...a.items].some(i=>i.audio!==null||i.sourceAnswerId!==i.correctDisplayId||i.turns.length!==2))throw Error("source item boundary");
 if(a.bank[0].gitBlob!==pins.dog||a.bank[0].bytes!==svg.length)throw Error("dog asset pin");
 const image=makeSvg(svg);
 if(!/^[0-9a-f]{64}$/.test(newAssetSha)||/[^\x00-\x7f]/.test(image))throw Error("asset identity");
 const turns=[{speaker:"speaker1",text:{zh:"你家有狗吗？",pinyin:"Nǐ jiā yǒu gǒu ma?",referenceIds:[146,86,263,64,115]}},{speaker:"speaker2",text:{zh:"有，我家有一只。",pinyin:"Yǒu, wǒ jiā yǒu yī zhī.",referenceIds:[263,221,86,263,254,287]}}];
 const feedback12="几只狗 hỏi có bao nhiêu con chó. 两只 là hai con. Cần phân biệt hai con với một con, không chỉ nhận ra từ 狗.";
 const feedback15="Người thứ hai xác nhận có chó và nói 一只 (một con). Cần phân biệt một con với hai con. 一 trong 一只 thường biến điệu thành yì khi nói; Pinyin từ điển ghi yī.";
 const b=JSON.parse(JSON.stringify(a));
 b.bank[2]={...b.bank[2],path:"docs/hsk1-listening-l3-quantity-candidate/c.svg",gitBlob:newAssetSha,bytes:image.length,origin:"derived-ai-vector-code",altVi:"Một con chó nhìn sang phải, có tai cụp và mõm; cùng kích thước với từng con ở hình A."};
 b.items[1].feedbackVi=feedback12;b.items[4].turns=turns;b.items[4].feedbackVi=feedback15;
 const oldTokens={A:"狗",B:"书",C:"下雨",D:"手机",E:"米饭",F:"飞机"};
 const before=diagnose(a,oldTokens),after=diagnose(b,{...oldTokens,C:"狗"});
 if(before.assignments!==2||before.forcedSlots.join(",")!=="12,14,15"||after.assignments!==4||after.forcedSlots.join(",")!=="14")throw Error("unexpected literal graph");
 return {format:"pvt-hsk1-l3-quantity-candidate-v1",status:"draft-operator-only",approval:"NOT IMPORTED / NOT APPROVED",sourcePins:{...pins,originalC:a.bank[2].gitBlob},gates:{...pending},audio:"NOT RUN",overlay:{bankC:b.bank[2],slot12:{id:a.items[1].id,feedbackVi:feedback12},slot15:{id:a.items[4].id,turns,feedbackVi:feedback15}},diagnostic:{model:"literal bank-token edges; demo reserved; one-use matching; not psychometric evidence",before,after},tradeoff:"removes L3 weather item only in candidate; quantity pair may still permit elimination; slot14 remains forced; independent recognition and semantic review pending"};
}
const pins={"composed":"66b561c53b0269e61bb0e42d7e07b087601c44d20e1fd62b0aa0bbf28ba5cbf2","dog":"69dd265568018afe3092a30759640baf0b92aa445af0691cb874dcacc525591c"};
const read=p=>readFileSync(new URL('../'+p,import.meta.url));
const hash=b=>createHash('sha256').update(Buffer.from('blob '+b.length+'\\0'.replace('\\0','\0'))).update(b).digest('hex');
const composed=read("docs/HSK1_LISTENING_COMPOSED_QA.json"),dog=read("docs/hsk1-listening-l3-assets/a.svg"),asset=read("docs/hsk1-listening-l3-quantity-candidate/c.svg");
if(hash(composed)!==pins.composed||hash(dog)!==pins.dog)throw Error('stale source');
const expected=derive(JSON.parse(composed.toString('utf8')),dog.toString('utf8'),pins,hash(asset));
if(asset.toString('utf8')!==makeSvg(dog.toString('utf8')))throw Error('candidate geometry');
const actual=JSON.parse(read("docs/HSK1_L3_QUANTITY_CANDIDATE.json").toString('utf8'));
if(JSON.stringify(actual)!==JSON.stringify(expected))throw Error('candidate differs from exact derived overlay');
console.log('L3 quantity candidate integrity PASS; all gates pending; forced slots',expected.diagnostic.before.forcedSlots,'->',expected.diagnostic.after.forcedSlots,'assignments',expected.diagnostic.before.assignments,'->',expected.diagnostic.after.assignments);
