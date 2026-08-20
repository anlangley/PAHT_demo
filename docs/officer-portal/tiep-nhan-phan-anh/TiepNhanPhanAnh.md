| Thuộc tính | Nội dung |
|---|---|
| Module | `business-document/models/officer-portal/tiep-nhan-phan-anh` |
| Menu | Officer Portal / Nghiệp vụ / Tiếp nhận phản ánh |
| Mô tả | Danh sách phản ánh mới/chờ xác minh. |
| Quyền | `REPORT_VIEW`, `REPORT_VERIFY` |

# Tổng quan màn Tiếp nhận phản ánh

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
| INTAKE-BR-01 | Chỉ hồ sơ thuộc queue/scope quyền mới hiển thị. |
| INTAKE-BR-02 | Confidence thấp hơn ngưỡng được cảnh báo. |

# D. Phân quyền / audit

- Frontend chỉ ẩn/hiện thao tác theo quyền; backend là nơi quyết định truy cập cuối cùng.
- Thao tác bảo mật, cấu hình, override hoặc chuyển trạng thái quan trọng phải ghi Audit Log.
- Không ghi password, OTP, token, API key hoặc secret dạng rõ vào log.
