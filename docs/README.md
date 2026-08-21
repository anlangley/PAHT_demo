# Docs

Cấu trúc mirror `models/`; mỗi chức năng có một file `.md` mô tả spec và business rules.

Mọi spec màn hình phải được đọc cùng các tài liệu bắt buộc:

- [`00-kien-truc/DacTaNghiepVuChung.md`](00-kien-truc/DacTaNghiepVuChung.md): vòng đời, phân quyền, dữ liệu, SLA, audit, trạng thái UI và tiêu chí nghiệm thu dùng chung.
- [`00-kien-truc/NghiepVuEndToEnd.md`](00-kien-truc/NghiepVuEndToEnd.md): baseline nghiệp vụ xuyên suốt từ người dân gửi phản ánh đến cán bộ xử lý, công khai kết quả và đóng hồ sơ.
- [`00-kien-truc/CanCuDoiChieu.md`](00-kien-truc/CanCuDoiChieu.md): nguồn công khai và quy định dùng để đối chiếu nghiệp vụ.
- [`00-kien-truc/SoQuyetDinh.md`](00-kien-truc/SoQuyetDinh.md): các vấn đề chưa đủ căn cứ để tự quyết định.

Thứ tự ưu tiên: quyết định đã phê duyệt → spec màn hình → đặc tả dùng chung → prototype. Prototype minh họa hành vi, không phải nguồn quy tắc nghiệp vụ cuối cùng.
