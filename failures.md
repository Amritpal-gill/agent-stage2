## 1. Parse gate failed at 36% because my detector was broken, not the corpus

**What happened:**
44 papers, 16 passed. 25 of the 28 failures were `r=0` — no references section —
while showing healthy chars/page and heading counts. One failing paper had 48
headings and 3662 chars/page.

**Why:**
`hasRefs` searched only the last 20,000 characters. At ~3,700 chars/page that's
the final five pages. arXiv papers have long appendices, so "References" often
sits well before that window. Extraction worked. The detector looked in the
wrong place.

**What I changed:**
Search the whole document for a References/Bibliography line. Also loosened the
heading regex to accept unnumbered section titles.

**The real lesson:**
The gate told me to discard 28 good papers. Following the number without reading
the failure column would have destroyed most of the corpus for no reason. A
measurement instrument can be wrong, and when it disagrees with reality you have
to work out which one is broken.

**Follow-up after the fix:**
41/44 (93.2%). Gate passed. All 25 false failures cleared. The three that remain
are the three that looked genuinely different before the fix: 2112.04426 (RETRO)
and 2404.10981 (Huang survey) fail on abstract detection; 2410.12837 (Gupta
survey) has 4 headings and 2616 chars/page, the lowest density in the corpus.

Heading counts went from a 5–48 range to 20–166 on one regex change. The original
required numbered headings and was catching roughly a third of what was there.
The corpus never changed. Only the instrument did.


## 2. One paper extracted with every space missing

**What happened:**
2410.12837 (Gupta RAG survey) extracted as "AComprehensiveSurveyofRetrieval-
AugmentedGeneration..." — words correct and in order, all spaces gone.

**Why:**
The PDF positions words by coordinate rather than emitting space characters, and
pdf-parse doesn't reconstruct them from geometry. A LaTeX output quirk.

This explains both failing signals at once: h=4 because the heading regex needs
real spaces, and 2616 chars/page — lowest in the corpus — because ~15% of a
document's characters are spaces and none were present.

**What I changed:**
Dropped it. 43 papers remain.

**Why it mattered:**
Tokenizers split on whitespace, so every embedding from this document would have
been meaningless. It would have sat in the index looking normal and silently
never matched, or matched wrongly. Chars-per-page was the signal that caught it —
worth keeping as a corpus-health check, not just a gate criterion.

**Follow-up on the other two:**
2112.04426 (RETRO) and 2404.10981 (Huang) extract cleanly with spaces intact.
Both failed only because neither prints the word "Abstract" as a heading — RETRO
goes from the author block straight into the abstract text. Detector artifact,
not a document problem. Both kept.

Final: 43 papers, 43 usable. One genuine failure (2410.12837) out of 44.

The gate ran three times and gave three answers: 36%, 93%, 98%. The instrument
was wrong twice, both times condemning good documents — 25 first, then 2. What
caught it was looking at the extracted text directly rather than trusting the
verdict. Carry this into Stage 4.


## 3. "Structural" chunking failed twice, both times on non-prose content

**First attempt:** split on blank lines. 893 chunks from 43 papers (~21/paper),
p50 3,832 chars, max 9,676.

Cause: `inspect-structure.js` on one paper showed 1,240 single newlines against
19 blank lines. The extractor emits one \n per *visual line*, not per paragraph.
Paragraph boundaries were never in the text.

**Fix:** repair line-wrap hyphenation, collapse visual line breaks, split on
numbered headings, then break oversized sections at sentence ends, cap 1,500.

**Result:** 2,979 chunks, p50 1,284, p95 1,492. Also 795,145 tokens vs fixed's
902,899 — **12% fewer tokens for 2.5% fewer characters**, purely from rejoining
hyphenated words. The Unit 1 extraction caveat paid off directly.

**Second attempt still fails on non-prose:**
- 11 chunks over 3,000 chars (0.4%) — results tables. All numbers, no periods,
  so the sentence splitter has nothing to cut on.
- 189 chunks under 120 chars (6.3%) — pseudocode. Lines like "3 L ← level of ep"
  match the numbered-heading regex, so each algorithm line becomes a chunk.

One root cause: both splitters assume prose. Tables have no sentence boundaries;
pseudocode line numbers look like section numbers.

Second-order effect: the tiny chunks don't just retrieve nothing individually —
they fragment the algorithm across a dozen meaningless pieces. "How does HNSW
insertion work" can't be answered from any of them.

**Not fixing now.** 0.4% and 6.3% won't change which chunker wins, and I can't
know which wins until I have queries (Unit 4). Detecting non-prose regions is a
separate problem from chunking.