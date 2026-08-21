# Prototype UI MVP design

## 1. Scope

Hoàn thiện prototype HTML trong `modules/` theo hướng MVP end-to-end để demo trọn luồng nghiệp vụ phản ánh hiện trường:

1. Người dân gửi phản ánh.
2. Cán bộ tiếp nhận, xác nhận AI, phân công và xử lý.
3. Quản trị/giám sát xem KPI, SLA, AI và shortcut cấu hình.

Pha này không migrate toàn bộ `models/`, không tạo full catalog mọi màn admin CRUD và không tích hợp API/bản đồ thật.

## 2. Nguồn và ràng buộc

- Business baseline: `docs/00-kien-truc/NghiepVuEndToEnd.md`.
- Căn cứ đối chiếu: `docs/00-kien-truc/CanCuDoiChieu.md`.
- Rule prototype bắt buộc: `docs/rule/prototype/HTML_DESIGN_SYSTEM.md`, `HTML_LAYOUT_RULES.md`, `HTML_COMPONENT_RULES.md`, `HTML_GENERATION_RULES.md`, `HTML_GENERATION_CONTEXT.md`.
- Prototype chạy standalone, không npm, không CDN, không network import.
- Menu phải render từ `modules/shared/menu.js` đọc `window.MENU_CONFIG`; không inline `MENU_CONFIG`.
- HTML mới phải có decision-record comment block ở đầu file.
- Không sửa `models/` trong pha MVP; chỉ tham khảo visual/hành vi nếu cần.

## 3. Prototype pages

| Page | Path | Mục tiêu |
| --- | --- | --- |
| Citizen wizard | `modules/citizen-portal/gui-phan-anh/index.html` | Một màn wizard 2 bước: nội dung phản ánh, vị trí và gửi; trả mã thành công và timeline công khai. |
| Officer workbench | `modules/officer-portal/dashboard/index.html` | Queue hồ sơ + drawer chi tiết để tiếp nhận, xem AI, xác nhận phân loại, phân công và cập nhật kết quả. |
| Admin dashboard | `modules/system-admin/dashboard/index.html` | KPI vận hành, danh sách quá hạn, chất lượng AI, routing/SLA shortcuts. |

Các mục này được bật `available:true` trong `modules/shared/menu-config.js`. Các mục còn lại giữ `available:false`.

## 4. UI structure

### Citizen wizard

- Header/page title nêu rõ “Gửi phản ánh hiện trường”.
- Stepper: `1. Nội dung` → `2. Vị trí và gửi` → `3. Nhận mã`.
- Bước nội dung: upload ảnh, mô tả vấn đề, mô tả bằng giọng nói dạng mock, hint về dữ liệu cá nhân.
- Bước vị trí: khu vực bản đồ mô phỏng, nút dùng vị trí hiện tại mock, địa chỉ thủ công, checkbox xác nhận.
- Kết quả: success state có mã phản ánh, trạng thái công khai, hành động theo dõi/gửi tiếp.

### Officer workbench

- Dashboard cards: mới gửi, chờ xác nhận AI, quá hạn SLA, hoàn thành hôm nay.
- Filter card: từ khóa, trạng thái, SLA, confidence.
- Table queue: mã, nội dung rút gọn, địa chỉ, AI suggestion, SLA, trạng thái, thao tác.
- Drawer chi tiết: thông tin người dân được phép xem, khu vực attachment mô phỏng, kết quả AI, form xác nhận, phân công, cập nhật kết quả công khai/nội bộ.
- Trạng thái/hành động phải phản ánh lifecycle trong `NghiepVuEndToEnd.md`.

### Admin dashboard

- KPI vận hành: tổng phản ánh, đúng hạn, quá hạn, routing accuracy, AI override rate.
- Chart/table mock bằng HTML/CSS: phân bổ danh mục, SLA quá hạn theo đơn vị.
- Shortcut cards: danh mục, đơn vị, routing rule, SLA escalation, AI monitoring, audit.
- Danh sách cảnh báo: hồ sơ quá hạn, confidence thấp, routing fallback, lỗi notification.

## 5. Shared implementation

- Tái sử dụng `modules/shared/style.css`, `modules/shared/menu-config.js`, `modules/shared/menu.js`.
- Nếu cần JS riêng, đặt tại `script.js` cạnh từng page; mock data đặt tại `mock-data.js`.
- Page 2 cấp dưới module dùng:
  - `../../shared/style.css`
  - `../../shared/menu-config.js`
  - `ROOT_HREF='../../'`
  - `ACTIVE_MODULE='<module>'`
  - `ACTIVE_ITEM_KEY='<feature>'`
- Không hardcode menu item trong HTML.

## 6. Data and states

- Dùng mock data thống nhất mã phản ánh dạng `PA-2026-000123`.
- Dữ liệu người dân và dữ liệu nội bộ phải tách phần hiển thị.
- UI phải có empty/loading/error/success state tối thiểu; khu vực mô phỏng phải ghi rõ là mock.
- Form validation giữ dữ liệu đã nhập, thông báo bằng text, không chỉ dựa vào màu.

## 7. Verification checklist

- Mở được `modules/index.html` bằng Live Server hoặc file trực tiếp.
- Ba card/module chính điều hướng được đến page MVP.
- Sidebar render từ shared menu và active item đúng.
- Không còn inline `MENU_CONFIG` trong page mới.
- Không có CDN/import mạng.
- Không dùng hex/spacing ngoài token/rule đã đọc.
- HTML mới có decision record.
- Các thao tác mock chính chạy: chuyển bước citizen, mở drawer officer, filter queue, hiển thị modal/confirm hoặc toast.

## 8. Out of scope

- Full CRUD cho tất cả màn system-admin.
- Migrate toàn bộ `models/`.
- Tích hợp geocoding, AI, upload, auth hoặc backend thật.
- Visual companion artifact `.superpowers/` không đưa vào git.
