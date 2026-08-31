const q = "retrieval augmented generation";
const url = `http://export.arxiv.org/api/query?search_query=all:${encodeURIComponent(`"${q}"`)}&start=0&max_results=3&sortBy=relevance`;
console.log("URL:", url);

const xml = await (await fetch(url)).text();
console.log("length:", xml.length);
console.log("entries:", xml.split("<entry>").length - 1);
console.log("\n--- first 900 chars ---\n");
console.log(xml.slice(0, 900));