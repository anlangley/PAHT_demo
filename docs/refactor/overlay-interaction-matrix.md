# Overlay Interaction Matrix

Tài liệu này chuẩn hóa và ghi nhận lại các hành vi, vị trí hiển thị (placement), và sự kiện (events) của các thành phần UI nổi (overlays) trong toàn bộ 3 hệ thống (Citizen Portal, Officer Portal, Admin Console) sau khi được tái cấu trúc kiến trúc layout.

Mọi thành phần nổi hiện tại đều sử dụng chung một gốc (OverlayRoot) qua `OverlayManager` (chứa trong `overlay.css` và `overlay-manager.js`) nhằm khắc phục triệt để lỗi z-index, clipping, và lệch vị trí.

## 1. Matrix Các Thành Phần

| Phân loại | Component | Trigger | Placement (Desktop) | Placement (Mobile) | Behavior |
| --- | --- | --- | --- | --- | --- |
| **Modal** | Dialog / Modal / Form mở rộng | Nhấn nút tạo/sửa | `center` (căn giữa màn hình) | `center` (căn giữa, chiếm >90% width) | - Nền mờ (backdrop) chặn thao tác.<br>- Đóng bằng `Escape` hoặc nút `×`.<br>- Khóa cuộn màn hình (`overflow: hidden` trên body). |
| **Confirm** | Confirm Dialog / Cảnh báo nguy hiểm | Nhấn nút Xóa/Hủy | `center` | `center` | - Giống Modal nhưng có màu sắc cảnh báo (`warning`/`danger`).<br>- Yêu cầu thao tác dứt khoát: Đồng ý hoặc Hủy. |
| **Drawer** | Right Drawer / Bảng lọc (Filter) / Phân công | Nhấn nút chức năng chi tiết | `right` (trượt từ phải sang) | `bottom` (trượt từ dưới lên - Bottom sheet) hoặc `full` | - Nền mờ chặn thao tác nền.<br>- Cung cấp vùng làm việc rộng (400-500px).<br>- Có scrollbar riêng biệt bên trong. |
| **Popover** | Thông báo / Account Menu / Dấu `...` / Context Menu | Click | `bottom-end` (thường ở Header) hoặc `bottom-start` | `bottom-center` hoặc giống Desktop | - Nổi bên cạnh nút kích hoạt.<br>- Tự động lật (flip) nếu tràn màn hình (VD: chạm mép dưới sẽ lật lên trên).<br>- Đóng khi click ra ngoài (`outside click`) hoặc `Escape`. |
| **Tooltip** | Hover Card / Gợi ý | Hover (≥300ms) | `top` (phía trên phần tử) | - (Thường vô hiệu hóa hoặc chạm để mở) | - Hiển thị nhanh chú thích.<br>- KHÔNG chặn tương tác.<br>- Đóng khi chuột rời đi. |

---

## 2. Các Quy Tắc Responsive

1. **Từ Drawer thành Bottom Sheet:**
   Trên thiết bị di động (< 900px), các Right Drawer (ví dụ form Tạo mới, Lọc chuyên sâu) sẽ ưu tiên chuyển thành Bottom Sheet (trượt từ dưới lên) hoặc chiếm trọn màn hình (`100vw`) để phù hợp với thao tác ngón tay.
   
2. **Modal Căn Chỉnh Lại:**
   Các Modal cố định width 500-600px sẽ tự động chuyển sang `min(100%, 480px)` để không bị tràn viền màn hình di động.

3. **Popover Trở Thành Menu Toàn Màn Hình (Tùy Chọn):**
   Trong một số trường hợp danh sách chọn quá dài, Popover sẽ bung ra thành một modal chọn danh sách ở mobile (hiện `OverlayManager` đang giữ nguyên dạng popover absolute nhưng giới hạn `max-width`).

---

## 3. Quản Lý Z-Index Mới (Hệ Thống OverlayRoot)

Thay vì từng hệ thống/portal quy định z-index phân mảnh (chỗ 999, chỗ 9999), hệ thống giờ sử dụng một phân cấp duy nhất trên `#overlay-root`:

- **z-index: 2000** - Overlay Backdrop (Nền đen mờ)
- **z-index: 2001** - Modal / Drawer chính
- **z-index: 2100** - Popover (Dropdown, Menu, Notification)
- **z-index: 2200** - Context Menu (Click chuột phải, Action table)
- **z-index: 2300** - Tooltip, Hover Card
- **z-index: 2500** - Toast Messages, Notification nổi (Góc màn hình)

---

## 4. Tóm Tắt Fix Lỗi Trước Đó

- **Lỗi:** Bảng (Table) bị che popover/menu hành động do container có `overflow: hidden/auto`.
- **Giải quyết:** Popover được "bứng" ra khỏi cây DOM cũ và nhúng trực tiếp vào `<body>` qua `#overlay-root`. Vị trí được tính bằng `getBoundingClientRect()`.
- **Lỗi:** Menu bị trôi khi cuộn chuột.
- **Giải quyết:** Hệ thống gắn `position: absolute` so với viewport và tính toán lại/cập nhật hoặc ẩn đi khi có sự kiện scroll lớn (tạm thời đóng popover khi cuộn chuột hoặc gắn cứng `fixed`). Mặc định hiện tại: Modal khóa cuộn body. Popover sử dụng absolute cố định và đóng khi `outside click`.
