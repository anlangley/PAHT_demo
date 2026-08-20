| Thuộc tính | Nội dung |
| --- | --- |
| Module | `business-document/models/officer-portal/xac-nhan-phan-loai` |
| Menu | Trống đồng AI / Cán bộ / Phản ánh / Xác nhận phân loại |
| Mô tả | Cho phép cán bộ đối chiếu nội dung người dân gửi với kết quả AI, xác nhận hoặc chỉnh sửa lĩnh vực/đơn vị tiếp nhận và chuyển phản ánh sang bước xử lý. |


# Tổng quan màn Xác nhận / chỉnh phân loại AI

A. Thông tin phản ánh  
B. Kết quả AI  
C. Kết quả cán bộ xác nhận  
D. Button  
E. Validation  
F. Quy tắc nghiệp vụ

# A. Thông tin phản ánh

| Tên | Loại dữ liệu | Mô tả | Mô tả Database | Độ dài |
| --- | --- | --- | --- | --- |
| Mã phản ánh | FormedText | Mã phản ánh cần xử lý. | CITIZEN_REPORT.REPORT_CODE | 50 |
| Ảnh hiện trường | Image | Hiển thị toàn bộ ảnh người dân gửi. | CITIZEN_REPORT_ATTACHMENT |  |
| Nội dung | FormedText | Nội dung gốc, readonly. | CITIZEN_REPORT.DESCRIPTION | 1000 |
| Vị trí | FormedText | Địa chỉ/tọa độ; có hành động xem bản đồ khi có dữ liệu. | CITIZEN_REPORT.ADDRESS / LATITUDE / LONGITUDE | 500 |
| Cờ người dân | Badge | Nếu `CITIZEN_FLAG=1`, hiển thị `Người dân yêu cầu kiểm tra lại`. | CITIZEN_REPORT.CITIZEN_FLAG | 1 |

# B. Kết quả AI

| Tên | Loại dữ liệu | Mô tả | Mô tả Database | Độ dài |
| --- | --- | --- | --- | --- |
| AI - Lĩnh vực | FormedText | Lĩnh vực dự đoán ban đầu. | AI_CLASSIFICATION.CATEGORY | 100 |
| AI - Loại vấn đề | FormedText | Loại sự việc dự đoán. | AI_CLASSIFICATION.ISSUE_TYPE | 200 |
| AI - Đơn vị đề xuất | FormedText | Đơn vị AI đề xuất. | AI_CLASSIFICATION.SUGGESTED_DEPARTMENT_ID | 19 |
| AI - Confidence | Progress | Hiển thị tỷ lệ `%`; dưới 70% cảnh báo kiểm tra kỹ. | AI_CLASSIFICATION.CONFIDENCE | DECIMAL |

# C. Kết quả cán bộ xác nhận

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
| --- | --- | --- | --- | --- | --- |
| Lĩnh vực xác nhận | Select | x | Mặc định nhận giá trị từ AI; cán bộ được phép chỉnh. | CITIZEN_REPORT.CONFIRMED_CATEGORY | 100 |
| Loại vấn đề xác nhận | Select/TextInput | x | Mặc định nhận từ AI; cho phép chọn/chỉnh theo danh mục nghiệp vụ. | CITIZEN_REPORT.CONFIRMED_ISSUE_TYPE | 200 |
| Đơn vị tiếp nhận | Select | x | Cán bộ xác nhận đơn vị có thẩm quyền. | CITIZEN_REPORT.ASSIGNED_DEPARTMENT_ID | 19 |
| Ghi chú điều chỉnh | Textarea |  | Ghi lý do khi kết quả khác dự đoán AI. | REPORT_REVIEW.NOTE | 1000 |

# D. Button

| Tên | Loại dữ liệu | Mô tả |
| --- | --- | --- |
| Quay lại | Button | Quay về Dashboard, không thay đổi dữ liệu chưa lưu. |
| Lưu chỉnh sửa | Button | Lưu kết quả cán bộ nhưng chưa chuyển xử lý. |
| Xác nhận & chuyển xử lý | Button | Xác nhận phân loại, ghi nhận độ đúng của AI, xác định đơn vị tiếp nhận và tạo mốc trạng thái chuyển xử lý. |

# E. Validation

| Trường hợp | Thông báo |
| --- | --- |
| Chưa chọn lĩnh vực | `Vui lòng chọn lĩnh vực xác nhận.` |
| Chưa chọn loại vấn đề | `Vui lòng chọn loại vấn đề.` |
| Chưa chọn đơn vị | `Vui lòng chọn đơn vị tiếp nhận.` |
| AI khác cán bộ nhưng chưa có ghi chú | MVP có thể cho phép; khuyến nghị hiển thị nhắc `Vui lòng ghi chú lý do điều chỉnh để phục vụ đánh giá AI.` |

# F. Quy tắc nghiệp vụ

| Mã | Quy tắc |
| --- | --- |
| BR-01 | AI prediction gốc phải được giữ nguyên để phục vụ đánh giá accuracy. |
| BR-02 | Nếu cán bộ giữ nguyên Category/Department phù hợp với AI, ghi `AI_CORRECT=1`. |
| BR-03 | Nếu cán bộ thay đổi kết quả AI, ghi `AI_CORRECT=0`. |
| BR-04 | Khi xác nhận & chuyển xử lý, cập nhật đơn vị tiếp nhận và sinh status log. |
| BR-05 | Trạng thái sau khi xác nhận phải thể hiện ít nhất `ROUTED` hoặc chuyển tiếp sang `PROCESSING` theo cách triển khai backend. |
| BR-06 | Mọi thao tác xác nhận/chỉnh sửa phải ghi nhận người thực hiện và thời gian. |
