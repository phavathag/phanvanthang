import test from "node:test";
import { readFileSync } from "node:fs";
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
