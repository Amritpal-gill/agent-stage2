# Review answers — Stage 2

---

## Unit 1

**1.** (b) — low c/t means each token carries little text, so more tokens for the
same passage. You pay per token, so low = expensive.

**2.** (b) 5.73 — the highest, so the most efficient. Long common words
("performance", "standard") are one token each, beating the short words in the
cat sentence at 4.00. Academic prose is cheaper than simple English.

**3.** (c) — prose is 5.73, notation is 2.24 for identical content. A corpus
mixing both lands in between.

**4.** (b) — querying cost ~550× the index. Indexing is once; context is every
query, forever.

**5.** (c) stays the same — same corpus, same vectors. The extra $5 per thousand
queries is all prompt tokens.

**6.** (c) — (a) is L1, (b) is L2, (c) is L3. Only (c) required measuring.

**7.** A piece of text from a fixed vocabulary of ~100k fragments, built from the
most common pieces across a large corpus. Common whole words are one token, rare
words split, symbols usually cost one each. Models read tokens, not words or
characters.

**8.** Long common words are a single token each — "performance" is 11 characters
for 1 token. Short function words in "the cat sat on the mat" are 3 characters
for 1 token. Higher chars-per-token means fewer tokens for the same text, so less
cost.

**9.** More notation — symbols, citations, LaTeX, subscripts. Roughly one token
per symbol, and words containing notation aren't in the vocabulary so they split.

**10. ✗ Got this half wrong.** Correct: the embedding cost is fixed and tiny —
$0.018 for the whole corpus, paid once — so a cheaper model saves nothing worth
having. The money is per-query context: 20 chunks × 500 tokens × 1,000 queries is
$10, ~550× the index cost. To cut costs, improve retrieval so you need 10 good
chunks instead of 20 mediocre ones. That halves the bill; embedding doesn't move.

**My error:** I wrote "do more chunks but use less tokens." More chunks IS more
tokens — chunks are how tokens enter the prompt. Good retrieval means FEWER
chunks, not more.

**11.** L1 = what it is (definition, readable). L2 = why it works that way
(mechanism, readable). L3 = evidence from your own build (only reachable by
measuring). Example: "notation is denser" / "because symbols fragment into
single-char tokens" / "I measured 2.24 vs 5.73 on the same content — 2.6×."

**12.** Extraction introduces artifacts that change tokenization independently of
the source text. Line-break hyphenation splits one word into two tokens
("distin-guished"), and unicode symbols and email blobs preserved from the layout
fragment heavily. So a measured density figure is partly measuring the pipeline,
not the writing.