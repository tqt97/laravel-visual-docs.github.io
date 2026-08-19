# v12 — Question & Content De-duplication Hardening

- Removed every internal `LVDxxx` identifier from rendered page data.
- Rebuilt 3,038 questions and answers around page-specific mechanism, ownership, diagnostics, failure contracts and code semantics.
- Added strict question similarity gate < 0.46 and answer similarity gate < 0.40.
- Rewrote official-heading checkpoints, production questions, revision Q&A, interview Q&A, code explanations and both case studies.
- Enforced zero exact visible paragraph duplicates and zero shared 10-word phrases across 3+ pages.
- Preserved collapsed answer UX and all v8-v11 layout/navigation regressions.
- Ran the strict final suite 10 complete rounds with all gates passing.

# v10

- Rewrote Advanced Study to remove shared prose skeletons and retain page-specific mechanism/boundary/evidence/failure knowledge.
- Added collapsed answer keys to Production Questions, Recall/Explain/Apply, page self-checks, and every topic checkpoint.
- Improved interview expected answers by question intent instead of rotating boilerplate answers.
- Added strict anti-boilerplate gate: zero shared 12-word sequences in core Advanced fields and cross-page knowledge-signature similarity < 0.26.
- Ran the complete release suite 10 consecutive times with pipefail enabled.

# v9 — Deep Learning Upgrade for All 90 Pages

- Upgraded all 21 non-official architecture/pattern/learning-system pages to the same learning schema as the 69 Laravel 13 official pages.
- Added Advanced Study blocks to all 90 pages.
- Added structured interview answer keys: expected reasoning, senior signal, and follow-up.
- Deepened case studies with explicit root cause, decision boundary, verification/regression tests, and trade-offs.
- Increased glossary to 499 terms.
- Expanded totals to 104 code samples and 270 visual models.
- Added strict v9 quality gate and 10-round release log.
- Preserved v8 full-width/sticky TOC/sidebar/CSS fixes and passed regression.

# v8

- Removed narrow article max-width and aligned article surfaces with Interactive Mental Model width.
- Rebuilt TOC sticky surface, removed active green group dot, replaced sidebar caret glyph with SVG.
- Consolidated layout/navigation/visual/article CSS and added a CSS-integrity gate.
- Added page-specific Deep Dive content to all 69 official Laravel 13 curriculum pages.
- Expanded glossary from 316 to 393 terms and raised per-page glossary focus to 18 terms.
- Added v8 strict review gate and ten-round release audit.

# Changelog

## 0.5.0

- Review lại 69/69 official curriculum pages theo 10 quality gates.
- Loại cross-domain boilerplate; sửa lỗi semantic như Strings/Eloquent Collections bị mô tả nhầm vocabulary AI ở generator cũ.
- Thêm `Bản chất cần nắm` cho từng bài: mechanism, correct usage, pitfalls, interview angle, memory anchor.
- Tăng glossary từ 53 lên 178 thuật ngữ tiếng Anh chuyên môn.
- Sidebar groups collapsible, mặc định đóng; active group tự mở; thêm separator nhẹ.
- Thêm Bài trước / Bài tiếp theo ở cuối mọi bài.
- Tăng duplicate QA: exact deep-section gate, within-page repetition, semantic threshold >=0.90, cross-domain banned phrases.
- Giữ fix light-mode code contrast và responsive visual flows.


## 0.4.0

- Đổi “Bản đồ Laravel 13 official docs” thành “Lộ trình học theo Laravel 13”.
- Thêm official docs link ở từng outline item và từng topic walkthrough.
- Viết lại official curriculum theo mental model + runtime + interview focus; loại boilerplate cũ.
- 69 official pages có tối thiểu 3 visual models: runtime mechanism, concept progression, debug checkpoints.
- Tăng code samples lên 83; mở rộng container binding/lifetimes/contextual binding, providers, routing, middleware, validation, query builder, Eloquent, AI và testing.
- Fix code sample light mode contrast.
- Thêm content-quality, UI-contract, exact/near-duplicate và semantic-review gates.
- Sửa heading `Repopulating Forms` và cập nhật source-link rendering.

## v0.6.0 — deep learning / interview / case-study pass

- Added three-level revision to every Laravel 13 official page: Recall → Explain → Apply.
- Added production-style case study with analysis tasks and solution framework to every official page.
- Expanded interview drills to at least 8 questions per official page and added expert self-audit checklist.
- Expanded glossary from 178 to 257 Vietnamese explanations for English framework/architecture/production terms.
- Sidebar groups now remain collapsed by default; the group containing the current page is marked without forced expansion.
- Tightened duplicate quality gate: deep sections fail release at Jaccard similarity >= 0.82; Facades/Helpers runtime traces were rewritten after this gate caught over-similarity.
- Preserved realtime TOC, responsive flows, previous/next lesson navigation and light-mode code contrast fixes.

## v0.7 — deep-learning editorial pass

- Added two deep case studies to every Laravel 13 official article: incident/debug + design review.
- Case studies now include symptoms, evidence collection, hypothesis-driven tasks, solution framework, trade-offs, regression-test strategy, and interview extension.
- Increased interview drills to at least 10 questions per official article.
- Added per-page glossary focus and expanded glossary to 316 terms.
- Rewrote topic walkthrough prose to reduce sentence-template reuse and improve domain-specific runtime reasoning.
- Tightened deep-section duplicate release gate from 0.82 to 0.75 Jaccard.
- Preserved default-collapsed sidebar, subtle group separators, realtime TOC, previous/next navigation, responsive visuals, and light-mode code contrast.

## v8
- Removed the 820px article width cap; article content now aligns to the full interactive mental-model width.
- Made TOC surface fully opaque/sticky so scrolled article content never shows through its header area.
- Removed the green active-group dot from sidebar navigation and replaced text caret with an SVG chevron.
- Refactored layout/navigation/visual CSS into single-source rules and added duplicate-selector QA.
- Expanded glossary from 316 to 445 terms.
- Upgraded all 21 non-official Foundation / Patterns / Application Architecture pages to the same deep-learning contract as official curriculum pages.
- Added mastery/memory anchors, 3 visuals, code samples, revision drills, >=10 interview questions and 2 deep case studies to every page.
- Expanded duplicate QA to all 90 pages; deep-section max similarity is below 0.75.
- Ran 10 consecutive final review rounds on the release build.

## v11 — Strict cross-page editorial deduplication

- Re-audited all 90 page modules for cross-page and within-page repetition.
- Rewrote repeated section, topic, interview, revision, production-reasoning, case-study, expert-checklist, and code-explanation scaffolds.
- Added page-specific interview wording and answers instead of shared question skeletons.
- Added page-specific incident / design case narratives.
- Removed stale superseded question-only data where appropriate and synchronized legacy interview metadata with the canonical answer-bearing Q&A.
- Tightened section semantic release threshold to < 0.40.
- Added zero-tolerance n-gram release gate: no 10-word or 12-word phrase may be shared across 3+ pages.
- Consolidated duplicate CSS selectors discovered during regression review.
- Final build passes 10/10 strict review rounds.
