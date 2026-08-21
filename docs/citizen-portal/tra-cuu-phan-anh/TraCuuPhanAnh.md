# Tra cứu phản ánh

## 1. Mục tiêu

Feature này là compatibility layer. Nghiệp vụ chính đã chuyển sang `citizen.communityReports`; không xuất hiện trong menu chính.

## 2. Actor & Permission

- Actor: Citizen
- Permission: Người dân chỉ xem dữ liệu công khai hoặc dữ liệu của chính mình; không xem AI, routing, SLA nội bộ hoặc audit.
- Route registry: `/citizen/reports/lookup`
- Prototype: `modules/citizen-portal/tra-cuu-phan-anh/index.html`

## 3. Preconditions

- Feature tồn tại trong `config/feature-registry.json`.
- Menu chỉ hiển thị khi `menu = true` và feature không deprecated.
- State phản ánh chỉ dùng từ `modules/shared/report-states.js`.
- Dữ liệu mock đọc từ `modules/shared/report-domain.js`.

## 4. Data displayed / captured

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
|---|---|---|---|---|---|
| Report code | Text |  | Mã phản ánh công khai | [Projection: REPORT.CODE] | 30 |
| Public status | Text |  | Trạng thái đã map từ state nội bộ bằng getPublicReportStatus | — | 50 |
| Public update | Text |  | Thông tin được phép công khai cho người dân | [Projection: PUBLIC_UPDATE.MESSAGE] | 1000 |

## 5. User actions

- Người dùng mở chức năng từ menu hoặc route registry.
- Hệ thống kiểm tra quyền theo role, organization, data scope và state nếu có.
- Hệ thống hiển thị dữ liệu đúng phạm vi và trạng thái rỗng/loading.
- Người dùng thao tác qua modal, drawer, full page hoặc confirm dialog theo interaction standard.

## 6. State transition

| From | Action | To | Actor | Điều kiện |
|---|---|---|---|---|
| SUBMITTED | Hiển thị cho người dân | Đã gửi | Citizen | Chỉ public status, không lộ workflow nội bộ |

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
