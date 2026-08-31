import fs from "fs";
import path from "path";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const pdfParse = require("pdf-parse");

const files = fs.readdirSync("corpus").filter((f) => f.endsWith(".pdf"));
const rows = [];

for (const f of files) {
  const id = f.replace(".pdf", "");
  try {
    const data = await pdfParse(fs.readFileSync(path.join("corpus", f)));
    const text = data.text;

    // structure signals — this is what the gate actually tests
    const hasRefs = /\n\s*(\d+\s+)?(References|REFERENCES|Bibliography)\s*\n/.test(text);
    const headings = (text.match(/^\s*(\d+(\.\d+)*\s+)?[A-Z][A-Za-z\s-]{3,60}$/gm) || []).length;
    const hasAbstract = /\bAbstract\b/i.test(text.slice(0, 4000));
    const charsPerPage = Math.round(text.length / data.numpages);

    const structured = headings >= 4 && hasAbstract && hasRefs && charsPerPage > 1200;
    rows.push({ id, pages: data.numpages, chars: text.length, charsPerPage, headings, hasAbstract, hasRefs, structured });
    console.log(`${structured ? "PASS" : "FAIL"}  ${id}  ${data.numpages}p  ${charsPerPage}c/p  h=${headings} a=${hasAbstract?1:0} r=${hasRefs?1:0}`);
  } catch (err) {
    rows.push({ id, structured: false, error: err.message });
    console.log(`ERR   ${id}  ${err.message}`);
  }
}

const pass = rows.filter((r) => r.structured).length;
const pct = ((pass / rows.length) * 100).toFixed(1);
console.log(`\n${pass}/${rows.length} structured (${pct}%) — gate needs 90%`);
console.log(pct >= 90 ? "GATE PASSED" : "GATE FAILED — apply the fallback in PROGRESS.md");

fs.writeFileSync("parse-report.json", JSON.stringify(rows, null, 2));