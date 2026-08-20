| Thuộc tính | Nội dung |
|---|---|
| Module | `business-document/models/system-admin/quan-ly-vai-tro` |
| Menu | System Administration / Quản lý vai trò |
| Mô tả | Quản lý Role trong RBAC. |
| Quyền | `ROLE_VIEW`, `ROLE_MANAGE` |

# Tổng quan màn Quản lý vai trò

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
| RBAC-ROLE-BR-01 | UI không hard-code role để quyết định quyền. |
| RBAC-ROLE-BR-02 | Permission là đơn vị kiểm soát truy cập. |
| RBAC-ROLE-BR-03 | Thay đổi role-permission ghi Audit Log. |

# D. Phân quyền / audit

- Frontend chỉ ẩn/hiện thao tác theo quyền; backend là nơi quyết định truy cập cuối cùng.
- Thao tác bảo mật, cấu hình, override hoặc chuyển trạng thái quan trọng phải ghi Audit Log.
- Không ghi password, OTP, token, API key hoặc secret dạng rõ vào log.
