import fs from "fs";
import path from "path";

const IDS = `2005.11401 2002.08909 2004.04906 2007.01282 2009.02252 1911.00172
2112.04426 2208.03299 2301.12652 2004.12832 2112.01488 2107.05720 2112.09118
2212.03533 2402.03216 2212.10496 2003.06713 2304.09542 2104.08663 2310.11511
2401.15884 2305.06983 2212.10509 2305.14283 2305.15294 2403.14403 2210.03629
2401.18059 2404.16130 2410.05779 2405.14831 2312.06648 2307.03172 2309.15217
2311.09476 2401.00396 2408.08067 2401.15391 2305.14627 2312.10997 2202.01110
2404.10981 2410.12837 1603.09320`.trim().split(/\s+/);

const OUT = "corpus";
const DELAY_MS = 2000;
const MAX_RETRIES = 3;

fs.mkdirSync(OUT, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function download(id, attempt = 1) {
  const file = path.join(OUT, `${id}.pdf`);
  if (fs.existsSync(file) && fs.statSync(file).size > 0) {
    console.log(`  skip   ${id}`);
    return "skipped";
  }
  try {
    const res = await fetch(`https://arxiv.org/pdf/${id}`, { redirect: "follow" });
    if (!res.ok) {
      if (res.status >= 500 && attempt <= MAX_RETRIES) {
        const wait = attempt * 10000;
        console.log(`  retry  ${id} (${res.status}) in ${wait / 1000}s [${attempt}/${MAX_RETRIES}]`);
        await sleep(wait);
        return download(id, attempt + 1);
      }
      console.log(`  FAIL   ${id} (HTTP ${res.status})`);
      return "failed";
    }
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.subarray(0, 4).toString() !== "%PDF") {
      console.log(`  FAIL   ${id} (not a PDF — got "${buf.subarray(0, 20).toString().replace(/\s+/g, " ")}")`);
      return "failed";
    }
    fs.writeFileSync(file, buf);
    console.log(`  ok     ${id}  ${(buf.length / 1024).toFixed(0)} KB`);
    return "downloaded";
  } catch (err) {
    if (attempt <= MAX_RETRIES) {
      console.log(`  retry  ${id} (${err.message}) [${attempt}/${MAX_RETRIES}]`);
      await sleep(attempt * 10000);
      return download(id, attempt + 1);
    }
    console.log(`  FAIL   ${id} (${err.message})`);
    return "failed";
  }
}

const tally = { downloaded: 0, skipped: 0, failed: 0 };
const failures = [];

for (let i = 0; i < IDS.length; i++) {
  process.stdout.write(`[${String(i + 1).padStart(2)}/${IDS.length}] `);
  const result = await download(IDS[i]);
  tally[result]++;
  if (result === "failed") failures.push(IDS[i]);
  if (result === "downloaded") await sleep(DELAY_MS);
}

console.log(`\ndownloaded ${tally.downloaded} · skipped ${tally.skipped} · failed ${tally.failed}`);
if (failures.length) console.log(`failed: ${failures.join(" ")}`);