| Thuộc tính | Nội dung |
|---|---|
| Module | `business-document/models/officer-portal/auth/dang-nhap` |
| Menu | Officer Portal / Đăng nhập |
| Mô tả | Cán bộ dùng tài khoản do quản trị viên cấp; không self-register. |
| Quyền | `PUBLIC` |

# Tổng quan màn Đăng nhập cán bộ

A. Thành phần dữ liệu/UI  
B. Button và validation  
C. Quy tắc nghiệp vụ  
D. Phân quyền / audit  

# A. Thành phần dữ liệu/UI

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
|---|---|---|---|---|---|
| Số điện thoại | TextInput | x | Thông tin đăng nhập | USER_ACCOUNT.PHONE | 15 |
| Mật khẩu | PasswordInput | x | Không hiển thị rõ | USER_ACCOUNT.PASSWORD_HASH |  |

# B. Button và validation

- Button chính phải kiểm tra dữ liệu bắt buộc trước khi thực hiện.
- Thông báo lỗi hiển thị rõ tại trường hoặc toast; không làm mất dữ liệu đã nhập.
- Backend phải kiểm tra lại validation và permission.

# C. Quy tắc nghiệp vụ

| Mã | Quy tắc |
|---|---|
| AUTH-OFF-BR-01 | Cán bộ không tự đăng ký công khai. |
| AUTH-OFF-BR-02 | Tài khoản phải gắn đơn vị và role hợp lệ. |
| AUTH-OFF-BR-03 | Menu/chức năng tải theo Permission. |
| AUTH-OFF-BR-04 | Ghi Security Audit Log. |

# D. Phân quyền / audit

- Frontend chỉ ẩn/hiện thao tác theo quyền; backend là nơi quyết định truy cập cuối cùng.
- Thao tác bảo mật, cấu hình, override hoặc chuyển trạng thái quan trọng phải ghi Audit Log.
- Không ghi password, OTP, token, API key hoặc secret dạng rõ vào log.
