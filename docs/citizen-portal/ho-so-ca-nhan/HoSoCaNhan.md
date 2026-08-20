| Thuộc tính | Nội dung |
|---|---|
| Module | `business-document/models/citizen-portal/ho-so-ca-nhan` |
| Menu | Citizen Portal / Tài khoản / Hồ sơ cá nhân |
| Mô tả | Xem và cập nhật hồ sơ cá nhân. |
| Quyền | `CITIZEN` |

# Tổng quan màn Hồ sơ cá nhân

A. Thành phần dữ liệu/UI  
B. Button và validation  
C. Quy tắc nghiệp vụ  
D. Phân quyền / audit  

# A. Thành phần dữ liệu/UI

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
|---|---|---|---|---|---|
| Họ và tên | TextInput | x | Cho phép cập nhật | CITIZEN_PROFILE.FULL_NAME | 200 |
| Số điện thoại | TextInput | x | Đổi số cần OTP | USER_ACCOUNT.PHONE | 15 |
| Email | EmailInput |  | Email liên hệ | USER_ACCOUNT.EMAIL | 200 |

# B. Button và validation

- Button chính phải kiểm tra dữ liệu bắt buộc trước khi thực hiện.
- Thông báo lỗi hiển thị rõ tại trường hoặc toast; không làm mất dữ liệu đã nhập.
- Backend phải kiểm tra lại validation và permission.

# C. Quy tắc nghiệp vụ

| Mã | Quy tắc |
|---|---|
| PROFILE-BR-01 | Đổi số điện thoại phải xác thực OTP. |
| PROFILE-BR-02 | Ghi MODIFIED_AT/MODIFIED_BY. |
| PROFILE-BR-03 | Không cho chỉnh ACCOUNT_STATUS. |

# D. Phân quyền / audit

- Frontend chỉ ẩn/hiện thao tác theo quyền; backend là nơi quyết định truy cập cuối cùng.
- Thao tác bảo mật, cấu hình, override hoặc chuyển trạng thái quan trọng phải ghi Audit Log.
- Không ghi password, OTP, token, API key hoặc secret dạng rõ vào log.
