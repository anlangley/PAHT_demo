# AI Management

## 1. Mục tiêu

Đặc tả nghiệp vụ cho `admin.aiManagement` trong workflow end-to-end tiếp nhận, phân loại, định tuyến và xử lý phản ánh.

## 2. Actor & Permission

- Actor: SYSTEM_ADMIN hoặc vai trò được cấp quyền quản trị tương ứng
- Permission: SYSTEM_ADMIN hoặc quyền quản trị được ủy quyền theo module.
- Route registry: `/admin/ai-management`
- Prototype: `modules/system-admin/ai-management/index.html`

## 3. Preconditions

- Feature tồn tại trong `config/feature-registry.json`.
- Menu chỉ hiển thị khi `menu = true` và feature không deprecated.
- State phản ánh chỉ dùng từ `modules/shared/report-states.js`.
- Dữ liệu mock đọc từ `modules/shared/report-domain.js`.

## 4. Data displayed / captured

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
|---|---|---|---|---|---|
| Code | TextInput | x | Mã cấu hình hoặc mã bản ghi | [CẦN BỔ SUNG DB: bảng cấu hình theo module] | 50 |
| Name | TextInput | x | Tên hiển thị nghiệp vụ | [CẦN BỔ SUNG DB: bảng cấu hình theo module] | 200 |
| Status | Select | x | Trạng thái cấu hình, không phải report state nếu là master data | [CẦN BỔ SUNG DB: bảng cấu hình theo module] | 30 |
| Audit summary | Text |  | Thông tin audit read-only | [Projection: AUDIT_EVENT] | — |

## 5. User actions

- Quản trị viên xem tổng quan accuracy, F1-score, routing accuracy.
- Quản trị viên kiểm tra prediction và officer override.
- Quản trị viên cấu hình confidence threshold, model version, fallback rule.
- Hệ thống ghi audit khi thay đổi cấu hình AI.

## 6. State transition

| From | Action | To | Actor | Điều kiện |
|---|---|---|---|---|
| Any | Cấu hình nghiệp vụ | Any | SYSTEM_ADMIN | Thay đổi cấu hình phải ghi audit và không tự ý sửa nội dung phản ánh |

## 7. Validation / error cases

- Không được tạo state đồng nghĩa ngoài: DRAFT, SUBMITTED, RECEIVED, AI_ANALYZED, PENDING_VERIFICATION, VERIFIED, ROUTED, ASSIGNED, IN_PROGRESS, WAITING_FOR_CITIZEN, TRANSFER_PENDING, RESOLVED, CLOSED, REJECTED, CANCELLED.
- Citizen không được thấy AI confidence, routing rule, SLA nội bộ, department scoring hoặc audit log.
- Officer/Admin table phải có search, filter, sort, pagination, column visibility, row selection, bulk action, empty/loading state.
- Thao tác đổi trạng thái, phân công, chuyển đơn vị, yêu cầu bổ sung, export hoặc khóa phải dùng modal/drawer/confirm/toast; không dùng browser alert API.

## 8. Acceptance criteria

- Spec, route, prototype và menu đồng bộ với feature registry.
- UI dùng shared branding, state, role/permission và domain store.
- Timeline nghiệp vụ tách khỏi audit security/compliance.
- Feature deprecated không xuất hiện trong menu và có replacement rõ ràng.
