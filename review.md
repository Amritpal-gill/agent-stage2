# Review — Stage 2

Questions only. Attempt before opening `review-answers.md`.
Marked ✗ = got this wrong first time. Re-read those.

---

## Unit 1 — Tokenization and context economics

### Multiple choice

**1.** A chars-per-token value of 2.24 means the text is:
(a) cheap — lots of text per token
(b) expensive — few chars per token, so more tokens for the same text
(c) average for English
(d) badly extracted

**2.** Four strings gave 4.00, 5.73, 3.53, 2.24 c/t. Which was plain academic prose?
(a) 4.00  (b) 5.73  (c) 3.53  (d) 2.24

**3.** What makes an academic corpus dense?
(a) academic writing is inherently dense
(b) long words cost more tokens
(c) notation — symbols, citations, LaTeX fragment into single-char tokens
(d) the papers are long

**4.** Embedding a corpus cost $0.018; 1,000 queries at 20 chunks × 500 tokens cost $10. What follows?
(a) embeddings are the expensive part
(b) cost is per-query context, not building the index
(c) use a cheaper embedding model
(d) 1,000 queries is too many

**5.** Bad chunking makes you retrieve 20 chunks instead of 10. The embedding cost:
(a) doubles  (b) rises slightly  (c) stays the same  (d) halves

**6.** Which is an L3 answer?
(a) notation is denser than prose
(b) notation is denser because symbols fragment into single-char tokens
(c) I measured 2.24 c/t on notation vs 5.73 on the same content as prose — 2.6×
(d) academic papers use a lot of notation

### Written

**7.** What is a token, and why doesn't the model read words?

**8.** Why is plain academic prose cheaper per character than "the cat sat on the mat"?

**9.** A corpus averages 3.53 c/t with a spread of 3.07–4.34. What does a paper at 3.07 have more of?

**10. ✗** Someone says "let's use a cheaper embedding model to cut costs." What do you tell them?

**11.** What is the difference between L1, L2 and L3 on the same claim? Give an example.

**12.** Why does a PDF extractor affect measured token density?