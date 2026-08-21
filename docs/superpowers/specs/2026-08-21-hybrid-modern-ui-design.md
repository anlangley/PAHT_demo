# Design: Hybrid modern UI cho toàn bộ prototype

Ngày: 2026-08-21

## Hướng được duyệt

Chọn hướng **C - Hybrid modern**:

- Citizen: giao diện dịch vụ công sạch, rõ luồng, ít nhiễu.
- Officer: workbench hiện đại, tập trung queue, SLA, AI và thao tác nhanh.
- Admin: dashboard/config hiện đại, giàu thông tin nhưng vẫn kiểm soát bằng panel, metric và drawer.

Color design giữ nguyên theo `modules/shared/style.css` và token trong `docs/rule/prototype/HTML_DESIGN_SYSTEM.md`; không đổi palette.

## Nguyên tắc hiện đại hóa

- Tăng phân cấp thị giác: page hero, section title, card header, content body.
- Giảm cảm giác template đồng loạt bằng layout riêng theo persona.
- Ưu tiên card/panel có mục tiêu rõ, không dàn trải quá nhiều bảng.
- Dùng status chip, timeline, KPI và drawer nhất quán.
- Không thêm framework, CDN, ảnh ngoài hoặc animation phức tạp.
- Không hardcode màu/px ngoài token cho HTML feature.

## Citizen modern service flow

### Trang áp dụng

- `trang-chu`
- `gui-phan-anh`
- `chon-vi-tri`
- `ai-phan-tich`
- `gui-thanh-cong`
- `phan-anh-cua-toi`
- `tra-cuu-phan-anh`
- `chi-tiet-phan-anh`
- auth/profile citizen

### Thiết kế

- Hero card có CTA chính: gửi phản ánh, tra cứu.
- Stepper/timeline rõ ràng cho gửi phản ánh và theo dõi.
- Case header dùng mã phản ánh, trạng thái, vị trí.
- Nội dung form chia theo nhóm: nội dung, vị trí, xác nhận, biên nhận.
- Copy ngắn, hướng dẫn rõ, validation trực tiếp.

## Officer modern workbench

### Trang áp dụng

- `dashboard`
- `tiep-nhan-phan-anh`
- `xac-nhan-phan-loai`
- `phan-cong-xu-ly`
- `cong-viec-cua-toi`
- `xu-ly-phan-anh`
- `chuyen-don-vi`
- `tra-cuu-ho-so`
- auth officer

### Thiết kế

- KPI strip phía trên: mới gửi, chờ AI, sắp quá hạn, cần bổ sung.
- Queue table ở trái; detail/action panel ở phải.
- Action bar sticky trong panel: tiếp nhận, xác nhận AI, phân công, yêu cầu bổ sung, hoàn thành.
- AI confidence và SLA hiển thị như tín hiệu hỗ trợ quyết định.
- Audit gần nhất luôn thấy trong detail.

## Admin modern operations/config

### Trang áp dụng

- Dashboard, quản lý phản ánh, AI monitoring, SLA, thông báo, báo cáo, audit, workflow, console.
- CRUD/config: danh mục, đơn vị, routing rule, người dùng, cán bộ, vai trò, quyền, cấu hình AI, cấu hình hệ thống.

### Thiết kế

- Operations dùng dashboard cards: KPI, metric bars, alerts, drill-down.
- CRUD/config dùng table + drawer/modal rõ cấu trúc: thông tin chính, cấu hình, audit.
- Admin không sửa âm thầm nội dung người dân gửi; hành động cần lý do/audit.
- Console là landing dạng command center, không phải table generic.

## Shared UI cần bổ sung

Thêm hoặc mở rộng `modules/shared/prototype-layout.css`:

- `.modern-hero`
- `.modern-card-grid`
- `.modern-card`
- `.modern-stepper`
- `.modern-panel`
- `.modern-command`
- `.modern-split`

Mở rộng `modules/shared/prototype-widgets.js`:

- `hero()`
- `stepper()`
- `commandCards()`
- `splitPanel()`

Không thay thế `style.css`; chỉ bổ trợ layout hiện đại theo token hiện có.

## Verification

- Full verifier vẫn pass 39 feature.
- Feature HTML không có URL ngoài.
- Không inline `MENU_CONFIG`.
- Không BCA strong terms.
- HTML feature không hardcode hex/px ngoài token.
- JS syntax pass.
- Coverage report ghi rõ 3 persona đã modernized.

## Self-review

- Không có placeholder.
- Hướng C đã được user chọn.
- Giữ màu theo `modules`.
- Không commit.
- Bước tiếp theo: viết implementation plan và triển khai inline nếu user duyệt.
