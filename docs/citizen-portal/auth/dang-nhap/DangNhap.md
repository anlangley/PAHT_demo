| Thuộc tính | Nội dung |
|---|---|
| Module | `business-document/models/citizen-portal/auth/dang-nhap` |
| Menu | Citizen Portal / Tài khoản / Đăng nhập |
| Mô tả | Xác thực người dân bằng số điện thoại và mật khẩu. |
| Quyền | `PUBLIC` |

# Tổng quan màn Đăng nhập người dân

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
| AUTH-LOGIN-BR-01 | Chỉ tài khoản ACTIVE được đăng nhập. |
| AUTH-LOGIN-BR-02 | Sai quá ngưỡng cấu hình thì khóa tạm. |
| AUTH-LOGIN-BR-03 | Không trả thông báo giúp dò tài khoản. |
| AUTH-LOGIN-BR-04 | Đăng nhập thành công tạo session/token và ghi Security Audit Log. |

# D. Phân quyền / audit

- Frontend chỉ ẩn/hiện thao tác theo quyền; backend là nơi quyết định truy cập cuối cùng.
- Thao tác bảo mật, cấu hình, override hoặc chuyển trạng thái quan trọng phải ghi Audit Log.
- Không ghi password, OTP, token, API key hoặc secret dạng rõ vào log.
