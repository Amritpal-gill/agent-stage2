## Unit 1 predictions (written before running anything)

**1. Token count for ~3.1M chars across 43 papers: ~780,000**
First answered 180k — that was a word count, not tokens. ~3.1M chars ÷ ~5.5
chars/word ≈ 560k words, so the instinct was in the right place, wrong unit.
Revised using ~4 chars/token.

**2. Chars-per-token: LOWER than ordinary English**
My prediction, verbatim: "it takes higher token." The direction, with no stated
mechanism. The explanation — that math notation, citation markers, and LaTeX
artifacts break into many small tokens — came from the assistant, not from me. 

**3. The CSV (~6.5 chars/token) vs the ~4 estimate: ~4 is closer**
My prediction, verbatim: "ai is closer with 4." No reasoning given, and it was a
two-way choice. The argument that it follows from prediction 2 — that academic
text should sit at or below the English baseline, not 60% above it — also came
from the assistant.

## Unit 1 result (measured, tiktoken cl100k_base, 43 papers)

- chars: 3,172,986
- **tokens: 899,954**
- **chars/token: 3.53**
- spread: 3.07 (2402.03216, BGE-M3) to 4.34 (2410.05779, LightRAG)
- embedding cost @ $0.02/M: $0.018
- whole corpus as one Haiku prompt @ $1/M: $0.90

### Scoring the predictions

**1. Token count — NOT correct.** Predicted 780k, actual 899,954. 13.3% under.
The method was sound; the constant was wrong. I reasoned from 4 chars/token and
the real figure is 3.53. The ratio 4/3.53 = 1.13, which is exactly the error.
Whether 13% matters depends on use: for "does this fit in a 1M context window"
both answers agree. For provisioning a budget, being 120k short is a real
problem. For context, the CSV's estimate was 89% off.

**This is the only one that was fully mine** — my arithmetic, my catch on the
word/token unit error, my revision. It's also the one that was wrong.

**2. Direction correct.** 3.53 vs ~4.0 for plain English, so 12% denser. But I
predicted the direction, not the mechanism, and the mechanism is the part that
would survive a follow-up question. Not yet an L3 answer.

**3. Correct, but a two-way choice.** A coin flip lands this half the time. The
reasoning is what would make it a real prediction, and the reasoning wasn't mine.

**Honest scorecard: one prediction fully my own, and it was 13% off. Two correct
answers whose reasoning I didn't produce.**

### Why the density is what it is

Citation markers, math notation, and LaTeX artifacts fragment into many small
tokens. The outliers support the mechanism rather than being noise: the densest
papers (BGE-M3, ALCE, RETRO) are heavy on tables, equations, and multilingual
content. The least dense (LightRAG at 4.34) reads closest to plain prose. Token
density is a rough proxy for how much notation a paper carries.

**Status: checked, and my assumed mechanism was wrong.**
Opened both extremes. Neither first page has equations or tables, so
"equation-heavy = dense" isn't what I'm seeing. What actually differs:
BGE-M3 (3.07) has unicode symbols, a bracketed multi-address email blob,
and heavy hyphenation from line breaks — "distin-guished", "re-trieval".
LightRAG (4.34) has plain emails, numeric footnotes, and clean prose.

So the density gap is driven by tokenizer-hostile strings — emails, symbols,
hyphen-split words — not by mathematical notation. And the hyphenation is my PDF
extractor preserving line breaks, not the paper. Some of the 3.53 is measuring
my pipeline rather than academic writing.

**Verified on constructed strings:**
- 4.00 c/t — "The cat sat on the mat..." (plain English)
- 5.73 c/t — plain academic prose
- 3.53 c/t — metric named in words
- 2.24 c/t — same content with citation + LaTeX

Notation is 2.6× denser than plain academic prose. Mechanism confirmed.

Unexpected: plain academic prose (5.73) is LESS dense than simple English
(4.00). Long common words are one token each; short function words cost a token
apiece too. So it isn't academic *writing* that's dense — it's notation. My
corpus at 3.53 sits between the two, which is what a mix should give.

Caveat: my test string had doubled backslashes from PowerShell escaping, which
slightly inflates the 2.24.

### What surprised me

Embedding the entire corpus costs about 2 cents. Retrieval cost is not in the
embeddings. It's in retrieving badly and stuffing irrelevant context into every
request, at scale, repeatedly.

### Caveat

This measures text from a PDF extractor, not clean prose. Hyphenation, broken
ligatures, and stray whitespace all affect tokenization, so some of the 3.53 is
the extractor rather than the papers. Also: tiktoken is OpenAI's tokenizer, not
Anthropic's. Useful for relative comparison, not exact for Claude cost math.

### Cost arithmetic (my own numbers)

20 chunks × 500 tokens = 10,000 tokens per query
× 1,000 queries = 10,000,000 tokens
@ $1/M (Haiku) = **$10**

vs embedding the whole corpus once: **$0.018**

Querying costs ~550× more than building the index.

At 10 chunks instead of 20: $5. Half the cost. Embedding stays at $0.018 —
the index doesn't change.

**So bad retrieval isn't a storage problem, it's a per-query prompt problem.**
If chunking is bad I compensate by retrieving more, and I pay that surcharge on
every query forever. At 1,000 queries/day for a year: $1,825 good vs $3,650 bad.
Retrieval quality is a cost problem, not only an accuracy one.

## Unit 1 ladder

**L1 — What is a token?**
A chunk of text from the model's vocabulary, ~100k pieces. Common whole words are
one token, rare words split into fragments, symbols usually cost one each.
Average ~4 characters.

**L2 — Why does academic text tokenize differently from plain English?**
Notation fragments. Symbols, subscripts and brackets cost roughly one token per
character, while long common words like "performance" are a single token. So it
isn't academic writing that's dense — academic prose is actually cheap. It's
notation.

**L3 — Show me from your own build.**
Four constructed strings, tiktoken cl100k_base:
- 4.00 c/t plain English
- 5.73 c/t plain academic prose
- 3.53 c/t one metric name added
- 2.24 c/t same content in full notation

Notation is 2.6× denser than prose for identical meaning.

My corpus: 43 papers, 3,172,986 chars, 899,954 tokens, 3.53 c/t, spread
3.07–4.34. Predicted 780k, was 13% under. A CSV I was handed said 477k — 89% off.

Cost consequence: embedding once is $0.018. 20 chunks × 500 tokens × 1,000
queries is $10 — about 550× the index cost. Bad retrieval is a per-query prompt
problem, not a storage problem.






## Unit 2 predictions (before code)

**1. ~3,170 chunks** at 1,000 chars over 3.17M chars.

**2. Why mid-sentence cuts hurt retrieval**
My answer was about cost — splitting "performance" into "perform"+"ance" makes
2 tokens where there was 1, dropping c/t and raising the bill. True, but that's a
cost answer to a retrieval question.

The retrieval mechanism: an embedding represents meaning. Cut "Hybrid search
combines BM25 with dense retrieval using RRF" in half and neither piece means
what the whole meant. Query "how does hybrid search work" and neither embedding
is close. The complete sentence existed in the corpus and became unretrievable —
not expensive, invisible.

**3. Overlap: 200 on 1,000**
Stride becomes 800. (3,172,986 − 1,000) ÷ 800 + 1 ≈ 3,962 chunks vs 3,170.
**+25%** — and it's always 25%, because 1000/800 = 1.25 regardless of corpus size.
Cost: embedding $0.018 → ~$0.023. Half a cent, negligible.
Real cost is per query — 25% more chunks means a fixed top-10 returns slightly
less unique content, since some is duplicated.
Buy: sentences cut at a boundary survive whole in the next chunk.

**4. Uneven structural chunks**
My answer: good, because a right answer at higher cost beats a cheap wrong one.
Correct conclusion, but that's a principle not a mechanism.
Mechanism: a structural chunk is a complete thought, so its embedding represents
one coherent idea rather than an arbitrary window.
The downside I missed: a 5,000-char methods section covering four experiments has
an embedding averaging all four. Ask about experiment two and it's only weakly
about it. **Uneven is good at the small end, bad at the large end.**

**5. Small vs large — I leaned small**
Precision up, agreed. The trap I missed: a 300-char chunk saying "this improves
performance by 12% over the baseline" — what is "this"? What baseline? It matches
the query and answers nothing. Small chunks match well and answer badly. This is
why Unit 7 (contextual retrieval) exists.


## Unit 2 ladder

**L1 — What is chunking?**
Cutting documents into pieces so they can be embedded and retrieved. A chunk is
the smallest unit a retrieval system can return — you never retrieve a document,
you retrieve a piece of one.

**L2 — Why does cutting mid-sentence hurt retrieval?**
An embedding represents meaning. Split a sentence and neither half means what the
whole meant, so neither is close to a query about that idea. The complete
sentence exists in the corpus and is unretrievable. Not expensive — invisible.
(Separately it also costs more tokens, since splitting a word mid-token turns one
token into two. But the retrieval failure is the serious one.)

**L3 — Show me from your own build.**
Three chunkers over 43 papers, 3.17M chars:

| | chunks | p50 | max | tokens |
|---|---|---|---|---|
| fixed 1000 | 3,174 | 1,000 | 1,000 | 902,899 |
| fixed + 200 overlap | 3,967 | 1,000 | 1,000 | 1,128,354 |
| structural | 2,979 | 1,284 | 8,160 | 795,145 |

Overlap costs exactly 25% more chunks — always, since stride is 800 not 1,000.

A real mid-sentence cut from my corpus: chunk 5 ends "it can be random or",
chunk 6 opens "supplied by a separate algorithm)" — a closing bracket with no
antecedent in its own chunk.

Structural took two attempts. First split on blank lines and gave 893 chunks at
p50 3,832 — because the extractor emits one newline per visual line, not per
paragraph, so paragraph boundaries were never in the text. The fix (repair
hyphenation, split on numbered headings, cap at 1,500 with sentence fallback)
also cut tokens 12% for only 2.5% fewer characters, purely from rejoining
hyphen-split words.

Still fails on non-prose: 11 oversized chunks are results tables with no periods
to split on, 189 tiny chunks are pseudocode whose line numbers match the heading
regex.

**And the real answer: I don't know which chunker is best.** I have three sets of
numbers and no way to compare quality, because I have no queries. That's Unit 4.