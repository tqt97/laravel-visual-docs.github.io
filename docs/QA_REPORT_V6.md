# QA Report — v0.6.0

This release uses Laravel 13 official documentation URLs as the framework source-of-truth and treats visual docs content as an explanatory learning layer rather than a replacement for API contracts.

## Editorial / learning gates

1. 69/69 official curriculum pages are present; each structured article data set is >= 1,800 words.
2. Every official page has Recall, Explain and Apply revision drills.
3. Every official page has a production-style case study with tasks and solution framework.
4. Every official page has at least 8 interview questions, memory anchors and an expert checklist.
5. Official outline/topic links point to `https://laravel.com/docs/13.x/...`.
6. Every official page retains code samples and at least 3 visual models.
7. Explanatory sentences are capped by QA at 60 words to protect readability.
8. Deep-section exact duplicates are forbidden; semantic Jaccard >= 0.82 fails the build.
9. Glossary contains 257 substantial Vietnamese definitions with duplicate-definition checks.
10. Navigation/UI contracts verify default-collapsed sidebar, realtime TOC, revision/case-study rendering, previous/next navigation and light-mode code contrast.

## Ten-round release run

The full regression suite is executed ten consecutive times on the same release candidate. See `docs/REVIEW_10_ROUNDS_V6.log`.

## Browser limitation

Static DOM/CSS/JS contracts and syntax are validated automatically. Pixel-level screenshot regression is not claimed unless a working browser renderer is available in the execution environment.

## Final release counts

- 90 page modules total.
- 69 Laravel 13 official-curriculum pages.
- 83 official-page code samples.
- 207 visual models.
- 257 glossary terms.
- 69 production case studies.
- At least 8 interview questions per official page.
- 10/10 strict review rounds passed on the final release candidate.
- Legacy topic/code duplicate scan: 0 exact, 0 near-duplicate >= 0.70.
- Strict deep-section semantic scan: 0 pairs >= 0.82 Jaccard.
