# Sổ vấn đề cần quyết định

Các mục dưới đây cố ý chưa được chốt trong spec/prototype. Người có thẩm quyền điền cột **Quyết định** và **Ngày/chủ trì**; sau đó cập nhật spec liên quan.

| ID | Vấn đề cần quyết định | Tác động | Phương án cần cân nhắc | Quyết định | Ngày/chủ trì |
| --- | --- | --- | --- | --- | --- |
| DEC-001 | Có cho phép gửi phản ánh không đăng nhập hay không? | Định danh, chống spam, quyền theo dõi | Chỉ đăng nhập / OTP một lần / ẩn danh có giới hạn | Chưa chốt |  |
| DEC-002 | Ảnh hiện trường có bắt buộc cho mọi loại phản ánh? | Khả năng tiếp cận và chất lượng chứng cứ | Bắt buộc toàn bộ / theo danh mục / không bắt buộc | Chưa chốt |  |
| DEC-003 | Nguồn định danh và SSO chính thức cho người dân/cán bộ là gì? | Kiến trúc auth, dữ liệu tài khoản | VNeID / IAM nội bộ / tài khoản riêng / kết hợp | Chưa chốt |  |
| DEC-004 | Phạm vi triển khai và cây tổ chức chuẩn? | Routing, data scope, báo cáo | Toàn quốc / tỉnh-thành / thí điểm một đơn vị | Chưa chốt |  |
| DEC-005 | Danh mục phản ánh, mức ưu tiên và SLA chính thức? | Workflow và cảnh báo quá hạn | Ban hành tập trung / đơn vị tự cấu hình có phê duyệt | Chưa chốt |  |
| DEC-006 | Ngưỡng confidence AI và trường hợp được tự động routing? | Rủi ro phân loại sai | Luôn human-in-the-loop / tự động theo ngưỡng và danh mục | Chưa chốt |  |
| DEC-007 | Ai có quyền duyệt kết quả trước khi công khai? | Trách nhiệm nghiệp vụ | Cán bộ xử lý / lãnh đạo đơn vị / theo loại vụ việc | Chưa chốt |  |
| DEC-008 | Quy trình chuyển sai đơn vị, từ chối nhận và tranh chấp thẩm quyền? | Tránh hồ sơ vòng lặp hoặc thất lạc | Trả tuyến trước / điều phối cấp trên / giới hạn số lần | Chưa chốt |  |
| DEC-009 | Thời hạn bổ sung, quá hạn bổ sung và quyền mở lại hồ sơ? | Vòng đời hồ sơ | Đóng tự động / tạm dừng / cán bộ quyết định | Chưa chốt |  |
| DEC-010 | Kênh thông báo và mẫu nội dung được duyệt? | Chi phí, dữ liệu cá nhân, trải nghiệm | SMS / email / push / thông báo trong cổng | Chưa chốt |  |
| DEC-011 | Chính sách lưu trữ, xóa, ẩn danh hóa và cung cấp dữ liệu? | Tuân thủ, dung lượng, audit | Theo loại dữ liệu và căn cứ pháp lý | Chưa chốt |  |
| DEC-012 | Dữ liệu nào được phép đưa vào mô hình AI và AI đặt ở đâu? | Bảo mật dữ liệu nhạy cảm | On-prem / private cloud / dịch vụ ngoài với lọc dữ liệu | Chưa chốt |  |
| DEC-013 | Có cần ký số kết quả, đóng dấu điện tử hoặc phát hành văn bản? | Tích hợp và giá trị pháp lý | Không / theo loại hồ sơ / tất cả kết quả | Chưa chốt |  |
| DEC-014 | Chuẩn bản đồ, geocoding và mức chính xác vị trí được lưu? | Riêng tư và routing địa bàn | Tọa độ chính xác / làm mờ / chỉ địa chỉ hành chính | Chưa chốt |  |
| DEC-015 | Chuẩn accessibility và nhóm người dùng đặc thù cần hỗ trợ? | UI, kiểm thử, ngân sách | WCAG 2.1 AA / tiêu chuẩn nội bộ khác | Chưa chốt |  |
| DEC-016 | Tên sản phẩm, cơ quan chủ quản và bộ nhận diện chính thức? | Header/footer, pháp lý thương hiệu | Giữ “Phản ánh hiện trường” / đổi theo phê duyệt | Chưa chốt |  |

## Cách đóng một quyết định

1. Ghi phương án được chọn, người phê duyệt và ngày hiệu lực.
2. Nêu căn cứ pháp lý/nghiệp vụ hoặc biên bản liên quan.
3. Liệt kê spec, prototype, API và migration bị tác động.
4. Chuyển “Chưa chốt” thành quyết định cụ thể; không xóa lịch sử phương án cũ.

## Phương án mặc định tạm thời cho BA

Các phương án dưới đây chỉ dùng để viết spec/prototype nhất quán trước khi có quyết định chính thức. Không được coi là phê duyệt cuối cùng.

| ID | Phương án mặc định tạm thời | Căn cứ/ghi chú |
| --- | --- | --- |
| DEC-001 | MVP yêu cầu đăng nhập hoặc OTP định danh trước khi gửi; không bật gửi ẩn danh. | Bám nguyên tắc định danh khi gửi phản ánh/kiến nghị trên môi trường điện tử. |
| DEC-002 | MVP yêu cầu tối thiểu 01 ảnh, nhưng cho phép cấu hình theo danh mục để nới lỏng sau. | Đảm bảo chứng cứ hiện trường; giữ khả năng tiếp cận bằng quyết định cấu hình. |
| DEC-003 | Người dân dùng tài khoản/OTP; cán bộ dùng IAM nội bộ. | SSO chính thức cần quyết định tích hợp riêng. |
| DEC-004 | Scope mặc định theo tỉnh/thành và cây tổ chức hành chính nhiều cấp. | Phù hợp routing theo địa bàn; không hard-code một địa phương. |
| DEC-005 | Danh mục, ưu tiên và SLA quản trị tập trung; đơn vị chỉ đề xuất thay đổi. | Tránh lệch rule xử lý giữa các đơn vị. |
| DEC-006 | Human-in-the-loop bắt buộc; AI chỉ gợi ý routing/phân loại. | Giảm rủi ro kết luận sai và phù hợp governance hiện tại. |
| DEC-007 | Kết quả công khai cần cán bộ xử lý lập và lãnh đạo/điều phối duyệt theo workflow. | Tách người xử lý và người duyệt khi workflow cấu hình yêu cầu. |
| DEC-008 | Sai thẩm quyền chuyển về điều phối cấp trên; giới hạn số lần chuyển liên tiếp. | Tránh vòng lặp chuyển đơn vị. |
| DEC-009 | Khi cần bổ sung, SLA tạm dừng theo workflow; quá hạn bổ sung chuyển điều phối xem xét. | Không tự đóng hồ sơ nếu chưa có rule được phê duyệt. |
| DEC-010 | Kênh mặc định: in-app và email; SMS/push là cấu hình mở rộng. | Giảm chi phí và hạn chế dữ liệu nhạy cảm qua kênh ngoài. |
| DEC-011 | Soft delete nghiệp vụ; retention/ẩn danh hóa theo loại dữ liệu và quyết định pháp lý. | Bảo toàn audit và khả năng tra cứu. |
| DEC-012 | AI dùng input reference, hạn chế dữ liệu định danh; training candidate phải có eligibility. | Bám nguyên tắc tối thiểu hóa dữ liệu cá nhân. |
| DEC-013 | Không yêu cầu ký số mọi kết quả trong MVP; hỗ trợ cấu hình theo loại hồ sơ. | Tránh phụ thuộc tích hợp ký số khi chưa chốt giá trị pháp lý. |
| DEC-014 | Lưu tọa độ chính xác để routing, nhưng chỉ hiển thị công khai mức địa chỉ phù hợp. | Cân bằng routing và riêng tư. |
| DEC-015 | Mục tiêu WCAG 2.1 AA cho prototype/spec. | Đã dùng trong tiêu chí nghiệm thu chung. |
| DEC-016 | Tạm giữ “Phản ánh hiện trường” trong prototype; tên chính thức là cấu hình branding. | Tránh hard-code thương hiệu chưa phê duyệt. |
