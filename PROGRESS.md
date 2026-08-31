# Progress — Agentic AI Engineer

## Current
Stage 0 complete. Stage 2 in progress — corpus assembled, parse gate not yet run.

## Completed
- **Stage 0** — anchor agent (`agent-stage0`), 7 findings, ladder answered
- **Stage 0** — corpus gate decision made; extraction test still outstanding

## Current stage: 2 — Retrieval, ingestion, freshness
- [x] Corpus chosen: 44 retrieval/RAG arXiv papers
- [x] Download complete
- [x] Parse test: ≥90% with recoverable structure
- [x] Parse gate: 43/43 usable after eyeball verification —PASSED
- [x] Dropped 2410.12837 (spaces collapsed on extraction)
- [ ] Gold set: 30 questions
- [ ] Units 1–13

## Decisions carried forward
- Node/JS; Python-vs-TS fork due at Stage 2 (retrieval ecosystem is Python-first)
- Plain-text tool protocol, not native tool calling — revisit Stage 3
- Haiku 4.5 for loop mechanics

## Open questions
- Does the XML-syntax substitution recur with a better-specified protocol? (Stage 0 finding 4)
- Language fork: Node or Python for retrieval work?


## Fallback if the parse gate fails
Committed before running the test, not after.

If under 90% structured: keep the papers that pass, drop the rest. Do not switch
corpus, do not lower the threshold. A smaller clean corpus beats a larger broken
one, and 25–30 papers is still enough for a measurable gold set.

If under 60%: the extractor is the problem, not the papers. Try a different
library before touching the corpus.