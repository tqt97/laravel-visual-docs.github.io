# Laravel Visual Docs v11 — QA Report

## Release scope

- 90 learning pages total.
- 69 pages aligned to the Laravel 13 official curriculum.
- 21 extended architecture / patterns / learning-system pages.
- 104 code samples.
- 270 interactive visual models.
- 499 glossary terms.

## v11 editorial objective

v11 treats cross-page boilerplate as a release blocker. The audit covers visible sections, topic walkthroughs, checkpoint answers, Advanced Study, revision Q&A, interview Q&A, case studies, expert checklists, and production reasoning.

## Strict duplicate gates

- Exact visible paragraph duplicates across different pages: **0**.
- Topic / code exact duplicates: **0**.
- Topic / code near-duplicate pairs at >= 0.70: **0**.
- Section semantic pairs at >= 0.48 (legacy audit): **0**.
- v11 release threshold for section similarity: **< 0.40**.
- Highest v11 section similarity: **0.381**, Adapter Pattern vs Strategy Pattern.
- Shared 10-word sequences across 3+ pages: **0**.
- Shared 12-word sequences across 3+ pages: **0**.
- Within-article repeated long-sentence gate: **PASS**.

The 0.40 semantic threshold is intentionally much stricter than previous releases. Related concepts may still share necessary framework vocabulary, but a page cannot pass by reusing a common prose skeleton and substituting its title.

## Domain / title alignment

Every page is checked for:

- section overlap with its own knowledge signature;
- heading-specific walkthrough text;
- answer-bearing checkpoints;
- Laravel 13 deep links for official topics;
- page-specific mechanism, owner, diagnostic evidence, failure contract, API seam, and memory model;
- page-specific interview questions, expected reasoning, senior signal, and follow-up;
- two page-specific case studies with incident and design reasoning.

## Exercise answer contract

Recall, Explain, Apply, Production Questions, Interview Q&A, topic checkpoints, and case-study reasoning all have answers / expected reasoning. Answers render in `<details>` elements and remain collapsed by default.

## UI / CSS regression

- Full-width reading / visual content contract: PASS.
- Sticky opaque TOC: PASS.
- Sidebar groups collapse: PASS.
- SVG caret: PASS.
- Active sidebar dot remains removed: PASS.
- Light-mode code contrast: PASS.
- Duplicate top-level CSS selector gate: PASS.
- Legacy `max-width: 820px` / `1320px` content caps: absent.

## Ten-round review

The final v11 content was run through 10 strict rounds. Every round executed:

1. `tests/review-v11.js`
2. `tests/content-quality.js`
3. `tests/ui-contract.js`
4. `tests/review-v8.js` regression contract

All **10/10 rounds passed** with shell `pipefail` semantics. See `docs/REVIEW_10_ROUNDS_V11.log`.

After round 10, the broader legacy suite, JavaScript syntax checks, semantic duplicate audit, and n-gram audit were run once more and passed.
