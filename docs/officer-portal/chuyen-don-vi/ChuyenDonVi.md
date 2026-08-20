| Thuộc tính | Nội dung |
|---|---|
| Module | `business-document/models/officer-portal/chuyen-don-vi` |
| Menu | Officer Portal / Phản ánh / Chuyển đơn vị |
| Mô tả | Xác nhận kết quả Routing Engine hoặc override có lý do. |
| Quyền | `REPORT_ROUTE` |

# Tổng quan màn Chuyển đơn vị xử lý

A. Thành phần dữ liệu/UI  
B. Button và validation  
C. Quy tắc nghiệp vụ  
D. Phân quyền / audit  

# A. Thành phần dữ liệu/UI

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
|---|---|---|---|---|---|
| Đơn vị đề xuất | OrgSelect | x | Kết quả Routing Engine | REPORT_ROUTING.ORG_UNIT_ID | 19 |
| Lý do override | Textarea |  | Bắt buộc khi chọn khác | REPORT_ROUTING.OVERRIDE_REASON | 1000 |

# B. Button và validation

- Button chính phải kiểm tra dữ liệu bắt buộc trước khi thực hiện.
- Thông báo lỗi hiển thị rõ tại trường hoặc toast; không làm mất dữ liệu đã nhập.
- Backend phải kiểm tra lại validation và permission.

# C. Quy tắc nghiệp vụ

| Mã | Quy tắc |
|---|---|
| ROUTE-BR-01 | AI không quyết định trực tiếp đơn vị xử lý. |
| ROUTE-BR-02 | Routing dùng cấu hình, không hard-code. |
| ROUTE-BR-03 | Override bắt buộc lý do và Audit Log. |

# D. Phân quyền / audit

- Frontend chỉ ẩn/hiện thao tác theo quyền; backend là nơi quyết định truy cập cuối cùng.
- Thao tác bảo mật, cấu hình, override hoặc chuyển trạng thái quan trọng phải ghi Audit Log.
- Không ghi password, OTP, token, API key hoặc secret dạng rõ vào log.
