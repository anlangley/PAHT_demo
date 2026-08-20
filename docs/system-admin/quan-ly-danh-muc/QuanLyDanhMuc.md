| Thuộc tính | Nội dung |
|---|---|
| Module | `business-document/models/system-admin/quan-ly-danh-muc` |
| Menu | System Administration / Quản lý danh mục |
| Mô tả | Quản lý lĩnh vực, loại vấn đề, mức ưu tiên, trạng thái và danh mục mở rộng. |
| Quyền | `DOMAIN_VIEW`, `DOMAIN_MANAGE` |

# Tổng quan màn Quản lý danh mục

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
| DOMAIN-BR-01 | Không hard-code danh mục có khả năng thay đổi. |
| DOMAIN-BR-02 | Code duy nhất theo Domain Type. |
| DOMAIN-BR-03 | Không xóa vật lý giá trị đã được tham chiếu. |

# D. Phân quyền / audit

- Frontend chỉ ẩn/hiện thao tác theo quyền; backend là nơi quyết định truy cập cuối cùng.
- Thao tác bảo mật, cấu hình, override hoặc chuyển trạng thái quan trọng phải ghi Audit Log.
- Không ghi password, OTP, token, API key hoặc secret dạng rõ vào log.
