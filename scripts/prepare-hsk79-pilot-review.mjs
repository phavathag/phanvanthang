import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { packetFingerprint, validatePhaseAReceipt } from "./hsk79-review-receipt.mjs";

// Fixed Markdown format of the two original teaching drafts; not a general parser.
export function extractBlindReview(markdown) {
  const fail = () => { throw new Error("Invalid HSK79 pilot review structure"); };
  const parts = markdown.split(/^## Checks and acceptance gates$/m);
  if (parts.length !== 2) fail();
  const blocks = parts[0].split(/^## (PILOT-[A-Z]) — [^\n]+$/m);
  if (blocks.length !== 5 || blocks[1] !== "PILOT-A" || blocks[3] !== "PILOT-B") fail();
  const names = ["Chinese passage (fictional)", "Vietnamese support (show separately)", "Selected vocabulary (contextual)", "Questions (Chinese-only reading)", "Answer key (review only)"];
  const chinese = s => /\p{Script=Han}/u.test(s) && /^[\p{Script=Han}\p{P}\p{Zs}\p{N}]+$/u.test(s);
  const keys = [];
  const pilots = [1, 3].map(i => {
    const sections = blocks[i+1].split(/^### ([^\n]+)$/m);
    if (sections.length !== 11 || sections[0].trim() || names.some((n,j)=>sections[j*2+1]!==n)) fail();
    const [passage, translation, glossary, questions, answers] = [2,4,6,8,10].map(j=>sections[j].trim());
    if (!chinese(passage) || !/\p{Script=Latin}/u.test(translation)) fail();
    const terms = glossary.split("\n");
    if (terms.length !== 6 || terms.some(t=>!t.startsWith("- ") || !passage.includes(t.slice(2).split(" ")[0]))) fail();
    const rows = questions.split(/\n\n/);
    const keyRows = answers.split(/\n/);
    if (rows.length !== 3 || keyRows.length !== 6) fail();
    rows.forEach((row,j)=>{
      const lines = row.split("\n");
      if (lines.length !== 4 || !lines[0].startsWith(`${j+1}. `) || !chinese(lines[0].slice(3))) fail();
      const options = lines.slice(1).map((l,k)=>{
        const prefix = `   - ${"ABC"[k]}. `;
        if (!l.startsWith(prefix) || !chinese(l.slice(prefix.length))) fail();
        return l.slice(prefix.length);
      });
      if (new Set(options).size !== 3) fail();
      const key = keyRows[j*2].match(/^([1-3])\. \*\*([ABC])\*\* — (.+)$/);
      const evidence = keyRows[j*2+1].match(/^   - Text evidence: (.+)$/);
      if (!key || Number(key[1])!==j+1 || !evidence || !passage.includes(evidence[1])) fail();
      keys.push(key[2]);
    });
    return {id:blocks[i], passage, questions};
  });
  if ("ABC".split("").some(k=>keys.filter(x=>x===k).length!==2) || keys.slice(0,3).join("")===keys.slice(3).join("")) fail();
  return "# HSK7–9 · Phase A (blind review)\n\nDraft only. For each question, return the answer, quoted evidence, ambiguity, distractor plausibility and language feedback. Do not assign a proficiency level or approval. Review without the answer key or translation.\n\n"+pilots.map(p=>`## ${p.id}\n\n${p.passage}\n\n${p.questions}\n`).join("\n");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const verify = process.argv.length === 4 && process.argv[2] === "--verify-receipt";
    if (process.argv.length !== 2 && !verify) throw new Error("Invalid arguments");
    const source = readFileSync(new URL("../docs/HSK79_READING_REMEDIATION_PILOT.md", import.meta.url), "utf8");
    const packet = extractBlindReview(source);
    if (verify) {
      const receipt = JSON.parse(readFileSync(process.argv[3], "utf8"));
      process.stdout.write(JSON.stringify(validatePhaseAReceipt(packet, receipt)) + "\n");
    } else {
      process.stdout.write("Packet SHA-256: " + packetFingerprint(packet) + "\n\n" + packet);
    }
  } catch {
    process.stderr.write("BLOCKED: invalid or unavailable pilot source or receipt\n");
    process.exitCode = 1;
  }
}
