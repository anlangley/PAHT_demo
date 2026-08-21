# UI/UX Guideline — Phản ánh hiện trường

## Định hướng

Giao diện lấy **pattern** từ các cổng dịch vụ công Việt Nam: header nhận diện, menu tác vụ, breadcrumb, bộ lọc, bảng hồ sơ, mã hồ sơ và tra cứu trạng thái; không sao chép logo/Quốc huy hoặc nhận diện chính thức.

## Citizen Portal

- Ưu tiên 3 hành động: **Gửi phản ánh / Phản ánh của tôi / Tra cứu**.
- Quy trình gửi: **Nội dung → Vị trí và xác nhận gửi → Nhận mã**.
- AI chạy nội bộ sau khi cán bộ tiếp nhận hồ sơ; người dân không xem, xác nhận hoặc sửa kết quả phân loại AI.
- Người dân không tự chọn phòng ban.
- Không hiển thị confidence AI cho người dân.
- Timeline chỉ hiển thị trạng thái/kết quả công khai.
- Responsive, button/input đủ lớn cho smartphone.

## Officer Portal

- Dashboard và hàng đợi theo phạm vi nghiệp vụ.
- Kết quả phân loại, confidence, model/version và routing dự kiến chỉ hiển thị cho cán bộ có quyền.
- Human-in-the-loop: xác nhận/chỉnh AI trước routing.
- Luồng: **Tiếp nhận hồ sơ mới → AI phân tích → Cán bộ xác nhận AI → Chuyển đơn vị → Phân công → Xử lý**.
- Ghi nhận AI_CORRECT để đo accuracy.

## System Administration

- Sidebar tách nhóm: tài khoản/tổ chức, RBAC, cấu hình nghiệp vụ, hệ thống.
- Organization, Routing Rule, Workflow, AI Config và Audit là cấu hình dùng chung để mở rộng module nghiệp vụ sau này.

## Design token chính

- Primary: `#861A20`
- Primary dark: `#5E1116`
- Accent gold: `#C49434`
- Officer/Admin sidebar: `#101828`
- Page background: `#F4F6F8`
- Border: `#E1E5EA`

## Dữ liệu demo

Các trang dùng chung `localStorage` namespace `civic_v4_`, giúp demo xuyên portal như backend giả lập.
