# 1. Thông tin màn hình

| Tiêu đề | Nội dung |
|---|---|
| Tiêu đề | Thêm mới bản ghi |
| Trigger | Từ [[Màn hình chính]] qua nút hoặc row action tương ứng. |
| Kiểu hiển thị | Drawer/modal/trang riêng theo prototype; phải giữ focus và hỗ trợ Escape nếu không có dữ liệu chưa lưu. |
| Cách đóng | Nút Đóng/Hủy; nếu có thay đổi chưa lưu phải xác nhận trước khi rời. |

# 2. Thông tin nhập liệu

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
|---|---|---|---|---|---|
| Mã đơn vị | Select | x | Mã đơn vị; danh sách giá trị lấy theo phạm vi quyền và trạng thái đang hoạt động, chưa có nguồn danh mục trong repo. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho Mã đơn vị] | — |
| Tên đơn vị | Select | x | Tên đơn vị; danh sách giá trị lấy theo phạm vi quyền và trạng thái đang hoạt động, chưa có nguồn danh mục trong repo. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho Tên đơn vị] | — |
| Cấp đơn vị | Select |  | Cấp đơn vị; danh sách giá trị lấy theo phạm vi quyền và trạng thái đang hoạt động, chưa có nguồn danh mục trong repo. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho Cấp đơn vị] | — |
| Địa bàn | TextInput |  | Địa bàn; placeholder **Nhập địa bàn**. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho Địa bàn] | chưa xác định |
| Trạng thái | Select |  | Trạng thái; danh sách giá trị lấy theo phạm vi quyền và trạng thái đang hoạt động, chưa có nguồn danh mục trong repo. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho Trạng thái] | — |

# 3. Button

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
|---|---|---|---|---|---|
| Hủy | Button |  | Đóng màn hình; nếu đã sửa dữ liệu thì hỏi xác nhận bỏ thay đổi. | — | — |
| Lưu | Button |  | Validate client và server; chống gửi lặp; khi thành công ghi audit, đóng màn hình và làm mới dữ liệu. | — | — |
| Lưu và thêm mới | Button |  | Lưu bản ghi hiện tại; nếu thành công reset form về mặc định và giữ màn hình mở. | — | — |

# 4. Validation và quy tắc nghiệp vụ

- Trường bắt buộc validate khi blur và khi lưu; lỗi đặt ngay dưới trường, focus vào lỗi đầu tiên.
- Chuỗi được trim; không chấp nhận nội dung chỉ gồm khoảng trắng; độ dài theo DDL sau khi được cung cấp.
- Select chỉ nhận giá trị còn hoạt động trong phạm vi quyền tại thời điểm lưu.
- Hệ thống kiểm tra trùng theo khóa nghiệp vụ sau khi BA/DBA xác nhận; không dựa riêng vào kiểm tra phía trình duyệt.
- Mọi thay đổi trạng thái, phân quyền, định tuyến, SLA hoặc AI phải có lý do khi ảnh hưởng hồ sơ đang hoạt động.
- Không hiển thị thành công trước khi backend xác nhận transaction hoàn tất.

# 5. Kết quả và lỗi

| Tình huống | Phản hồi hệ thống |
|---|---|
| Hợp lệ | Lưu dữ liệu, ghi audit, thông báo thành công và cập nhật danh sách. |
| Sai validation | Không lưu; giữ dữ liệu; hiển thị lỗi tại trường. |
| Không đủ quyền | Không lưu; trả thông báo không đủ quyền và ghi security audit nếu phù hợp. |
| Xung đột đồng thời | Không ghi đè; yêu cầu tải dữ liệu mới và thực hiện lại. |
| Lỗi hệ thống | Rollback transaction; hiển thị mã đối soát và cho phép thử lại an toàn. |

# 6. Câu hỏi mở

- Chưa có DDL để xác nhận mapping, độ dài, unique, default và ràng buộc tham chiếu.
- Cần xác nhận popup hay trang riêng là chuẩn cuối cùng nếu prototype và spec cũ khác nhau.
