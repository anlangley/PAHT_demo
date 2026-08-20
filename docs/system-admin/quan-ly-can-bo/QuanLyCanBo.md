| Thuộc tính | Nội dung |
|---|---|
| Module | `business-document/models/system-admin/quan-ly-can-bo` |
| Menu | System Administration / Quản lý cán bộ |
| Mô tả | Cấp tài khoản, gán đơn vị, vai trò và trạng thái. |
| Quyền | `OFFICER_VIEW`, `OFFICER_CREATE`, `ROLE_ASSIGN` |

# Tổng quan màn Quản lý cán bộ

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
| ADM-OFF-BR-01 | Cán bộ không self-register. |
| ADM-OFF-BR-02 | Phải gắn đơn vị và ít nhất một role. |
| ADM-OFF-BR-03 | Role assignment/trạng thái ghi Audit Log. |

# D. Phân quyền / audit

- Frontend chỉ ẩn/hiện thao tác theo quyền; backend là nơi quyết định truy cập cuối cùng.
- Thao tác bảo mật, cấu hình, override hoặc chuyển trạng thái quan trọng phải ghi Audit Log.
- Không ghi password, OTP, token, API key hoặc secret dạng rõ vào log.
