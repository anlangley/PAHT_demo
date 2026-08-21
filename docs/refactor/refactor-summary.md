# Refactor summary

Ngày hoàn thành: 2026-08-21

## 1. Những vấn đề đã tìm thấy

- State phản ánh phân tán và có nhiều tên đồng nghĩa như `NEW`, `NEED_INFO`, `COMPLETED`, `DONE`.
- Citizen Portal có page AI và sub-flow gửi phản ánh đứng độc lập trong menu.
- Officer Portal tách từng action thành module, thiếu Case Workspace trung tâm.
- Admin có console/dashboard chồng chéo và AI Monitoring/Cấu hình AI rời nhau.
- Mock data phân tán, cùng một hồ sơ xuất hiện với mã/state khác nhau.
- Spec nhiều nơi dùng template CRUD/DataGrid cho wizard, detail, dashboard.

## 2. Kiến trúc trước

- `modules/shared/menu-config.js` là menu chính nhưng không có feature registry chuẩn.
- `scripts/prototype-full-scope.json` nói 39 feature trong khi filesystem/spec có nhiều page hơn.
- `modules/shared/report-domain.js`, `modules/assets/platform.js` và từng `mock-data.js` có domain/state riêng.
- Branding bị hard-code ở nhiều file.

## 3. Kiến trúc sau

- `config/feature-registry.json` là nguồn sự thật cho feature, route, spec, prototype, menu và deprecated mapping.
- `modules/shared/system-config.js` là nguồn branding.
- `modules/shared/report-states.js` là state machine và public status mapper duy nhất.
- `modules/shared/roles-permissions.js` là RBAC source.
- `modules/shared/report-domain.js` là shared mock domain store.
- `modules/shared/e2e-renderer.js` render prototype theo registry/domain/state/RBAC, không dùng browser alert API.

## 4. File đã thêm

- `config/feature-registry.json`
- `modules/shared/system-config.js`
- `modules/shared/report-states.js`
- `modules/shared/roles-permissions.js`
- `modules/shared/e2e-renderer.js`
- `modules/shared/feature-registry.js`
- `scripts/generate-e2e-specs.js`
- `scripts/normalize-branding.js`
- `docs/refactor/current-state-audit.md`
- `docs/refactor/end-to-end-workflow.md`
- `docs/refactor/refactor-summary.md`
- Các prototype/spec mới cho `citizen-portal/phan-anh-cong-dong`, `citizen-portal/thong-bao`, `officer-portal/case-workspace`, `system-admin/identity-access`, `system-admin/ai-management`.

## 5. File đã sửa

- `modules/shared/menu-config.js`
- `modules/shared/report-domain.js`
- `modules/shared/prototype-layout.css`
- `scripts/generate-module-prototype.js`
- `scripts/verify-prototype-mvp.js`
- `scripts/prototype-full-scope.json`
- Main spec trong `docs/citizen-portal`, `docs/officer-portal`, `docs/system-admin` theo registry.
- Generated prototype trong `modules/citizen-portal`, `modules/officer-portal`, `modules/system-admin`.

## 6. File deprecated

Deprecated nhưng giữ compatibility và không xuất hiện trong menu:

- Citizen: `ai-phan-tich`, `chon-vi-tri`, `gui-thanh-cong`, `tra-cuu-phan-anh`.
- Officer: `tiep-nhan-phan-anh`, `xac-nhan-phan-loai`, `xu-ly-phan-anh`, `tra-cuu-ho-so`.
- Admin: `console`, `ai-monitoring`, `cau-hinh-ai`, `quan-ly-nguoi-dung`, `quan-ly-can-bo`, `quan-ly-vai-tro`, `quan-ly-quyen`, `workflow`.

## 7. State machine cuối cùng

```text
DRAFT
SUBMITTED
RECEIVED
AI_ANALYZED
PENDING_VERIFICATION
VERIFIED
ROUTED
ASSIGNED
IN_PROGRESS
WAITING_FOR_CITIZEN
TRANSFER_PENDING
RESOLVED
CLOSED
REJECTED
CANCELLED
```

## 8. Role/permission cuối cùng

- `OFFICER` — Cán bộ xử lý: xem/cập nhật hồ sơ được giao, yêu cầu bổ sung, phối hợp, hoàn thành.
- `AGENCY_MANAGER` — Lãnh đạo đơn vị: xem hồ sơ đơn vị, phân công, chuyển người xử lý, xem SLA đơn vị.
- `SUPERVISOR` — Giám sát viên: đọc phạm vi giám sát, xem báo cáo và audit summary.
- `SYSTEM_ADMIN` — Quản trị hệ thống: cấu hình hệ thống, RBAC, routing, SLA, AI, audit.

## 9. Citizen navigation

- Trang chủ
- Tin tức
- Phản ánh
- Bản đồ
- Hướng dẫn
- Gửi phản ánh
- Thông báo
- Tài khoản

## 10. Officer navigation

- Tổng quan
- Công việc của tôi
- Phản ánh của đơn vị
- Phân công xử lý
- Phối hợp / Chuyển xử lý
- Chờ người dân bổ sung
- Đã hoàn thành
- Báo cáo công việc
- Thông báo

## 11. Admin navigation

- Dashboard
- Quản lý phản ánh
- Danh mục phản ánh
- Cơ quan / Đơn vị
- Quy tắc định tuyến
- SLA & Escalation
- Người dùng & Phân quyền
- AI Management
- Thông báo
- Báo cáo & Thống kê
- Nhật ký hệ thống
- Cấu hình hệ thống

## 12. Workflow end-to-end

`Citizen submit → Officer receive → AI internal analysis → Human verification → Routing → Assignment → Processing → Supplement/Transfer if needed → Resolution → Citizen public update → Close`

Chi tiết nằm tại `docs/refactor/end-to-end-workflow.md`.

## 13. Các vấn đề còn lại

- Prototype vẫn là static HTML/JS; chưa có backend, persistence thật hoặc auth thật.
- Một số spec con legacy như `Màn hình chính.md`, `Cập nhật ...md` vẫn còn để tham chiếu lịch sử; main spec đã được chuẩn hóa theo registry.
- `models/` vẫn là legacy reference, không dùng làm nguồn chân lý.

## 14. Đề xuất bước tiếp theo

- Nếu cần review trực quan, mở `modules/index.html` bằng Live Server và đi qua ba portal.
- Nếu cần siết spec hơn, bước tiếp theo là chuẩn hóa các file spec con legacy theo từng folder.
- Nếu cần test sâu UI, bổ sung Playwright smoke chạy qua các route registry.
