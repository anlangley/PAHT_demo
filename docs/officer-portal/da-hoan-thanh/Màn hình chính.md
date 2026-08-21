# 1. Tiêu đề màn hình

| Tiêu đề | Nội dung |
|---|---|
| Tiêu đề trang | Đã hoàn thành |
| Mô tả | Tra cứu hồ sơ hoàn thành, bằng chứng trước/sau xử lý và đánh giá của người dân. |
| Trạng thái mặc định | Tải dữ liệu trang 1 trong phạm vi quyền; chưa áp dụng điều kiện tìm kiếm. |

# 2. Thông tin tìm kiếm

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
|---|---|---|---|---|---|
| Từ khóa | TextInput |  | Từ khóa; placeholder **Nhập từ khóa**. | — | chưa xác định |
| Khoảng ngày | DateTimePicker |  | Khoảng ngày. | — | — |
| Có đánh giá 5 sao | TextInput |  | Có đánh giá 5 sao; placeholder **Nhập có đánh giá 5 sao**. | — | chưa xác định |
| Tìm kiếm | Button |  | Validate điều kiện, đưa phân trang về trang 1 và tải dữ liệu; hỗ trợ Enter tại ô từ khóa. | — | — |
| Đặt lại | Button |  | Xóa điều kiện, khôi phục mặc định và tải trang 1. | — | — |

## 2.1. Quy tắc tìm kiếm

- Các điều kiện có giá trị được kết hợp theo AND; trường trống không tham gia truy vấn.
- Từ khóa được trim; tìm kiếm không phân biệt hoa thường; ký tự đặc biệt phải được escape phía máy chủ.
- Nếu khoảng ngày có Từ ngày lớn hơn Đến ngày, không gọi tìm kiếm và hiển thị lỗi tại trường.
- Khi không có kết quả, hiển thị thông báo **Không có dữ liệu phù hợp** và giữ nguyên bộ lọc.

# 3. Màn hình Danh sách

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
|---|---|---|---|---|---|
| Chọn bản ghi | Checkbox |  | Chọn một/nhiều dòng; chỉ hiện khi có thao tác hàng loạt hợp lệ. | — | — |
| STT | Number |  | Tính theo trang: `(trang - 1) × số dòng/trang + vị trí dòng`. | — | — |
| Mã | Text |  | Link mở [[Xem chi tiết hồ sơ hoàn thành]]; không hiển thị link khi thiếu quyền xem. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho mã bản ghi] | chưa xác định |
| Mã hồ sơ | Text |  | Dữ liệu chỉ đọc; định dạng theo locale vi-VN; ẩn nếu người dùng không có quyền xem. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho Mã hồ sơ] | chưa xác định |
| Tiêu đề | Text |  | Dữ liệu chỉ đọc; định dạng theo locale vi-VN; ẩn nếu người dùng không có quyền xem. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho Tiêu đề] | chưa xác định |
| Danh mục | Text |  | Dữ liệu chỉ đọc; định dạng theo locale vi-VN; ẩn nếu người dùng không có quyền xem. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho Danh mục] | chưa xác định |
| Khu vực | Text |  | Dữ liệu chỉ đọc; định dạng theo locale vi-VN; ẩn nếu người dùng không có quyền xem. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho Khu vực] | chưa xác định |
| Ngày hoàn thành | Text |  | Dữ liệu chỉ đọc; định dạng theo locale vi-VN; ẩn nếu người dùng không có quyền xem. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho Ngày hoàn thành] | chưa xác định |
| Kết quả | Text |  | Dữ liệu chỉ đọc; định dạng theo locale vi-VN; ẩn nếu người dùng không có quyền xem. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho Kết quả] | chưa xác định |
| Đúng hạn | Text |  | Dữ liệu chỉ đọc; định dạng theo locale vi-VN; ẩn nếu người dùng không có quyền xem. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho Đúng hạn] | chưa xác định |
| Đánh giá | Text |  | Dữ liệu chỉ đọc; định dạng theo locale vi-VN; ẩn nếu người dùng không có quyền xem. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho Đánh giá] | chưa xác định |
| Trạng thái | Text |  | Badge theo trạng thái; tooltip giải thích khi bị khóa/không thể thao tác. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho trạng thái] | chưa xác định |
| Người tạo | Text |  | Audit field chỉ đọc. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho người tạo] | chưa xác định |
| Ngày tạo | DateTimePicker |  | Chỉ đọc, định dạng dd/MM/yyyy HH:mm. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho ngày tạo] | — |
| Người cập nhật | Text |  | Audit field chỉ đọc. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho người cập nhật] | chưa xác định |
| Ngày cập nhật | DateTimePicker |  | Chỉ đọc, định dạng dd/MM/yyyy HH:mm. | [CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho ngày cập nhật] | — |
| Thao tác | Button |  | Mở menu hành động theo quyền và trạng thái dòng; không làm thay đổi dữ liệu khi chỉ mở menu. | — | — |

## 3.1. Sắp xếp

- Mặc định: Ngày cập nhật giảm dần; nếu trùng thì Mã giảm dần để thứ tự ổn định.
- Chỉ một cột sắp xếp chính tại một thời điểm; chọn lần lượt tăng dần, giảm dần, bỏ sắp xếp.
- Đổi sắp xếp giữ nguyên bộ lọc và đưa về trang 1.

# 4. Button

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
|---|---|---|---|---|---|
| Xem hồ sơ | Button |  | Chỉ khả dụng khi người dùng có quyền và bản ghi thỏa điều kiện nghiệp vụ; hệ thống validate trước khi thực hiện và hiển thị kết quả. | — | — |
| In biên bản | Button |  | Chỉ khả dụng khi người dùng có quyền và bản ghi thỏa điều kiện nghiệp vụ; hệ thống validate trước khi thực hiện và hiển thị kết quả. | — | — |
| Gửi lại phản hồi | Button |  | Chỉ khả dụng khi người dùng có quyền và bản ghi thỏa điều kiện nghiệp vụ; hệ thống validate trước khi thực hiện và hiển thị kết quả. | — | — |
| Làm mới | Button |  | Tải lại dữ liệu, giữ nguyên bộ lọc/sắp xếp/trang hiện tại nếu trang còn hợp lệ. | — | — |

## 4.1. Row actions

- **Xem chi tiết**: hiện khi có quyền xem.
- **Cập nhật**: hiện khi có quyền sửa và bản ghi ở trạng thái cho phép; điều hướng tới nghiệp vụ sở hữu thao tác.
- **Thay đổi trạng thái/Xóa**: phải mở confirm, nêu rõ ảnh hưởng; ưu tiên soft-delete, không xóa nếu đang được tham chiếu.
- Thành công: đóng popup nếu có, tải lại dòng/trang, hiển thị thông báo và ghi audit.
- Thất bại: giữ dữ liệu nhập, hiển thị lỗi có thể hành động; không cập nhật giao diện như đã thành công.

# 5. Phân trang và sắp xếp

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
|---|---|---|---|---|---|
| Tổng số bản ghi | Text |  | Hiển thị tổng theo bộ lọc hiện tại. | [Computed: COUNT kết quả theo bộ lọc] | — |
| Số dòng mỗi trang | Select |  | Giá trị 10, 20, 50; mặc định 10. Đổi giá trị đưa về trang 1. | — | — |
| Trang hiện tại | Number |  | Từ 1 đến tổng số trang; nút First/Previous/Next/Last disable tại biên. | — | — |

# 6. Trạng thái giao diện

- Loading: khóa thao tác gây gửi lặp và hiển thị skeleton/spinner.
- Empty: hiển thị **Không có dữ liệu phù hợp**; cho phép Đặt lại bộ lọc.
- Error: hiển thị nguyên nhân tổng quát, mã đối soát và nút Thử lại; không lộ stack trace.
- Không có quyền: hiển thị trang 403 hoặc ẩn thao tác theo thiết kế phân quyền.
