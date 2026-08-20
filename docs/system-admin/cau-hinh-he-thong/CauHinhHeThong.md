| Thuộc tính | Nội dung |
|---|---|
| Module | `business-document/models/system-admin/cau-hinh-he-thong` |
| Menu | System Administration / Cấu hình hệ thống |
| Mô tả | Quản lý tham số OTP, session, file, SLA, notification và feature flag. |
| Quyền | `SYSTEM_CONFIG` |

# Tổng quan màn Cấu hình hệ thống

A. Thành phần dữ liệu/UI  
B. Button và validation  
C. Quy tắc nghiệp vụ  
D. Phân quyền / audit  

# A. Thành phần dữ liệu/UI

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
|---|---|---|---|---|---|
| Dữ liệu danh sách | DataTable |  | Theo phạm vi chức năng | MASTER/CONFIG |  |
| Tìm kiếm | TextInput |  | Lọc dữ liệu |  |  |

# B. Button và validation

- Button chính phải kiểm tra dữ liệu bắt buộc trước khi thực hiện.
- Thông báo lỗi hiển thị rõ tại trường hoặc toast; không làm mất dữ liệu đã nhập.
- Backend phải kiểm tra lại validation và permission.

# C. Quy tắc nghiệp vụ

| Mã | Quy tắc |
|---|---|
| SYS-BR-01 | Secret không lưu plain text ở cấu hình thường. |
| SYS-BR-02 | Thay đổi cấu hình quan trọng ghi Audit Log. |
| SYS-BR-03 | Giá trị phải validate theo type/range. |

# D. Phân quyền / audit

- Frontend chỉ ẩn/hiện thao tác theo quyền; backend là nơi quyết định truy cập cuối cùng.
- Thao tác bảo mật, cấu hình, override hoặc chuyển trạng thái quan trọng phải ghi Audit Log.
- Không ghi password, OTP, token, API key hoặc secret dạng rõ vào log.
