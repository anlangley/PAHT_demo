| Thuộc tính | Nội dung |
|---|---|
| Module | `business-document/models/officer-portal/tra-cuu-ho-so` |
| Menu | Officer Portal / Nghiệp vụ / Tra cứu hồ sơ |
| Mô tả | Tra cứu hồ sơ theo mã, trạng thái, lĩnh vực và đơn vị trong phạm vi quyền. |
| Quyền | `REPORT_VIEW` |

# Tổng quan màn Tra cứu hồ sơ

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
| OFF-SEARCH-BR-01 | Kết quả bắt buộc áp dụng permission scope. |
| OFF-SEARCH-BR-02 | Xuất dữ liệu nghiệp vụ phải ghi Audit Log khi áp dụng. |

# D. Phân quyền / audit

- Frontend chỉ ẩn/hiện thao tác theo quyền; backend là nơi quyết định truy cập cuối cùng.
- Thao tác bảo mật, cấu hình, override hoặc chuyển trạng thái quan trọng phải ghi Audit Log.
- Không ghi password, OTP, token, API key hoặc secret dạng rõ vào log.
