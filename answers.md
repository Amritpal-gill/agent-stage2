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

**Status: accepted, not verified.** Verify by tokenizing a plain-English sentence
against an equation-and-citation-heavy one and comparing chars/token directly.
Until that's run, this is someone else's explanation that I checked against
aggregate outliers — which is weaker evidence than it looks, because I already
believed it when I looked.

### What surprised me

Embedding the entire corpus costs about 2 cents. Retrieval cost is not in the
embeddings. It's in retrieving badly and stuffing irrelevant context into every
request, at scale, repeatedly.

### Caveat

This measures text from a PDF extractor, not clean prose. Hyphenation, broken
ligatures, and stray whitespace all affect tokenization, so some of the 3.53 is
the extractor rather than the papers. Also: tiktoken is OpenAI's tokenizer, not
Anthropic's. Useful for relative comparison, not exact for Claude cost math.