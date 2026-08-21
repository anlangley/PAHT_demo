# Căn cứ đối chiếu nghiệp vụ

Tài liệu này ghi các nguồn công khai đã dùng để đối chiếu khi bổ sung nghiệp vụ cho hệ thống phản ánh hiện trường. Nội dung dưới đây là diễn giải phục vụ BA; khi triển khai chính thức cần được pháp chế/chủ quản xác nhận.

## 1. Nguồn tham khảo chính

| Mã | Nguồn | Giá trị đối chiếu cho dự án |
| --- | --- | --- |
| REF-001 | Quyết định `29/2026/QĐ-TTg`, ban hành `04/06/2026`, hiệu lực `20/07/2026`, về Quy chế quản lý, vận hành, khai thác Cổng Dịch vụ công quốc gia | Yêu cầu tài khoản khi gửi phản ánh/kiến nghị qua Cổng DVCQG; quy trình tiếp nhận, phân loại, chuyển xử lý; thời hạn thông báo không tiếp nhận hoặc yêu cầu bổ sung theo ngày làm việc. |
| REF-002 | Nghị định `45/2020/NĐ-CP` về thực hiện thủ tục hành chính trên môi trường điện tử | Nguyên tắc hồ sơ điện tử, xác thực, lưu vết, tái sử dụng thông tin và giao dịch trên môi trường điện tử. |
| REF-003 | Hệ thống phản ánh kiến nghị của Cổng Dịch vụ công quốc gia | Mẫu đối chiếu về đăng nhập, gửi phản ánh, tra cứu và trả lời công khai. |
| REF-004 | Luật Tiếp công dân và quy định liên quan về tiếp nhận, phân loại, hướng dẫn, chuyển nội dung phản ánh/kiến nghị | Nguyên tắc tiếp nhận đúng thẩm quyền, hướng dẫn bổ sung khi nội dung chưa rõ, không gây phiền hà hoặc làm sai lệch thông tin công dân cung cấp. |
| REF-005 | Nghị định `13/2023/NĐ-CP` về bảo vệ dữ liệu cá nhân | Cơ sở cho rule tối thiểu hóa dữ liệu, tách dữ liệu công khai/nội bộ, kiểm soát quyền xem/tải và chính sách lưu trữ/ẩn danh hóa. |

## 2. Nguyên tắc áp dụng

- Không sao chép nguyên văn nguồn bên ngoài vào spec; chỉ chuyển thành yêu cầu kiểm thử được.
- Quy định chính thức có hiệu lực mới hơn được ưu tiên hơn tài liệu cũ; tại thời điểm bổ sung, `29/2026/QĐ-TTg` thay thế `31/2021/QĐ-TTg`.
- Nếu quy định pháp lý yêu cầu thông tin định danh, spec phải ghi rõ trường dữ liệu, mục đích dùng, nơi hiển thị và nơi không được hiển thị.
- Các mốc ngày làm việc trong nguồn pháp lý là baseline tham chiếu; SLA vận hành nội bộ có thể chặt hơn nhưng không được làm mất quyền bổ sung/thông báo của người gửi.
- Nội dung liên quan AI chỉ là hỗ trợ nghiệp vụ. Quyết định tiếp nhận, phân loại cuối cùng, chuyển đơn vị và công khai kết quả phải có chủ thể con người chịu trách nhiệm khi chưa có phê duyệt tự động hóa.

## 3. Mapping vào tài liệu dự án

| Chủ đề | Tài liệu sở hữu |
| --- | --- |
| Vòng đời phản ánh, trạng thái, quyền, SLA, audit | `docs/00-kien-truc/DacTaNghiepVuChung.md` và `docs/00-kien-truc/NghiepVuEndToEnd.md` |
| Quyết định chưa chốt | `docs/00-kien-truc/SoQuyetDinh.md` |
| Người dân gửi, bổ sung, tra cứu, xem tiến độ | `docs/citizen-portal/` |
| Cán bộ tiếp nhận, xác nhận AI, phân công, xử lý, chuyển đơn vị | `docs/officer-portal/` |
| Quản trị danh mục, đơn vị, workflow, SLA, routing, AI monitoring, audit | `docs/system-admin/` |

