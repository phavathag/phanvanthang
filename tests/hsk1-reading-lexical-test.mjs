import test from 'node:test';
import assert from 'node:assert/strict';
import {loadR3} from '../scripts/check-hsk1-reading-r3.mjs';
import {collectReadingFields,verifyReadingFields,verifyProjectionHash} from '../scripts/check-hsk1-reading-lexical.mjs';
function cases(prior,r3){
 const rows=Array.from({length:300},(_,i)=>[i+1,"字","zì",["synthetic"],"1","synthetic"]);
 rows[0]=[1,"谁","shéi/shuí",["synthetic"],"1","synthetic"];rows[1]=[2,"是","shì",["synthetic"],"1","synthetic"];rows[2]=[3,"书","shū",["synthetic"],"1","synthetic"];rows[3]=[4,"哪儿","nǎr",["synthetic"],"1","synthetic"];rows[4]=[5,"一","yī",["synthetic"],"1","synthetic"];rows[5]=[6,"本","běn",["synthetic"],"1","synthetic"];
 const f={zh:"谁是",pinyin:"Shéi shì",referenceIds:[1,2]},blank={zh:"谁□书。",pinyin:"Shuí □ shū.",referenceIds:[1,3],blankAfterToken:1};
 const req=v=>{if(!v)throw Error("test assertion")};
 const ok=x=>verifyReadingFields([x],rows);
 const bad=x=>{let rejected=false;try{ok(x)}catch{rejected=true}req(rejected)};
 return [
 ["actual draft field collection",()=>{const a=collectReadingFields(prior,r3);req(a.length===49&&a.filter(f=>Object.hasOwn(f,"blankAfterToken")).length===6&&a.reduce((n,f)=>n+f.referenceIds.length,0)===169)}],
 ["accept source reading and normalized case",()=>req(ok(f).lexicalPinyin==="MATCH")],
 ["accept second lexical reading",()=>req(ok({...f,pinyin:"Shuí shì"}).alternativeFields===1)],
 ["accept NFC decomposed tone",()=>req(ok({...f,pinyin:"Shéi shì".normalize("NFD")}).lexicalPinyin==="MATCH")],
 ["reject tone drift",()=>bad({...f,pinyin:"Shēi shì"})],
 ["reject missing syllable",()=>bad({...f,pinyin:"Shéi"})],
 ["reject extra syllable",()=>bad({...f,pinyin:"Shéi shì shū"})],
 ["reject both alternative readings in displayed field",()=>bad({...f,pinyin:"Shéi/shuí shì"})],
 ["reject Hanzi drift even with matching Pinyin",()=>bad({...f,zh:"谁书"})],
 ["accept correct lexical blank boundary",()=>req(ok(blank).blankFields===1)],
 ["reject Pinyin across wrong blank boundary",()=>{const f={zh:"谁是□书。",pinyin:"Shuí shì □ shū.",referenceIds:[1,2,3],blankAfterToken:2};req(ok(f).blankFields===1);bad({...f,pinyin:"Shuí □ shì shū."});bad({...blank,pinyin:"Shuí shū □ shū"})}],
 ["reject wrong Hanzi blank boundary",()=>bad({...blank,zh:"谁书□。"})],
 ["reject duplicate or missing blank",()=>{bad({...blank,pinyin:"Shuí □ □ shū."});bad({...blank,pinyin:"Shuí shū."});bad({...blank,blankAfterToken:0})}],
 ["accept erhua as source token",()=>req(ok({zh:"哪儿",pinyin:"nǎr",referenceIds:[4]}).lexicalPinyin==="MATCH")],
 ["reject substitution of spoken sandhi for lexical source",()=>bad({zh:"一本",pinyin:"yì běn",referenceIds:[5,6]})],
 ["reject missing or out-of-range reference ID",()=>{bad({...f,referenceIds:[1,301]});bad({...f,referenceIds:[]})}],
 ["reject malformed projection",()=>{let rejected=false;try{verifyReadingFields([f],rows.slice(0,299))}catch{rejected=true}req(rejected)}],
 ["report no text or source content",()=>{const out=JSON.stringify(ok(f));req(!out.includes("Shéi")&&!out.includes("谁")&&!out.includes("synthetic")&&!out.includes("answerId"))}]
 ];
}
const {prior,draft}=loadR3();
for(const [name,run] of cases(prior,draft))test(name,run);
test('reject a different projection hash',()=>assert.throws(()=>verifyProjectionHash([]),/Source projection mismatch/));
