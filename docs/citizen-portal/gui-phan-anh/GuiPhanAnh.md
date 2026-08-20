| Thuộc tính | Nội dung |
| --- | --- |
| Module | `business-document/models/citizen-portal/gui-phan-anh` |
| Menu | Trống đồng AI / Gửi phản ánh / Nội dung |
| Mô tả | Dùng để người dân cung cấp nội dung phản ánh ban đầu gồm hình ảnh hiện trường và mô tả bằng văn bản hoặc giọng nói. Người dân không phải tự chọn lĩnh vực hay phòng ban xử lý. |


# Tổng quan màn Gửi phản ánh - Nội dung

A. Stepper  
B. Form nội dung phản ánh  
C. Button  
D. Validation  
E. Quy tắc nghiệp vụ

# A. Stepper

Hiển thị: **1. Nội dung → 2. Vị trí → 3. AI xác nhận**. Bước **Nội dung** ở trạng thái active.

# B. Form nội dung phản ánh

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
| --- | --- | --- | --- | --- | --- |
| Hình ảnh hiện trường | FileUpload | x | Cho phép chụp/tải ảnh `.jpg`, `.jpeg`, `.png`. MVP yêu cầu tối thiểu 01 ảnh. Tối đa 10 MB/tệp. Hiển thị preview và cho phép xóa ảnh trước khi tiếp tục. | CITIZEN_REPORT_ATTACHMENT.FILE_URL; TYPE='IMAGE' | 10 MB/tệp |
| Mô tả vấn đề | Textarea | x | Người dân mô tả tự do sự việc. Không yêu cầu thuật ngữ hành chính. Placeholder ví dụ: `Có một ổ gà lớn trước số nhà 125...`. | CITIZEN_REPORT.DESCRIPTION | 1000 |
| Mô tả bằng giọng nói | Button |  | Kích hoạt Speech-to-Text. Prototype hiện dùng mock data để điền nội dung vào trường Mô tả vấn đề. | CITIZEN_REPORT.VOICE_TEXT | 1000 |
| Bộ đếm ký tự | FormedText |  | Hiển thị số ký tự đã nhập / 1000. |  |  |

# C. Button

| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
| --- | --- | --- | --- | --- | --- |
| Hủy | Button |  | Quay về Trang chủ, không tạo phản ánh. |  |  |
| Tiếp tục | Button |  | Kiểm tra dữ liệu bắt buộc, lưu draft và điều hướng sang màn Chọn vị trí. |  |  |

# D. Validation

| Trường hợp | Thông báo |
| --- | --- |
| Chưa có ảnh | `Vui lòng thêm ít nhất 01 ảnh hiện trường.` |
| Chưa nhập mô tả | `Vui lòng nhập mô tả vấn đề.` |
| Mô tả vượt 1000 ký tự | `Mô tả không được vượt quá 1000 ký tự.` |
| File sai định dạng | `Chỉ cho phép ảnh JPG, JPEG hoặc PNG.` |
| File vượt dung lượng | `Kích thước ảnh tối đa 10 MB.` |

# E. Quy tắc nghiệp vụ

| Mã | Quy tắc |
| --- | --- |
| BR-01 | Bắt buộc có mô tả phản ánh. |
| BR-02 | MVP yêu cầu tối thiểu 01 ảnh hiện trường. |
| BR-03 | Ảnh chỉ nhận JPG/JPEG/PNG, tối đa 10 MB/tệp. |
| BR-04 | Không hiển thị trường Lĩnh vực/Phòng ban cho người dân. |
| BR-05 | Khi nhấn Tiếp tục, dữ liệu được lưu draft để giữ lại khi người dùng quay lại bước trước. |
