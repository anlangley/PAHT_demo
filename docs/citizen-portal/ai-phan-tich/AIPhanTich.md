| Thuộc tính | Nội dung |
| --- | --- |
| Module | `business-document/models/citizen-portal/ai-phan-tich` |
| Menu | Trống đồng AI / Gửi phản ánh / AI phân tích & xác nhận |
| Mô tả | Hiển thị tóm tắt dữ liệu phản ánh và kết quả AI dự kiến trước khi người dân gửi chính thức. AI chỉ hỗ trợ gợi ý; kết quả cuối cùng do cán bộ xác nhận. |


# Tổng quan màn AI phân tích & xác nhận

A. Tóm tắt phản ánh  
B. Kết quả AI  
C. Xác nhận của người dân  
D. Button  
E. Quy tắc nghiệp vụ

# A. Tóm tắt phản ánh

| Tên | Loại dữ liệu | Mô tả | Mô tả Database |
| --- | --- | --- | --- |
| Ảnh hiện trường | Image | Hiển thị ảnh đã chọn ở bước Nội dung. | CITIZEN_REPORT_ATTACHMENT |
| Mô tả | FormedText | Hiển thị nguyên văn mô tả của người dân. | CITIZEN_REPORT.DESCRIPTION |
| Vị trí | FormedText | Hiển thị địa chỉ/tọa độ đã xác nhận. | CITIZEN_REPORT.ADDRESS / LATITUDE / LONGITUDE |

# B. Kết quả AI

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
| --- | --- | --- | --- | --- | --- |
| Lĩnh vực dự kiến | TextInput |  | AI gợi ý lĩnh vực. Readonly. | AI_CLASSIFICATION.CATEGORY | 100 |
| Loại vấn đề | TextInput |  | AI gợi ý loại sự việc. Readonly. | AI_CLASSIFICATION.ISSUE_TYPE | 200 |
| Đơn vị dự kiến tiếp nhận | TextInput |  | AI mapping đơn vị phù hợp dựa trên phân loại. Readonly. | AI_CLASSIFICATION.SUGGESTED_DEPARTMENT_ID | 19 |
| Confidence | Hidden |  | AI có thể trả confidence nhưng **không hiển thị cho người dân**. | AI_CLASSIFICATION.CONFIDENCE | DECIMAL |

# C. Xác nhận của người dân

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database |
| --- | --- | --- | --- | --- |
| Kết quả chưa phù hợp | Button |  | Đánh dấu để cán bộ ưu tiên kiểm tra; người dân không tự chọn lại phòng ban. | CITIZEN_REPORT.CITIZEN_FLAG |
| Xác nhận thông tin | Checkbox | x | Xác nhận ảnh, nội dung và vị trí đúng trước khi gửi. |  |

# D. Button

| Tên | Loại dữ liệu | Mô tả |
| --- | --- | --- |
| Chỉnh sửa | Button | Quay lại các bước trước để chỉnh nội dung/vị trí. |
| Gửi phản ánh | Button | Tạo bản ghi chính thức, sinh mã phản ánh, trạng thái `RECEIVED`, điều hướng sang màn Gửi thành công. |

# E. Quy tắc nghiệp vụ

| Mã | Quy tắc |
| --- | --- |
| BR-01 | Người dân không được yêu cầu tự xác định cơ quan/phòng ban. |
| BR-02 | AI chỉ đưa ra dự đoán; cán bộ phải xác nhận trước khi coi là phân loại cuối cùng. |
| BR-03 | Confidence AI không hiển thị trên giao diện người dân. |
| BR-04 | Nếu người dân chọn **Kết quả chưa phù hợp**, lưu `CITIZEN_FLAG=1`. |
| BR-05 | Nếu `CITIZEN_FLAG=1`, dashboard cán bộ phải đánh dấu phản ánh cần kiểm tra. |
| BR-06 | Khi gửi thành công, hệ thống sinh mã phản ánh duy nhất theo format `PA-YYYY-xxxxx`. |
