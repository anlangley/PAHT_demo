# Design: Hybrid migration từ `models` sang `modules`

Ngày: 2026-08-21

## Mục tiêu

Hoàn thiện toàn bộ prototype mới trong `modules/` cho hệ thống phản ánh hiện trường, không sao chép nguyên trạng nợ cũ từ `models/`. Cách làm được duyệt là hybrid có kiểm soát:

1. Dùng `models/<module>/<feature>/` làm bằng chứng giao diện và hành vi cũ.
2. Dùng `docs/<module>/<feature>/` làm nguồn nghiệp vụ chính.
3. Viết lại hoặc chuẩn hóa spec khi spec thiếu/không khớp nghiệp vụ.
4. Sinh lại prototype standalone trong `modules/<module>/<feature>/` theo rule/token/menu mới.

## Phạm vi màn hình

### Citizen portal

Triển khai 12 mục:

- `trang-chu`
- `auth/dang-ky`
- `auth/dang-nhap`
- `auth/quen-mat-khau`
- `gui-phan-anh`
- `chon-vi-tri`
- `ai-phan-tich`
- `gui-thanh-cong`
- `phan-anh-cua-toi`
- `tra-cuu-phan-anh`
- `chi-tiet-phan-anh`
- `ho-so-ca-nhan`

### Officer portal

Triển khai 9 mục:

- `auth/dang-nhap`
- `dashboard`
- `tiep-nhan-phan-anh`
- `xac-nhan-phan-loai`
- `phan-cong-xu-ly`
- `cong-viec-cua-toi`
- `xu-ly-phan-anh`
- `chuyen-don-vi`
- `tra-cuu-ho-so`

### System admin

Triển khai 18 mục:

- `dashboard`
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
- `SystemAdminConsole` nếu cần làm landing/console index, không dùng `models/system-admin` root như feature nghiệp vụ độc lập.

Tổng phạm vi mục tiêu: 39 mục nghiệp vụ/prototype.

## Nguồn đối chiếu

Nguồn nội bộ:

- `docs/00-kien-truc/NghiepVuEndToEnd.md`
- `docs/00-kien-truc/CanCuDoiChieu.md`
- `docs/rule/prototype/*.md`
- `docs/<module>/<feature>/*.md`
- `models/<module>/<feature>/index.html`
- `models/<module>/<feature>/script.js`
- `models/<module>/<feature>/mock-data.js`

Nguồn ngoài:

- Nghị định 45/2020/NĐ-CP: thực hiện thủ tục hành chính trên môi trường điện tử.
- Nghị định 13/2023/NĐ-CP: bảo vệ dữ liệu cá nhân.
- GOV.UK Service Manual: cấu trúc form, dịch vụ đơn giản, xuyên suốt.
- USWDS: patterns cho form, alert, table, accessibility.

## Nguyên tắc nghiệp vụ

### Citizen

- Người dân không phải tự chọn lĩnh vực/đơn vị xử lý khi gửi phản ánh.
- Gửi phản ánh ưu tiên bằng ảnh, mô tả, vị trí; các trường khác chỉ hỏi khi cần thiết.
- Sau khi gửi chỉ công khai mã phản ánh, trạng thái, mốc xử lý và kết quả được duyệt.
- Hồ sơ cá nhân tách khỏi phản ánh, có nguyên tắc tối thiểu hóa dữ liệu cá nhân.

### Officer

- Cán bộ làm việc theo queue: mới gửi, chờ xác nhận AI, đã phân công, cần bổ sung, đang xử lý, hoàn thành.
- AI chỉ là gợi ý; cán bộ phải xác nhận trước khi routing/phân công có hiệu lực.
- Mọi thao tác nghiệp vụ quan trọng phải có audit trail: người thao tác, thời điểm, lý do, trước/sau.
- Chuyển đơn vị phải ghi lý do và không làm mất SLA/audit của hồ sơ.

### System admin

- Admin quản trị dữ liệu nền, rule routing, cấu hình AI, SLA, thông báo, audit và báo cáo.
- Không để admin sửa trực tiếp nội dung nghiệp vụ người dân đã gửi nếu không có audit/lý do.
- Các màn hình phân quyền phải tách người dùng, cán bộ, vai trò, quyền.
- Dashboard vận hành tập trung vào SLA, bottleneck, AI confidence, queue quá hạn và lỗi tích hợp.

## Nguyên tắc giao diện

- Prototype mới dùng `modules/shared/style.css`, `modules/shared/menu-config.js`, `modules/shared/menu.js`.
- Color design giữ nguyên theo hệ token và màu đang dùng trong `modules/`; không đổi palette khi migrate từ `models`.
- Không dùng CDN, framework, npm hoặc import mạng.
- Không inline `MENU_CONFIG`.
- Mỗi HTML mới có `DECISION RECORD` ở đầu file.
- Không hardcode hex/px ngoài token trong `docs/rule/prototype/HTML_DESIGN_SYSTEM.md`.
- Màn hình quản trị CRUD dùng pattern list/filter/table + modal/drawer.
- Màn hình người dân ưu tiên wizard/stepper, copy ngắn, validation rõ ràng.
- Màn hình cán bộ ưu tiên workbench: KPI nhỏ, filter, queue, detail drawer, action bar.

## Chiến lược spec

Mỗi feature sẽ được chuẩn hóa theo contract:

- Folder `docs/<module>/<feature>/`.
- File nghiệp vụ chính mô tả mục tiêu, actor, trạng thái, rule, luồng, dữ liệu, validation, audit.
- Nếu có form CRUD thì chuẩn hóa bảng field 6 cột: `Tên`, `Loại dữ liệu`, `Bắt buộc`, `Mô tả`, `Mô tả Database`, `Độ dài`.
- Nếu thông tin chưa đủ từ nội bộ/nguồn ngoài, ghi placeholder + decision record; không bịa DB column hoặc quyền.
- Wikilink dùng Obsidian style cho màn hình liên quan.

## Chiến lược prototype

Mỗi feature trong `modules` gồm:

- `index.html`: layout, form/table/drawer/modal, decision record.
- `script.js`: interaction standalone, filter, validation, mock workflow.
- `mock-data.js`: dữ liệu mẫu đủ trạng thái chính.

Các màn hình sẽ dùng lại pattern theo nhóm:

- `citizen-form-wizard`: gửi phản ánh, chọn vị trí, đăng ký, quên mật khẩu.
- `citizen-status-list`: phản ánh của tôi, tra cứu, chi tiết, gửi thành công.
- `officer-workbench`: dashboard, tiếp nhận, xác nhận, phân công, xử lý, chuyển đơn vị.
- `admin-crud`: danh mục, đơn vị, người dùng, cán bộ, vai trò, quyền, cấu hình.
- `admin-ops`: dashboard, AI monitoring, SLA, thông báo, báo cáo, audit, workflow.

## Menu và điều hướng

- Bật `available:true` trong `modules/shared/menu-config.js` chỉ sau khi feature có đủ 3 file prototype.
- Giữ nguyên 3 nhóm spec/module: `citizen-portal`, `officer-portal`, `system-admin`.
- Không đưa lại nội dung BCA.
- Không sửa `models` trừ khi cần đọc đối chiếu; `models` là nguồn tham khảo cũ, không phải đích.

## Verification

Tạo hoặc mở rộng verifier tĩnh để kiểm tra:

- Toàn bộ feature mục tiêu có `modules/<module>/<feature>/index.html`.
- Mỗi HTML có decision record, shared CSS, menu config, menu JS, `renderSidebar();`.
- Không có `http://` hoặc `https://`.
- Không inline `MENU_CONFIG`.
- Không có BCA strong terms.
- Menu bật đúng các feature đã hoàn thiện.
- Không thiếu `mock-data.js` và `script.js`.

Ngoài verifier tự động, mỗi đợt chạy smoke thủ công bằng Live Server nếu môi trường cho phép.

## Lộ trình triển khai

### Đợt 1: nền migration

- Chuẩn hóa danh sách feature mục tiêu.
- Mở rộng verifier từ MVP sang full scope.
- Tạo template sinh prototype theo 5 pattern.
- Chuẩn hóa menu config cho trạng thái chưa/đã hoàn thiện.

### Đợt 2: citizen portal

- Chuẩn hóa spec citizen.
- Sinh/cập nhật 12 prototype citizen.
- Đối chiếu flow gửi phản ánh end-to-end: tạo phản ánh, nhận mã, theo dõi, tra cứu, chi tiết.

### Đợt 3: officer portal

- Chuẩn hóa spec officer.
- Sinh/cập nhật 9 prototype officer.
- Đối chiếu flow xử lý nội bộ: tiếp nhận, AI suggestion, xác nhận, phân công, xử lý, chuyển đơn vị.

### Đợt 4: system admin

- Chuẩn hóa spec admin.
- Sinh/cập nhật 18 prototype admin.
- Đối chiếu quản trị dữ liệu nền, SLA, AI, thông báo, audit, báo cáo, workflow.

### Đợt 5: kiểm thử tổng

- Chạy verifier full scope.
- Rà menu toàn portal.
- Rà token/URL/BCA.
- Lập coverage report trong `plans/reports/`.

## Rủi ro và cách xử lý

- Spec hiện có không đủ field: ghi placeholder/decision record, không bịa.
- `models` cũ có UI lệch rule token: chỉ lấy intent/hành vi, không copy CSS cũ.
- Khối lượng lớn: triển khai theo đợt, mỗi đợt có verifier riêng.
- Encoding một số file cũ hiển thị lỗi: ưu tiên nội dung docs UTF-8 mới; nếu model cũ lỗi chữ, chỉ dùng layout/hành vi.
- Nguồn ngoài không mô tả nghiệp vụ chi tiết phản ánh hiện trường: chỉ dùng làm nguyên tắc dịch vụ công, bảo vệ dữ liệu, accessibility.

## Self-review

- Không có placeholder `TBD`/`TODO`.
- Phạm vi đã tách 39 mục và loại bỏ `models/system-admin` root khỏi feature nghiệp vụ độc lập.
- Thiết kế thống nhất với AGENTS: không commit, không BCA, không npm/CDN, menu shared.
- Luồng triển khai đủ spec trước prototype, prototype trước menu available.
- Điểm còn cần người dùng duyệt: chấp nhận triển khai theo 5 đợt thay vì sinh 39 màn hình trong một lần.
