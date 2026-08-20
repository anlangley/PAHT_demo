| Thuộc tính | Nội dung |
| --- | --- |
| Module | `business-document/models/citizen-portal/trang-chu` |
| Menu | Trống đồng AI / Trang chủ |
| Mô tả | Màn hình đầu vào của hệ thống, giúp người dân nhanh chóng gửi phản ánh mới hoặc tra cứu phản ánh đã gửi. Áp dụng style UI hành chính công rõ ràng, trang trọng, tối giản và responsive. |


# Tổng quan màn Trang chủ

A. Khu vực nhận diện hệ thống  
B. Khu vực hành động chính  
C. Hướng dẫn quy trình 3 bước  
D. Nhóm vấn đề thường gặp  
E. Quy tắc nghiệp vụ

# A. Khu vực nhận diện hệ thống

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
| --- | --- | --- | --- | --- | --- |
| Tên hệ thống | FormedText |  | Hiển thị **TRỐNG ĐỒNG AI** và phụ đề **Cổng tiếp nhận phản ánh thông minh**. |  |  |
| Nhãn prototype | Badge |  | Hiển thị rõ đây là bản mô phỏng MVP, không phải cổng chính thức của cơ quan nhà nước. |  |  |
| Menu điều hướng | Navigation |  | Trang chủ, Gửi phản ánh, Tra cứu phản ánh, Hướng dẫn. |  |  |

# B. Khu vực hành động chính

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
| --- | --- | --- | --- | --- | --- |
| Gửi phản ánh | Button |  | CTA chính. Điều hướng đến `../gui-phan-anh/index.html`. |  |  |
| Tra cứu phản ánh | Button |  | Điều hướng đến `../tra-cuu-phan-anh/index.html`. |  |  |
| Thông điệp chính | FormedText |  | Giải thích ngắn: người dân chỉ cần cung cấp ảnh, mô tả và vị trí; AI hỗ trợ phân loại và định tuyến. |  |  |

# C. Hướng dẫn quy trình 3 bước

| Bước | Nội dung |
| --- | --- |
| 1 | Gửi thông tin: ảnh + mô tả + vị trí. |
| 2 | AI hỗ trợ xác định lĩnh vực, loại vấn đề và đơn vị dự kiến tiếp nhận. |
| 3 | Người dân nhận mã phản ánh và theo dõi tiến độ xử lý. |

# D. Nhóm vấn đề thường gặp

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
| --- | --- | --- | --- | --- | --- |
| Hạ tầng | Card |  | Ví dụ: ổ gà, mặt đường hỏng, đèn đường. Chỉ mang tính gợi ý, không bắt buộc chọn. | AP_DOMAIN / ISSUE_CATEGORY | 100 |
| Môi trường | Card |  | Ví dụ: rác thải, nước thải, ô nhiễm. | AP_DOMAIN / ISSUE_CATEGORY | 100 |
| Giao thông | Card |  | Ví dụ: biển báo, lấn chiếm, điểm mất an toàn. | AP_DOMAIN / ISSUE_CATEGORY | 100 |
| Tiếng ồn | Card |  | Phản ánh tiếng ồn khu dân cư. | AP_DOMAIN / ISSUE_CATEGORY | 100 |
| Xây dựng | Card |  | Ví dụ: xây dựng trái phép, lấn chiếm. | AP_DOMAIN / ISSUE_CATEGORY | 100 |
| An ninh | Card |  | Vấn đề an ninh trật tự phù hợp phạm vi tiếp nhận phản ánh. | AP_DOMAIN / ISSUE_CATEGORY | 100 |

# E. Quy tắc nghiệp vụ

| Mã | Quy tắc |
| --- | --- |
| BR-01 | Trang chủ phải ưu tiên hai hành động **Gửi phản ánh** và **Tra cứu phản ánh**. |
| BR-02 | Không yêu cầu người dân chọn phòng ban/lĩnh vực tại Trang chủ. |
| BR-03 | UI không sử dụng Quốc huy hoặc logo chính thức của cơ quan nhà nước trong prototype. |
| BR-04 | Các nhóm vấn đề chỉ mang tính minh họa và định hướng. |
