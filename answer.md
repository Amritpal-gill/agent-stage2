## Unit 1 predictions (written before running anything)

**1. Token count for ~3.1M chars across 43 papers: ~780,000**
First answered 180k — that was a word count, not tokens. ~3.1M chars ÷ ~5.5
chars/word ≈ 560k words, so the instinct was in the right place, wrong unit.
Revised using ~4 chars/token.

**2. Chars-per-token: LOWER than ordinary English**
Academic papers fragment more. Math notation, citation markers, and LaTeX
artifacts break into many small tokens, so the same character count costs more
tokens than plain prose.

**3. The CSV (~6.5 chars/token) vs the ~4 estimate: ~4 is closer**
Follows from prediction 2 — if academic text fragments more than ordinary
English, chars-per-token should sit at or below the English baseline, not 60%
above it.
