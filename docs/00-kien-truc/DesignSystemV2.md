# Design System V2 — Phản ánh hiện trường

## Định hướng

Giao diện sử dụng ngôn ngữ thị giác của cổng dịch vụ công hiện đại: trang trọng, tin cậy, mật độ thông tin hợp lý và ưu tiên hoàn thành tác vụ. Nhận diện riêng của Phản ánh hiện trường dùng đỏ đô, vàng đồng và nền trung tính; không sử dụng biểu trưng chính thức của cơ quan nhà nước.

## Kiến trúc token

Hệ thống token có ba lớp:

1. **Primitive**: bảng màu, khoảng cách, bo góc, cỡ chữ và bóng đổ nguyên bản.
2. **Semantic**: vai trò như `color-text-primary`, `color-interactive`, `color-border` và `color-focus`.
3. **Component**: token dành cho card, button, input và focus ring.

Nguồn triển khai: `models/assets/design-system-v2.css`.

## Nguyên tắc UX

- Tác vụ chính có độ ưu tiên thị giác cao; tác vụ phụ dùng kiểu outline.
- Portal người dân dùng điều hướng ngang và nội dung hướng dẫn theo quy trình.
- Portal cán bộ và quản trị dùng sidebar phân nhóm theo nghiệp vụ.
- Bảng dữ liệu có header rõ, hàng đủ cao và cho phép cuộn ngang trên màn hình nhỏ.
- Form có label luôn hiển thị, trạng thái focus rõ và vùng chạm tối thiểu khoảng 44px.
- Mobile portal dùng menu off-canvas, đóng được bằng nút nền hoặc phím `Escape`.

## Accessibility

- Văn bản thường hướng đến WCAG 2.1 AA, tỷ lệ tương phản tối thiểu 4.5:1.
- Focus ring màu xanh có độ rộng 3px và offset 3px để không phụ thuộc vào màu thương hiệu.
- Hỗ trợ `prefers-reduced-motion`, zoom văn bản và cỡ chữ fluid bằng `clamp()`.
- Có skip link, `aria-current`, `aria-expanded`, vùng thông báo và nhãn điều khiển.

## Responsive

- Desktop: nội dung tối đa 1200–1472px tùy portal.
- Tablet: grid chỉ số chuyển thành hai cột.
- Mobile: một cột, menu portal chuyển thành off-canvas và bảng cuộn ngang.
