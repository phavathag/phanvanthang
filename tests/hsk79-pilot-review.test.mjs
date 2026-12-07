import test from "node:test";
import { readFileSync, mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { tmpdir } from "node:os";
import { join } from "node:path";
import assert from "node:assert/strict";
import { packetFingerprint } from "../scripts/hsk79-review-receipt.mjs";
import { extractBlindReview } from "../scripts/prepare-hsk79-pilot-review.mjs";

function runPilotTests(markdown) {
  let count=0;
  const assert=(c)=>{if(!c)throw Error("Pilot test "+(count+1));count++;};
  const packet=extractBlindReview(markdown);
  assert(packet.includes("## PILOT-A\n") && packet.includes("## PILOT-B\n"));
  assert((packet.match(/^   - [ABC]\. /gm)||[]).length===18);
  assert(!/Vietnamese support|Selected vocabulary|Answer key|Text evidence:|Trình tự|Một studio|\*\*[ABC]\*\*/u.test(packet));
  assert(packet===extractBlindReview(markdown));
  const mutations=[
    ["一家设计工作室","Hello 一家设计工作室"],
    ["### Vietnamese support (show separately)","### Unrecognized section"],
    ["## PILOT-B —","## PILOT-A —"],
    ["   - B. 各自确认调整后的安排。","   - B. 核实原来的约定。"],
    ["1. 双方在协商","2. 双方在协商"],
    ["1. **A** — Trình tự","1. **C** — Trình tự"],
    ["Text evidence: 先核实原来的约定，再协商新增工作的费用和期限","Text evidence: 不存在的证据"],
    ["   - C. 商定新的交付期限。","   - C. 商定新的交付期限。\n   - D. 其他。"],
    ["   - C. 商定新的交付期限。","   - C. 商定新的交付期限。\n答案是甲"],
    ["## Checks and acceptance gates","## Missing gates"]
  ];
  for(const [from,to] of mutations){
    assert(markdown.includes(from));
    let rejected=false;try{extractBlindReview(markdown.replace(from,to));}catch(e){rejected=e.message==="Invalid HSK79 pilot review structure";}
    assert(rejected);
  }
  return count;
}

test("actual pilot blind packet and malformed-input rejection", () => {
  const markdown = readFileSync(new URL("../docs/HSK79_READING_REMEDIATION_PILOT.md", import.meta.url), "utf8");
  const count = runPilotTests(markdown);
  if (count !== 24) throw new Error("Unexpected assertion count");
});

test("CLI emits exact packet fingerprint and verifies synthetic receipt without answer key", () => {
  const markdown = readFileSync(new URL("../docs/HSK79_READING_REMEDIATION_PILOT.md", import.meta.url), "utf8");
  const packet = extractBlindReview(markdown);
  const sha = packetFingerprint(packet);
  const cli = fileURLToPath(new URL("../scripts/prepare-hsk79-pilot-review.mjs", import.meta.url));
  const run = (...args) => spawnSync(process.execPath, [cli, ...args], {encoding:"utf8"});
  const output = run();
  assert.equal(output.status,0);
  assert.equal(output.stderr,"");
  assert.equal(output.stdout,"Packet SHA-256: "+sha+"\n\n"+packet);
  const blocks = packet.split(/^## (PILOT-[AB])\n\n/m);
  const receipt = {packetSha256:sha,responses:[1,3].flatMap(i=>[1,2,3].map(question=>({pilot:blocks[i],question,answer:"A",evidence:blocks[i+1].split("\n\n")[0],ambiguity:"Synthetic only",distractors:"Synthetic only",language:"Synthetic only"})))};
  const dir = mkdtempSync(join(tmpdir(),"pvt-hsk79-receipt-"));
  try {
    const path = join(dir,"receipt.json");
    writeFileSync(path,JSON.stringify(receipt));
    const valid = run("--verify-receipt",path);
    assert.equal(valid.status,0);
    assert.equal(valid.stderr,"");
    assert.deepEqual(JSON.parse(valid.stdout),{questions:6,unanswered:0,status:"STRUCTURE_ONLY_NOT_APPROVED"});
    receipt.packetSha256="0".repeat(64);
    writeFileSync(path,JSON.stringify(receipt));
    const invalid = run("--verify-receipt",path);
    assert.equal(invalid.status,1);
    assert.equal(invalid.stdout,"");
    assert.equal(invalid.stderr,"BLOCKED: invalid or unavailable pilot source or receipt\n");
  } finally {
    rmSync(dir,{recursive:true,force:true});
  }
});
