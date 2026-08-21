# Hệ thống hỗ trợ phản ánh của người dân — Business Document

Repo quản lý đặc tả BA và prototype HTML tĩnh cho hệ thống hỗ trợ:

1. tiếp nhận phản ánh văn bản, hình ảnh, âm thanh và vị trí;
2. phân tích, trích xuất và phân loại bằng mô hình ngôn ngữ lớn đa phương thức;
3. đề xuất hoặc thực hiện định tuyến tới cơ quan/đơn vị có thẩm quyền;
4. hỗ trợ cán bộ xác nhận, phân công, xử lý và theo dõi SLA;
5. cung cấp giám sát AI, báo cáo, nhật ký và cấu hình cho quản trị viên.

## Nguồn chân lý

- Quy tắc làm việc: [AGENTS.md](./AGENTS.md)
- Đặc tả người dân: `docs/citizen-portal/`
- Đặc tả cán bộ: `docs/officer-portal/`
- Đặc tả quản trị: `docs/system-admin/`
- Portal prototype chuẩn: `modules/index.html`
- Menu dùng chung: `modules/shared/menu-config.js`

`D:\BCA\business-document` chỉ là repo tham chiếu về cấu trúc và convention. Nội dung nghiệp vụ đấu thầu không phải một phần của hệ thống này.

## Chạy prototype

Mở repo bằng Live Server tại cổng `8000`, sau đó truy cập `/modules/index.html`.

Thư mục `models/` là prototype lịch sử đang chờ chuẩn hóa sang layout `modules/`; không dùng nó làm nguồn chân lý cho spec mới.

## Quy tắc sở hữu spec

Mỗi chức năng quản lý đặc tả của chính nó. Quy tắc dùng chung chỉ đặt tại tài liệu cấp module hoặc `docs/Component_dung_chung/`; không sao chép field, validation hay business rule sang file tổng.

Không tự commit. Chỉ commit khi có yêu cầu rõ ràng.
