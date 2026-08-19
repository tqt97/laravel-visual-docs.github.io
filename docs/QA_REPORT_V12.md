# QA Report v12

## Mục tiêu

V12 tập trung sửa lỗi chất lượng của question bank và phần nội dung bị sinh theo sentence skeleton. Release không được phép chứa mã nội bộ kiểu `LVDxxx`, câu hỏi chỉ thay tên bài, đáp án chung chung không trả đúng câu hỏi, hoặc paragraph lặp giữa nhiều bài.

## Gate nội dung

- 90/90 page modules load được.
- 69/69 Laravel 13 official curriculum pages giữ source mapping và topic coverage.
- 104 code samples, 270 visual models, 499 glossary terms.
- Official topic body >= 150 ký tự, có source link và checkpoint.
- Within-article repeated long sentence: 0.
- Topic/code exact duplicate: 0.
- Topic/code near duplicate >= 0.70: 0.
- Semantic sections >= 0.48: 0.
- Cross-page exact visible paragraph duplicate: 0.
- Shared 10-word phrase trên >= 3 bài: 0.
- Maximum section Jaccard similarity: 0.381.

## Gate câu hỏi / đáp án

V12 audit 3.038 câu hỏi và 3.038 đáp án từ interview, production reasoning, Recall / Explain / Apply, page checkpoints và official-heading checkpoints.

- `LVDxxx`: 0 occurrence trong page data.
- Missing question / answer: 0.
- Interview thiếu expected answer / senior signal / follow-up: 0.
- Cross-page question similarity phải < 0.46; maximum thực tế 0.450.
- Cross-page answer similarity phải < 0.40; maximum thực tế 0.381.
- Mỗi answer phải overlap ít nhất hai domain tokens với summary / Deep Dive / Mastery của chính bài.
- Answer UI dùng `<details>` và không có `open`, vì vậy mặc định đóng.

## Gate UI / code

- Navigation + mastery + official links contract: PASS.
- Light-mode code contrast contract: PASS.
- JavaScript syntax toàn bộ `assets/`, `content/`, `tests/`: PASS.
- Các regression từ v8-v11 tiếp tục pass, bao gồm full-width content, sidebar collapse, sticky TOC và SVG caret.

## 10 vòng final

Cùng final content được chạy strict suite đủ 10 vòng. Batch đầu bị execution timeout sau khi hoàn tất 6 vòng và đang chạy vòng 7; vòng 7 được chạy lại từ đầu, sau đó vòng 8-10 hoàn tất. Không tính vòng 7 dở vào kết quả.

Kết quả cuối: **10 / 10 vòng hoàn chỉnh PASS**.
