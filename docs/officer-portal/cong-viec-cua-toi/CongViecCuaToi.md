| Thuộc tính | Nội dung |
|---|---|
| Module | `business-document/models/officer-portal/cong-viec-cua-toi` |
| Menu | Officer Portal / Nghiệp vụ / Công việc của tôi |
| Mô tả | Danh sách hồ sơ đang được phân công cho cán bộ đăng nhập. |
| Quyền | `REPORT_PROCESS` |

# Tổng quan màn Công việc của tôi

A. Thành phần dữ liệu/UI  
B. Button và validation  
C. Quy tắc nghiệp vụ  
D. Phân quyền / audit  

# A. Thành phần dữ liệu/UI

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
|---|---|---|---|---|---|
| Mã hồ sơ | Text/Link |  | Mã phản ánh | CITIZEN_REPORT.REPORT_CODE | 50 |
| Trạng thái | Badge |  | Trạng thái nội bộ | CITIZEN_REPORT.STATUS | 30 |

# B. Button và validation

- Button chính phải kiểm tra dữ liệu bắt buộc trước khi thực hiện.
- Thông báo lỗi hiển thị rõ tại trường hoặc toast; không làm mất dữ liệu đã nhập.
- Backend phải kiểm tra lại validation và permission.

# C. Quy tắc nghiệp vụ

| Mã | Quy tắc |
|---|---|
| MYWORK-BR-01 | Chỉ hiển thị assignment của cán bộ đăng nhập. |
| MYWORK-BR-02 | Hồ sơ quá hạn được cảnh báo. |

# D. Phân quyền / audit

- Frontend chỉ ẩn/hiện thao tác theo quyền; backend là nơi quyết định truy cập cuối cùng.
- Thao tác bảo mật, cấu hình, override hoặc chuyển trạng thái quan trọng phải ghi Audit Log.
- Không ghi password, OTP, token, API key hoặc secret dạng rõ vào log.
