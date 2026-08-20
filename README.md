# Trống Đồng AI — Business Document v4

## Bắt đầu

Mở `models/index.html` để chọn portal.

### Tài khoản demo

- Người dân: `0987654321` / `Abc@12345`
- Cán bộ: `cb.tiepnhan01` / `Officer@123`
- Quản trị: `sysadmin` / `Admin@12345`

## Luồng demo end-to-end

`Citizen → Gửi phản ánh → AI classification → Officer xác nhận → Routing → Phân công → Xử lý → Citizen theo dõi`

Dữ liệu dùng chung qua `localStorage` namespace `tdai_v4_`. Nút **Khôi phục dữ liệu demo** ở `models/index.html` đặt lại toàn bộ dữ liệu.

Giao diện tham khảo pattern cổng dịch vụ công Việt Nam nhưng dùng nhận diện riêng **Trống Đồng AI** và ghi rõ đây là prototype, không phải cổng chính thức.
