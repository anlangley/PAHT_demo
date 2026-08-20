| Thuộc tính | Nội dung |
|---|---|
| Module | `business-document/models/citizen-portal/auth/dang-ky` |
| Menu | Citizen Portal / Tài khoản / Đăng ký |
| Mô tả | Người dân tự tạo tài khoản và xác thực số điện thoại bằng OTP. |
| Quyền | `PUBLIC` |

# Tổng quan màn Đăng ký người dân

A. Thành phần dữ liệu/UI  
B. Button và validation  
C. Quy tắc nghiệp vụ  
D. Phân quyền / audit  

# A. Thành phần dữ liệu/UI

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
|---|---|---|---|---|---|
| Họ và tên | TextInput | x | Họ tên người dân | CITIZEN_PROFILE.FULL_NAME | 200 |
| Số điện thoại | TextInput | x | Duy nhất | USER_ACCOUNT.PHONE | 15 |
| Email | EmailInput |  | Email khôi phục | USER_ACCOUNT.EMAIL | 200 |
| Mật khẩu | PasswordInput | x | Theo password policy | USER_ACCOUNT.PASSWORD_HASH |  |
| OTP | TextInput | x | Mã xác thực một lần | OTP_TRANSACTION.CODE | 6 |

# B. Button và validation

- Button chính phải kiểm tra dữ liệu bắt buộc trước khi thực hiện.
- Thông báo lỗi hiển thị rõ tại trường hoặc toast; không làm mất dữ liệu đã nhập.
- Backend phải kiểm tra lại validation và permission.

# C. Quy tắc nghiệp vụ

| Mã | Quy tắc |
|---|---|
| AUTH-CIT-BR-01 | Số điện thoại phải duy nhất. |
| AUTH-CIT-BR-02 | OTP có thời hạn, chỉ dùng một lần và giới hạn số lần gửi/nhập. |
| AUTH-CIT-BR-03 | Mật khẩu phải đáp ứng Password Policy. |
| AUTH-CIT-BR-04 | Bắt buộc đồng ý điều khoản. |
| AUTH-CIT-BR-05 | Xác thực thành công ACCOUNT_STATUS=ACTIVE. |
| AUTH-CIT-BR-06 | Không xóa vật lý tài khoản đã có lịch sử phản ánh. |

# D. Phân quyền / audit

- Frontend chỉ ẩn/hiện thao tác theo quyền; backend là nơi quyết định truy cập cuối cùng.
- Thao tác bảo mật, cấu hình, override hoặc chuyển trạng thái quan trọng phải ghi Audit Log.
- Không ghi password, OTP, token, API key hoặc secret dạng rõ vào log.
