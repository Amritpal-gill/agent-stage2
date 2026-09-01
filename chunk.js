import fs from "fs";
import path from "path";
import { createRequire } from "module";
import { get_encoding } from "tiktoken";
const require = createRequire(import.meta.url);
const pdfParse = require("pdf-parse");

const enc = get_encoding("cl100k_base");

function fixed(text, size = 1000, overlap = 0) {
  const out = [];
  const stride = size - overlap;
  for (let i = 0; i < text.length; i += stride) out.push(text.slice(i, i + size));
  return out;
}

function structural(text, maxChars = 1500) {
  // 1. undo line-wrap hyphenation, then collapse visual line breaks
  const clean = text
    .replace(/-\n\s*/g, "")           // "semi-\nsupervised" -> "semisupervised"
    .replace(/\n(?!\s*\d+(\.\d+)*\s+[A-Z])/g, " ")  // keep \n only before headings
    .replace(/[ \t]+/g, " ");

  // 2. split on numbered headings
  const sections = clean.split(/\n(?=\s*\d+(?:\.\d+)*\s+[A-Z])/);

  // 3. any section over maxChars, split further on sentence ends
  const out = [];
  for (const sec of sections) {
    const s = sec.trim();
    if (s.length <= maxChars) { if (s.length > 50) out.push(s); continue; }
    let buf = "";
    for (const sent of s.split(/(?<=\.)\s+(?=[A-Z])/)) {
      if (buf.length + sent.length > maxChars && buf.length > 50) { out.push(buf.trim()); buf = ""; }
      buf += sent + " ";
    }
    if (buf.trim().length > 50) out.push(buf.trim());
  }
  return out;
}

function stats(name, chunks) {
  const lens = chunks.map((c) => c.length).sort((a, b) => a - b);
  const toks = chunks.map((c) => enc.encode(c).length);
  const sum = lens.reduce((a, b) => a + b, 0);
  const p = (q) => lens[Math.floor(lens.length * q)];
  console.log(
    `${name.padEnd(22)} ${String(chunks.length).padStart(6)} chunks | ` +
    `chars min ${String(lens[0]).padStart(5)} p50 ${String(p(0.5)).padStart(5)} p95 ${String(p(0.95)).padStart(5)} max ${String(lens[lens.length-1]).padStart(6)} | ` +
    `total tok ${toks.reduce((a,b)=>a+b,0).toLocaleString()}`
  );
  return { name, count: chunks.length, totalChars: sum };
}

const files = fs.readdirSync("corpus").filter((f) => f.endsWith(".pdf")).sort();
let all = "";
for (const f of files) {
  const { text } = await pdfParse(fs.readFileSync(path.join("corpus", f)));
  all += text + "\n\n";
}
console.log(`corpus: ${all.length.toLocaleString()} chars from ${files.length} papers\n`);

const results = [
  stats("fixed 1000", fixed(all, 1000, 0)),
  stats("fixed 1000 ov200", fixed(all, 1000, 200)),
  stats("structural", structural(all)),
];

const base = results[0].totalChars;
console.log();
for (const r of results) {
  console.log(`${r.name.padEnd(22)} stored chars ${r.totalChars.toLocaleString()} (${((r.totalChars/base-1)*100).toFixed(1)}% vs fixed)`);
}

// what a mid-sentence cut looks like
const f = fixed(all, 1000, 0);
console.log(`\n--- fixed chunk 5 ends ---\n...${f[5].slice(-90)}`);
console.log(`\n--- fixed chunk 6 starts ---\n${f[6].slice(0, 90)}...`);

// add before enc.free()
const st = structural(all);
const big = st.filter(c => c.length > 3000).sort((a,b) => b.length - a.length);
const tiny = st.filter(c => c.length < 120);
console.log(`\noversized (>3000): ${big.length}   tiny (<120): ${tiny.length}`);
console.log(`\n--- largest chunk, first 300 ---\n${big[0].slice(0,300)}`);
console.log(`\n--- 3 tiny chunks ---`);
tiny.slice(0,3).forEach(c => console.log(JSON.stringify(c)));

enc.free();