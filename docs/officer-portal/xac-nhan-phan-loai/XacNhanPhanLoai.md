# Xác nhận phân loại AI

## 1. Mục tiêu

Feature này là compatibility layer. Nghiệp vụ chính đã chuyển sang `officer.caseWorkspace`; không xuất hiện trong menu chính.

## 2. Actor & Permission

- Actor: OFFICER, AGENCY_MANAGER hoặc SUPERVISOR theo permission
- Permission: Permission dựa trên Role + Organization + Data scope + Report state; cán bộ thường chỉ thao tác hồ sơ được giao.
- Route registry: `/officer/ai-review`
- Prototype: `modules/officer-portal/xac-nhan-phan-loai/index.html`

## 3. Preconditions

- Feature tồn tại trong `config/feature-registry.json`.
- Menu chỉ hiển thị khi `menu = true` và feature không deprecated.
- State phản ánh chỉ dùng từ `modules/shared/report-states.js`.
- Dữ liệu mock đọc từ `modules/shared/report-domain.js`.

## 4. Data displayed / captured

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
|---|---|---|---|---|---|
| Report code | Text |  | Mã hồ sơ thống nhất | [Projection: REPORT.CODE] | 30 |
| Internal state | Select | x | State nội bộ dùng từ report-states.js | REPORT.STATE | 30 |
| AI inference | Text |  | Gợi ý AI nội bộ nếu được cấp quyền | [Projection: AI_INFERENCE.FUSION_PREDICTION] | 100 |
| Assignment | Select |  | Cán bộ/đơn vị xử lý theo scope | ASSIGNMENT.OFFICER_ID | 50 |

## 5. User actions

- Người dùng mở chức năng từ menu hoặc route registry.
- Hệ thống kiểm tra quyền theo role, organization, data scope và state nếu có.
- Hệ thống hiển thị dữ liệu đúng phạm vi và trạng thái rỗng/loading.
- Người dùng thao tác qua modal, drawer, full page hoặc confirm dialog theo interaction standard.

## 6. State transition

| From | Action | To | Actor | Điều kiện |
|---|---|---|---|---|
| SUBMITTED | Tiếp nhận | RECEIVED | OFFICER | Hồ sơ đủ thông tin tối thiểu |
| RECEIVED | AI phân tích nội bộ | AI_ANALYZED | System | Có text/image/fusion prediction |
| AI_ANALYZED | Chuyển xác nhận | PENDING_VERIFICATION | System | AI output sẵn sàng |
| PENDING_VERIFICATION | Xác nhận phân loại | VERIFIED | OFFICER | Có nhãn cuối cùng và lý do override nếu có |
| VERIFIED | Định tuyến | ROUTED | AGENCY_MANAGER/System | Rule hợp lệ hoặc manual routing |
| ROUTED | Phân công | ASSIGNED | AGENCY_MANAGER | Có officer và SLA hợp lệ |
| ASSIGNED | Nhận xử lý | IN_PROGRESS | OFFICER | Cán bộ trong phạm vi được giao |
| IN_PROGRESS | Hoàn thành | RESOLVED | OFFICER | Có kết quả xử lý công khai |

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
