import fs from "fs";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const pdfParse = require("pdf-parse");

const id = process.argv[2];
const d = await pdfParse(fs.readFileSync(`corpus/${id}.pdf`));
console.log(`pages: ${d.numpages}  chars: ${d.text.length}\n`);
console.log(d.text.slice(0, 800));