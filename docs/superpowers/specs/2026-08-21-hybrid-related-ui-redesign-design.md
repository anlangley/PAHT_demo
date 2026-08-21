# Design: Hybrid redesign cho các màn hình liên quan

Ngày: 2026-08-21

## Mục tiêu

Thiết kế lại giao diện prototype trong `modules/` để các màn hình liên quan nhau có trải nghiệm thống nhất theo luồng nghiệp vụ, không còn cảm giác 39 màn hình cùng một template. Cách làm được duyệt là hybrid:

- Gom các màn hình phản ánh theo luồng end-to-end.
- Giữ layout riêng cho officer workbench.
- Tách admin operations khỏi admin CRUD/config.
- Giữ color design hiện tại theo `modules/shared/style.css` và token trong `docs/rule/prototype/HTML_DESIGN_SYSTEM.md`.

## Nguyên tắc chung

- Không đổi palette, font hoặc brand color hiện có.
- Không dùng CDN, npm, framework hoặc import mạng.
- Không inline `MENU_CONFIG`.
- Mỗi HTML vẫn có `DECISION RECORD`.
- Các cụm liên quan phải dùng chung mock domain model để cùng mã phản ánh, trạng thái, timeline và audit.
- `models` cũ chỉ là tham khảo, không copy CSS/hành vi lỗi.

## Cụm 1: Phản ánh end-to-end

### Màn hình

- `modules/citizen-portal/gui-phan-anh`
- `modules/citizen-portal/chon-vi-tri`
- `modules/citizen-portal/gui-thanh-cong`
- `modules/citizen-portal/phan-anh-cua-toi`
- `modules/citizen-portal/tra-cuu-phan-anh`
- `modules/citizen-portal/chi-tiet-phan-anh`
- `modules/citizen-portal/ai-phan-tich`

### Thiết kế

Các màn hình này dùng cùng một “case header” cho mã phản ánh, vị trí, trạng thái công khai và mốc xử lý. `gui-phan-anh` và `chon-vi-tri` là luồng nhập liệu; `gui-thanh-cong`, `phan-anh-cua-toi`, `tra-cuu-phan-anh`, `chi-tiet-phan-anh` là luồng theo dõi. `ai-phan-tich` chỉ giải thích AI là gợi ý nội bộ, không yêu cầu người dân duyệt phân loại.

### Data model dùng chung

- `reportCode`
- `publicStatus`
- `description`
- `locationText`
- `coordinates`
- `attachments`
- `submittedAt`
- `timeline`
- `publicResult`

## Cụm 2: Officer workbench

### Màn hình

- `modules/officer-portal/dashboard`
- `modules/officer-portal/tiep-nhan-phan-anh`
- `modules/officer-portal/xac-nhan-phan-loai`
- `modules/officer-portal/phan-cong-xu-ly`
- `modules/officer-portal/cong-viec-cua-toi`
- `modules/officer-portal/xu-ly-phan-anh`
- `modules/officer-portal/chuyen-don-vi`
- `modules/officer-portal/tra-cuu-ho-so`

### Thiết kế

Các màn hình officer dùng layout workbench thống nhất: KPI nhỏ ở đầu, bộ lọc queue, bảng phản ánh, detail drawer bên phải và action bar. Người dùng luôn thấy trạng thái nội bộ, confidence AI, SLA, đơn vị/cán bộ phụ trách và audit gần nhất.

### Trạng thái nội bộ

- `NEW`
- `PENDING_AI_CONFIRM`
- `ASSIGNED`
- `IN_PROGRESS`
- `NEED_INFO`
- `TRANSFERRED`
- `DONE`

### Action chính

- Tiếp nhận.
- Xác nhận hoặc điều chỉnh AI.
- Phân công.
- Yêu cầu bổ sung.
- Ghi kết quả xử lý.
- Chuyển đơn vị.
- Hoàn thành.

## Cụm 3: Admin operations

### Màn hình

- `modules/system-admin/dashboard`
- `modules/system-admin/quan-ly-phan-anh`
- `modules/system-admin/ai-monitoring`
- `modules/system-admin/sla-escalation`
- `modules/system-admin/thong-bao`
- `modules/system-admin/bao-cao-thong-ke`
- `modules/system-admin/audit-log`
- `modules/system-admin/workflow`
- `modules/system-admin/console`

### Thiết kế

Admin operations dùng layout giám sát: KPI tổng quan, biểu đồ thanh token-safe, danh sách cảnh báo, bảng drill-down. Admin có thể giám sát, điều phối, cấu hình rule hoặc xem audit; không sửa âm thầm nội dung phản ánh người dân đã gửi.

### Trục dữ liệu

- SLA quá hạn.
- Queue bottleneck.
- AI confidence thấp.
- Routing rule lỗi hoặc thiếu mapping.
- Thông báo lỗi gửi.
- Audit hành động quan trọng.

## Cụm 4: Admin CRUD/config

### Màn hình

- `modules/system-admin/quan-ly-danh-muc`
- `modules/system-admin/quan-ly-don-vi`
- `modules/system-admin/routing-rule`
- `modules/system-admin/quan-ly-nguoi-dung`
- `modules/system-admin/quan-ly-can-bo`
- `modules/system-admin/quan-ly-vai-tro`
- `modules/system-admin/quan-ly-quyen`
- `modules/system-admin/cau-hinh-ai`
- `modules/system-admin/cau-hinh-he-thong`
- `modules/citizen-portal/ho-so-ca-nhan`
- `modules/citizen-portal/auth/dang-ky`
- `modules/citizen-portal/auth/dang-nhap`
- `modules/citizen-portal/auth/quen-mat-khau`
- `modules/officer-portal/auth/dang-nhap`

### Thiết kế

Nhóm này dùng layout form/CRUD chuẩn: filter card, table, create/update/view drawer hoặc modal, validation inline và audit section. Auth và hồ sơ cá nhân dùng biến thể form compact nhưng vẫn giữ token, validation và privacy copy.

## Shared modules cần tạo

Để tránh mỗi màn hình tự định nghĩa mock và layout riêng, cần thêm shared assets dưới `modules/shared/`:

- `report-domain.js`: dữ liệu phản ánh, timeline, trạng thái public/internal, AI suggestion.
- `prototype-widgets.js`: helper render KPI, timeline, case header, status tag, drawer, toast.
- `prototype-layout.css`: lớp bổ trợ token-safe cho case header, timeline, workbench drawer, metric bars.

Các file này không thay thế `style.css`; chỉ bổ sung layout liên quan theo token hiện có.

## Verification

Mở rộng verifier để kiểm tra:

- 39 feature vẫn có đủ `index.html`, `script.js`, `mock-data.js`.
- Các màn hình cùng cụm import đúng shared domain/widget.
- Không có URL ngoài.
- Không inline `MENU_CONFIG`.
- Không có BCA strong terms.
- HTML feature không hardcode hex/px ngoài token.
- Menu vẫn render bằng `modules/shared/menu.js`.

## Rủi ro

- Nếu làm tất cả trong một generator chung, UI vẫn dễ đồng dạng. Cách xử lý: mỗi cụm có renderer riêng.
- Nếu chia quá nhỏ, nhiều file khó đồng bộ. Cách xử lý: domain data dùng chung và helper widget dùng chung.
- Nếu cố mô phỏng backend thật, prototype phình to. Cách xử lý: chỉ mô phỏng state transition cần cho BA review.

## Self-review

- Không có placeholder nghiệp vụ.
- Cụm liên quan đã tách rõ theo hybrid được duyệt.
- Ràng buộc màu giữ theo `modules` đã nêu rõ.
- Không yêu cầu commit.
- Bước tiếp theo hợp lệ: viết implementation plan theo 4 cụm.
