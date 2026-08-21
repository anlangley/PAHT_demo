# Officer Portal

## 1. Mục tiêu

Đặc tả module cổng cán bộ theo cùng form spec đang dùng cho `system-admin`: mô tả workspace xử lý phản ánh, action theo permission/state và các màn hình nghiệp vụ liên quan.

Module phục vụ tiếp nhận, xác nhận AI, phân công, phối hợp/chuyển xử lý, yêu cầu bổ sung, cập nhật tiến độ, hoàn thành và đóng hồ sơ.

## 2. Actor & Permission

- Actor: OFFICER, AGENCY_MANAGER, SUPERVISOR.
- Permission dựa trên Role + Organization + Data scope + Report state.
- OFFICER chỉ xem/cập nhật hồ sơ được giao.
- AGENCY_MANAGER xem hồ sơ đơn vị, phân công, chuyển người xử lý và theo dõi SLA đơn vị.
- SUPERVISOR đọc toàn bộ phạm vi giám sát, xem báo cáo, không tự ý sửa nghiệp vụ nếu không có permission.
- Route landing prototype: `modules/officer-portal/index.html`.

## 3. Preconditions

- Feature thuộc module phải tồn tại trong `config/feature-registry.json`.
- Menu render từ `modules/shared/menu-config.js` qua `modules/shared/menu.js`.
- Report action lấy từ `modules/shared/report-actions.js`.
- Role/permission lấy từ `modules/shared/roles-permissions.js`.
- Mock data đọc từ `modules/shared/report-domain.js`.

## 4. Data displayed / captured

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
|---|---|---|---|---|---|
| Report code | Text |  | Mã hồ sơ thống nhất | [Projection: REPORT.CODE] | 30 |
| Internal state | Select | x | State nội bộ từ state machine duy nhất | REPORT.STATE | 30 |
| AI inference | Text |  | Kết quả AI nội bộ phục vụ decision support | [Projection: AI_INFERENCE.FUSION_PREDICTION] | 100 |
| Assignee | Select |  | Cán bộ được phân công | ASSIGNMENT.OFFICER_ID | 50 |
| Organization | Select |  | Đơn vị xử lý theo routing/assignment | REPORT.ORGANIZATION_ID | 50 |
| Action reason | TextArea |  | Lý do khi chuyển đơn vị, phối hợp, bổ sung, hoàn thành hoặc mở lại | AUDIT_EVENT.REASON | 1000 |
| Public result | TextArea |  | Kết quả xử lý được công khai cho người dân | REPORT.PUBLIC_RESULT | 2000 |

## 5. User actions

- Mở landing cổng cán bộ từ `modules/index.html`.
- Truy cập Tổng quan, Công việc của tôi, Phản ánh của đơn vị, Phân công xử lý, Phối hợp/Chuyển xử lý, Chờ người dân bổ sung, Đã hoàn thành, Báo cáo công việc và Thông báo.
- Mở Case Workspace để xử lý một hồ sơ trung tâm.
- Thao tác report action qua Modal, Right Drawer, Confirm Dialog hoặc Inline action.
- Search/filter/sort/pagination bảng hồ sơ và drill-down row vào chi tiết nội bộ.

## 6. State transition

| From | Action | To | Actor | Điều kiện |
|---|---|---|---|---|
| SUBMITTED | Tiếp nhận | RECEIVED | OFFICER | Hồ sơ đủ thông tin tối thiểu |
| AI_ANALYZED | Xác nhận AI | VERIFIED | OFFICER | Có AI inference và nhãn cuối cùng |
| PENDING_VERIFICATION | Điều chỉnh AI | VERIFIED | OFFICER | Có lý do override |
| VERIFIED | Phân công | ASSIGNED | AGENCY_MANAGER | Có cán bộ và đơn vị hợp lệ |
| ASSIGNED | Cập nhật tiến độ | IN_PROGRESS | OFFICER | Có nội dung cập nhật |
| IN_PROGRESS | Yêu cầu bổ sung | WAITING_FOR_CITIZEN | OFFICER | Có nội dung cần bổ sung |
| IN_PROGRESS | Chuyển đơn vị | TRANSFER_PENDING | AGENCY_MANAGER | Có đơn vị đích và lý do |
| IN_PROGRESS | Hoàn thành | RESOLVED | OFFICER | Có kết quả xử lý công khai |
| RESOLVED | Đóng hồ sơ | CLOSED | AGENCY_MANAGER | Kết quả đã xác nhận |
| CLOSED | Mở lại | IN_PROGRESS | AGENCY_MANAGER | Có lý do mở lại |

## 7. Validation / error cases

- Không hiển thị action nếu `getAvailableActions(report,currentUser)` không cho phép.
- Action bắt buộc lý do phải validate trước khi mutate.
- Mỗi mutation phải ghi TimelineEvent và AuditEvent.
- Khi ảnh hưởng người dân/cán bộ phải ghi Notification.
- Không dùng link `#`, `alert()` hoặc action giả.

## 8. Acceptance criteria

- Landing module dùng cùng red theme assets với `system-admin`.
- Case Workspace hiển thị action theo state/permission.
- Các mutation cập nhật shared mock domain store và localStorage.
- Search/filter/sort/pagination và drill-down hoạt động thật.
