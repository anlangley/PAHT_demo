# 1. Thông tin chung

| Tiêu đề | Nội dung |
|---|---|
| Module | Cổng cán bộ (`officer-portal`) |
| Chức năng | Đã hoàn thành |
| Đường dẫn prototype | `modules/officer-portal/da-hoan-thanh/index.html` |
| Actor chính | Cán bộ xử lý |
| Mục tiêu | Tra cứu hồ sơ hoàn thành, bằng chứng trước/sau xử lý và đánh giá của người dân. |
| Phạm vi | officer-search; dữ liệu hiển thị và thao tác phải giới hạn theo vai trò, đơn vị và quyền dữ liệu. |
| Ngoài phạm vi | Không mô tả API, hạ tầng triển khai hoặc thuật toán AI chi tiết. |

# 2. Usecase

## 2.1. Danh sách usecase

| TT | Tên usecase | Actor | Tiền điều kiện | Kết quả |
|---|---|---|---|---|
| 1 | Truy cập Đã hoàn thành | Cán bộ xử lý | Có phiên hợp lệ và quyền xem | Hiển thị dữ liệu trong phạm vi quyền |
| 2 | Tìm kiếm, lọc, sắp xếp và phân trang | Cán bộ xử lý | Đã mở chức năng | Danh sách phản ánh đúng điều kiện |
| 5 | Xem chi tiết hồ sơ hoàn thành | Cán bộ xử lý | Có quyền xem bản ghi | Chi tiết được hiển thị chỉ đọc |

## 2.2. Transaction

| TT | Mô tả | Map |
|---|---|---|
| 1 | Cán bộ xử lý mở chức năng; Hệ thống kiểm tra phiên đăng nhập, quyền truy cập và hiển thị màn hình mặc định. | [[Màn hình chính]] |
| 2 | Cán bộ xử lý nhập điều kiện tìm kiếm/lọc; Hệ thống validate, áp dụng đồng thời các điều kiện và trả danh sách từ trang đầu. | [[Màn hình chính#2. Thông tin tìm kiếm]] |
| 3 | Cán bộ xử lý đổi sắp xếp hoặc phân trang; Hệ thống giữ nguyên bộ lọc và tải đúng trang dữ liệu. | [[Màn hình chính#5. Phân trang và sắp xếp]] |
| 6 | Cán bộ xử lý chọn mã/dòng dữ liệu; Hệ thống mở chi tiết chỉ đọc đúng phạm vi quyền. | [[Xem chi tiết hồ sơ hoàn thành]] |

# 3. Màn hình chính

Thông tin do [[Màn hình chính]] quản lý.

# 4. Thêm mới

Không áp dụng: chức năng không phát sinh một đối tượng mới độc lập.

# 5. Cập nhật

Không áp dụng: chức năng chỉ đọc/điều hướng hoặc cập nhật được thực hiện tại nghiệp vụ sở hữu dữ liệu.

# 6. Xem chi tiết

Thông tin do [[Xem chi tiết hồ sơ hoàn thành]] quản lý.

# 7. Luồng trạng thái

| Trạng thái nguồn | Hành động | Trạng thái đích | Actor | Điều kiện |
|---|---|---|---|---|
| Mới gửi | Tiếp nhận hợp lệ | Đã tiếp nhận | Cán bộ tiếp nhận | Hồ sơ đủ thông tin tối thiểu |
| Đã tiếp nhận | Xác nhận phân loại | Đã xác minh | Cán bộ xử lý | Có nhãn cuối cùng và lý do override nếu thay AI |
| Đã xác minh | Định tuyến/phân công | Đang xử lý | Cán bộ/Quản trị viên | Có đơn vị, cán bộ và SLA hợp lệ |
| Đang xử lý | Yêu cầu bổ sung | Chờ bổ sung | Cán bộ xử lý | Nêu rõ nội dung và hạn phản hồi |
| Chờ bổ sung | Nhận đủ thông tin | Đang xử lý | Cán bộ xử lý | Dữ liệu bổ sung hợp lệ |
| Đang xử lý | Hoàn tất | Đã hoàn thành | Cán bộ xử lý | Có kết quả và bằng chứng xử lý |
| Đã hoàn thành | Đóng hồ sơ | Đã đóng | Hệ thống/Người có quyền | Hết thời gian phản hồi hoặc đã xác nhận |

# 8. Phân quyền và audit

- Quyền xem, tạo, sửa, xuất dữ liệu và thao tác trạng thái phải tách riêng; tên mã quyền chưa được cung cấp trong repo.
- Mọi thao tác thay đổi dữ liệu phải lưu actor, thời gian, giá trị trước/sau, lý do (nếu có), IP/request-id khi backend hỗ trợ.
- Không cho phép thao tác ngoài phạm vi đơn vị/dữ liệu; hệ thống trả thông báo không đủ quyền và không tiết lộ dữ liệu.

# 9. Câu hỏi mở / gap

- [ ] Chưa có DDL/use-case nguồn để xác nhận bảng, cột, độ dài, unique và quan hệ dữ liệu.
- [ ] Chưa có danh mục mã quyền chính thức cho chức năng.
- [ ] Cần BA xác nhận SLA, trạng thái kết thúc và chính sách lưu trữ/audit.
- [ ] Cần xác nhận API, quy tắc đồng thời và thông báo lỗi chuẩn.

# 10. Mục lục màn hình

- [[Màn hình chính]]
- [[Xem chi tiết hồ sơ hoàn thành]]
