# Báo cáo chuẩn hóa spec BA

Ngày: 2026-08-21

- Phạm vi: 47 chức năng.
- Nguồn nghiệp vụ: spec cũ và `scripts/prototype-page-designs.json`.
- Kết quả: tách ownership theo màn hình; bảng field sáu cột; transaction có Map; bổ sung tìm kiếm, sắp xếp, phân trang, trạng thái, quyền, audit, lỗi và câu hỏi mở.
- DDL/use-case: chưa có trong repo, vì vậy mapping chưa xác minh được đánh dấu `[CẦN BỔ SUNG DB]`.

## File theo chức năng

- `citizen-portal/trang-chu`: `TrangChu.md`, `Màn hình chính.md`
- `citizen-portal/auth/dang-ky`: `DangKy.md`, `Màn hình chính.md`
- `citizen-portal/auth/dang-nhap`: `DangNhap.md`, `Màn hình chính.md`
- `citizen-portal/auth/quen-mat-khau`: `QuenMatKhau.md`, `Màn hình chính.md`
- `citizen-portal/gui-phan-anh`: `GuiPhanAnh.md`, `Màn hình chính.md`
- `citizen-portal/chon-vi-tri`: `ChonViTri.md`, `Màn hình chính.md`
- `citizen-portal/ai-phan-tich`: `AIPhanTich.md`, `Màn hình chính.md`
- `citizen-portal/gui-thanh-cong`: `GuiThanhCong.md`, `Màn hình chính.md`
- `citizen-portal/phan-anh-cua-toi`: `PhanAnhCuaToi.md`, `Màn hình chính.md`, `Xem chi tiết phản ánh.md`
- `citizen-portal/tra-cuu-phan-anh`: `TraCuuPhanAnh.md`, `Màn hình chính.md`, `Xem chi tiết phản ánh.md`
- `citizen-portal/chi-tiet-phan-anh`: `ChiTietPhanAnh.md`, `Màn hình chính.md`, `Xem chi tiết phản ánh.md`
- `citizen-portal/ho-so-ca-nhan`: `HoSoCaNhan.md`, `Màn hình chính.md`, `Cập nhật hồ sơ cá nhân.md`
- `officer-portal/auth/dang-nhap`: `DangNhap.md`, `Màn hình chính.md`
- `officer-portal/dashboard`: `DashboardCanBo.md`, `Màn hình chính.md`, `Xem chi tiết phản ánh.md`
- `officer-portal/tiep-nhan-phan-anh`: `TiepNhanPhanAnh.md`, `Màn hình chính.md`, `Xem chi tiết phản ánh.md`
- `officer-portal/xac-nhan-phan-loai`: `XacNhanPhanLoai.md`, `Màn hình chính.md`, `Cập nhật kết quả phân loại.md`, `Xem chi tiết kết quả phân loại.md`
- `officer-portal/phan-cong-xu-ly`: `PhanCongXuLy.md`, `Màn hình chính.md`, `Cập nhật phân công.md`, `Xem chi tiết phân công.md`
- `officer-portal/cong-viec-cua-toi`: `CongViecCuaToi.md`, `Màn hình chính.md`, `Xem chi tiết phản ánh.md`
- `officer-portal/xu-ly-phan-anh`: `XuLyPhanAnh.md`, `Màn hình chính.md`, `Cập nhật kết quả xử lý.md`, `Xem chi tiết kết quả xử lý.md`
- `officer-portal/chuyen-don-vi`: `ChuyenDonVi.md`, `Màn hình chính.md`, `Cập nhật yêu cầu chuyển đơn vị.md`, `Xem chi tiết yêu cầu chuyển đơn vị.md`
- `officer-portal/tra-cuu-ho-so`: `TraCuuHoSo.md`, `Màn hình chính.md`, `Xem chi tiết phản ánh.md`
- `system-admin/dashboard`: `Dashboard.md`, `Màn hình chính.md`
- `system-admin/quan-ly-phan-anh`: `QuanLyPhanAnh.md`, `Màn hình chính.md`, `Xem chi tiết bản ghi.md`
- `system-admin/quan-ly-danh-muc`: `QuanLyDanhMuc.md`, `Màn hình chính.md`, `Thêm mới bản ghi.md`, `Cập nhật bản ghi.md`, `Xem chi tiết bản ghi.md`
- `system-admin/quan-ly-don-vi`: `QuanLyDonVi.md`, `Màn hình chính.md`, `Thêm mới bản ghi.md`, `Cập nhật bản ghi.md`, `Xem chi tiết bản ghi.md`
- `system-admin/routing-rule`: `RoutingRule.md`, `Màn hình chính.md`, `Thêm mới quy tắc định tuyến.md`, `Cập nhật quy tắc định tuyến.md`, `Xem chi tiết quy tắc định tuyến.md`
- `system-admin/quan-ly-nguoi-dung`: `QuanLyNguoiDung.md`, `Màn hình chính.md`, `Thêm mới người dùng.md`, `Cập nhật người dùng.md`, `Xem chi tiết người dùng.md`
- `system-admin/quan-ly-can-bo`: `QuanLyCanBo.md`, `Màn hình chính.md`, `Thêm mới cán bộ.md`, `Cập nhật cán bộ.md`, `Xem chi tiết cán bộ.md`
- `system-admin/quan-ly-vai-tro`: `QuanLyVaiTro.md`, `Màn hình chính.md`, `Thêm mới vai trò.md`, `Cập nhật vai trò.md`, `Xem chi tiết vai trò.md`
- `system-admin/quan-ly-quyen`: `QuanLyQuyen.md`, `Màn hình chính.md`, `Cập nhật ma trận quyền.md`
- `system-admin/ai-monitoring`: `AIMonitoring.md`, `Màn hình chính.md`, `Xem chi tiết bản ghi.md`
- `system-admin/cau-hinh-ai`: `CauHinhAi.md`, `Màn hình chính.md`, `Cập nhật cấu hình AI.md`
- `system-admin/sla-escalation`: `SlaEscalation.md`, `Màn hình chính.md`, `Cập nhật quy tắc SLA.md`
- `system-admin/thong-bao`: `ThongBao.md`, `Màn hình chính.md`, `Thêm mới thông báo.md`, `Cập nhật thông báo.md`, `Xem chi tiết thông báo.md`
- `system-admin/bao-cao-thong-ke`: `BaoCaoThongKe.md`, `Màn hình chính.md`, `Xem chi tiết phản ánh.md`
- `system-admin/audit-log`: `AuditLog.md`, `Màn hình chính.md`, `Xem chi tiết bản ghi.md`
- `system-admin/cau-hinh-he-thong`: `CauHinhHeThong.md`, `Màn hình chính.md`, `Cập nhật cấu hình hệ thống.md`
- `system-admin/workflow`: `Workflow.md`, `Màn hình chính.md`, `Thêm mới workflow.md`, `Cập nhật workflow.md`, `Xem chi tiết workflow.md`
- `system-admin/console`: `SystemAdminConsole.md`, `Màn hình chính.md`
- `citizen-portal/tin-tuc`: `TinTuc.md`, `Màn hình chính.md`, `Xem chi tiết tin tức.md`
- `citizen-portal/huong-dan`: `HuongDan.md`, `Màn hình chính.md`, `Xem chi tiết nội dung hướng dẫn.md`
- `citizen-portal/ban-do`: `BanDo.md`, `Màn hình chính.md`, `Xem chi tiết phản ánh.md`
- `officer-portal/phan-anh-cua-don-vi`: `PhanAnhCuaDonVi.md`, `Màn hình chính.md`, `Xem chi tiết phản ánh.md`
- `officer-portal/yeu-cau-bo-sung`: `YeuCauBoSung.md`, `Màn hình chính.md`, `Cập nhật yêu cầu bổ sung.md`, `Xem chi tiết yêu cầu bổ sung.md`
- `officer-portal/da-hoan-thanh`: `DaHoanThanh.md`, `Màn hình chính.md`, `Xem chi tiết hồ sơ hoàn thành.md`
- `officer-portal/bao-cao-cong-viec`: `BaoCaoCongViec.md`, `Màn hình chính.md`, `Xem chi tiết báo cáo.md`
- `officer-portal/thong-bao`: `ThongBao.md`, `Màn hình chính.md`, `Xem chi tiết thông báo.md`
