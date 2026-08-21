# 1. Thông tin màn hình

| Tiêu đề | Nội dung |
|---|---|
| Tiêu đề | Cập nhật yêu cầu bổ sung |
| Trigger | Từ [[Màn hình chính]] qua nút hoặc row action tương ứng. |
| Kiểu hiển thị | Drawer/modal/trang riêng theo prototype; phải giữ focus và hỗ trợ Escape nếu không có dữ liệu chưa lưu. |
| Cách đóng | Nút Đóng/Hủy; nếu có thay đổi chưa lưu phải xác nhận trước khi rời. |

# 2. Thông tin nhập liệu

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
|---|---|---|---|---|---|
| Nội dung cần bổ sung | TextArea | x | Nội dung cần bổ sung; placeholder **Nhập nội dung cần bổ sung**. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho Nội dung cần bổ sung] | chưa xác định |
| Nội dung tin nhắn | TextArea | x | Nội dung tin nhắn; placeholder **Nhập nội dung tin nhắn**. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho Nội dung tin nhắn] | chưa xác định |
| Mẫu tin nhắn | TextInput |  | Mẫu tin nhắn; placeholder **Nhập mẫu tin nhắn**. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho Mẫu tin nhắn] | chưa xác định |
| Thời hạn phản hồi | DateTimePicker |  | Thời hạn phản hồi. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho Thời hạn phản hồi] | — |
| Cài đặt nhắc nhở | TextInput |  | Cài đặt nhắc nhở; placeholder **Nhập cài đặt nhắc nhở**. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho Cài đặt nhắc nhở] | chưa xác định |

# 3. Button

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
|---|---|---|---|---|---|
| Hủy | Button |  | Đóng màn hình; nếu đã sửa dữ liệu thì hỏi xác nhận bỏ thay đổi. | — | — |
| Lưu thay đổi | Button |  | Validate client và server; chống gửi lặp; khi thành công ghi audit, đóng màn hình và làm mới dữ liệu. | — | — |

# 4. Validation và quy tắc nghiệp vụ

- Trường bắt buộc validate khi blur và khi lưu; lỗi đặt ngay dưới trường, focus vào lỗi đầu tiên.
- Chuỗi được trim; không chấp nhận nội dung chỉ gồm khoảng trắng; độ dài theo DDL sau khi được cung cấp.
- Select chỉ nhận giá trị còn hoạt động trong phạm vi quyền tại thời điểm lưu.
- Hệ thống kiểm tra phiên bản/updated_at để tránh ghi đè thay đổi đồng thời; nếu xung đột phải yêu cầu tải lại.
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
