# Decisions — Stage 2

## 1. Corpus: retrieval/RAG papers, not Sheridan coursework
**Decision:** ~44 arXiv papers on retrieval and RAG.
**Why:** Stage 2 needs 30 hand-written gold-set questions. Writing questions about
documents I don't care about is the part people abandon. These are papers I need
to read for this stage anyway, so the gold set doubles as a reading list.
**Rejected:** Sheridan coursework — 26 docx + 18 pdf, already on disk. Rejected
because it's circuits, microprocessors, and mechanical material I'm finished
with. I'd be re-reading it purely to write questions. Also 11 pptx (63% of total
size) are lecture slides, which are a visual retrieval problem.
**Also rejected:** my own writing — too small. A few thousand words means every
query returns everything and retrieval quality is unmeasurable.
**Revisit when:** EchoSolutions documents exist. Re-run the same pipeline over
them; the second pass is nearly free.

## 2. Curated paper list over arXiv API search
**Decision:** A verified list of specific papers rather than API keyword results.
**Why:** The list came with a "gold angle" per paper — a proposed question plus
the papers that compete for it. That's the hard part of gold-set construction
pre-done, and it produces the "several plausible, one correct" property I need.
API keyword results would have been arbitrary and mostly non-competing.
**Rejected:** arXiv API search. Also it was returning 503.
**Note:** IDs were spot-checked against known papers, ~30 of 44 confirmed correct.

## 3. Corpus is gitignored
**Decision:** `corpus/` in .gitignore. Code and gold set tracked, PDFs not.
**Why:** ~100MB of other people's copyrighted papers doesn't belong in my repo.
`download.js` reproduces the corpus from IDs, which is the part worth versioning.

## 4. Deliberate corpus gaps, to be filled separately
BM25 and reciprocal rank fusion have no arXiv paper — I'll implement both in the
hybrid search unit, so the corpus can't answer questions about the baseline I'm
building against. Contextual retrieval is a blog post, not a paper, and it's a
required unit run head-to-head against HyDE. Both need adding as HTML.