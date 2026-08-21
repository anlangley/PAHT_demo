# Đặc tả nghiệp vụ dùng chung

Tài liệu này là phần bắt buộc của mọi spec trong `docs/citizen-portal`, `docs/officer-portal` và `docs/system-admin`. Khi spec màn hình khác tài liệu này, quy tắc chuyên biệt của màn hình được ưu tiên và phải ghi rõ lý do.

Tài liệu phải được đọc cùng:

- `NghiepVuEndToEnd.md`: baseline nghiệp vụ xuyên suốt từ gửi phản ánh đến đóng hồ sơ.
- `CanCuDoiChieu.md`: căn cứ công khai và quy định dùng để đối chiếu nghiệp vụ.
- `SoQuyetDinh.md`: các quyết định chưa đủ căn cứ để tự chốt trong spec.

## 1. Phạm vi và thuật ngữ

- **Phản ánh**: thông tin người dân gửi về một sự việc cần cơ quan tiếp nhận, phân loại, chuyển đúng đơn vị và trả kết quả.
- **Hồ sơ phản ánh**: bản ghi nghiệp vụ xuyên suốt vòng đời; không đồng nghĩa hồ sơ thủ tục hành chính.
- **Người gửi**: công dân đã đăng nhập. Luồng gửi ẩn danh chưa được phê duyệt.
- **Cán bộ tiếp nhận**: kiểm tra tính hợp lệ, xác nhận hoặc sửa gợi ý AI.
- **Cán bộ điều phối**: chuyển đơn vị, phân công hoặc điều phối lại theo phạm vi được cấp.
- **Cán bộ xử lý**: cập nhật tiến độ, yêu cầu bổ sung và lập kết quả xử lý.
- **Quản trị hệ thống**: quản lý cấu hình; không mặc nhiên có quyền đọc toàn bộ nội dung nghiệp vụ.

## 2. Vòng đời hồ sơ

| Trạng thái nội bộ | Nhãn công khai | Chủ thể được thao tác | Điều kiện vào | Hành động kế tiếp hợp lệ |
| --- | --- | --- | --- | --- |
| `NEW` | Đã gửi | Cán bộ tiếp nhận | Lưu hồ sơ thành công | Tiếp nhận và kích hoạt phân tích AI |
| `AI_ANALYZED` | Đã tiếp nhận | Hệ thống | AI trả kết quả hoặc fallback | Đưa vào hàng đợi xác nhận |
| `PENDING_VERIFICATION` | Đã tiếp nhận | Tiếp nhận | Cán bộ đã tiếp nhận và AI có kết quả | Xác nhận/sửa phân loại; yêu cầu bổ sung |
| `VERIFIED` | Đã tiếp nhận | Tiếp nhận | Phân loại đã được con người xác nhận | Chuyển đơn vị |
| `ROUTED` | Đã chuyển xử lý | Điều phối | Có đơn vị nhận hợp lệ | Phân công; chuyển lại có lý do |
| `ASSIGNED` | Đã chuyển xử lý | Điều phối/đơn vị | Có cán bộ xử lý còn hiệu lực | Bắt đầu xử lý; phân công lại |
| `IN_PROGRESS` | Đang xử lý | Cán bộ xử lý | Cán bộ nhận việc | Hoàn thành; yêu cầu bổ sung |
| `NEED_MORE_INFORMATION` | Cần bổ sung thông tin | Cán bộ xử lý/người gửi | Có nội dung yêu cầu và hạn bổ sung | Bổ sung rồi quay lại trạng thái trước |
| `COMPLETED` | Đã xử lý | Cán bộ xử lý/duyệt kết quả | Có kết quả công khai và tài liệu bắt buộc | Đóng; trả lại xử lý |
| `CLOSED` | Đã kết thúc | Người có quyền đóng | Hết thời hạn phản hồi hoặc đã xác nhận | Mở lại khi có quyền và lý do |

Không được bỏ qua transition bằng cách cập nhật trực tiếp `STATUS`. Mỗi transition lưu trạng thái trước/sau, người thực hiện, thời điểm, lý do và correlation ID.

## 3. Ma trận quyền tối thiểu

| Năng lực | Người dân | Tiếp nhận | Điều phối | Xử lý | Quản trị |
| --- | :---: | :---: | :---: | :---: | :---: |
| Tạo và xem hồ sơ của mình | ✓ |  |  |  |  |
| Xem hồ sơ theo phạm vi đơn vị |  | ✓ | ✓ | ✓ | Không mặc định |
| Xác nhận/sửa phân loại AI |  | ✓ | Theo ủy quyền |  |  |
| Chuyển đơn vị/phân công |  |  | ✓ |  |  |
| Cập nhật xử lý |  |  | Theo ủy quyền | ✓ |  |
| Quản lý danh mục/workflow/routing |  |  |  |  | ✓ |
| Xem audit |  | Theo phạm vi | Theo phạm vi | Bản ghi của mình | ✓ theo phạm vi |

Backend kiểm tra cả permission và data scope. Việc ẩn nút ở frontend không phải kiểm soát truy cập.

## 4. Quy tắc dữ liệu

- Mã hồ sơ do backend sinh, duy nhất, không tái sử dụng; mẫu trong prototype chỉ để minh họa.
- Ngày giờ lưu UTC, hiển thị theo múi giờ người dùng; prototype mặc định `Asia/Bangkok`/UTC+7.
- Tệp tải lên phải kiểm tra MIME thực, phần mở rộng, dung lượng, mã độc; URL tải xuống có thời hạn và kiểm tra quyền.
- Nội dung công khai và ghi chú nội bộ là hai trường độc lập. Không tự động sao chép ghi chú nội bộ sang cổng người dân.
- Dữ liệu AI gồm model/version, thời điểm, input reference, output, confidence và trạng thái xác nhận của con người; không dùng confidence để tự động kết luận nếu chưa có ngưỡng được phê duyệt.
- Xóa nghiệp vụ là xóa mềm. Thời hạn lưu trữ, ẩn danh hóa và hủy dữ liệu thực hiện theo chính sách được phê duyệt.

## 5. SLA và thông báo

- SLA được tính theo loại phản ánh, mức ưu tiên, đơn vị và lịch làm việc; không hard-code một mốc cho mọi hồ sơ.
- Pause/resume SLA chỉ xảy ra theo transition được cấu hình, có lý do và audit.
- Nhắc việc trước hạn và cảnh báo quá hạn phải chống gửi trùng, ghi trạng thái gửi và cho phép retry.
- Nội dung SMS/email/push không chứa dữ liệu nhạy cảm ngoài mức cần thiết; người nhận xem chi tiết sau khi xác thực.

## 6. Trạng thái giao diện bắt buộc

Mỗi màn phải có: loading; dữ liệu rỗng; lỗi có thể thử lại; không đủ quyền; phiên hết hạn; thành công; xác nhận trước thao tác khó hoàn tác. Form giữ dữ liệu khi validation lỗi, đặt focus vào lỗi đầu tiên và có thông báo bằng chữ, không chỉ bằng màu.

Danh sách phải hỗ trợ lọc, xóa lọc, phân trang, tổng số kết quả và giữ điều kiện lọc khi quay lại từ chi tiết. Các nút chỉ dùng một động từ rõ nghĩa như “Xác nhận phân loại”, “Chuyển đơn vị”, “Lưu kết quả”.

## 7. Audit và an toàn

Audit tối thiểu cho đăng nhập, xem/tải dữ liệu nhạy cảm, thay đổi quyền, cấu hình, phân loại, routing, assignment và transition. Không ghi password, OTP, token, khóa API, nội dung tệp hay dữ liệu định danh đầy đủ vào log. Audit là append-only và có chính sách chống sửa/xóa.

Prototype chỉ dùng dữ liệu giả. Không nhập dữ liệu cá nhân hoặc dữ liệu nghiệp vụ thật vào `localStorage`.

## 8. Tiêu chí nghiệm thu chung

- Luồng chính chạy xuyên ba portal và lịch sử trạng thái nhất quán.
- Không có hành động vượt quyền hoặc vượt phạm vi đơn vị trong API contract.
- Nhãn công khai không làm lộ tên cán bộ, ghi chú nội bộ, confidence hoặc cấu trúc tổ chức không cần thiết.
- Điều hướng bàn phím, focus nhìn thấy, nhãn form và tương phản đáp ứng WCAG 2.1 AA ở mức mục tiêu.
- Responsive ở 360, 768, 1024 và 1440 px; bảng rộng có phương án cuộn hoặc chuyển dạng thẻ.
- Tất cả quyết định chưa chốt được liên kết tới `SoQuyetDinh.md`.
