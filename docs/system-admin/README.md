# System Admin — Chỉ mục và quyền sở hữu spec

Nguyên tắc: **nghiệp vụ thuộc màn hình/tab nào thì file của màn hình/tab đó quản lý**. Không lặp lại field, button, validation hoặc business rule ở file tổng.

| File | Sở hữu |
|---|---|
| [SystemAdminConsole.md](./SystemAdminConsole.md) | Shell, route, data-grid, surface và quy tắc chung |
| [dashboard/Dashboard.md](./dashboard/Dashboard.md) | Dashboard |
| [quan-ly-phan-anh/QuanLyPhanAnh.md](./quan-ly-phan-anh/QuanLyPhanAnh.md) | Quản lý phản ánh |
| [quan-ly-danh-muc/QuanLyDanhMuc.md](./quan-ly-danh-muc/QuanLyDanhMuc.md) | Danh mục phản ánh |
| [quan-ly-don-vi/QuanLyDonVi.md](./quan-ly-don-vi/QuanLyDonVi.md) | Cơ quan/Đơn vị |
| [routing-rule/RoutingRule.md](./routing-rule/RoutingRule.md) | Routing rule builder |
| [workflow/Workflow.md](./workflow/Workflow.md) | Transition engine nền |
| [quan-ly-nguoi-dung/QuanLyNguoiDung.md](./quan-ly-nguoi-dung/QuanLyNguoiDung.md) | Tab Người dùng |
| [quan-ly-can-bo/QuanLyCanBo.md](./quan-ly-can-bo/QuanLyCanBo.md) | Hồ sơ cán bộ và liên kết đơn vị |
| [quan-ly-vai-tro/QuanLyVaiTro.md](./quan-ly-vai-tro/QuanLyVaiTro.md) | Tab Vai trò |
| [quan-ly-quyen/QuanLyQuyen.md](./quan-ly-quyen/QuanLyQuyen.md) | Tab Ma trận quyền |
| [ai-monitoring/AIMonitoring.md](./ai-monitoring/AIMonitoring.md) | AI Monitoring |
| [cau-hinh-ai/CauHinhAi.md](./cau-hinh-ai/CauHinhAi.md) | Tham số cấu hình AI |
| [sla-escalation/SlaEscalation.md](./sla-escalation/SlaEscalation.md) | SLA & Escalation |
| [thong-bao/ThongBao.md](./thong-bao/ThongBao.md) | Thông báo |
| [bao-cao-thong-ke/BaoCaoThongKe.md](./bao-cao-thong-ke/BaoCaoThongKe.md) | Báo cáo & Thống kê |
| [audit-log/AuditLog.md](./audit-log/AuditLog.md) | Tab Nhật ký |
| [cau-hinh-he-thong/CauHinhHeThong.md](./cau-hinh-he-thong/CauHinhHeThong.md) | Các tab cấu hình hệ thống |

Khi một thay đổi chạm nhiều module: cập nhật quy tắc chung ở `SystemAdminConsole.md`, sau đó cập nhật phần nghiệp vụ riêng tại từng file sở hữu; không copy nguyên đặc tả giữa các file.
