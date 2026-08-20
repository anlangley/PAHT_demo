| Thuộc tính | Nội dung |
|---|---|
| Module | `business-document/models/system-admin/audit-log` |
| Menu | System Administration / Audit Log |
| Mô tả | Nhật ký thao tác bảo mật, cấu hình và nghiệp vụ quan trọng. |
| Quyền | `AUDIT_VIEW` |

# Tổng quan màn Audit Log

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
| AUD-BR-01 | Không cho sửa/xóa Audit Log qua chức năng ứng dụng. |
| AUD-BR-02 | Ghi actor, time, action, object, before/after khi phù hợp. |
| AUD-BR-03 | Không ghi password, OTP, token hoặc secret. |

# D. Phân quyền / audit

- Frontend chỉ ẩn/hiện thao tác theo quyền; backend là nơi quyết định truy cập cuối cùng.
- Thao tác bảo mật, cấu hình, override hoặc chuyển trạng thái quan trọng phải ghi Audit Log.
- Không ghi password, OTP, token, API key hoặc secret dạng rõ vào log.
