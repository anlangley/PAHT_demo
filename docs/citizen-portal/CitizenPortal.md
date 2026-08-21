# Citizen Portal

## 1. Mục tiêu

Đặc tả module cổng người dân theo cùng form spec đang dùng cho `system-admin`: mô tả phạm vi, actor, dữ liệu, interaction và tiêu chí nghiệm thu ở cấp module.

Module phục vụ người dân gửi phản ánh, xem tin tức đô thị, theo dõi phản ánh cộng đồng, xem bản đồ, nhận thông báo và quản lý tài khoản cá nhân.

## 2. Actor & Permission

- Actor chính: Citizen.
- Permission: chỉ xem dữ liệu công khai hoặc dữ liệu của chính mình.
- Không được xem AI confidence, routing rule, SLA nội bộ, department scoring hoặc audit log.
- Route landing prototype: `modules/citizen-portal/index.html`.
- Menu chính: Trang chủ, Tin tức, Phản ánh, Bản đồ, Hướng dẫn, Gửi phản ánh, Thông báo, Tài khoản.

## 3. Preconditions

- Feature thuộc module phải tồn tại trong `config/feature-registry.json`.
- Menu render từ `modules/shared/menu-config.js` qua `modules/shared/menu.js`.
- Report state dùng `modules/shared/report-states.js`.
- Trạng thái hiển thị cho người dân dùng `getPublicReportStatus(state)`.
- Mock data đọc từ `modules/shared/report-domain.js`.

## 4. Data displayed / captured

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
|---|---|---|---|---|---|
| Report code | Text |  | Mã phản ánh công khai dạng `PAH-2026-001234` | [Projection: REPORT.CODE] | 30 |
| Public status | Text |  | Trạng thái công khai đã map từ internal state | — | 50 |
| Category | Select | x | Danh mục người dân chọn khi gửi phản ánh | REPORT.CATEGORY_ID | 50 |
| Title | TextInput | x | Tiêu đề ngắn của phản ánh | REPORT.TITLE | 200 |
| Description | TextArea | x | Nội dung phản ánh do người dân nhập | REPORT.DESCRIPTION | 2000 |
| Attachments | FileUpload |  | Ảnh/video bằng chứng | DOCUMENT_LINK(OBJECT_TYPE='REPORT', LINK_ROLE='ATTACHMENT') | — |
| Location | TextInput | x | Địa chỉ hoặc tọa độ phản ánh | REPORT.LOCATION_TEXT | 500 |
| Notification | Text |  | Thông báo gửi cho người dân | [Projection: NOTIFICATION.TITLE] | 300 |

## 5. User actions

- Mở landing cổng người dân từ `modules/index.html`.
- Điều hướng vào Trang chủ, Tin tức, Phản ánh cộng đồng, Bản đồ, Hướng dẫn, Gửi phản ánh, Thông báo hoặc Tài khoản.
- Gửi phản ánh qua wizard 5 bước; hệ thống sinh mã PAH và tạo state `SUBMITTED`.
- Lưu nháp; hệ thống tạo report state `DRAFT`.
- Tìm kiếm, lọc, sort, phân trang danh sách phản ánh công khai.
- Click row/card/marker để mở Right Drawer chi tiết công khai.

## 6. State transition

| From | Action | To | Actor | Điều kiện |
|---|---|---|---|---|
| — | Lưu nháp | DRAFT | Citizen | Có dữ liệu nhập bước đầu |
| — | Gửi phản ánh | SUBMITTED | Citizen | Có category, title, description, location |
| SUBMITTED | Hiển thị công khai | Đã gửi | System | Dùng public status mapper |
| WAITING_FOR_CITIZEN | Bổ sung thông tin | IN_PROGRESS | Citizen / Officer | Nội dung bổ sung hợp lệ và cán bộ tiếp tục xử lý |
| RESOLVED | Xem kết quả | Đã xử lý | Citizen | Chỉ thấy kết quả công khai |
| CLOSED | Xem hồ sơ hoàn thành | Hoàn thành | Citizen | Hồ sơ đã đóng |

## 7. Validation / error cases

- Không cho submit nếu thiếu category, title, description hoặc location.
- Không hiển thị internal state kỹ thuật trên public portal.
- Không để link `#`, `alert()` hoặc button không có behavior.
- Không cho Citizen chọn cơ quan xử lý, cán bộ, SLA, routing hoặc AI category.

## 8. Acceptance criteria

- Landing module dùng cùng red theme assets với `system-admin`.
- Menu, route, prototype và spec đồng bộ với feature registry.
- Gửi phản ánh mutate shared mock domain store.
- Public status mapping đúng và không lộ dữ liệu nội bộ.
