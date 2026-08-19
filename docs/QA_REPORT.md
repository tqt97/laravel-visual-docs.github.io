# QA Report — v0.5.0

## Scope

Release này review lại toàn bộ 69 trang Laravel 13 official curriculum đang có trong dự án, tập trung vào độ sâu chuyên môn, tính dễ hiểu, khả năng ôn phỏng vấn, terminology và navigation UX.

## 10-pass review model

1. Coverage & structure — 69/69 bài có 8 deep sections và topic walkthrough 1:1 với outline đang theo dõi.
2. Domain depth — mỗi bài có mechanism, correct usage, pitfalls, interview angle và memory anchor riêng.
3. Semantic correctness — loại boilerplate/gán nhầm domain; thêm gate bắt cụm từ lạc ngữ cảnh.
4. Official grounding — page/topic đều link Laravel 13 official docs.
5. Code + visualization — mỗi bài official có code sample và >=3 visual models, mỗi visual >=4 nodes.
6. Glossary — 178 thuật ngữ, giải thích bằng tiếng Việt, hỗ trợ hover/focus/tap.
7. Duplication — exact duplicate deep-section = 0; semantic section similarity bắt fail ở >=0.90.
8. Interview/revision — mỗi bài có >=4 interview/self-check prompts và >=3 memory anchors.
9. Navigation UX — sidebar group collapsible, active group auto-open, TOC realtime, previous/next lesson cards.
10. Release contract — light-mode code contrast, dedicated page modules và local asset loading.

## Content improvements

- Viết lại topic walkthrough để dùng vocabulary đúng domain của từng bài.
- Bổ sung `Bản chất cần nắm` gồm: cơ chế lõi, cách dùng đúng, failure modes, góc phỏng vấn và memory anchor.
- Sections tập trung ownership/lifecycle/runtime/debug thay vì template chung kiểu “API → service → output”.
- Các bài Strings, Eloquent Collections, Rate Limiting, Mocking và Validation được spot-check lại vì đây là nhóm từng bộc lộ lỗi semantic/template ở v0.4.
- Strings outline được chỉnh sát cấu trúc Laravel 13 hơn: Introduction → Available Methods → Strings → Fluent Strings.

## UI gates

- Sidebar sections mặc định collapsed; section chứa bài active tự mở.
- Separator nhẹ giữa các sidebar groups.
- TOC giữ IntersectionObserver và reading progress realtime.
- Cuối mỗi bài có Bài trước / Bài tiếp theo.
- Glossary tăng từ 53 lên 178 terms.
- Code sample giữ explicit dark code surface trong light mode để bảo đảm contrast.
- Visual flow vẫn giữ wrap/fullscreen/play/pause/step/reduced-motion.

## Automated checks

```bash
node tests/validate.js
node tests/content-quality.js
node tests/ui-contract.js
node tests/similarity.js
node tests/similarity-semantic.js
node tests/review-10-pass.js
```

Trước khi package, toàn bộ suite được chạy lặp lại 10 vòng để phát hiện nondeterministic/regression ở build tĩnh.

## Visual browser QA note

Chromium headless trong container hiện treo khi khởi tạo nên screenshot-based visual QA không thể hoàn tất trong môi trường này. Static UI contracts, JS syntax, DOM-generation contracts và CSS contrast rules vẫn được kiểm tự động; cần mở `index.html` trên browser thật để làm visual regression thủ công nếu tiếp tục phát triển.
