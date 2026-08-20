| Thuộc tính | Nội dung |
|---|---|
| Module | `business-document/models/citizen-portal/auth/quen-mat-khau` |
| Menu | Citizen Portal / Tài khoản / Quên mật khẩu |
| Mô tả | Khôi phục mật khẩu bằng OTP. |
| Quyền | `PUBLIC` |

# Tổng quan màn Quên mật khẩu

A. Thành phần dữ liệu/UI  
B. Button và validation  
C. Quy tắc nghiệp vụ  
D. Phân quyền / audit  

# A. Thành phần dữ liệu/UI

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
|---|---|---|---|---|---|
| Mật khẩu | PasswordInput | x | Theo password policy | USER_ACCOUNT.PASSWORD_HASH |  |
| OTP | TextInput | x | Mã xác thực một lần | OTP_TRANSACTION.CODE | 6 |

# B. Button và validation

- Button chính phải kiểm tra dữ liệu bắt buộc trước khi thực hiện.
- Thông báo lỗi hiển thị rõ tại trường hoặc toast; không làm mất dữ liệu đã nhập.
- Backend phải kiểm tra lại validation và permission.

# C. Quy tắc nghiệp vụ

| Mã | Quy tắc |
|---|---|
| AUTH-RESET-BR-01 | Không tiết lộ số điện thoại có tồn tại hay không. |
| AUTH-RESET-BR-02 | OTP chỉ dùng một lần và có thời hạn. |
| AUTH-RESET-BR-03 | Đổi mật khẩu thành công vô hiệu các phiên cũ. |
| AUTH-RESET-BR-04 | Ghi Security Audit Log. |

# D. Phân quyền / audit

- Frontend chỉ ẩn/hiện thao tác theo quyền; backend là nơi quyết định truy cập cuối cùng.
- Thao tác bảo mật, cấu hình, override hoặc chuyển trạng thái quan trọng phải ghi Audit Log.
- Không ghi password, OTP, token, API key hoặc secret dạng rõ vào log.
