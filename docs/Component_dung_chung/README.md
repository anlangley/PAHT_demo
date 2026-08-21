# Component dùng chung

Thư mục này chỉ chứa component nghiệp vụ dùng lại cho hệ thống phản ánh hiện trường. Không đặt lại tài liệu nghiệp vụ từ dự án khác.

## Component được phép đặc tả tại đây

| Component | Mục đích | Spec sở hữu nghiệp vụ |
| --- | --- | --- |
| Upload ảnh hiện trường | Chụp/tải ảnh, preview, xóa trước khi gửi | `docs/citizen-portal/gui-phan-anh/GuiPhanAnh.md` |
| Timeline xử lý công khai | Hiển thị các mốc trạng thái người dân được phép xem | `docs/citizen-portal/chi-tiet-phan-anh/ChiTietPhanAnh.md` |
| Status badge phản ánh | Chuẩn hóa nhãn công khai và nhãn nội bộ | `docs/00-kien-truc/DacTaNghiepVuChung.md` |
| Modal yêu cầu bổ sung | Cán bộ ghi nội dung cần bổ sung và hạn phản hồi | `docs/officer-portal/xu-ly-phan-anh/XuLyPhanAnh.md` |
| Drawer chi tiết phản ánh | Dùng cho officer/admin khi xem hồ sơ trong scope | `docs/officer-portal/tra-cuu-ho-so/TraCuuHoSo.md` và `docs/system-admin/quan-ly-phan-anh/QuanLyPhanAnh.md` |

## Quy tắc

- Component dùng chung chỉ mô tả hành vi UI tái sử dụng; business rule cuối cùng vẫn nằm ở spec sở hữu nghiệp vụ.
- Không dùng ví dụ nghiệp vụ từ dự án khác hoặc quy trình không thuộc phản ánh hiện trường.
- Nếu component có hiển thị dữ liệu cá nhân, phải ghi rõ field nào công khai, field nào nội bộ và quyền xem tương ứng.
