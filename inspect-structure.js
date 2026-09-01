import fs from "fs";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const pdfParse = require("pdf-parse");

const { text } = await pdfParse(fs.readFileSync("corpus/2005.11401.pdf"));

console.log("chars:", text.length);
console.log("single \\n:", (text.match(/\n/g) || []).length);
console.log("blank lines (\\n\\n):", (text.match(/\n\s*\n/g) || []).length);
console.log("numbered headings:", (text.match(/^\s*\d+(\.\d+)*\s+[A-Z]/gm) || []).length);
console.log("sentence ends (. followed by space+capital):", (text.match(/\.\s+[A-Z]/g) || []).length);

console.log("\n--- 600 chars from the middle, escapes visible ---");
console.log(JSON.stringify(text.slice(60000, 60600)));