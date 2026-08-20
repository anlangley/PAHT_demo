| Thuộc tính | Nội dung |
|---|---|
| Module | `business-document/models/citizen-portal/phan-anh-cua-toi` |
| Menu | Citizen Portal / Phản ánh / Phản ánh của tôi |
| Mô tả | Xem các phản ánh thuộc tài khoản đăng nhập. |
| Quyền | `CITIZEN` |

# Tổng quan màn Phản ánh của tôi

A. Thành phần dữ liệu/UI  
B. Button và validation  
C. Quy tắc nghiệp vụ  
D. Phân quyền / audit  

# A. Thành phần dữ liệu/UI

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
|---|---|---|---|---|---|
| Mã phản ánh | Link |  | Mở chi tiết | CITIZEN_REPORT.REPORT_CODE | 50 |
| Trạng thái | Badge |  | Nhãn công khai | CITIZEN_REPORT.STATUS | 30 |

# B. Button và validation

- Button chính phải kiểm tra dữ liệu bắt buộc trước khi thực hiện.
- Thông báo lỗi hiển thị rõ tại trường hoặc toast; không làm mất dữ liệu đã nhập.
- Backend phải kiểm tra lại validation và permission.

# C. Quy tắc nghiệp vụ

| Mã | Quy tắc |
|---|---|
| MYREPORT-BR-01 | Chỉ hiển thị phản ánh thuộc tài khoản đăng nhập. |
| MYREPORT-BR-02 | Không hiển thị ghi chú/trạng thái kỹ thuật nội bộ. |

# D. Phân quyền / audit

- Frontend chỉ ẩn/hiện thao tác theo quyền; backend là nơi quyết định truy cập cuối cùng.
- Thao tác bảo mật, cấu hình, override hoặc chuyển trạng thái quan trọng phải ghi Audit Log.
- Không ghi password, OTP, token, API key hoặc secret dạng rõ vào log.
