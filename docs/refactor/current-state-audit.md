# Current state audit

Ngày audit: 2026-08-21

## 1. Kiến trúc hiện tại

- Repository là prototype HTML/CSS/JS tĩnh và BA spec Markdown, không có backend/database thật.
- UI được chia thành `modules/` với ba phân hệ: `citizen-portal`, `officer-portal`, `system-admin`.
- Menu đang lấy từ `modules/shared/menu-config.js`, render bằng `modules/shared/menu.js`.
- Prototype vừa có nhóm generated page theo `scripts/prototype-full-scope.json`/`scripts/prototype-page-designs.json`, vừa còn nhiều page legacy viết riêng trong `modules/assets`, `modules/citizen-portal/*.js`, `modules/officer-portal/*.js`, `modules/system-admin/assets/*.js`.
- Mock domain hiện phân tán trong `modules/shared/report-domain.js`, `modules/assets/platform.js`, từng `mock-data.js` và JS legacy.
- Spec trong `docs/<portal>/<feature>/` nhiều file dùng template CRUD/list chung, chưa khớp wizard/workspace/dashboard thực tế.

## 2. Page/module thực tế

### Citizen Portal

- `trang-chu`
- `tin-tuc`
- `gui-phan-anh`
- `chon-vi-tri`
- `gui-thanh-cong`
- `phan-anh-cua-toi`
- `tra-cuu-phan-anh`
- `ban-do`
- `chi-tiet-phan-anh`
- `huong-dan`
- `ho-so-ca-nhan`
- `auth/dang-nhap`
- `auth/dang-ky`
- `auth/quen-mat-khau`
- `ai-phan-tich`

### Officer Portal

- `auth/dang-nhap`
- `dashboard`
- `cong-viec-cua-toi`
- `phan-anh-cua-don-vi`
- `phan-cong-xu-ly`
- `chuyen-don-vi`
- `yeu-cau-bo-sung`
- `da-hoan-thanh`
- `bao-cao-cong-viec`
- `thong-bao`
- `tiep-nhan-phan-anh`
- `xac-nhan-phan-loai`
- `xu-ly-phan-anh`
- `tra-cuu-ho-so`

### System Admin

- `dashboard`
- `console`
- `quan-ly-phan-anh`
- `quan-ly-danh-muc`
- `quan-ly-don-vi`
- `routing-rule`
- `quan-ly-nguoi-dung`
- `quan-ly-can-bo`
- `quan-ly-vai-tro`
- `quan-ly-quyen`
- `ai-monitoring`
- `cau-hinh-ai`
- `sla-escalation`
- `thong-bao`
- `bao-cao-thong-ke`
- `audit-log`
- `cau-hinh-he-thong`
- `workflow`

## 3. Route thực tế

- Route vật lý hiện là `modules/<portal>/<feature>/index.html`.
- Route business chưa có registry duy nhất. `scripts/prototype-full-scope.json` nói 39 feature, nhưng filesystem có nhiều page ngoài scope như `tin-tuc`, `huong-dan`, `ban-do`, `phan-anh-cua-don-vi`, `yeu-cau-bo-sung`, `da-hoan-thanh`, `bao-cao-cong-viec`.
- Menu hiện đang có cả canonical page và action/sub-flow page nên IA bị phình.

## 4. State hiện đang xuất hiện

State chuẩn một phần:
- `AI_ANALYZED`
- `PENDING_VERIFICATION`
- `VERIFIED`
- `ROUTED`
- `ASSIGNED`
- `IN_PROGRESS`
- `CLOSED`

State lệch/legacy:
- `NEW`
- `PENDING_AI_CONFIRM`
- `NEED_INFO`
- `NEED_MORE_INFORMATION`
- `TRANSFERRED`
- `DONE`
- `COMPLETED`

Label tiếng Việt đang được dùng như state:
- `Mới gửi`
- `Mới tiếp nhận`
- `Đã tiếp nhận`
- `Đã xác minh`
- `Đang xử lý`
- `Chờ bổ sung`
- `Đã hoàn thành`
- `Hoàn thành`

## 5. Role hiện tại

- Role xuất hiện không thống nhất: `SYSTEM_ADMIN`, `ADMIN`, `RECEPTION_OFFICER`, `PROCESSING_OFFICER`, `Cán bộ tiếp nhận`, `Cán bộ xử lý`, `Quản trị viên`, `Người dân`.
- Chưa có model role/permission duy nhất theo `Role + Organization + Data scope + Report state`.

## 6. Module/page trùng nghiệp vụ

- Citizen: `chon-vi-tri`, `gui-thanh-cong`, `ai-phan-tich` đang đứng như page menu độc lập dù là sub-flow/internal step của gửi phản ánh.
- Officer: `tiep-nhan-phan-anh`, `xac-nhan-phan-loai`, `xu-ly-phan-anh`, `yeu-cau-bo-sung`, `chuyen-don-vi` là action của hồ sơ nhưng đang tách thành module độc lập.
- Admin: `console` và `dashboard` cùng là tổng quan; `ai-monitoring` và `cau-hinh-ai` tách rời dù cùng nghiệp vụ AI Management; `quan-ly-nguoi-dung`, `quan-ly-can-bo`, `quan-ly-vai-tro`, `quan-ly-quyen` cần gom IA dưới Người dùng & Phân quyền.

## 7. Spec dùng generic template sai

Các spec dạng wizard/detail/dashboard nhưng vẫn có CRUD/list template `Tìm kiếm, lọc, sắp xếp và phân trang`:
- Citizen: `gui-phan-anh`, `chon-vi-tri`, `gui-thanh-cong`, `chi-tiet-phan-anh`, `tin-tuc`, `huong-dan`, `ban-do`.
- Officer: `dashboard`, `tiep-nhan-phan-anh`, `xac-nhan-phan-loai`, `xu-ly-phan-anh`, `chuyen-don-vi`, `yeu-cau-bo-sung`, `da-hoan-thanh`.
- Admin: `dashboard`, `ai-monitoring`, `cau-hinh-ai`, `workflow`, `bao-cao-thong-ke`, `audit-log`.

## 8. Kế hoạch refactor

1. Tạo foundation chung: branding, state machine, public status mapper, role/permission, domain store, feature registry.
2. Dùng feature registry làm nguồn sinh menu, prototype scope, route/spec/prototype coverage.
3. Refactor Citizen IA thành portal/news/civic, ẩn AI và sub-flow khỏi navigation.
4. Refactor Officer IA thành work queue + case workspace; action theo state/permission.
5. Refactor Admin IA thống nhất, gom AI Monitoring + Cấu hình AI thành AI Management, gom RBAC.
6. Rewrite spec theo cấu trúc 8 mục cho các feature canonical; đánh dấu deprecated cho page legacy/compatibility.
7. Nâng verifier kiểm registry, route/spec/prototype/menu/state/branding/workflow và chạy smoke test.
