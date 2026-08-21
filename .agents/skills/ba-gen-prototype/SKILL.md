---
name: ba-gen-prototype
description: Sinh hoặc cập nhật prototype HTML tĩnh từ spec BA trong repo hệ thống phản ánh. Dùng khi người dùng yêu cầu gen prototype cho `docs/<module>/<feature>/`, triển khai giao diện từ spec, hoặc đăng ký một feature vào portal dùng chung.
---

# Sinh prototype từ spec BA

## Đọc bắt buộc

Đọc đầy đủ, không skim:

1. `AGENTS.md`.
2. Năm file `docs/rule/prototype/*.md` được AGENTS liệt kê.
3. Toàn bộ `.md` trong feature nguồn.
4. Mọi wikilink depth 1.
5. Một prototype chuẩn trong `modules/` nếu có.

Nếu thiếu `docs/design/design-system.html`, token Pass A chưa hoàn tất, hoặc pre-flight thiếu quyết định quan trọng: dừng và hỏi; không viết HTML.

## Workflow

1. **INPUT** — xác nhận `docs/<module>/<feature>/`.
2. **PARSE** — resolve `FeatureName`, `FeatureSlug`, `ID_PREFIX`; trích bảng sáu cột; map loại dữ liệu sang component; ghi `(U)`, maxLength, mặc định và nguồn dữ liệu.
3. **PATTERN** — chọn pattern A list/filter/table, B tree, D grid, E advanced search hoặc F bulk; compose modal và interaction. In quyết định.
4. **PRE-FLIGHT** — điền checklist scope/filter/column/modal/anti-bloat/record trong layout rules. Thiếu thông tin thì dừng hỏi.
5. **CLASSIFY** — phân field nhóm A–E; chốt cột bảng, column toggle khi cần và section modal.
6. **SCAFFOLD** — tạo `modules/<module>/<feature>/{index.html,script.js,mock-data.js}`; dùng shared CSS/JS đúng relative path; mock tối thiểu 20 bản ghi và đủ audit field.
7. **PORTAL** — đặt leaf tương ứng `available:true` trong `modules/shared/menu-config.js`; render qua `shared/menu.js`; không hardcode menu và không sửa portal gốc.
8. **VERIFY** — chạy đủ 30 item trong `HTML_GENERATION_RULES.md §1`; sửa fail rồi chạy lại.
9. **OUTPUT** — thêm decision-record ở đầu HTML: spec nguồn, pattern, field bỏ qua và lý do, câu hỏi mở.

## Ràng buộc

- Không dùng hex/px ngoài token table.
- Không npm, CDN, framework hoặc import mạng.
- Không bịa field, message, quyền hay luồng.
- Không inline `MENU_CONFIG`.
- Prototype phải chạy qua Live Server mà không build.
- Button, modal, focus, keyboard và ARIA tuân theo component rules.
- Không commit.

## Output

In bảng parse, pattern, pre-flight, classify; danh sách file; bảng smoke test có `file:line`; gap và câu hỏi mở.
