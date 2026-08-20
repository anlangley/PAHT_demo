| Thuộc tính | Nội dung |
| --- | --- |
| Module | `business-document/models/citizen-portal/gui-thanh-cong` |
| Menu | Trống đồng AI / Gửi phản ánh / Thành công |
| Mô tả | Xác nhận phản ánh đã được hệ thống tiếp nhận, hiển thị mã phản ánh và cung cấp hành động theo dõi tiến độ. |


# Tổng quan màn Gửi thành công

A. Thông báo kết quả  
B. Mã phản ánh  
C. Hành động tiếp theo  
D. Quy tắc nghiệp vụ

# A. Thông báo kết quả

| Tên | Loại dữ liệu | Mô tả |
| --- | --- | --- |
| Trạng thái gửi | SuccessState | Hiển thị biểu tượng thành công và nội dung `Gửi phản ánh thành công`. |
| Hướng dẫn | FormedText | Nhắc người dân lưu mã phản ánh để tra cứu tiến độ. |

# B. Mã phản ánh

| Tên | Loại dữ liệu | Mô tả | Mô tả Database | Độ dài |
| --- | --- | --- | --- | --- |
| Mã phản ánh | FormedText | Mã hệ thống tự sinh, duy nhất. Format MVP: `PA-YYYY-xxxxx`. | CITIZEN_REPORT.REPORT_CODE | 50 |
| Trạng thái | Badge | Mặc định sau khi gửi: `Đã tiếp nhận`. | CITIZEN_REPORT.STATUS | 30 |
| Sao chép mã | Button | Copy mã vào clipboard. |  |  |

# C. Hành động tiếp theo

| Tên | Loại dữ liệu | Mô tả |
| --- | --- | --- |
| Theo dõi phản ánh | Button | Mở màn Chi tiết phản ánh của mã vừa tạo. |
| Gửi phản ánh khác | Button | Xóa draft hiện tại và mở lại quy trình gửi phản ánh mới. |
| Về trang chủ | Link/Button | Quay về Trang chủ. |

# D. Quy tắc nghiệp vụ

| Mã | Quy tắc |
| --- | --- |
| BR-01 | Mã phản ánh phải được sinh tự động và duy nhất. |
| BR-02 | Sau khi gửi, trạng thái ban đầu là `RECEIVED` / `Đã tiếp nhận`. |
| BR-03 | Mã phản ánh phải được hiển thị nổi bật và có chức năng sao chép. |
| BR-04 | Gửi phản ánh khác phải khởi tạo draft mới, không tái sử dụng dữ liệu phản ánh trước. |
