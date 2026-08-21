# Page-by-page UI design — Phản ánh hiện trường

Ngày: 2026-08-21

Phạm vi: 39 prototype trong `modules/citizen-portal`, `modules/officer-portal`, `modules/system-admin`.

Ràng buộc:
- Giữ nguyên màu và token hiện có của `modules`.
- Không đưa nội dung BCA hoặc `business-document-bca`.
- Mỗi trang có layout riêng theo nghiệp vụ, không dùng chung một template CRUD đơn điệu.
- Prototype vẫn standalone, menu dùng `modules/shared/menu-config.js` và `modules/shared/menu.js`.
- UI thể hiện đủ hành động chính, validate mock, trạng thái rỗng, audit/trace khi nghiệp vụ cần.

## Citizen Portal

| Trang | Thiết kế UI/UX | Chức năng giao diện |
| --- | --- | --- |
| `trang-chu` | Landing dịch vụ công, hero, CTA, hướng dẫn 4 bước, thống kê công khai | Điều hướng gửi phản ánh, tra cứu, xem trạng thái hệ thống |
| `auth/dang-nhap` | Card đăng nhập tập trung, panel an toàn tài khoản | Validate email/số điện thoại, đăng nhập mock, lỗi mock |
| `auth/dang-ky` | Wizard 2 bước thông tin liên hệ và OTP | Validate thông tin, đồng ý điều khoản, xác thực OTP mock |
| `auth/quen-mat-khau` | Flow khôi phục contact → OTP → mật khẩu mới | Validate OTP, đổi mật khẩu mock, thông báo thành công |
| `gui-phan-anh` | Wizard nội dung → ảnh → vị trí → xác nhận | Upload mock, validate mô tả/vị trí, tạo mã phản ánh |
| `chon-vi-tri` | Split form địa chỉ và bản đồ mock | Tìm địa chỉ, lấy tọa độ mock, xác nhận vị trí |
| `ai-phan-tich` | Trang minh bạch AI, gợi ý nội bộ, confidence | Xem phân loại AI, lý do gợi ý, cảnh báo không thay quyết định cán bộ |
| `gui-thanh-cong` | Receipt có mã lớn và timeline bước tiếp theo | Copy mã, mở chi tiết, tra cứu |
| `phan-anh-cua-toi` | Dashboard cá nhân dạng card/list có filter trạng thái | Tìm kiếm, lọc, mở chi tiết, trạng thái rỗng |
| `tra-cuu-phan-anh` | Form tra cứu mã phản ánh và kết quả công khai | Validate mã, hiển thị kết quả tối thiểu |
| `chi-tiet-phan-anh` | Detail hồ sơ, status, timeline, kết quả công khai | Xem lịch sử, file đính kèm mock, audit công khai |
| `ho-so-ca-nhan` | Profile/privacy form, kênh nhận thông báo | Sửa hồ sơ mock, validate, lưu consent |

## Officer Portal

| Trang | Thiết kế UI/UX | Chức năng giao diện |
| --- | --- | --- |
| `auth/dang-nhap` | Đăng nhập cán bộ kèm vai trò, đơn vị, cảnh báo bảo mật | Validate, chọn đơn vị/vai trò mock |
| `dashboard` | Workbench KPI, queue, SLA, detail drawer | Lọc queue, mở hồ sơ, thao tác nhanh |
| `tiep-nhan-phan-anh` | Queue phản ánh mới và panel đủ/thiếu thông tin | Tiếp nhận, từ chối, yêu cầu bổ sung |
| `xac-nhan-phan-loai` | Review AI: mô tả/ảnh và gợi ý confidence | Xác nhận/override phân loại, nhập lý do |
| `phan-cong-xu-ly` | Board phân công, form đơn vị/cán bộ/SLA | Gán xử lý, đổi đơn vị, ghi audit |
| `cong-viec-cua-toi` | Task board theo trạng thái | Nhận việc, cập nhật tiến độ, lọc SLA |
| `xu-ly-phan-anh` | Workspace xử lý: ghi chú, dự thảo kết quả, publish | Lưu nháp, hoàn tất, công khai kết quả |
| `chuyen-don-vi` | Flow chuyển đơn vị có lý do và giữ SLA | Chọn đơn vị đích, chuyển, ghi audit |
| `tra-cuu-ho-so` | Tra cứu nội bộ nâng cao và detail nhạy cảm | Search, timeline, audit read-only |

## System Admin

| Trang | Thiết kế UI/UX | Chức năng giao diện |
| --- | --- | --- |
| `console` | Command center theo nhóm vận hành | Điều hướng nhanh tới dashboard, AI, SLA, audit |
| `dashboard` | Executive dashboard KPI/SLA/AI/bottleneck | Lọc kỳ, xem cảnh báo, drilldown mock |
| `quan-ly-phan-anh` | Supervision table và drawer điều phối | Xem hồ sơ, phối hợp xử lý, không sửa ngầm nội dung |
| `ai-monitoring` | Health dashboard AI, confidence, fallback queue | Lọc model/version/error, xem queue low-confidence |
| `sla-escalation` | Cấu hình SLA và preview escalation | CRUD rule mock, xem phản ánh bị ảnh hưởng |
| `thong-bao` | Notification center template/kênh/delivery | Preview mẫu, bật/tắt kênh, gửi thử mock |
| `bao-cao-thong-ke` | Báo cáo có filter kỳ/đơn vị/loại và biểu đồ token-safe | Export mock, drilldown, so sánh kỳ |
| `audit-log` | Bảng nhật ký bất biến | Lọc actor/action/object/time, xem chi tiết read-only |
| `workflow` | State/transition editor mock | Xem trạng thái, transition, audit thay đổi |
| `quan-ly-danh-muc` | CRUD danh mục | Validate mã unique, bật/tắt trạng thái |
| `quan-ly-don-vi` | CRUD đơn vị | Cấu hình cấp, địa bàn, trạng thái |
| `routing-rule` | Rule builder điều kiện → đơn vị → SLA | Preview định tuyến, lưu rule mock |
| `quan-ly-nguoi-dung` | Quản lý tài khoản | Khóa/mở khóa/reset mock |
| `quan-ly-can-bo` | Hồ sơ cán bộ | Gán đơn vị, vai trò, trạng thái |
| `quan-ly-vai-tro` | CRUD vai trò | Gán quyền theo nhóm |
| `quan-ly-quyen` | Permission matrix | Bật/tắt quyền theo vai trò |
| `cau-hinh-ai` | Cấu hình AI confidence/model/fallback | Lưu tham số, preview ảnh hưởng |
| `cau-hinh-he-thong` | Cấu hình tham số hệ thống | Lưu cấu hình, audit thay đổi |

## Acceptance

- Mỗi page có `data-page-layout` riêng trong HTML.
- `mock-data.js` chứa `PAGE_DESIGN` tương ứng với trang.
- `script.js` render hero, card chức năng, form/filter, bảng/list, detail/audit theo `PAGE_DESIGN`.
- Verifier kiểm tra đủ 39 page, layout marker, shared CSS/JS, menu, không URL mạng, không BCA.
