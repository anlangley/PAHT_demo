# Prototype feature file guide

Ngày: 2026-08-21

Tài liệu này mô tả từng file chức năng trong prototype `modules`: nó hoạt động như thế nào, tác dụng gì và dùng để làm gì.

## Quy ước chung

- Một chức năng nằm trong `modules/<module>/<feature>/` và gồm `index.html`, `mock-data.js`, `script.js`.
- `index.html` chỉ giữ shell HTML, layout host và nạp shared assets; không inline menu config, không gọi mạng.
- `mock-data.js` là nguồn dữ liệu mock theo trang; muốn đổi nội dung UI cụ thể thì sửa `scripts/prototype-page-designs.json` rồi chạy lại generator.
- `script.js` là renderer chung được generate cho từng trang; logic render dựa vào `PAGE_DESIGN.layout` và các mảng `fields`, `filters`, `columns`, `cards`, `steps`, `actions`.
- `modules/shared/menu-config.js` và `modules/shared/menu.js` điều khiển menu; feature page chỉ set `ACTIVE_MODULE` và `ACTIVE_ITEM_KEY`.
- `modules/shared/report-domain.js` cung cấp domain mock dùng chung cho timeline/KPI/audit; `modules/shared/prototype-widgets.js` và `modules/shared/prototype-layout.css` cung cấp helper/lớp UI dùng chung.

## Citizen Portal — Người dân

### Trang chủ người dân — `citizen-portal/trang-chu`

**Tác dụng**
- Cổng gửi và theo dõi phản ánh hiện trường dành cho người dân.
- Layout `citizen-landing`: Landing page điều hướng dịch vụ công, hiển thị CTA, hướng dẫn, KPI và phản ánh gần đây.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Mô tả sự việc, Đính kèm hình ảnh, Chọn vị trí, Theo dõi xử lý
- Field nhập liệu: Không áp dụng ở trang này.
- Bộ lọc: Mã phản ánh, Trạng thái
- Cột dữ liệu: Mã, Nội dung, Trạng thái, SLA
- Hành động: Gửi phản ánh, Tra cứu
- Trạng thái rỗng: Chưa có phản ánh công khai phù hợp.

**Các file chức năng**
- `modules/citizen-portal/trang-chu/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="citizen-landing"` để menu/trình render biết trang đang mở.
- `modules/citizen-portal/trang-chu/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/citizen-portal/trang-chu/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

### Đăng ký tài khoản — `citizen-portal/auth/dang-ky`

**Tác dụng**
- Tạo tài khoản người dân và xác thực OTP mock.
- Layout `auth-register`: Màn hình đăng ký dạng wizard, tách thông tin liên hệ và OTP mock.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Thông tin liên hệ, Xác thực OTP
- Field nhập liệu: Họ tên, Số điện thoại, Email, Mật khẩu, Mã OTP, Đồng ý điều khoản
- Bộ lọc: Không áp dụng ở trang này.
- Cột dữ liệu: Không áp dụng ở trang này.
- Hành động: Gửi OTP, Hoàn tất đăng ký
- Trạng thái rỗng: Nhập đủ thông tin để kích hoạt bước OTP.

**Các file chức năng**
- `modules/citizen-portal/auth/dang-ky/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="auth-register"` để menu/trình render biết trang đang mở.
- `modules/citizen-portal/auth/dang-ky/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/citizen-portal/auth/dang-ky/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

### Đăng nhập người dân — `citizen-portal/auth/dang-nhap`

**Tác dụng**
- Đăng nhập để gửi và theo dõi phản ánh cá nhân.
- Layout `auth-login`: Màn hình đăng nhập có form xác thực, card hướng dẫn và validate mock.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Không áp dụng ở trang này.
- Field nhập liệu: Email hoặc số điện thoại, Mật khẩu
- Bộ lọc: Không áp dụng ở trang này.
- Cột dữ liệu: Không áp dụng ở trang này.
- Hành động: Đăng nhập, Đăng ký
- Trạng thái rỗng: Thông tin đăng nhập chưa được nhập.

**Các file chức năng**
- `modules/citizen-portal/auth/dang-nhap/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="auth-login"` để menu/trình render biết trang đang mở.
- `modules/citizen-portal/auth/dang-nhap/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/citizen-portal/auth/dang-nhap/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

### Quên mật khẩu — `citizen-portal/auth/quen-mat-khau`

**Tác dụng**
- Khôi phục mật khẩu theo flow contact, OTP và mật khẩu mới.
- Layout `auth-recovery`: Màn hình khôi phục mật khẩu dạng nhiều bước contact, OTP và mật khẩu mới.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Xác nhận liên hệ, Nhập OTP, Tạo mật khẩu mới
- Field nhập liệu: Email hoặc số điện thoại, Mã OTP, Mật khẩu mới
- Bộ lọc: Không áp dụng ở trang này.
- Cột dữ liệu: Không áp dụng ở trang này.
- Hành động: Gửi OTP, Đổi mật khẩu
- Trạng thái rỗng: Nhập liên hệ để bắt đầu khôi phục.

**Các file chức năng**
- `modules/citizen-portal/auth/quen-mat-khau/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="auth-recovery"` để menu/trình render biết trang đang mở.
- `modules/citizen-portal/auth/quen-mat-khau/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/citizen-portal/auth/quen-mat-khau/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

### Gửi phản ánh hiện trường — `citizen-portal/gui-phan-anh`

**Tác dụng**
- Wizard tạo phản ánh với nội dung, ảnh, vị trí và xác nhận.
- Layout `citizen-wizard`: Wizard gửi phản ánh, gom field bắt buộc, bước xử lý và khối kiểm tra trước khi gửi.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Nội dung, Hình ảnh, Vị trí, Xác nhận
- Field nhập liệu: Loại phản ánh, Mô tả, Ảnh đính kèm, Địa chỉ, Tọa độ
- Bộ lọc: Không áp dụng ở trang này.
- Cột dữ liệu: Không áp dụng ở trang này.
- Hành động: Lưu nháp, Gửi phản ánh
- Trạng thái rỗng: Chưa có dữ liệu phản ánh được nhập.

**Các file chức năng**
- `modules/citizen-portal/gui-phan-anh/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="citizen-wizard"` để menu/trình render biết trang đang mở.
- `modules/citizen-portal/gui-phan-anh/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/citizen-portal/gui-phan-anh/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

### Chọn vị trí phản ánh — `citizen-portal/chon-vi-tri`

**Tác dụng**
- Chọn địa chỉ và tọa độ trên bản đồ mock.
- Layout `citizen-location`: Split layout gồm form địa chỉ và bản đồ mock để xác nhận tọa độ phản ánh.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Không áp dụng ở trang này.
- Field nhập liệu: Tỉnh/Thành phố, Quận/Huyện, Địa chỉ chi tiết, Tọa độ
- Bộ lọc: Không áp dụng ở trang này.
- Cột dữ liệu: Không áp dụng ở trang này.
- Hành động: Tìm vị trí, Xác nhận
- Trạng thái rỗng: Chưa chọn vị trí phản ánh.

**Các file chức năng**
- `modules/citizen-portal/chon-vi-tri/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="citizen-location"` để menu/trình render biết trang đang mở.
- `modules/citizen-portal/chon-vi-tri/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/citizen-portal/chon-vi-tri/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

### Phân tích đa phương thức — `citizen-portal/ai-phan-tich`

**Tác dụng**
- Minh bạch gợi ý AI trước khi cán bộ xác nhận nghiệp vụ.
- Layout `citizen-transparency`: Trang minh bạch AI, nhấn mạnh gợi ý phân tích không thay quyết định cán bộ.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Không áp dụng ở trang này.
- Field nhập liệu: Không áp dụng ở trang này.
- Bộ lọc: Không áp dụng ở trang này.
- Cột dữ liệu: Tín hiệu, Kết quả, Độ tin cậy, Ghi chú
- Hành động: Xem giải thích, Mở hồ sơ
- Trạng thái rỗng: Chưa có kết quả AI cho phản ánh này.

**Các file chức năng**
- `modules/citizen-portal/ai-phan-tich/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="citizen-transparency"` để menu/trình render biết trang đang mở.
- `modules/citizen-portal/ai-phan-tich/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/citizen-portal/ai-phan-tich/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

### Gửi phản ánh thành công — `citizen-portal/gui-thanh-cong`

**Tác dụng**
- Biên nhận mã phản ánh và hướng dẫn theo dõi.
- Layout `citizen-receipt`: Biên nhận sau khi gửi, hiển thị mã phản ánh và timeline bước tiếp theo.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Đã tiếp nhận, Phân loại, Xử lý, Công khai kết quả
- Field nhập liệu: Không áp dụng ở trang này.
- Bộ lọc: Không áp dụng ở trang này.
- Cột dữ liệu: Không áp dụng ở trang này.
- Hành động: Sao chép mã, Xem chi tiết
- Trạng thái rỗng: Không có biên nhận phản ánh.

**Các file chức năng**
- `modules/citizen-portal/gui-thanh-cong/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="citizen-receipt"` để menu/trình render biết trang đang mở.
- `modules/citizen-portal/gui-thanh-cong/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/citizen-portal/gui-thanh-cong/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

### Phản ánh của tôi — `citizen-portal/phan-anh-cua-toi`

**Tác dụng**
- Danh sách phản ánh cá nhân theo trạng thái và SLA.
- Layout `citizen-list`: Danh sách phản ánh cá nhân có filter, bảng kết quả, detail nhanh và timeline.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Không áp dụng ở trang này.
- Field nhập liệu: Không áp dụng ở trang này.
- Bộ lọc: Từ khóa, Trạng thái, Khoảng thời gian
- Cột dữ liệu: Mã, Nội dung, Trạng thái, Cập nhật cuối
- Hành động: Lọc, Mở chi tiết
- Trạng thái rỗng: Không có phản ánh cá nhân phù hợp bộ lọc.

**Các file chức năng**
- `modules/citizen-portal/phan-anh-cua-toi/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="citizen-list"` để menu/trình render biết trang đang mở.
- `modules/citizen-portal/phan-anh-cua-toi/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/citizen-portal/phan-anh-cua-toi/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

### Tra cứu phản ánh — `citizen-portal/tra-cuu-phan-anh`

**Tác dụng**
- Tra cứu trạng thái công khai bằng mã phản ánh.
- Layout `citizen-lookup`: Tra cứu công khai bằng mã phản ánh và thông tin xác minh tối thiểu.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Không áp dụng ở trang này.
- Field nhập liệu: Mã phản ánh, Số điện thoại xác minh
- Bộ lọc: Không áp dụng ở trang này.
- Cột dữ liệu: Mã, Trạng thái, Đơn vị xử lý, Dự kiến hoàn tất
- Hành động: Tra cứu, Xem chi tiết
- Trạng thái rỗng: Nhập mã phản ánh để xem kết quả.

**Các file chức năng**
- `modules/citizen-portal/tra-cuu-phan-anh/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="citizen-lookup"` để menu/trình render biết trang đang mở.
- `modules/citizen-portal/tra-cuu-phan-anh/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/citizen-portal/tra-cuu-phan-anh/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

### Chi tiết phản ánh — `citizen-portal/chi-tiet-phan-anh`

**Tác dụng**
- Thông tin phản ánh, timeline xử lý và kết quả công khai.
- Layout `citizen-detail`: Trang chi tiết phản ánh với header hồ sơ, timeline và thông tin read-only.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Đã gửi, Tiếp nhận, Đang xử lý, Hoàn tất
- Field nhập liệu: Không áp dụng ở trang này.
- Bộ lọc: Không áp dụng ở trang này.
- Cột dữ liệu: Không áp dụng ở trang này.
- Hành động: Tải biên nhận, Theo dõi
- Trạng thái rỗng: Không tìm thấy phản ánh.

**Các file chức năng**
- `modules/citizen-portal/chi-tiet-phan-anh/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="citizen-detail"` để menu/trình render biết trang đang mở.
- `modules/citizen-portal/chi-tiet-phan-anh/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/citizen-portal/chi-tiet-phan-anh/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

### Hồ sơ cá nhân — `citizen-portal/ho-so-ca-nhan`

**Tác dụng**
- Quản lý thông tin cá nhân, kênh thông báo và consent.
- Layout `profile-form`: Form hồ sơ cá nhân, kênh thông báo, consent và audit mock.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Không áp dụng ở trang này.
- Field nhập liệu: Họ tên, Số điện thoại, Email, Địa chỉ, Kênh nhận thông báo, Đồng ý xử lý dữ liệu
- Bộ lọc: Không áp dụng ở trang này.
- Cột dữ liệu: Không áp dụng ở trang này.
- Hành động: Lưu hồ sơ, Hủy thay đổi
- Trạng thái rỗng: Chưa có thay đổi hồ sơ.

**Các file chức năng**
- `modules/citizen-portal/ho-so-ca-nhan/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="profile-form"` để menu/trình render biết trang đang mở.
- `modules/citizen-portal/ho-so-ca-nhan/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/citizen-portal/ho-so-ca-nhan/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

## Officer Portal — Cán bộ xử lý

### Đăng nhập cán bộ — `officer-portal/auth/dang-nhap`

**Tác dụng**
- Đăng nhập theo tài khoản, đơn vị và vai trò xử lý.
- Layout `officer-login`: Đăng nhập cán bộ theo tài khoản, đơn vị, vai trò và kiểm tra quyền mock.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Không áp dụng ở trang này.
- Field nhập liệu: Tài khoản cán bộ, Mật khẩu, Đơn vị, Vai trò
- Bộ lọc: Không áp dụng ở trang này.
- Cột dữ liệu: Không áp dụng ở trang này.
- Hành động: Đăng nhập, Kiểm tra quyền
- Trạng thái rỗng: Chưa chọn vai trò xử lý.

**Các file chức năng**
- `modules/officer-portal/auth/dang-nhap/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="officer-login"` để menu/trình render biết trang đang mở.
- `modules/officer-portal/auth/dang-nhap/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/officer-portal/auth/dang-nhap/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

### Dashboard cán bộ xử lý — `officer-portal/dashboard`

**Tác dụng**
- Workbench tổng quan queue, SLA và hồ sơ cần xử lý.
- Layout `officer-dashboard`: Workbench tổng quan cho cán bộ, gồm queue, SLA, detail drawer và thao tác nhanh.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Không áp dụng ở trang này.
- Field nhập liệu: Không áp dụng ở trang này.
- Bộ lọc: Đơn vị, Trạng thái, SLA
- Cột dữ liệu: Mã, Loại, Trạng thái, SLA
- Hành động: Mở hồ sơ, Nhận xử lý
- Trạng thái rỗng: Không có hồ sơ đang chờ trong queue.

**Các file chức năng**
- `modules/officer-portal/dashboard/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="officer-dashboard"` để menu/trình render biết trang đang mở.
- `modules/officer-portal/dashboard/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/officer-portal/dashboard/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

### Tiếp nhận phản ánh — `officer-portal/tiep-nhan-phan-anh`

**Tác dụng**
- Kiểm tra phản ánh mới và quyết định tiếp nhận.
- Layout `officer-queue`: Queue tiếp nhận phản ánh mới, phục vụ tiếp nhận, từ chối hoặc yêu cầu bổ sung.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Không áp dụng ở trang này.
- Field nhập liệu: Không áp dụng ở trang này.
- Bộ lọc: Loại phản ánh, Địa bàn, Độ đầy đủ
- Cột dữ liệu: Mã, Người gửi, Độ đầy đủ, SLA
- Hành động: Tiếp nhận, Từ chối, Yêu cầu bổ sung
- Trạng thái rỗng: Không còn phản ánh mới cần tiếp nhận.

**Các file chức năng**
- `modules/officer-portal/tiep-nhan-phan-anh/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="officer-queue"` để menu/trình render biết trang đang mở.
- `modules/officer-portal/tiep-nhan-phan-anh/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/officer-portal/tiep-nhan-phan-anh/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

### Xác nhận phân loại AI — `officer-portal/xac-nhan-phan-loai`

**Tác dụng**
- Đối chiếu AI gợi ý với dữ liệu thực tế trước khi phân loại.
- Layout `officer-ai-review`: Workspace xác nhận phân loại AI, cho phép xác nhận hoặc override có lý do.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Không áp dụng ở trang này.
- Field nhập liệu: Không áp dụng ở trang này.
- Bộ lọc: Confidence, Loại AI, Địa bàn
- Cột dữ liệu: Mã, AI đề xuất, Confidence, Quyết định
- Hành động: Xác nhận, Override, Ghi lý do
- Trạng thái rỗng: Không có hồ sơ cần xác nhận AI.

**Các file chức năng**
- `modules/officer-portal/xac-nhan-phan-loai/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="officer-ai-review"` để menu/trình render biết trang đang mở.
- `modules/officer-portal/xac-nhan-phan-loai/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/officer-portal/xac-nhan-phan-loai/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

### Phân công xử lý — `officer-portal/phan-cong-xu-ly`

**Tác dụng**
- Gán phản ánh cho đơn vị/cán bộ xử lý và thiết lập SLA.
- Layout `officer-assignment`: Màn phân công đơn vị/cán bộ xử lý, kèm SLA và audit thao tác.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Không áp dụng ở trang này.
- Field nhập liệu: Đơn vị xử lý, Cán bộ phụ trách, SLA, Ghi chú phân công
- Bộ lọc: Không áp dụng ở trang này.
- Cột dữ liệu: Mã, Loại, Đơn vị đề xuất, SLA
- Hành động: Phân công, Đổi đơn vị
- Trạng thái rỗng: Không có hồ sơ chờ phân công.

**Các file chức năng**
- `modules/officer-portal/phan-cong-xu-ly/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="officer-assignment"` để menu/trình render biết trang đang mở.
- `modules/officer-portal/phan-cong-xu-ly/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/officer-portal/phan-cong-xu-ly/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

### Công việc của tôi — `officer-portal/cong-viec-cua-toi`

**Tác dụng**
- Task board cá nhân theo trạng thái xử lý.
- Layout `officer-taskboard`: Task board cá nhân theo cột trạng thái xử lý.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Không áp dụng ở trang này.
- Field nhập liệu: Không áp dụng ở trang này.
- Bộ lọc: Trạng thái, SLA, Từ khóa
- Cột dữ liệu: Mã, Nhiệm vụ, Trạng thái, Hạn xử lý
- Hành động: Nhận việc, Cập nhật tiến độ
- Trạng thái rỗng: Không có công việc phù hợp.

**Các file chức năng**
- `modules/officer-portal/cong-viec-cua-toi/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="officer-taskboard"` để menu/trình render biết trang đang mở.
- `modules/officer-portal/cong-viec-cua-toi/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/officer-portal/cong-viec-cua-toi/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

### Xử lý phản ánh — `officer-portal/xu-ly-phan-anh`

**Tác dụng**
- Workspace ghi nhận xử lý, kết quả dự thảo và công khai.
- Layout `officer-processing`: Workspace xử lý phản ánh, ghi chú, lưu nháp, hoàn tất và công khai kết quả.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Không áp dụng ở trang này.
- Field nhập liệu: Ghi chú xử lý, Kết quả dự thảo, File kết quả, Trạng thái công khai
- Bộ lọc: Không áp dụng ở trang này.
- Cột dữ liệu: Mã, Nội dung, Trạng thái, Kết quả
- Hành động: Lưu nháp, Hoàn tất, Công khai
- Trạng thái rỗng: Chọn hồ sơ để bắt đầu xử lý.

**Các file chức năng**
- `modules/officer-portal/xu-ly-phan-anh/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="officer-processing"` để menu/trình render biết trang đang mở.
- `modules/officer-portal/xu-ly-phan-anh/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/officer-portal/xu-ly-phan-anh/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

### Chuyển đơn vị — `officer-portal/chuyen-don-vi`

**Tác dụng**
- Chuyển phản ánh sang đơn vị phù hợp và giữ lịch sử SLA.
- Layout `officer-transfer`: Flow chuyển đơn vị xử lý, bắt buộc lý do và giữ lịch sử SLA.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Không áp dụng ở trang này.
- Field nhập liệu: Đơn vị hiện tại, Đơn vị đích, Lý do chuyển, Ghi chú SLA
- Bộ lọc: Không áp dụng ở trang này.
- Cột dữ liệu: Mã, Đơn vị hiện tại, Đề xuất, SLA
- Hành động: Chuyển đơn vị, Hủy chuyển
- Trạng thái rỗng: Không có hồ sơ cần chuyển đơn vị.

**Các file chức năng**
- `modules/officer-portal/chuyen-don-vi/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="officer-transfer"` để menu/trình render biết trang đang mở.
- `modules/officer-portal/chuyen-don-vi/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/officer-portal/chuyen-don-vi/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

### Tra cứu hồ sơ — `officer-portal/tra-cuu-ho-so`

**Tác dụng**
- Tra cứu nội bộ nâng cao kèm timeline và audit read-only.
- Layout `officer-search`: Tra cứu hồ sơ nội bộ nâng cao, có timeline và audit read-only.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Không áp dụng ở trang này.
- Field nhập liệu: Không áp dụng ở trang này.
- Bộ lọc: Mã, Người gửi, Đơn vị, Trạng thái
- Cột dữ liệu: Mã, Người gửi, Đơn vị, Audit cuối
- Hành động: Tra cứu, Xem audit
- Trạng thái rỗng: Không có hồ sơ phù hợp điều kiện tìm kiếm.

**Các file chức năng**
- `modules/officer-portal/tra-cuu-ho-so/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="officer-search"` để menu/trình render biết trang đang mở.
- `modules/officer-portal/tra-cuu-ho-so/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/officer-portal/tra-cuu-ho-so/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

## System Admin — Quản trị hệ thống

### Dashboard quản trị hệ thống — `system-admin/dashboard`

**Tác dụng**
- Tổng quan KPI, SLA, AI, bottleneck và cảnh báo vận hành.
- Layout `admin-dashboard`: Dashboard quản trị KPI, SLA, AI, bottleneck và cảnh báo vận hành.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Không áp dụng ở trang này.
- Field nhập liệu: Không áp dụng ở trang này.
- Bộ lọc: Kỳ báo cáo, Đơn vị, Loại phản ánh
- Cột dữ liệu: Chỉ số, Giá trị, Xu hướng, Ngưỡng
- Hành động: Lọc dashboard, Drilldown
- Trạng thái rỗng: Không có dữ liệu dashboard cho bộ lọc.

**Các file chức năng**
- `modules/system-admin/dashboard/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="admin-dashboard"` để menu/trình render biết trang đang mở.
- `modules/system-admin/dashboard/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/system-admin/dashboard/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

### Quản lý phản ánh — `system-admin/quan-ly-phan-anh`

**Tác dụng**
- Giám sát phản ánh toàn hệ thống và điều phối không sửa ngầm nội dung.
- Layout `admin-supervision`: Giám sát phản ánh toàn hệ thống, xem và điều phối nhưng không sửa ngầm nội dung.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Không áp dụng ở trang này.
- Field nhập liệu: Không áp dụng ở trang này.
- Bộ lọc: Mã, Đơn vị, Trạng thái, SLA
- Cột dữ liệu: Mã, Đơn vị, Trạng thái, Hành động
- Hành động: Xem hồ sơ, Điều phối
- Trạng thái rỗng: Không có phản ánh phù hợp.

**Các file chức năng**
- `modules/system-admin/quan-ly-phan-anh/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="admin-supervision"` để menu/trình render biết trang đang mở.
- `modules/system-admin/quan-ly-phan-anh/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/system-admin/quan-ly-phan-anh/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

### Quản lý danh mục — `system-admin/quan-ly-danh-muc`

**Tác dụng**
- Quản trị danh mục nghiệp vụ và trạng thái sử dụng.
- Layout `admin-crud`: CRUD quản trị dữ liệu nền, có form nhập, bảng dữ liệu và audit preview.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Không áp dụng ở trang này.
- Field nhập liệu: Mã danh mục, Tên danh mục, Nhóm, Trạng thái
- Bộ lọc: Không áp dụng ở trang này.
- Cột dữ liệu: Mã, Tên, Nhóm, Trạng thái
- Hành động: Thêm mới, Lưu, Khóa
- Trạng thái rỗng: Chưa có danh mục phù hợp.

**Các file chức năng**
- `modules/system-admin/quan-ly-danh-muc/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="admin-crud"` để menu/trình render biết trang đang mở.
- `modules/system-admin/quan-ly-danh-muc/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/system-admin/quan-ly-danh-muc/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

### Quản lý đơn vị — `system-admin/quan-ly-don-vi`

**Tác dụng**
- Quản lý đơn vị xử lý theo cấp, địa bàn và trạng thái.
- Layout `admin-crud`: CRUD quản trị dữ liệu nền, có form nhập, bảng dữ liệu và audit preview.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Không áp dụng ở trang này.
- Field nhập liệu: Mã đơn vị, Tên đơn vị, Cấp đơn vị, Địa bàn, Trạng thái
- Bộ lọc: Không áp dụng ở trang này.
- Cột dữ liệu: Mã, Tên đơn vị, Cấp, Địa bàn
- Hành động: Thêm đơn vị, Lưu, Tạm dừng
- Trạng thái rỗng: Không có đơn vị phù hợp.

**Các file chức năng**
- `modules/system-admin/quan-ly-don-vi/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="admin-crud"` để menu/trình render biết trang đang mở.
- `modules/system-admin/quan-ly-don-vi/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/system-admin/quan-ly-don-vi/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

### Quy tắc định tuyến — `system-admin/routing-rule`

**Tác dụng**
- Rule builder điều kiện phản ánh, đơn vị xử lý và SLA áp dụng.
- Layout `admin-routing`: Rule builder điều kiện định tuyến, đơn vị nhận và SLA.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Không áp dụng ở trang này.
- Field nhập liệu: Điều kiện, Đơn vị nhận, SLA, Độ ưu tiên
- Bộ lọc: Không áp dụng ở trang này.
- Cột dữ liệu: Điều kiện, Đơn vị, SLA, Ưu tiên
- Hành động: Preview định tuyến, Lưu rule
- Trạng thái rỗng: Chưa có rule định tuyến phù hợp.

**Các file chức năng**
- `modules/system-admin/routing-rule/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="admin-routing"` để menu/trình render biết trang đang mở.
- `modules/system-admin/routing-rule/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/system-admin/routing-rule/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

### Quản lý người dùng — `system-admin/quan-ly-nguoi-dung`

**Tác dụng**
- Quản lý tài khoản, trạng thái khóa và thao tác reset mock.
- Layout `admin-users`: Quản lý tài khoản người dùng, khóa/mở khóa/reset mock.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Không áp dụng ở trang này.
- Field nhập liệu: Tên đăng nhập, Email, Nhóm người dùng, Trạng thái
- Bộ lọc: Không áp dụng ở trang này.
- Cột dữ liệu: Tài khoản, Email, Nhóm, Trạng thái
- Hành động: Khóa, Mở khóa, Reset mật khẩu
- Trạng thái rỗng: Không có người dùng phù hợp.

**Các file chức năng**
- `modules/system-admin/quan-ly-nguoi-dung/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="admin-users"` để menu/trình render biết trang đang mở.
- `modules/system-admin/quan-ly-nguoi-dung/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/system-admin/quan-ly-nguoi-dung/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

### Quản lý cán bộ — `system-admin/quan-ly-can-bo`

**Tác dụng**
- Quản lý hồ sơ cán bộ, đơn vị và vai trò xử lý.
- Layout `admin-officers`: Quản lý hồ sơ cán bộ, đơn vị, vai trò và trạng thái.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Không áp dụng ở trang này.
- Field nhập liệu: Mã cán bộ, Họ tên, Đơn vị, Vai trò, Trạng thái
- Bộ lọc: Không áp dụng ở trang này.
- Cột dữ liệu: Mã, Họ tên, Đơn vị, Vai trò
- Hành động: Gán đơn vị, Gán vai trò, Khóa
- Trạng thái rỗng: Không có cán bộ phù hợp.

**Các file chức năng**
- `modules/system-admin/quan-ly-can-bo/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="admin-officers"` để menu/trình render biết trang đang mở.
- `modules/system-admin/quan-ly-can-bo/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/system-admin/quan-ly-can-bo/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

### Quản lý vai trò — `system-admin/quan-ly-vai-tro`

**Tác dụng**
- Thiết lập vai trò và nhóm quyền tương ứng.
- Layout `admin-roles`: Quản lý vai trò và nhóm quyền.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Không áp dụng ở trang này.
- Field nhập liệu: Mã vai trò, Tên vai trò, Mô tả, Nhóm quyền
- Bộ lọc: Không áp dụng ở trang này.
- Cột dữ liệu: Mã, Vai trò, Nhóm quyền, Trạng thái
- Hành động: Thêm vai trò, Gán quyền, Lưu
- Trạng thái rỗng: Không có vai trò phù hợp.

**Các file chức năng**
- `modules/system-admin/quan-ly-vai-tro/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="admin-roles"` để menu/trình render biết trang đang mở.
- `modules/system-admin/quan-ly-vai-tro/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/system-admin/quan-ly-vai-tro/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

### Quản lý quyền — `system-admin/quan-ly-quyen`

**Tác dụng**
- Ma trận quyền theo module và vai trò.
- Layout `admin-permissions`: Ma trận quyền theo vai trò/module, cho phép bật tắt quyền mock.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Không áp dụng ở trang này.
- Field nhập liệu: Vai trò, Module, Quyền xem, Quyền thao tác, Quyền cấu hình
- Bộ lọc: Không áp dụng ở trang này.
- Cột dữ liệu: Module, Xem, Thao tác, Cấu hình
- Hành động: Lưu ma trận, Sao chép quyền
- Trạng thái rỗng: Chưa chọn vai trò để xem ma trận quyền.

**Các file chức năng**
- `modules/system-admin/quan-ly-quyen/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="admin-permissions"` để menu/trình render biết trang đang mở.
- `modules/system-admin/quan-ly-quyen/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/system-admin/quan-ly-quyen/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

### AI Monitoring — `system-admin/ai-monitoring`

**Tác dụng**
- Theo dõi sức khỏe AI, confidence, fallback và lỗi mô hình.
- Layout `admin-ai-monitoring`: Theo dõi sức khỏe AI, confidence, fallback và queue low-confidence.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Không áp dụng ở trang này.
- Field nhập liệu: Không áp dụng ở trang này.
- Bộ lọc: Model, Version, Confidence, Lỗi
- Cột dữ liệu: Mã, Model, Confidence, Fallback
- Hành động: Lọc queue, Mở log AI
- Trạng thái rỗng: Không có cảnh báo AI phù hợp.

**Các file chức năng**
- `modules/system-admin/ai-monitoring/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="admin-ai-monitoring"` để menu/trình render biết trang đang mở.
- `modules/system-admin/ai-monitoring/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/system-admin/ai-monitoring/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

### Cấu hình AI — `system-admin/cau-hinh-ai`

**Tác dụng**
- Cấu hình model, ngưỡng confidence và fallback nghiệp vụ.
- Layout `admin-ai-config`: Cấu hình model AI, confidence threshold và fallback.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Không áp dụng ở trang này.
- Field nhập liệu: Model, Ngưỡng confidence, Fallback rule, Trạng thái
- Bộ lọc: Không áp dụng ở trang này.
- Cột dữ liệu: Tham số, Giá trị, Ngưỡng, Ảnh hưởng
- Hành động: Preview ảnh hưởng, Lưu cấu hình
- Trạng thái rỗng: Chưa có tham số AI được chọn.

**Các file chức năng**
- `modules/system-admin/cau-hinh-ai/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="admin-ai-config"` để menu/trình render biết trang đang mở.
- `modules/system-admin/cau-hinh-ai/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/system-admin/cau-hinh-ai/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

### SLA & Escalation — `system-admin/sla-escalation`

**Tác dụng**
- Cấu hình SLA, cảnh báo quá hạn và preview escalation.
- Layout `admin-sla`: Cấu hình SLA/escalation, preview rule và phản ánh bị ảnh hưởng.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Không áp dụng ở trang này.
- Field nhập liệu: Loại phản ánh, SLA, Cấp cảnh báo, Đơn vị nhận
- Bộ lọc: Không áp dụng ở trang này.
- Cột dữ liệu: Rule, SLA, Escalation, Ảnh hưởng
- Hành động: Preview escalation, Lưu rule
- Trạng thái rỗng: Không có rule SLA phù hợp.

**Các file chức năng**
- `modules/system-admin/sla-escalation/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="admin-sla"` để menu/trình render biết trang đang mở.
- `modules/system-admin/sla-escalation/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/system-admin/sla-escalation/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

### Thông báo — `system-admin/thong-bao`

**Tác dụng**
- Quản lý template, kênh gửi và trạng thái delivery.
- Layout `admin-notification`: Quản lý template thông báo, kênh gửi, preview và gửi thử mock.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Không áp dụng ở trang này.
- Field nhập liệu: Template, Kênh gửi, Biến nội dung, Trạng thái
- Bộ lọc: Không áp dụng ở trang này.
- Cột dữ liệu: Template, Kênh, Delivery, Trạng thái
- Hành động: Preview, Gửi thử, Bật/Tắt
- Trạng thái rỗng: Không có template thông báo phù hợp.

**Các file chức năng**
- `modules/system-admin/thong-bao/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="admin-notification"` để menu/trình render biết trang đang mở.
- `modules/system-admin/thong-bao/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/system-admin/thong-bao/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

### Báo cáo & thống kê — `system-admin/bao-cao-thong-ke`

**Tác dụng**
- Báo cáo theo kỳ, đơn vị, loại phản ánh và drilldown token-safe.
- Layout `admin-report`: Báo cáo thống kê theo kỳ, đơn vị, loại phản ánh và drilldown mock.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Không áp dụng ở trang này.
- Field nhập liệu: Không áp dụng ở trang này.
- Bộ lọc: Kỳ, Đơn vị, Loại phản ánh
- Cột dữ liệu: Chỉ tiêu, Kỳ này, Kỳ trước, Chênh lệch
- Hành động: Xuất báo cáo, Drilldown
- Trạng thái rỗng: Không có dữ liệu báo cáo phù hợp.

**Các file chức năng**
- `modules/system-admin/bao-cao-thong-ke/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="admin-report"` để menu/trình render biết trang đang mở.
- `modules/system-admin/bao-cao-thong-ke/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/system-admin/bao-cao-thong-ke/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

### Nhật ký hệ thống — `system-admin/audit-log`

**Tác dụng**
- Nhật ký bất biến theo actor, action, object và thời gian.
- Layout `admin-audit`: Nhật ký bất biến theo actor, action, object và thời gian.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Không áp dụng ở trang này.
- Field nhập liệu: Không áp dụng ở trang này.
- Bộ lọc: Actor, Action, Object, Thời gian
- Cột dữ liệu: Thời gian, Actor, Action, Object
- Hành động: Lọc audit, Xem chi tiết
- Trạng thái rỗng: Không có audit log phù hợp.

**Các file chức năng**
- `modules/system-admin/audit-log/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="admin-audit"` để menu/trình render biết trang đang mở.
- `modules/system-admin/audit-log/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/system-admin/audit-log/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

### Cấu hình hệ thống — `system-admin/cau-hinh-he-thong`

**Tác dụng**
- Quản lý tham số hệ thống và ghi nhận audit thay đổi.
- Layout `admin-system-config`: Cấu hình tham số hệ thống kèm audit thay đổi.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Không áp dụng ở trang này.
- Field nhập liệu: Mã tham số, Giá trị, Phạm vi, Trạng thái
- Bộ lọc: Không áp dụng ở trang này.
- Cột dữ liệu: Tham số, Giá trị, Phạm vi, Audit
- Hành động: Lưu cấu hình, Khôi phục mặc định
- Trạng thái rỗng: Chưa chọn tham số hệ thống.

**Các file chức năng**
- `modules/system-admin/cau-hinh-he-thong/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="admin-system-config"` để menu/trình render biết trang đang mở.
- `modules/system-admin/cau-hinh-he-thong/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/system-admin/cau-hinh-he-thong/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

### Workflow — `system-admin/workflow`

**Tác dụng**
- Mô phỏng state machine và transition của phản ánh.
- Layout `admin-workflow`: Workflow/state editor mock cho trạng thái và transition phản ánh.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Không áp dụng ở trang này.
- Field nhập liệu: Trạng thái nguồn, Trạng thái đích, Điều kiện, Vai trò được phép
- Bộ lọc: Không áp dụng ở trang này.
- Cột dữ liệu: Từ, Đến, Điều kiện, Vai trò
- Hành động: Thêm transition, Kiểm tra luồng
- Trạng thái rỗng: Chưa có transition workflow phù hợp.

**Các file chức năng**
- `modules/system-admin/workflow/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="admin-workflow"` để menu/trình render biết trang đang mở.
- `modules/system-admin/workflow/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/system-admin/workflow/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

### System Admin Console — `system-admin/console`

**Tác dụng**
- Command center nhóm vận hành hệ thống, AI, SLA và audit.
- Layout `admin-console`: Command center gom nhóm vận hành, cấu hình, bảo mật và audit.

**Dùng để làm gì**
- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.
- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.
- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.

**Hoạt động nghiệp vụ trên giao diện**
- Bước/flow: Không áp dụng ở trang này.
- Field nhập liệu: Không áp dụng ở trang này.
- Bộ lọc: Không áp dụng ở trang này.
- Cột dữ liệu: Không áp dụng ở trang này.
- Hành động: Mở dashboard, Kiểm tra audit
- Trạng thái rỗng: Chọn nhóm chức năng để bắt đầu.

**Các file chức năng**
- `modules/system-admin/console/index.html`: file shell tĩnh của trang. File này khai báo `DECISION RECORD`, nạp `style.css`, `prototype-layout.css`, shared menu, `report-domain.js`, `prototype-widgets.js`, `mock-data.js`, `script.js`; đồng thời đặt `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY` và `data-page-layout="admin-console"` để menu/trình render biết trang đang mở.
- `modules/system-admin/console/mock-data.js`: file dữ liệu mock của trang. File này khai báo `PAGE_CONFIG`, `PAGE_DESIGN` và `PAGE_ROWS`; trong đó `PAGE_DESIGN` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.
- `modules/system-admin/console/script.js`: file render giao diện. File này đọc `PAGE_DESIGN` và `PAGE_ROWS`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có `data-required="true"` bằng alert prototype.

**Ghi chú giới hạn prototype**
- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.
- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.

## Cách cập nhật đúng

1. Sửa metadata nghiệp vụ ở `scripts/prototype-page-designs.json`.
2. Chạy `node scripts/generate-module-prototype.js` để regenerate 39 feature.
3. Chạy `node scripts/verify-prototype-mvp.js` để kiểm tra layout marker, shared asset, menu, guard nội dung ngoại lai/network và số lượng feature.
4. Nếu thêm feature mới, cập nhật `scripts/prototype-full-scope.json`, `scripts/prototype-page-designs.json` và `modules/shared/menu-config.js` cùng lúc.
