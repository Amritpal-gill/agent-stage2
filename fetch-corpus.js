import fs from "fs";
import path from "path";

const QUERIES = [
  "retrieval augmented generation",
  "dense passage retrieval",
  "passage reranking",
  "query rewriting retrieval",
  "RAG evaluation",
];

const PER_QUERY = 10;

async function fetchQuery(q) {
  const url = `http://export.arxiv.org/api/query?search_query=all:${encodeURIComponent(`"${q}"`)}&start=0&max_results=${PER_QUERY}&sortBy=relevance`;
  const xml = await (await fetch(url)).text();

  const entries = xml.split("<entry>").slice(1);
  return entries.map((e) => {
    const id = e.match(/<id>(.*?)<\/id>/)?.[1] ?? "";
    const title = e.match(/<title>([\s\S]*?)<\/title>/)?.[1].replace(/\s+/g, " ").trim() ?? "";
    const arxivId = id.split("/abs/")[1];
    return { arxivId, title };
  }).filter((x) => x.arxivId);
}

const seen = new Set();
for (const q of QUERIES) {
  console.log(`\n=== ${q} ===`);
  const results = await fetchQuery(q);
  for (const { arxivId, title } of results) {
    if (seen.has(arxivId)) continue;
    seen.add(arxivId);

    const safe = title.replace(/[^a-z0-9]+/gi, "-").slice(0, 70);
    const file = path.join("corpus", `${arxivId.replace("/", "_")}--${safe}.pdf`);
    if (fs.existsSync(file)) continue;

    const res = await fetch(`https://arxiv.org/pdf/${arxivId}`);
    if (!res.ok) { console.log(`  SKIP ${arxivId} (${res.status})`); continue; }
    fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
    console.log(`  ${arxivId}  ${title.slice(0, 60)}`);
    await new Promise((r) => setTimeout(r, 3000));
  }
}
console.log(`\n${seen.size} papers in corpus/`);