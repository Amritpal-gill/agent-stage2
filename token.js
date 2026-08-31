import fs from "fs";
import path from "path";
import { createRequire } from "module";
import { get_encoding } from "tiktoken";
const require = createRequire(import.meta.url);
const pdfParse = require("pdf-parse");

const enc = get_encoding("cl100k_base");
const files = fs.readdirSync("corpus").filter((f) => f.endsWith(".pdf")).sort();

let totalChars = 0, totalTokens = 0;
const rows = [];

for (const f of files) {
  const id = f.replace(".pdf", "");
  const { text, numpages } = await pdfParse(fs.readFileSync(path.join("corpus", f)));
  const tokens = enc.encode(text).length;
  const cpt = text.length / tokens;
  totalChars += text.length;
  totalTokens += tokens;
  rows.push({ id, pages: numpages, chars: text.length, tokens, cpt: +cpt.toFixed(2) });
  console.log(`${id}  ${String(tokens).padStart(6)} tok  ${cpt.toFixed(2)} c/t`);
}

rows.sort((a, b) => a.cpt - b.cpt);
const overall = totalChars / totalTokens;

console.log(`\n--- corpus ---`);
console.log(`papers        ${rows.length}`);
console.log(`chars         ${totalChars.toLocaleString()}`);
console.log(`TOKENS        ${totalTokens.toLocaleString()}`);
console.log(`CHARS/TOKEN   ${overall.toFixed(2)}`);
console.log(`\nlowest c/t : ${rows[0].id} @ ${rows[0].cpt}`);
console.log(`highest c/t: ${rows[rows.length-1].id} @ ${rows[rows.length-1].cpt}`);
console.log(`\nembedding at $0.02/M input: $${(totalTokens/1e6*0.02).toFixed(3)}`);
console.log(`whole corpus as one prompt, Haiku @ $1/M: $${(totalTokens/1e6).toFixed(2)}`);

fs.writeFileSync("token-report.json", JSON.stringify(rows, null, 2));
enc.free();