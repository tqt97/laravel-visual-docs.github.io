# QA Report v7

## Scope

Laravel Visual Docs v7 audits all 69 Laravel 13 official curriculum pages in Architecture Concepts, The Basics, Digging Deeper, Security, Database, Eloquent ORM, AI, and Testing.

## Editorial quality gates

- 69/69 official pages retain 1:1 official-outline topic coverage and Laravel 13 deep links.
- Every official page contains at least 2,600 words of structured learning data and at least 7 deep explanatory sections.
- Every official page includes Recall / Explain / Apply drills, at least 10 interview questions, expert checklist, memory anchors, and glossary-focus vocabulary.
- Every official page includes two deep case studies: one incident/debug case and one design-review case. Each case includes symptoms, evidence, analysis tasks, solution framework, trade-offs, regression-test thinking, and interview extension.
- Every official page includes at least three visual models and at least one code sample.
- Glossary contains 316 Vietnamese definitions for Laravel, architecture, production, testing, database, distributed-systems, and AI terminology.

## Duplicate and prose gates

- 781 topic/code blocks: 0 exact duplicates and 0 near-duplicate wording pairs at 5-gram Jaccard >= 0.70.
- Deep explanatory sections: 0 exact duplicates and 0 semantic pairs at token Jaccard >= 0.75.
- Maximum observed deep-section similarity is below the v7 release threshold.
- Within-article repeated long sentences are rejected.
- Generic boilerplate phrases are rejected by tests.
- Explanatory sentences above 65 words are rejected by the strict v7 review.

## UX gates

- Sidebar groups are collapsible and remain closed by default.
- Section separators and active-section markers remain visible without forcing the group open.
- TOC uses IntersectionObserver for realtime section progress.
- Previous / next lesson navigation is rendered at article end.
- Glossary supports hover, keyboard focus, and tap behavior; per-page glossary-focus lists are rendered before the official outline.
- Case studies render dedicated symptom, evidence, solution, trade-off, and interview-extension panels.
- Light-mode code sample contrast contract remains enabled.

## Ten-round release process

`tests/review-v7.js`, `tests/content-quality.js`, and `tests/similarity.js` were executed sequentially for 10 clean rounds on the final content build. See `docs/REVIEW_10_ROUNDS_V7.log`.

Additional final checks: `tests/validate.js`, `tests/ui-contract.js`, semantic similarity report, JavaScript syntax checks for all JS assets/content/tests, package manifest generation, and ZIP integrity test.
