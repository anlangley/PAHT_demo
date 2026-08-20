| Thuộc tính | Nội dung |
| --- | --- |
| Module | `business-document/models/citizen-portal/chi-tiet-phan-anh` |
| Menu | Trống đồng AI / Tra cứu phản ánh / Chi tiết tiến độ |
| Mô tả | Hiển thị toàn bộ tiến độ xử lý của một phản ánh dưới dạng timeline để người dân biết phản ánh đang ở bước nào và đơn vị nào đang xử lý. |


# Tổng quan màn Chi tiết tiến độ phản ánh

A. Thông tin phản ánh  
B. Timeline xử lý  
C. Kết quả xử lý  
D. Quy tắc nghiệp vụ

# A. Thông tin phản ánh

| Tên | Loại dữ liệu | Mô tả | Mô tả Database | Độ dài |
| --- | --- | --- | --- | --- |
| Mã phản ánh | FormedText | Hiển thị mã phản ánh. | CITIZEN_REPORT.REPORT_CODE | 50 |
| Ảnh | Image | Hiển thị ảnh người dân đã gửi. | CITIZEN_REPORT_ATTACHMENT.FILE_URL |  |
| Nội dung | FormedText | Nội dung phản ánh ban đầu. | CITIZEN_REPORT.DESCRIPTION | 1000 |
| Vị trí | FormedText | Địa chỉ xảy ra sự việc. | CITIZEN_REPORT.ADDRESS | 500 |
| Lĩnh vực | FormedText | Hiển thị kết quả sau cán bộ xác nhận; trước đó có thể là `Đang xác định`. | CITIZEN_REPORT.CONFIRMED_CATEGORY | 100 |
| Đơn vị xử lý | FormedText | Đơn vị đã được cán bộ xác nhận/chuyển xử lý. | CITIZEN_REPORT.ASSIGNED_DEPARTMENT_ID | 19 |

# B. Timeline xử lý

| Thứ tự | Trạng thái UI | Mã trạng thái đề xuất | Mô tả |
| --- | --- | --- | --- |
| 1 | Đã gửi phản ánh | RECEIVED | Hệ thống ghi nhận phản ánh. |
| 2 | Đã tiếp nhận | REVIEW/RECEIVED | Cán bộ tiếp nhận kiểm tra. |
| 3 | Đã chuyển đơn vị xử lý | ROUTED | Phản ánh được định tuyến đến đơn vị có thẩm quyền. |
| 4 | Đang xử lý | PROCESSING | Đơn vị chuyên môn đang xử lý. |
| 5 | Đã xử lý | DONE | Hoàn tất xử lý. |

Mỗi mốc đọc từ `CITIZEN_REPORT_STATUS_LOG`, gồm trạng thái, thời gian và nội dung công khai phù hợp.

# C. Kết quả xử lý

| Tên | Loại dữ liệu | Mô tả | Mô tả Database |
| --- | --- | --- | --- |
| Kết quả/ghi chú công khai | FormedText | Nội dung phản hồi cuối cùng hoặc cập nhật phù hợp để người dân theo dõi. | CITIZEN_REPORT_STATUS_LOG.PUBLIC_NOTE |
| Thời gian cập nhật | DateTime | Thời điểm cập nhật gần nhất. | CITIZEN_REPORT_STATUS_LOG.CREATED_AT |

# D. Quy tắc nghiệp vụ

| Mã | Quy tắc |
| --- | --- |
| BR-01 | Mọi thay đổi trạng thái phải sinh một bản ghi status log. |
| BR-02 | Timeline hiển thị theo thứ tự thời gian tăng dần. |
| BR-03 | Chỉ thông tin được phép công khai mới xuất hiện ở giao diện người dân. |
| BR-04 | AI confidence và ghi chú điều chỉnh nội bộ không hiển thị. |
