| Thuộc tính | Nội dung |
|---|---|
| Module | `business-document/models/system-admin/routing-rule` |
| Menu | System Administration / Routing Rule |
| Mô tả | Cấu hình Category + Issue Type + Location → Organization Unit. |
| Quyền | `ROUTING_VIEW`, `ROUTING_MANAGE` |

# Tổng quan màn Routing Rule

A. Thành phần dữ liệu/UI  
B. Button và validation  
C. Quy tắc nghiệp vụ  
D. Phân quyền / audit  

# A. Thành phần dữ liệu/UI

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
|---|---|---|---|---|---|
| Dữ liệu danh sách | DataTable |  | Theo phạm vi chức năng | MASTER/CONFIG |  |
| Tìm kiếm | TextInput |  | Lọc dữ liệu |  |  |

# B. Button và validation

- Button chính phải kiểm tra dữ liệu bắt buộc trước khi thực hiện.
- Thông báo lỗi hiển thị rõ tại trường hoặc toast; không làm mất dữ liệu đã nhập.
- Backend phải kiểm tra lại validation và permission.

# C. Quy tắc nghiệp vụ

| Mã | Quy tắc |
|---|---|
| ROUTING-ADM-BR-01 | Routing chạy từ cấu hình, không hard-code. |
| ROUTING-ADM-BR-02 | Nhiều rule match: ưu tiên Priority rồi độ cụ thể. |
| ROUTING-ADM-BR-03 | Target unit phải ACTIVE. |
| ROUTING-ADM-BR-04 | Thay đổi rule ghi Audit Log. |

# D. Phân quyền / audit

- Frontend chỉ ẩn/hiện thao tác theo quyền; backend là nơi quyết định truy cập cuối cùng.
- Thao tác bảo mật, cấu hình, override hoặc chuyển trạng thái quan trọng phải ghi Audit Log.
- Không ghi password, OTP, token, API key hoặc secret dạng rõ vào log.
