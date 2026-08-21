# System Admin Console — Quy ước dùng chung

File này **không sở hữu đặc tả nghiệp vụ của từng màn hình**. Mỗi module/tab được đặc tả và quản lý tại file riêng trong [README.md](./README.md).

| Thuộc tính | Nội dung |
|---|---|
| Module shell | `modules/system-admin` |
| Entry point | `modules/system-admin/console/index.html` |
| Phạm vi file | Layout shell, điều hướng, data-grid chung, surface và quy tắc xuyên module |
| Ngoài phạm vi | Trường dữ liệu, button, validation và business rule riêng của từng màn hình |

# A. Điều hướng và route

| View | Route | File sở hữu spec |
|---|---|---|
| Dashboard | `?view=dashboard` | [Dashboard.md](./dashboard/Dashboard.md) |
| Quản lý phản ánh | `?view=reports` | [QuanLyPhanAnh.md](./quan-ly-phan-anh/QuanLyPhanAnh.md) |
| Danh mục phản ánh | `?view=categories` | [QuanLyDanhMuc.md](./quan-ly-danh-muc/QuanLyDanhMuc.md) |
| Cơ quan / Đơn vị | `?view=organizations` | [QuanLyDonVi.md](./quan-ly-don-vi/QuanLyDonVi.md) |
| Quy tắc định tuyến | `?view=routing` | [RoutingRule.md](./routing-rule/RoutingRule.md) |
| Người dùng | `?view=users`, tab Người dùng | [QuanLyNguoiDung.md](./quan-ly-nguoi-dung/QuanLyNguoiDung.md) |
| Vai trò | `?view=users`, tab Vai trò | [QuanLyVaiTro.md](./quan-ly-vai-tro/QuanLyVaiTro.md) |
| Ma trận quyền | `?view=users`, tab Ma trận quyền | [QuanLyQuyen.md](./quan-ly-quyen/QuanLyQuyen.md) |
| AI Monitoring | `?view=ai` | [AIMonitoring.md](./ai-monitoring/AIMonitoring.md) |
| SLA & Escalation | `?view=sla` | [SlaEscalation.md](./sla-escalation/SlaEscalation.md) |
| Thông báo | `?view=notifications` | [ThongBao.md](./thong-bao/ThongBao.md) |
| Báo cáo & Thống kê | `?view=analytics` | [BaoCaoThongKe.md](./bao-cao-thong-ke/BaoCaoThongKe.md) |
| Nhật ký | `?view=settings`, tab Nhật ký | [AuditLog.md](./audit-log/AuditLog.md) |
| Cấu hình | `?view=settings`, các tab cấu hình | [CauHinhHeThong.md](./cau-hinh-he-thong/CauHinhHeThong.md) |

Route cũ là alias: `dashboard→dashboard`; `quan-ly-danh-muc→categories`; `quan-ly-don-vi→organizations`; `routing-rule`, `workflow→routing`; các route user/role/permission/officer → `users`; `cau-hinh-ai→ai`; `audit-log`, `cau-hinh-he-thong→settings`.

# B. Data grid dùng chung

| Thành phần | Quy ước |
|---|---|
| Tìm kiếm | Kiểu chứa, không phân biệt hoa/thường và dấu; `Enter` tìm nhanh. |
| Bộ lọc | Kết hợp theo AND; “Tất cả” không tạo điều kiện. |
| Sắp xếp | Click header đổi tăng/giảm; đồng bộ `aria-sort`. |
| Phân trang | 5/8/10/20 dòng; trang trước/sau; `aria-current="page"`. |
| Chọn dòng | Checkbox header chỉ chọn các dòng đang hiển thị. |
| Empty state | “Không có dữ liệu.” |
| Error state | Giữ bộ lọc và hiển thị nút “Thử lại”. |

API danh sách thống nhất: request `q`, `filters`, `sort`, `direction`, `page`, `pageSize`; response `items`, `total`, `page`, `pageSize`.

# C. Surface dùng chung

| Loại | Quy ước |
|---|---|
| Modal | Form/cấu hình ngắn; focus trap; Escape/backdrop đóng; trả focus. |
| Drawer phải | Form dài/chi tiết; 520px desktop, toàn màn hình mobile. |
| Action menu | `role=menu/menuitem`; ArrowUp/ArrowDown/Enter/Escape. |
| Confirm | Nêu đối tượng và ảnh hưởng; Hủy là hành động an toàn mặc định. |
| Toast/live region | Chỉ báo thành công sau khi API xác nhận. |

# D. Quy tắc xuyên module

| Mã | Quy tắc |
|---|---|
| COMMON-01 | Backend quyết định quyền cuối cùng; frontend chỉ phản ánh affordance. |
| COMMON-02 | Mutation phải có mã định danh và version để kiểm soát ghi đè đồng thời. |
| COMMON-03 | Thay đổi quyền, routing, SLA, AI, tích hợp, backup và maintenance phải ghi audit. |
| COMMON-04 | Không log/export password, OTP, token, API key hoặc secret dạng rõ. |
| COMMON-05 | Upload kiểm tra extension, MIME, dung lượng và malware tại backend. |
| COMMON-06 | Mọi modal/drawer/menu hỗ trợ bàn phím, focus restoration và live region. |
| COMMON-07 | `localStorage` chỉ lưu preference/prototype, không là nguồn dữ liệu nghiệp vụ. |
| COMMON-08 | Lỗi API giữ dữ liệu người dùng đã nhập và cung cấp thao tác thử lại. |
