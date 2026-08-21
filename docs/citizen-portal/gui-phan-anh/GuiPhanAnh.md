# Gửi phản ánh

## 1. Mục tiêu

Đặc tả nghiệp vụ cho `citizen.submitReport` trong workflow end-to-end tiếp nhận, phân loại, định tuyến và xử lý phản ánh.

## 2. Actor & Permission

- Actor: Citizen
- Permission: Người dân chỉ xem dữ liệu công khai hoặc dữ liệu của chính mình; không xem AI, routing, SLA nội bộ hoặc audit.
- Route registry: `/citizen/reports/new`
- Prototype: `modules/citizen-portal/gui-phan-anh/index.html`

## 3. Preconditions

- Feature tồn tại trong `config/feature-registry.json`.
- Menu chỉ hiển thị khi `menu = true` và feature không deprecated.
- State phản ánh chỉ dùng từ `modules/shared/report-states.js`.
- Dữ liệu mock đọc từ `modules/shared/report-domain.js`.

## 4. Data displayed / captured

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
|---|---|---|---|---|---|
| Category | Select | x | Danh mục phản ánh do người dân chọn | REPORT.CATEGORY_ID | 50 |
| Title | TextInput | x | Tiêu đề ngắn của phản ánh | REPORT.TITLE | 200 |
| Description | TextArea | x | Mô tả vấn đề tại hiện trường | REPORT.DESCRIPTION | 2000 |
| Attachments | FileUpload |  | Ảnh/video bằng chứng | DOCUMENT_LINK(OBJECT_TYPE='REPORT', LINK_ROLE='ATTACHMENT') | — |
| Location | TextInput | x | Địa chỉ hoặc tọa độ phản ánh | REPORT.LOCATION_TEXT | 500 |

## 5. User actions

- Người dân chọn danh mục.
- Người dân nhập tiêu đề, mô tả và đính kèm ảnh/video.
- Người dân chọn vị trí.
- Hệ thống cho xác nhận dữ liệu.
- Người dân gửi; hệ thống tạo Report, sinh mã PAH-2026-001234 và đặt state = SUBMITTED.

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
