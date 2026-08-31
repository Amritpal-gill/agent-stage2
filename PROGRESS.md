# Progress — Agentic AI Engineer

## Current
Stage 2, Unit 1 (tokenization and context economics). Next action: write three
predictions in answers.md before running any tokenizer — corpus token count,
whether chars/token runs higher or lower than ordinary English and why, and
whether ~6.5 or ~4 chars/token is closer to right.

## Completed
- **Stage 0 — anchor agent** (`agent-stage0`). Loop built, 7 findings, ladder answered.
- **Stage 0 — corpus gate.** 43 papers, gate passed after two detector fixes.

## Stage 2 — Retrieval, ingestion, freshness
- [x] Corpus chosen: retrieval/RAG arXiv papers
- [x] Downloaded 44, dropped 1, **43 usable**, 59 MB
- [x] Parse gate passed — 43/43 after eyeball verification
- [ ] Unit 1 — tokenization and context economics
- [ ] Units 2–13
- [ ] Gold set: 30 questions

## Repos
- `agent-stage0` — the loop and its failure taxonomy
- `agent-stage2` — corpus scripts, parse gate, this file

## Decisions carried forward
- Node/JS. **Language fork due this stage** — retrieval ecosystem is Python-first,
  production surface at Stage 9 can be either. Decide deliberately, log it.
- Plain-text tool protocol, not native tool calling — revisit Stage 3
- Haiku 4.5 for loop mechanics
- Corpus gitignored; `download.js` reproduces it from IDs

## Open questions
- Does the XML-syntax substitution recur with a better-specified protocol? (Stage 0, finding 4)
- Node or Python for retrieval work?
- BM25, RRF, and contextual retrieval have no arXiv paper — add as HTML so the
  corpus can answer questions about the baseline I'm building against

## Running theme
The parse gate returned 36%, then 93%, then 98%. The instrument was wrong twice,
both times condemning good documents. What caught it each time was reading the
extracted text rather than the verdict. Same pattern as the Stage 0 stop
sequence. Carry it into Stage 4.