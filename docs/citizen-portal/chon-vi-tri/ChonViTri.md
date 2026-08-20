| Thuộc tính | Nội dung |
| --- | --- |
| Module | `business-document/models/citizen-portal/chon-vi-tri` |
| Menu | Trống đồng AI / Gửi phản ánh / Vị trí |
| Mô tả | Dùng để ghi nhận vị trí xảy ra sự việc bằng GPS/bản đồ hoặc địa chỉ nhập thủ công, phục vụ AI và cán bộ xác định đơn vị có thẩm quyền. |


# Tổng quan màn Chọn vị trí

A. Stepper  
B. Bản đồ và GPS  
C. Thông tin địa chỉ  
D. Button  
E. Validation  
F. Quy tắc nghiệp vụ

# A. Stepper

Hiển thị: **1. Nội dung → 2. Vị trí → 3. AI xác nhận**. Bước **Vị trí** ở trạng thái active.

# B. Bản đồ và GPS

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
| --- | --- | --- | --- | --- | --- |
| Bản đồ | Map | x | Hiển thị vị trí phản ánh. Prototype có thể dùng bản đồ mô phỏng; khi tích hợp thật có thể gắn nhà cung cấp bản đồ phù hợp. | CITIZEN_REPORT.LATITUDE / LONGITUDE | DECIMAL |
| Dùng vị trí hiện tại | Button |  | Xin quyền geolocation của trình duyệt. Thành công: cập nhật vĩ độ, kinh độ và vị trí pin. Thất bại: cho phép nhập địa chỉ thủ công. |  |  |
| Vĩ độ | TextInput |  | Readonly nếu lấy từ GPS. | CITIZEN_REPORT.LATITUDE | 20 |
| Kinh độ | TextInput |  | Readonly nếu lấy từ GPS. | CITIZEN_REPORT.LONGITUDE | 20 |

# C. Thông tin địa chỉ

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
| --- | --- | --- | --- | --- | --- |
| Địa chỉ | TextInput | x | Địa chỉ xảy ra sự việc. Cho phép người dùng chỉnh sửa để mô tả rõ hơn địa điểm. | CITIZEN_REPORT.ADDRESS | 500 |
| Xác nhận vị trí | Checkbox | x | Người dùng xác nhận vị trí đang hiển thị đúng với nơi xảy ra sự việc. |  |  |

# D. Button

| Tên | Loại dữ liệu | Mô tả |
| --- | --- | --- |
| Quay lại | Button | Trở về màn Nội dung và giữ draft. |
| Tiếp tục | Button | Kiểm tra vị trí hợp lệ rồi sang màn AI phân tích. |

# E. Validation

| Trường hợp | Thông báo |
| --- | --- |
| Không có GPS và địa chỉ trống | `Vui lòng cung cấp vị trí xảy ra sự việc.` |
| Chưa xác nhận vị trí | `Vui lòng xác nhận đây là vị trí xảy ra sự việc.` |
| Trình duyệt từ chối GPS | `Không thể lấy vị trí hiện tại. Bạn có thể nhập địa chỉ thủ công.` |

# F. Quy tắc nghiệp vụ

| Mã | Quy tắc |
| --- | --- |
| BR-01 | Phản ánh phải có địa chỉ hoặc tọa độ hợp lệ trước khi gửi. |
| BR-02 | GPS là tiện ích hỗ trợ, không được chặn người dùng nếu họ nhập được địa chỉ thủ công. |
| BR-03 | Khi quay lại bước Nội dung, dữ liệu vị trí đã nhập phải được giữ trong draft. |
