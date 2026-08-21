# 1. Thông tin màn hình

| Tiêu đề | Nội dung |
|---|---|
| Tiêu đề | Xem chi tiết yêu cầu bổ sung |
| Trigger | Chọn mã, dòng hoặc icon xem tại [[Màn hình chính]]. |
| Kiểu hiển thị | Drawer/modal/trang riêng theo prototype; dữ liệu mặc định chỉ đọc. |
| Phạm vi | Chỉ tải dữ liệu khi actor có quyền trên đúng bản ghi/đơn vị. |

# 2. Thông tin chung

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
|---|---|---|---|---|---|
| Mã | Text |  | Khóa nghiệp vụ chỉ đọc. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho mã bản ghi] | chưa xác định |
| Mã hồ sơ | Text |  | Dữ liệu chỉ đọc; định dạng theo locale vi-VN; ẩn nếu người dùng không có quyền xem. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho Mã hồ sơ] | chưa xác định |
| Tiêu đề | Text |  | Dữ liệu chỉ đọc; định dạng theo locale vi-VN; ẩn nếu người dùng không có quyền xem. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho Tiêu đề] | chưa xác định |
| Nội dung cần bổ sung | Text |  | Dữ liệu chỉ đọc; định dạng theo locale vi-VN; ẩn nếu người dùng không có quyền xem. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho Nội dung cần bổ sung] | chưa xác định |
| Người gửi | Text |  | Dữ liệu chỉ đọc; định dạng theo locale vi-VN; ẩn nếu người dùng không có quyền xem. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho Người gửi] | chưa xác định |
| Thời hạn phản hồi | Text |  | Dữ liệu chỉ đọc; định dạng theo locale vi-VN; ẩn nếu người dùng không có quyền xem. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho Thời hạn phản hồi] | chưa xác định |
| Trạng thái | Text |  | Dữ liệu chỉ đọc; định dạng theo locale vi-VN; ẩn nếu người dùng không có quyền xem. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho Trạng thái] | chưa xác định |
| Nội dung tin nhắn | Text |  | Dữ liệu chỉ đọc; định dạng theo locale vi-VN; ẩn nếu người dùng không có quyền xem. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho Nội dung tin nhắn] | chưa xác định |
| Mẫu tin nhắn | Text |  | Dữ liệu chỉ đọc; định dạng theo locale vi-VN; ẩn nếu người dùng không có quyền xem. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho Mẫu tin nhắn] | chưa xác định |
| Cài đặt nhắc nhở | Text |  | Dữ liệu chỉ đọc; định dạng theo locale vi-VN; ẩn nếu người dùng không có quyền xem. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho Cài đặt nhắc nhở] | chưa xác định |
| Người tạo | Text |  | Audit field chỉ đọc. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho người tạo] | chưa xác định |
| Ngày tạo | DateTimePicker |  | Chỉ đọc, dd/MM/yyyy HH:mm. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho ngày tạo] | — |
| Người cập nhật | Text |  | Audit field chỉ đọc. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho người cập nhật] | chưa xác định |
| Ngày cập nhật | DateTimePicker |  | Chỉ đọc, dd/MM/yyyy HH:mm. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho ngày cập nhật] | — |

# 3. Lịch sử và tệp đính kèm

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
|---|---|---|---|---|---|
| Lịch sử xử lý | ListForm |  | Sắp xếp mới nhất trước; mỗi dòng có thời gian, actor, hành động, trạng thái nguồn/đích và lý do. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho lịch sử xử lý/audit] | — |
| Tệp đính kèm | FileUpload |  | Chỉ đọc/tải xuống khi có quyền; hiển thị tên, loại, dung lượng, người tải và thời gian. | DOCUMENT_LINK(OBJECT_TYPE='YEU_CAU_BO_SUNG', LINK_ROLE='ATTACHMENT') | — |

# 4. Button và điều kiện

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
|---|---|---|---|---|---|
| Đóng/Quay lại | Button |  | Trở về đúng danh sách, giữ bộ lọc, sắp xếp và trang trước đó. | — | — |
| Cập nhật | Button |  | Mở màn hình cập nhật khi có quyền và trạng thái cho phép. | — | — |
| Tải xuống/In | Button |  | Chỉ hiện khi nghiệp vụ hỗ trợ; dữ liệu xuất phải đúng phạm vi quyền và ghi audit tải dữ liệu. | — | — |

# 5. Quy tắc hiển thị

- Field nhạy cảm được mask/ẩn theo quyền; tuyệt đối không render rồi chỉ che bằng CSS.
- Dữ liệu không tồn tại hiển thị “—”, không tự suy diễn.
- Timeline phản ánh phải nhất quán với trạng thái hiện tại; nếu lệch, hiển thị cảnh báo đối soát.
- AI confidence, nhãn gợi ý và nhãn cuối cùng phải tách biệt; quyết định cán bộ và lý do override không bị ghi đè.
- Đóng màn hình phải khôi phục đúng ngữ cảnh danh sách trước đó.
