| Thuộc tính | Nội dung |
|---|---|
| Module | `business-document/models/officer-portal/xu-ly-phan-anh` |
| Menu | Officer Portal / Phản ánh / Xử lý |
| Mô tả | Cập nhật trạng thái và kết quả xử lý. |
| Quyền | `REPORT_PROCESS` |

# Tổng quan màn Xử lý phản ánh

A. Thành phần dữ liệu/UI  
B. Button và validation  
C. Quy tắc nghiệp vụ  
D. Phân quyền / audit  

# A. Thành phần dữ liệu/UI

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
|---|---|---|---|---|---|
| Trạng thái | Select | x | Theo Workflow | CITIZEN_REPORT.STATUS | 30 |
| Ghi chú nội bộ | Textarea |  | Không hiện Citizen Portal | REPORT_PROCESS.INTERNAL_NOTE | 2000 |
| Kết quả công khai | Textarea |  | Hiện cho người dân | CITIZEN_REPORT.PUBLIC_RESULT | 2000 |

# B. Button và validation

- Button chính phải kiểm tra dữ liệu bắt buộc trước khi thực hiện.
- Thông báo lỗi hiển thị rõ tại trường hoặc toast; không làm mất dữ liệu đã nhập.
- Backend phải kiểm tra lại validation và permission.

# C. Quy tắc nghiệp vụ

| Mã | Quy tắc |
|---|---|
| PROCESS-BR-01 | Chỉ cán bộ được phân công hoặc có quyền điều phối được cập nhật. |
| PROCESS-BR-02 | Transition phải hợp lệ theo Workflow. |
| PROCESS-BR-03 | Tách ghi chú nội bộ và kết quả công khai. |
| PROCESS-BR-04 | Mọi cập nhật tạo status history và Audit Log. |

# D. Phân quyền / audit

- Frontend chỉ ẩn/hiện thao tác theo quyền; backend là nơi quyết định truy cập cuối cùng.
- Thao tác bảo mật, cấu hình, override hoặc chuyển trạng thái quan trọng phải ghi Audit Log.
- Không ghi password, OTP, token, API key hoặc secret dạng rõ vào log.
