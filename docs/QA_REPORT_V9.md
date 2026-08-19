# QA Report v9

## Scope
- 90/90 pages audited.
- 69 Laravel 13 official-curriculum pages remain source-of-truth aligned.
- 21 extended architecture / pattern / learning-system pages upgraded to the same learning schema.

## New learning-depth requirements
Every page now includes deep-dive reasoning, advanced study, glossary focus, code/illustrative shape, revision (Recall / Explain / Apply), interview answer key with senior signals and follow-ups, two deep case studies, and an expert checklist.

Official pages additionally preserve the 1:1 Laravel 13 outline/topic walkthrough and official source links.

## Release gates
- 90 pages total; 69 official + 21 extended.
- 104 code samples.
- 270 visual models.
- 499 glossary terms.
- 802 topic/code blocks: 0 exact duplicates; 0 near-duplicate pairs >= 0.70.
- Cross-page knowledge-signature similarity max: 0.46.
- V8 layout regression: PASS (full width, sticky opaque TOC, SVG caret, no active-dot regression, CSS integrity, light-mode code contrast).
- V9 strict release suite repeated 10 times with `set -euo pipefail`: 10/10 PASS.

## Duplicate methodology
Pedagogical section headings (WHY / WHERE / HOW / DEBUG / INTERVIEW) intentionally share a learning grammar. V9 therefore treats exact cross-page section duplication as an error, while semantic duplication is measured over a page's *knowledge signature*: summary + mechanism + boundary + misconception + memory model + case-study root cause / design decision. This catches “rename the pattern” content without penalizing a consistent instructional structure.

## Source policy
Laravel framework behavior is grounded in Laravel 13 official documentation. Extended architecture/pattern pages clearly separate Laravel mechanisms from application architecture choices and include primary/authoritative pattern references where practical.
