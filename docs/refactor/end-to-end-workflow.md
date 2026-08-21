# End-to-end workflow

Tên hệ thống: Hệ thống hỗ trợ tiếp nhận, phân loại và định tuyến phản ánh của người dân

## 1. Citizen

- Người dân truy cập Citizen Portal với header thống nhất: Trang chủ, Tin tức, Phản ánh, Bản đồ, Hướng dẫn, Gửi phản ánh, Thông báo, Tài khoản.
- Người dân chỉ thấy dữ liệu công khai: mã phản ánh, tiêu đề, danh mục, vị trí công khai, public status, public timeline và kết quả xử lý.
- Citizen không thấy AI confidence, routing rule, SLA nội bộ, department scoring hoặc audit log.

## 2. Report

- Người dân mở `citizen.submitReport`.
- Wizard gồm 5 bước: chọn danh mục, mô tả vấn đề + ảnh/video, chọn vị trí, xác nhận, gửi thành công.
- Input hợp lệ gồm `category`, `title`, `description`, `attachments`, `location`.
- Sau khi gửi, hệ thống tạo Report, sinh mã `PAH-2026-001234`, đặt state `SUBMITTED`.

## 3. Officer Reception

- Hồ sơ `SUBMITTED` xuất hiện trong queue cán bộ.
- Action hợp lệ: Tiếp nhận, Yêu cầu bổ sung, Không thuộc phạm vi.
- Khi tiếp nhận hợp lệ, state chuyển `SUBMITTED` → `RECEIVED`.
- Nếu thiếu thông tin, cán bộ tạo supplement request và public status chuyển thành `Cần bổ sung`.

## 4. AI

- AI chạy sau tiếp nhận sơ bộ, không nằm trong Citizen Portal.
- AI output gồm `textPrediction`, `imagePrediction`, `fusionPrediction`, `confidence`, `suggestedCategory`, `suggestedDepartment`, `suggestedPriority`.
- Khi AI hoàn tất, state chuyển `RECEIVED` → `AI_ANALYZED` → `PENDING_VERIFICATION`.

## 5. Human Verification

- Officer mở Case Workspace tab `AI`.
- Officer xem gợi ý AI, xác nhận hoặc điều chỉnh phân loại.
- Nếu override, cán bộ phải nhập lý do; thao tác ghi timeline nội bộ và audit.
- State chuyển `PENDING_VERIFICATION` → `VERIFIED`.

## 6. Routing

- Routing engine dùng chung domain model.
- Điều kiện tối thiểu: `category`, `location`, `organization coverage`, `rule priority`, `AI confidence`.
- Rule chuẩn: `IF category = X AND district = Y THEN organization = Z`.
- Nếu không khớp rule, hồ sơ vào manual routing queue.
- Nếu confidence thấp hơn threshold, hồ sơ bắt buộc manual review.
- State chuyển `VERIFIED` → `ROUTED`.

## 7. Assignment

- `AGENCY_MANAGER` hoặc `SUPERVISOR` được quyền phân công trong phạm vi dữ liệu.
- Assignment gắn `organization`, `officer`, `assignedBy`, `assignedAt`.
- State chuyển `ROUTED` → `ASSIGNED`.

## 8. Processing

- Officer được giao nhận xử lý và chuyển `ASSIGNED` → `IN_PROGRESS`.
- Case Workspace tab `Xử lý` dùng để cập nhật tiến độ, ghi chú, tài liệu, dự thảo kết quả.
- Action hợp lệ trong `ASSIGNED/IN_PROGRESS`: Cập nhật tiến độ, Yêu cầu bổ sung, Phối hợp, Chuyển xử lý, Hoàn thành.

## 9. Supplement / Transfer

- Nếu cần bổ sung, officer tạo `SupplementRequest`, state chuyển `IN_PROGRESS` → `WAITING_FOR_CITIZEN`.
- Khi người dân bổ sung hợp lệ, state chuyển `WAITING_FOR_CITIZEN` → `IN_PROGRESS`.
- Nếu cần chuyển/phối hợp, officer tạo `TransferRequest`, state chuyển `IN_PROGRESS` → `TRANSFER_PENDING`.
- Khi chuyển được phê duyệt, state quay về `ROUTED` để định tuyến/phân công lại.

## 10. Resolution

- Officer nhập kết quả xử lý và bằng chứng.
- Khi đủ điều kiện công khai, state chuyển `IN_PROGRESS` → `RESOLVED`.
- Public status người dân thấy là `Đã xử lý`.

## 11. Citizen update

- Public timeline chỉ lấy event `visibility = PUBLIC`.
- Public update được ghi vào `PublicUpdate` và notification gửi tới người dân.
- Người dân xem kết quả tại `citizen.reportDetail` hoặc `citizen.myReports`.

## 12. Close

- Người có quyền xác nhận kết quả đóng hồ sơ.
- State chuyển `RESOLVED` → `CLOSED`.
- Public status cuối cùng là `Hoàn thành`.

## State machine cuối cùng

```text
DRAFT
SUBMITTED
RECEIVED
AI_ANALYZED
PENDING_VERIFICATION
VERIFIED
ROUTED
ASSIGNED
IN_PROGRESS
WAITING_FOR_CITIZEN
TRANSFER_PENDING
RESOLVED
CLOSED
REJECTED
CANCELLED
```

## Public status mapping

- `SUBMITTED` → Đã gửi
- `RECEIVED`, `AI_ANALYZED`, `PENDING_VERIFICATION` → Đã tiếp nhận
- `VERIFIED`, `ROUTED`, `ASSIGNED` → Đã chuyển xử lý
- `IN_PROGRESS`, `TRANSFER_PENDING` → Đang xử lý
- `WAITING_FOR_CITIZEN` → Cần bổ sung
- `RESOLVED` → Đã xử lý
- `CLOSED` → Hoàn thành
- `REJECTED` → Không tiếp nhận
- `CANCELLED` → Đã hủy
