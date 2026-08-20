| Thuộc tính | Nội dung |
|---|---|
| Module | `business-document/models/system-admin/quan-ly-don-vi` |
| Menu | System Administration / Tổ chức / Đơn vị |
| Mô tả | Quản lý cơ cấu đơn vị dạng cây. |
| Quyền | `ORG_VIEW`, `ORG_MANAGE` |

# Tổng quan màn Quản lý đơn vị tổ chức

A. Thành phần dữ liệu/UI  
B. Button và validation  
C. Quy tắc nghiệp vụ  
D. Phân quyền / audit  

# A. Thành phần dữ liệu/UI

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
|---|---|---|---|---|---|
| Mã đơn vị | TextInput | x | Duy nhất | ORGANIZATION_UNIT.CODE | 50 |
| Tên đơn vị | TextInput | x | Tên hiển thị | ORGANIZATION_UNIT.NAME | 300 |
| Đơn vị cha | OrgSelect |  | Quan hệ cây | ORGANIZATION_UNIT.PARENT_ID | 19 |

# B. Button và validation

- Button chính phải kiểm tra dữ liệu bắt buộc trước khi thực hiện.
- Thông báo lỗi hiển thị rõ tại trường hoặc toast; không làm mất dữ liệu đã nhập.
- Backend phải kiểm tra lại validation và permission.

# C. Quy tắc nghiệp vụ

| Mã | Quy tắc |
|---|---|
| ORG-BR-01 | Không hard-code cơ cấu đơn vị trong source code. |
| ORG-BR-02 | Không tạo quan hệ cha-con gây vòng lặp. |
| ORG-BR-03 | Không ngừng hiệu lực đơn vị còn dependency chưa xử lý. |
| ORG-BR-04 | Thay đổi cơ cấu ghi Audit Log. |

# D. Phân quyền / audit

- Frontend chỉ ẩn/hiện thao tác theo quyền; backend là nơi quyết định truy cập cuối cùng.
- Thao tác bảo mật, cấu hình, override hoặc chuyển trạng thái quan trọng phải ghi Audit Log.
- Không ghi password, OTP, token, API key hoặc secret dạng rõ vào log.
