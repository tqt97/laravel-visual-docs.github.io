# Laravel Visual Docs

Current release: **v11** — strict cross-page editorial deduplication, answer-bearing collapsed exercises, and sub-0.40 section semantic gate.

Visual-first learning documentation cho Laravel 13: học framework architecture, runtime flows, official features, code usage và application architecture bằng mental model trực quan.

## v9 quality bar

All 90 pages now use the same learning loop: mental model → mechanism → boundary → Advanced Study → code/visual trace → Recall/Explain/Apply → interview answer key → incident/design case studies → expert checklist. The 21 extended architecture/pattern pages explicitly distinguish Laravel framework mechanisms from application architecture choices.

Release metrics: 90 pages, 104 code samples, 270 visual models, 499 glossary terms. See `docs/QA_REPORT_V9.md`, `docs/PAGE_AUDIT_V9.md`, and `docs/REVIEW_10_ROUNDS_V9.log`.

## v0.5.0 focus

Bản này tái cấu trúc nội dung official-doc curriculum theo hướng học sâu và ôn phỏng vấn. 69 trang official thuộc Architecture Concepts, The Basics, Digging Deeper, Security, Database, Eloquent ORM, AI và Testing có module riêng, source link theo topic, code samples, interview drill và ba loại visualization. v0.5 thêm mastery cards, 178-term glossary, collapsible sidebar và previous/next lesson navigation.

### Learning contract

**Official source → mental model → concept progression → runtime mechanism → code / registration → internals → failure modes → interview drill → self-check.**

Code là supporting evidence, không biến tài liệu thành CRUD tutorial. Visualizations phải đọc được cả khi animation tắt.

## Run locally

Đây là static site. Có thể mở `index.html` trực tiếp; nếu browser chặn một số local-file behavior, dùng một static HTTP server bất kỳ.

## Quality

Xem `docs/QA_REPORT.md`, `docs/COVERAGE.md`, `docs/SOURCE_MAP.md` và thư mục `tests/`.

## v0.6 learning quality additions

Every Laravel 13 official-curriculum article now closes the learning loop with Recall → Explain → Apply drills, deeper interview questions, a production case study, expert self-audit, and previous/next navigation. The glossary contains 257 Vietnamese explanations for English framework, architecture, testing, security and production terms. Sidebar groups are collapsed by default and remain reader-controlled.

### v0.7 study loop

Each Laravel 13 official article now follows a stricter learning loop: mental model → official outline walkthrough → runtime visuals → deep sections → code samples → Recall/Explain/Apply → interview drill → incident case → design-review case → expert checklist → sources → previous/next lesson.

The per-page glossary-focus surface highlights terminology worth learning before reading the internals. The full glossary currently contains 316 Vietnamese explanations.

### v8 quality contract

The reading column no longer uses an 820px cap: article sections and interactive mental models share the full available center-column width. Sidebar groups are collapsed by default, use SVG chevrons, and the TOC is an opaque sticky reading surface. All 90 pages now satisfy the same learning-depth contract, including visuals, code, glossary support, revision drills, interview questions and deep case studies.

## v8 quality focus

- Content and Interactive Mental Model now share the full available center-column width; legacy `max-width: 820px` constraints were removed.
- Right-side TOC uses an opaque sticky header so scrolled article content cannot show through behind it.
- Sidebar groups remain collapsed by default, separators are preserved, the active-group green dot was removed, and disclosure carets are inline SVG.
- CSS files were consolidated to remove historical patch-style selector overrides.
- Every official Laravel 13 article has a page-specific Deep Dive: mechanism, boundary/ownership, production evidence, misconception, and memory model.
- Glossary expanded to 393 terms; every official article surfaces 18 pre-reading terms.
- Release uses a stricter v8 page audit plus the legacy content/duplicate gates, repeated for ten clean rounds.

## v12 quality bar

V12 removes internal question IDs and audits every answer-bearing learning block. The strict release gate covers 3,038 question/answer pairs, requires page-domain alignment, question similarity below 0.46, answer similarity below 0.40, zero repeated 10-word phrases across 3+ pages, and collapsed answers by default. See `docs/QA_REPORT_V12.md` and `docs/REVIEW_10_ROUNDS_V12.log`.
