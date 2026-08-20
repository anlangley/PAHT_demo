| Thuộc tính | Nội dung |
|---|---|
| Module | `business-document/models/officer-portal/phan-cong-xu-ly` |
| Menu | Officer Portal / Phản ánh / Phân công |
| Mô tả | Phân công hồ sơ cho cán bộ xử lý. |
| Quyền | `REPORT_ASSIGN` |

# Tổng quan màn Phân công xử lý

A. Thành phần dữ liệu/UI  
B. Button và validation  
C. Quy tắc nghiệp vụ  
D. Phân quyền / audit  

# A. Thành phần dữ liệu/UI

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
|---|---|---|---|---|---|
| Cán bộ xử lý | Select | x | Cán bộ ACTIVE trong scope | REPORT_ASSIGNMENT.OFFICER_ID | 19 |
| Hạn xử lý | Date | x | Theo SLA | REPORT_ASSIGNMENT.DUE_AT |  |

# B. Button và validation

- Button chính phải kiểm tra dữ liệu bắt buộc trước khi thực hiện.
- Thông báo lỗi hiển thị rõ tại trường hoặc toast; không làm mất dữ liệu đã nhập.
- Backend phải kiểm tra lại validation và permission.

# C. Quy tắc nghiệp vụ

| Mã | Quy tắc |
|---|---|
| ASSIGN-BR-01 | Chỉ người có REPORT_ASSIGN được phân công. |
| ASSIGN-BR-02 | Cán bộ được chọn phải ACTIVE và thuộc scope. |
| ASSIGN-BR-03 | Phân công tạo notification và Audit Log. |

# D. Phân quyền / audit

- Frontend chỉ ẩn/hiện thao tác theo quyền; backend là nơi quyết định truy cập cuối cùng.
- Thao tác bảo mật, cấu hình, override hoặc chuyển trạng thái quan trọng phải ghi Audit Log.
- Không ghi password, OTP, token, API key hoặc secret dạng rõ vào log.
