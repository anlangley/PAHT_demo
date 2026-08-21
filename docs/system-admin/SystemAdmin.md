# System Administration

## 1. Mục tiêu

Đặc tả module quản trị hệ thống theo cùng form chuẩn cho toàn bộ repository: quản trị phản ánh, danh mục, đơn vị, routing, SLA, RBAC, AI, thông báo, báo cáo, audit và cấu hình hệ thống.

## 2. Actor & Permission

- Actor chính: SYSTEM_ADMIN.
- Có thể ủy quyền một số chức năng đọc/báo cáo cho SUPERVISOR theo permission.
- Route landing prototype: `modules/system-admin/index.html`.
- Menu chính gồm Dashboard, Quản lý phản ánh, Danh mục phản ánh, Cơ quan/Đơn vị, Quy tắc định tuyến, SLA & Escalation, Người dùng & Phân quyền, AI Management, Thông báo, Báo cáo & Thống kê, Nhật ký hệ thống, Cấu hình hệ thống.

## 3. Preconditions

- Feature thuộc module phải tồn tại trong `config/feature-registry.json`.
- Menu render từ `modules/shared/menu-config.js` hoặc native admin console assets nhưng không xuất hiện feature deprecated trong navigation.
- State phản ánh dùng `modules/shared/report-states.js`.
- Role/permission dùng `modules/shared/roles-permissions.js`.
- Mock data đọc từ `modules/shared/report-domain.js`.

## 4. Data displayed / captured

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
|---|---|---|---|---|---|
| Code | TextInput | x | Mã cấu hình hoặc mã bản ghi | [CẦN BỔ SUNG DB: bảng cấu hình theo module] | 50 |
| Name | TextInput | x | Tên hiển thị nghiệp vụ | [CẦN BỔ SUNG DB: bảng cấu hình theo module] | 200 |
| Status | Select | x | Trạng thái cấu hình/master data | [CẦN BỔ SUNG DB: bảng cấu hình theo module] | 30 |
| Permission | MultiSelect |  | Quyền gắn với role hoặc người dùng | PERMISSION.CODE | 100 |
| Audit summary | Text |  | Thông tin audit read-only | [Projection: AUDIT_EVENT] | — |
| Routing rule | TextArea |  | Điều kiện category/location/coverage/priority/confidence | ROUTING_RULE.CONDITION | 2000 |
| SLA config | TextArea |  | acceptanceSla, processingSla, warningBeforeDeadline, escalationSteps | SLA_CONFIG.RULE_JSON | 4000 |

## 5. User actions

- Mở admin console từ `modules/index.html`.
- Quản lý phản ánh toàn hệ thống theo scope.
- Cấu hình category, organization, routing rule, SLA và escalation.
- Quản lý user, role, permission và data scope.
- Quản trị AI Management: predictions, corrections, model, threshold, training history.
- Xem báo cáo, audit log và cấu hình hệ thống.

## 6. State transition

| From | Action | To | Actor | Điều kiện |
|---|---|---|---|---|
| Any | Cấu hình nghiệp vụ | Any | SYSTEM_ADMIN | Thay đổi cấu hình phải ghi audit |
| VERIFIED | Định tuyến bằng rule | ROUTED | SYSTEM_ADMIN/System | Rule match category + location + coverage + priority + confidence |
| Any | Confidence thấp | PENDING_VERIFICATION | SYSTEM_ADMIN/System | Dưới threshold cấu hình |
| Any | Disable user/config | Any | SYSTEM_ADMIN | Có xác nhận và ghi AuditEvent |

## 7. Validation / error cases

- Không tạo state đồng nghĩa ngoài state machine chuẩn.
- Không hiển thị navigation legacy/deprecated nếu đã có module thay thế.
- Không cho thay đổi RBAC/routing/SLA/AI config nếu thiếu quyền admin.
- Mọi thay đổi cấu hình phải có AuditEvent.
- Không dùng link `#`, `alert()` hoặc action giả.

## 8. Acceptance criteria

- Admin navigation không trùng chức năng.
- AI Monitoring và AI Config gom về AI Management.
- Routing/SLA/RBAC dùng shared domain model.
- Module docs cùng form với Citizen và Officer.
