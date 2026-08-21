# Nghiệp vụ end-to-end hệ thống phản ánh hiện trường

Tài liệu này bổ sung baseline nghiệp vụ toàn dự án, dùng chung cho `citizen-portal`, `officer-portal` và `system-admin`. Khi spec màn hình có rule chuyên biệt, spec màn hình được ưu tiên nhưng phải không phá vỡ vòng đời hồ sơ dưới đây.

## 1. Mục tiêu nghiệp vụ

- Cho phép người dân gửi phản ánh hiện trường bằng mô tả, ảnh và vị trí với thao tác tối thiểu.
- Tách rõ trách nhiệm giữa người gửi, cán bộ tiếp nhận, cán bộ điều phối, cán bộ xử lý và quản trị hệ thống.
- Dùng AI để gợi ý phân loại/routing, không thay thế trách nhiệm xác nhận nghiệp vụ khi chưa có quyết định phê duyệt tự động hóa.
- Theo dõi SLA, cảnh báo quá hạn, lịch sử xử lý và nội dung công khai nhất quán trên cả ba portal.
- Bảo vệ dữ liệu cá nhân, dữ liệu nhạy cảm và ghi audit cho mọi thay đổi quan trọng.

## 2. Luồng nghiệp vụ chuẩn

| Bước | Chủ thể | Đầu vào | Xử lý | Đầu ra |
| --- | --- | --- | --- | --- |
| 1. Tạo draft phản ánh | Người dân | Ảnh, mô tả, vị trí, thông tin liên hệ | Kiểm tra bắt buộc, định dạng file, độ dài mô tả và xác nhận vị trí | Draft hợp lệ |
| 2. Gửi phản ánh | Người dân | Draft hợp lệ | Backend sinh mã, lưu hồ sơ `NEW`, lưu attachment và timeline gửi | Mã phản ánh, trạng thái công khai `Đã gửi` |
| 3. Tiếp nhận sơ bộ | Cán bộ tiếp nhận | Hồ sơ `NEW` | Kiểm tra nội dung thuộc phạm vi, đủ thông tin, không trùng lặp rõ ràng | `PENDING_VERIFICATION`, `NEED_MORE_INFORMATION` hoặc từ chối tiếp nhận có lý do |
| 4. Phân tích AI | Hệ thống | Mô tả, ảnh, vị trí | Chạy model text/image/fusion, lưu confidence, model version và lý do gợi ý | Gợi ý danh mục, mức ưu tiên, đơn vị |
| 5. Xác nhận phân loại | Cán bộ tiếp nhận | Kết quả AI và hồ sơ gốc | Chấp nhận hoặc chỉnh sửa danh mục, mức ưu tiên, đơn vị đề xuất; ghi lý do nếu khác AI | Hồ sơ `VERIFIED` |
| 6. Định tuyến/phân công | Cán bộ điều phối | Hồ sơ đã xác nhận | Áp dụng routing rule, chọn đơn vị/cán bộ trong scope, tính SLA | Hồ sơ `ROUTED` hoặc `ASSIGNED` |
| 7. Xử lý | Cán bộ xử lý | Hồ sơ được giao | Cập nhật tiến độ, yêu cầu bổ sung, chuyển sai thẩm quyền, đính kèm kết quả | `IN_PROGRESS`, `NEED_MORE_INFORMATION` hoặc `COMPLETED` |
| 8. Công khai kết quả | Cán bộ có quyền duyệt/công khai | Kết quả xử lý | Kiểm tra nội dung công khai không lộ ghi chú nội bộ/dữ liệu nhạy cảm | Người dân thấy kết quả/timeline công khai |
| 9. Đóng hoặc mở lại | Người có quyền | Hồ sơ hoàn thành hoặc có khiếu nại/bổ sung hợp lệ | Đóng, mở lại có lý do, giữ lịch sử trạng thái | `CLOSED` hoặc quay lại trạng thái xử lý phù hợp |

## 3. Phân loại tiếp nhận

| Nhóm | Điều kiện | Xử lý |
| --- | --- | --- |
| Hợp lệ | Có nội dung rõ, có thông tin liên hệ theo chính sách định danh, có vị trí hoặc địa chỉ đủ xác định | Tiếp nhận và chuyển bước xác nhận phân loại. |
| Chưa đủ thông tin | Thiếu dữ kiện cần thiết để xác định sự việc, vị trí, thời gian hoặc bằng chứng tối thiểu | Yêu cầu bổ sung, ghi hạn bổ sung, tạm dừng SLA nếu workflow cho phép. |
| Không thuộc phạm vi | Nội dung không thuộc hệ thống phản ánh hiện trường hoặc không thuộc thẩm quyền cấu hình | Từ chối tiếp nhận hoặc chuyển/hướng dẫn đến cơ quan phù hợp, bắt buộc nêu lý do công khai. |
| Trùng lặp | Cùng vị trí, thời gian, mô tả và bằng chứng tương tự hồ sơ đang xử lý | Liên kết hồ sơ gốc, không tạo luồng xử lý song song nếu không cần thiết. |
| Có dấu hiệu khẩn cấp | Nguy cơ an toàn, sức khỏe, hạ tầng nghiêm trọng | Gắn ưu tiên cao, gửi cảnh báo tức thời đến đơn vị trực/điều phối. |

## 4. SLA và mốc xử lý

- SLA được cấu hình theo danh mục, mức ưu tiên, địa bàn, đơn vị và lịch làm việc.
- Baseline tiếp nhận: hồ sơ phải được kiểm tra sơ bộ sớm; trường hợp không tiếp nhận hoặc cần bổ sung phải thông báo rõ lý do và thời hạn.
- SLA xử lý bắt đầu khi hồ sơ được tiếp nhận hợp lệ hoặc khi được phân công, tùy workflow cấu hình; quy tắc bắt đầu phải nhất quán trong `SlaEscalation.md`.
- Khi yêu cầu người dân bổ sung, hệ thống lưu `WAITING_FOR_CITIZEN`, hạn bổ sung, người yêu cầu và nội dung cần bổ sung.
- Job reminder/escalation phải idempotent: cùng hồ sơ, cùng mốc, cùng kênh chỉ gửi một lần trừ khi retry lỗi.

## 5. Quyền và data scope

| Vai trò | Phạm vi dữ liệu | Thao tác chính |
| --- | --- | --- |
| Người dân | Hồ sơ do mình tạo hoặc mã tra cứu hợp lệ theo chính sách | Tạo, bổ sung, tra cứu, xem timeline công khai, đánh giá kết quả nếu được bật. |
| Tiếp nhận | Queue tiếp nhận theo đơn vị/địa bàn được cấp | Kiểm tra hợp lệ, chạy/xem AI, xác nhận phân loại, yêu cầu bổ sung. |
| Điều phối | Hồ sơ trong scope điều phối | Chuyển đơn vị, phân công, xử lý tranh chấp thẩm quyền, override SLA trong quyền hạn. |
| Xử lý | Hồ sơ được giao hoặc thuộc nhóm xử lý | Cập nhật tiến độ, yêu cầu bổ sung, lập kết quả công khai/nội bộ. |
| Lãnh đạo/duyệt | Hồ sơ thuộc đơn vị phụ trách | Duyệt công khai kết quả, trả lại xử lý, xem báo cáo đơn vị. |
| Quản trị hệ thống | Cấu hình hệ thống; dữ liệu nghiệp vụ theo quyền được cấp riêng | Quản lý danh mục, đơn vị, workflow, routing, SLA, tài khoản, audit, AI config. |

## 6. Dữ liệu và bảo vệ thông tin

- Tách dữ liệu người gửi, nội dung phản ánh, attachment, kết quả AI, assignment, timeline, audit và notification thành các nhóm có quyền truy cập riêng.
- Dữ liệu công khai cho người dân chỉ gồm mã phản ánh, trạng thái công khai, mốc xử lý đã duyệt, yêu cầu bổ sung và kết quả công khai.
- Dữ liệu không công khai gồm ghi chú nội bộ, tên cán bộ xử lý nếu không được duyệt hiển thị, confidence AI, rule routing, log kỹ thuật, thông tin nhạy cảm trong attachment.
- Attachment phải kiểm tra MIME thực, phần mở rộng, dung lượng, malware và quyền tải xuống; link tải xuống có thời hạn.
- Audit không ghi password, OTP, token, API key, nội dung file hoặc dữ liệu định danh đầy đủ.

## 7. AI governance

- Mọi inference lưu model name, version, thời điểm, input reference, output, confidence, trạng thái xử lý lỗi và correlation ID.
- AI chỉ đề xuất danh mục, mức ưu tiên, đơn vị và dấu hiệu trùng/khẩn cấp.
- Cán bộ xác nhận chịu trách nhiệm nhãn cuối cùng; khi chỉnh khác AI phải lưu nhãn cũ/mới và lý do.
- Dữ liệu đưa vào training candidate phải được gắn eligibility, loại dữ liệu, căn cứ sử dụng và trạng thái ẩn danh hóa nếu cần.
- Metric AI phải luôn gắn dataset window và model version, không so sánh chéo phiên bản khi tập dữ liệu khác nhau.

## 8. Notification

| Sự kiện | Người nhận | Kênh | Nội dung tối thiểu |
| --- | --- | --- | --- |
| Gửi thành công | Người dân | In-app/email/SMS theo cấu hình | Mã phản ánh, thời điểm gửi, cách tra cứu |
| Yêu cầu bổ sung | Người dân | In-app/email/SMS theo cấu hình | Nội dung cần bổ sung, hạn bổ sung, link xác thực |
| Phân công | Cán bộ xử lý | In-app/email | Mã hồ sơ, hạn xử lý, mức ưu tiên |
| Sắp quá hạn/quá hạn | Cán bộ xử lý, điều phối, lãnh đạo theo rule | In-app/email/SMS | Mã hồ sơ, mốc SLA, hành động cần thực hiện |
| Có kết quả công khai | Người dân | In-app/email/SMS theo cấu hình | Trạng thái kết quả, link xem chi tiết |

## 9. Acceptance checklist

- Mỗi transition trạng thái có actor, điều kiện vào, điều kiện ra, audit và timeline.
- Người dân không thấy dữ liệu nội bộ hoặc confidence AI.
- Cán bộ không thao tác được hồ sơ ngoài scope dù gọi API trực tiếp.
- Routing có fallback và không tạo vòng lặp chuyển đơn vị vô hạn.
- SLA pause/resume có lý do, audit và không làm mất hạn xử lý ban đầu.
- Export dữ liệu áp dụng đúng quyền, masking và audit.
- Các quyết định chưa phê duyệt được dẫn về `SoQuyetDinh.md`.

