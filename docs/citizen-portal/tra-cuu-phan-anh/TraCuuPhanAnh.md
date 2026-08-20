| Thuộc tính | Nội dung |
| --- | --- |
| Module | `business-document/models/citizen-portal/tra-cuu-phan-anh` |
| Menu | Trống đồng AI / Tra cứu phản ánh |
| Mô tả | Cho phép người dân tra cứu phản ánh đã gửi bằng mã phản ánh và mở chi tiết tiến độ xử lý. |


# Tổng quan màn Tra cứu phản ánh

A. Bộ lọc tra cứu  
B. Kết quả tra cứu  
C. Button  
D. Validation  
E. Quy tắc nghiệp vụ

# A. Bộ lọc tra cứu

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
| --- | --- | --- | --- | --- | --- |
| Mã phản ánh | TextInput | x | Nhập mã phản ánh. Placeholder: `PA-2026-00125`. Cho phép nhấn Enter để tra cứu. | CITIZEN_REPORT.REPORT_CODE | 50 |
| Tra cứu | Button |  | Tìm phản ánh theo mã. |  |  |

# B. Kết quả tra cứu

| Tên | Loại dữ liệu | Mô tả | Mô tả Database |
| --- | --- | --- | --- |
| Mã phản ánh | FormedText | Hiển thị mã tìm thấy. | CITIZEN_REPORT.REPORT_CODE |
| Nội dung rút gọn | FormedText | Hiển thị mô tả tối đa số dòng phù hợp UI. | CITIZEN_REPORT.DESCRIPTION |
| Địa chỉ | FormedText | Vị trí xảy ra sự việc. | CITIZEN_REPORT.ADDRESS |
| Trạng thái | Badge | Hiển thị trạng thái hiện tại. | CITIZEN_REPORT.STATUS |
| Cập nhật gần nhất | DateTime | Thời gian status log mới nhất. | CITIZEN_REPORT_STATUS_LOG.CREATED_AT |
| Xem tiến độ | Button | Mở màn Chi tiết phản ánh. |  |

# C. Button

| Tên | Loại dữ liệu | Mô tả |
| --- | --- | --- |
| Tra cứu | Button | Validate mã, tìm dữ liệu và hiển thị kết quả. |
| Xem tiến độ | Button | Điều hướng sang `chi-tiet-phan-anh` với mã phản ánh hiện tại. |

# D. Validation

| Trường hợp | Thông báo |
| --- | --- |
| Mã trống | `Vui lòng nhập mã phản ánh.` |
| Không tìm thấy | `Không tìm thấy phản ánh tương ứng.` |

# E. Quy tắc nghiệp vụ

| Mã | Quy tắc |
| --- | --- |
| BR-01 | Tra cứu MVP sử dụng mã phản ánh. |
| BR-02 | Không hiển thị AI confidence, ghi chú nội bộ hoặc dữ liệu quản trị cho người dân. |
| BR-03 | Mã hợp lệ phải mở được màn chi tiết tiến độ tương ứng. |
