| Thuộc tính | Nội dung |
|---|---|
| Module | `business-document/models/system-admin/quan-ly-quyen` |
| Menu | System Administration / Quản lý quyền |
| Mô tả | Danh mục Permission dùng cho RBAC. |
| Quyền | `PERMISSION_VIEW`, `PERMISSION_MANAGE` |

# Tổng quan màn Quản lý quyền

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
| PERM-BR-01 | Permission code duy nhất và ổn định. |
| PERM-BR-02 | Không xóa vật lý permission đang được role dùng. |
| PERM-BR-03 | Backend phải kiểm tra permission. |

# D. Phân quyền / audit

- Frontend chỉ ẩn/hiện thao tác theo quyền; backend là nơi quyết định truy cập cuối cùng.
- Thao tác bảo mật, cấu hình, override hoặc chuyển trạng thái quan trọng phải ghi Audit Log.
- Không ghi password, OTP, token, API key hoặc secret dạng rõ vào log.
