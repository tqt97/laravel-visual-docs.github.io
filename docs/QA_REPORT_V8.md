# QA Report v8

## Scope

- 69 Laravel 13 official curriculum pages across Architecture Concepts, The Basics, Digging Deeper, Security, Database, Eloquent ORM, AI, and Testing.
- 90 page modules total.
- Full-width reading/visual layout, sidebar collapse, TOC sticky behavior, glossary, code contrast, previous/next navigation.

## v8 quality gates

1. Each official page keeps 1:1 official outline/topic walkthrough and official Laravel 13 source URL.
2. Each official page retains >= 2,700 structured words, >= 3 visuals, >= 1 code sample, >= 10 interview questions and 2 deep case studies.
3. Each official page now has a unique Deep Dive profile: mechanism, ownership/boundary, diagnostic evidence, misconception, memory model.
4. Each official page exposes 18 glossary-focus terms; global glossary contains 393 definitions.
5. Explanatory sentences in audited core content are <= 55 words.
6. Deep Dive cross-page similarity must remain < 0.72; final maximum is ~0.38.
7. Same-title deep-section similarity must remain < 0.68; final maximum is ~0.60.
8. Topic/code exact duplicates and near-duplicates continue to use the legacy strict gate.
9. CSS contract forbids the old `820px` / `1320px` reading width constraints, the sidebar active-dot pseudo-element, and Unicode disclosure carets.
10. CSS integrity checks exact duplicate top-level selector blocks in the consolidated layout/navigation/visual/article stylesheets.

## UI changes verified statically

- Article and Interactive Mental Model share the full available center-column width.
- TOC panel and sticky header use opaque `var(--bg)` surfaces; no transparent gap above the sticky header.
- Sidebar groups are collapsed by default and separated by subtle borders.
- Active group has no green dot; only text emphasis remains.
- Sidebar disclosure caret uses inline SVG.
- Light-mode code samples keep an explicit dark code surface and readable foreground.

## Browser visual regression limitation

Chromium headless was attempted twice but could not complete in this container because its DBus / process environment prevents the headless browser from stabilizing. Static DOM/CSS/JS contracts, syntax checks, routing/content tests, and package integrity are therefore the release gates in this environment.
