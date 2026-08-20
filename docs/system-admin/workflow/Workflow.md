| Thuộc tính | Nội dung |
|---|---|
| Module | `business-document/models/system-admin/workflow` |
| Menu | System Administration / Workflow |
| Mô tả | Quản lý trạng thái và transition cho quy trình nghiệp vụ. |
| Quyền | `WORKFLOW_VIEW`, `WORKFLOW_MANAGE` |

# Tổng quan màn Cấu hình Workflow

A. Thành phần dữ liệu/UI  
B. Button và validation  
C. Quy tắc nghiệp vụ  
D. Phân quyền / audit  

# A. Thành phần dữ liệu/UI

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
|---|---|---|---|---|---|
| State | Grid | x | Trạng thái nội bộ | WORKFLOW_STATE.CODE | 50 |
| Transition | Grid | x | From → To + Permission | WORKFLOW_TRANSITION |  |
| Citizen label | TextInput |  | Nhãn công khai | WORKFLOW_STATE.PUBLIC_LABEL | 200 |

# B. Button và validation

- Button chính phải kiểm tra dữ liệu bắt buộc trước khi thực hiện.
- Thông báo lỗi hiển thị rõ tại trường hoặc toast; không làm mất dữ liệu đã nhập.
- Backend phải kiểm tra lại validation và permission.

# C. Quy tắc nghiệp vụ

| Mã | Quy tắc |
|---|---|
| WF-BR-01 | Mọi transition phải tồn tại trong cấu hình workflow. |
| WF-BR-02 | Transition có thể yêu cầu permission. |
| WF-BR-03 | Status nội bộ có thể mapping Citizen label khác. |
| WF-BR-04 | Workflow đã phát sinh dữ liệu cần versioning khi thay đổi lớn. |

# D. Phân quyền / audit

- Frontend chỉ ẩn/hiện thao tác theo quyền; backend là nơi quyết định truy cập cuối cùng.
- Thao tác bảo mật, cấu hình, override hoặc chuyển trạng thái quan trọng phải ghi Audit Log.
- Không ghi password, OTP, token, API key hoặc secret dạng rõ vào log.
