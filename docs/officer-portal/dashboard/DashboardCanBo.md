| Thuộc tính | Nội dung |
| --- | --- |
| Module | `business-document/models/officer-portal/dashboard` |
| Menu | Trống đồng AI / Cán bộ / Dashboard |
| Mô tả | Màn hình nội bộ cho cán bộ tiếp nhận theo dõi phản ánh mới, xem thống kê, lọc danh sách và mở phản ánh để xác nhận kết quả phân loại AI. |


# Tổng quan màn Dashboard cán bộ

A. Thẻ thống kê  
B. Bộ lọc tìm kiếm  
C. Danh sách phản ánh  
D. Phân trang  
E. Quy tắc nghiệp vụ  
F. Validation metric

# A. Thẻ thống kê

| Tên | Loại dữ liệu | Mô tả |
| --- | --- | --- |
| Phản ánh hôm nay | StatisticCard | Tổng số phản ánh được tiếp nhận trong ngày. |
| Chờ xác nhận AI | StatisticCard | Số phản ánh cần cán bộ kiểm tra/xác nhận phân loại. |
| Đang xử lý | StatisticCard | Số phản ánh trạng thái `PROCESSING`. |
| AI phân loại đúng | StatisticCard | Tỷ lệ `AI_CORRECT=1` trên các phản ánh đã được cán bộ xác nhận. |

# B. Bộ lọc tìm kiếm

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
| --- | --- | --- | --- | --- | --- |
| Tìm kiếm | TextInput |  | Tìm theo mã phản ánh, nội dung hoặc địa chỉ; kiểu chứa, không phân biệt hoa thường. | REPORT_CODE / DESCRIPTION / ADDRESS | 500 |
| Lĩnh vực | Select |  | Lọc theo lĩnh vực AI hoặc lĩnh vực đã xác nhận. | CATEGORY | 100 |
| Trạng thái | Select |  | Tất cả, Đã tiếp nhận, Chờ kiểm tra, Đã chuyển, Đang xử lý, Đã xử lý. | STATUS | 30 |
| Từ ngày | DatePicker |  | Lọc từ ngày tạo. | CREATED_AT (>=) | DATE |
| Đến ngày | DatePicker |  | Lọc đến ngày tạo. Từ ngày không lớn hơn Đến ngày. | CREATED_AT (<=) | DATE |
| Làm mới | Button |  | Xóa điều kiện lọc và tải lại danh sách mặc định. |  |  |
| Tìm kiếm | Button |  | Áp dụng đồng thời các điều kiện theo logic AND. |  |  |

# C. Danh sách phản ánh

| Cột | Loại dữ liệu | Mô tả | Mô tả Database |
| --- | --- | --- | --- |
| STT | Number | Tự động đánh số. | ID |
| Mã phản ánh | Link | Click mở màn Xác nhận phân loại. | REPORT_CODE |
| Nội dung | FormedText | Nội dung rút gọn. | DESCRIPTION |
| AI phân loại | FormedText | Category do AI dự đoán. | AI_CLASSIFICATION.CATEGORY |
| Tin cậy | Progress/Badge | Confidence AI; dưới 70% hiển thị cảnh báo. | AI_CLASSIFICATION.CONFIDENCE |
| Trạng thái | Badge | Trạng thái xử lý hiện tại. | STATUS |
| Ngày tạo | DateTime | Thời gian tiếp nhận. | CREATED_AT |
| Thao tác | Menu | Xem/Xác nhận phân loại. |  |

# D. Phân trang

| Tiêu đề | Mô tả |
| --- | --- |
| Hiển thị thông tin | `Hiển thị X–Y / Z bản ghi`. |
| Số bản ghi/trang | 5, 10, 20, 50; mặc định 10. |
| Điều hướng | Trang đầu, Previous, số trang, Next; có `…` nếu nhiều trang. |

# E. Quy tắc nghiệp vụ

| Mã | Quy tắc |
| --- | --- |
| BR-01 | Confidence dưới 70% phải được đánh dấu để cán bộ chú ý kiểm tra. |
| BR-02 | `CITIZEN_FLAG=1` phải hiển thị trạng thái/cảnh báo `Cần kiểm tra`. |
| BR-03 | Mã phản ánh phải mở được màn Xác nhận / chỉnh phân loại AI. |
| BR-04 | Bộ lọc kết hợp theo logic AND. |
| BR-05 | Không có kết quả hiển thị `Không có dữ liệu.` |

# F. Validation metric

| Mã | Chỉ số | Cách tính / mục tiêu |
| --- | --- | --- |
| VM-01 | AI classification accuracy | `AI_CORRECT=1 / Tổng phản ánh đã xác nhận`; mục tiêu 70–80% trở lên trong 4 tuần đầu. |
| VM-02 | Thời gian đến đơn vị tiếp nhận | `ROUTED_AT - CREATED_AT`; mục tiêu trung bình < 24 giờ. |
