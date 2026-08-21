---
name: ba-verify-prototype
description: Kiểm tra prototype HTML tĩnh của một feature trong repo hệ thống phản ánh. Dùng khi người dùng yêu cầu verify, QA, đối chiếu spec với prototype, chạy smoke test, kiểm tra token hoặc lập coverage/gap report cho feature.
---

# Verify prototype BA

## Đọc trước

1. `AGENTS.md`.
2. `HTML_GENERATION_RULES.md` §1 và §2.
3. `HTML_DESIGN_SYSTEM.md`.
4. Toàn bộ spec của feature và wikilink depth 1.
5. `index.html`, `script.js`, `mock-data.js` của feature.

## Kiểm tra

1. Chạy 30-item smoke test; ghi `item | pass/fail | file:line | ghi chú`.
2. Đối chiếu hai chiều:
   - field trong spec thiếu ở prototype;
   - element prototype không có trong spec.
3. Quét hex/px trong feature; đối chiếu token table và spacing scale.
4. Kiểm tra menu leaf, relative path, standalone Live Server và console error.
5. Ghi `plans/reports/verify-<yymmdd>-<feature>.md` gồm nguồn, kết quả, sai lệch, gap và câu hỏi mở.

## Tích lũy anti-pattern

Chỉ sau khi người dùng xác nhận từng lỗi là lỗi thật:

- append một dòng `| ❌ sai | ✅ đúng |` vào bảng anti-pattern §2;
- thêm smoke-test item nếu lỗi có thể tái diễn.

Trước xác nhận, chỉ trình danh sách đề xuất; không sửa rule.

## Ranh giới

- Không tự sửa spec để làm prototype pass.
- Không tự sửa rule hoặc token.
- Không bịa oracle/message.
- Không commit.

## Output

Đưa đường dẫn report, tổng pass/fail, sai lệch hai chiều, token violation và câu hỏi mở.
