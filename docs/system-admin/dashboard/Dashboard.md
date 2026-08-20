| Thuộc tính | Nội dung |
|---|---|
| Module | `business-document/models/system-admin/dashboard` |
| Menu | System Administration / Dashboard |
| Mô tả | Tổng quan platform, tách khỏi dashboard nghiệp vụ cán bộ. |
| Quyền | `SYSTEM_DASHBOARD_VIEW` |

# Tổng quan màn Dashboard quản trị

A. Thành phần dữ liệu/UI  
B. Button và validation  
C. Quy tắc nghiệp vụ  
D. Phân quyền / audit  

# A. Thành phần dữ liệu/UI

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
|---|---|---|---|---|---|
| Thống kê nền tảng | StatCard |  | Tài khoản/đơn vị/role |  |  |
| Cảnh báo cấu hình | List |  | Cảnh báo vận hành |  |  |

# B. Button và validation

- Button chính phải kiểm tra dữ liệu bắt buộc trước khi thực hiện.
- Thông báo lỗi hiển thị rõ tại trường hoặc toast; không làm mất dữ liệu đã nhập.
- Backend phải kiểm tra lại validation và permission.

# C. Quy tắc nghiệp vụ

| Mã | Quy tắc |
|---|---|
| ADM-DASH-BR-01 | Chỉ permission phù hợp được truy cập. |
| ADM-DASH-BR-02 | Không tự động trao quyền nghiệp vụ cho System Admin. |

# D. Phân quyền / audit

- Frontend chỉ ẩn/hiện thao tác theo quyền; backend là nơi quyết định truy cập cuối cùng.
- Thao tác bảo mật, cấu hình, override hoặc chuyển trạng thái quan trọng phải ghi Audit Log.
- Không ghi password, OTP, token, API key hoặc secret dạng rõ vào log.
