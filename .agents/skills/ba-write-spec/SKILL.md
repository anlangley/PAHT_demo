---
name: ba-write-spec
description: Viết mới hoặc chuẩn hóa đặc tả BA Markdown cho một chức năng trong repo tài liệu hệ thống phản ánh. Dùng khi người dùng yêu cầu tạo, tách, sửa, review hoặc chuẩn hóa spec theo contract sáu cột và quy tắc mỗi file quản lý nghiệp vụ của chính màn hình đó.
---

# Viết spec BA

## Đọc trước

1. Đọc `AGENTS.md`.
2. Đọc toàn bộ spec hiện có trong feature đích.
3. Resolve wikilink depth 1 tới `docs/Component_dung_chung/`.
4. Đọc DDL/use case liên quan trong `docs/dbdd/` và `docs/dscn/` nếu có.
5. Dùng `docs/citizen-portal/gui-phan-anh/GuiPhanAnh.md` làm ví dụ về bảng sáu cột, không copy nội dung sang feature khác.

Nếu thiếu DDL, độ dài, nguồn dữ liệu, trạng thái hoặc quyền thao tác: ghi câu hỏi mở; không suy đoán.

## Cấu trúc feature — 5 file

Tạo một folder cho một chức năng, gồm đúng cấu trúc:

- `<Tên nghiệp vụ>.md` — index nghiệp vụ;
- `Màn hình chính.md`;
- `Thêm mới <đối tượng>.md` nếu có thao tác tạo;
- `Cập nhật <đối tượng>.md` nếu có thao tác sửa;
- `Xem chi tiết <đối tượng>.md` nếu có màn hình chi tiết.

Không tạo màn hình không tồn tại trong nghiệp vụ. Nếu chức năng chỉ đọc, ghi rõ lý do thiếu file tạo/cập nhật trong index.

Index phải có sáu section: Thông tin chung; Usecase (danh sách usecase và transaction);
Màn hình chính; Thêm mới; Cập nhật; Xem chi tiết. Transaction dùng câu
`Người dùng X; Hệ thống Y` và cột `Map` trỏ tới section màn hình.

`Màn hình chính.md` phải có: Tiêu đề màn hình; Thông tin tìm kiếm; Màn hình Danh sách;
Button; Phân trang. Bảng danh sách gồm STT, mã dạng link, trạng thái, bốn audit field,
icon thao tác, row actions có điều kiện và thông báo trống.

## Contract bảng field

Dùng đúng header:

```markdown
| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |
|---|---|---|---|---|---|
```

Chỉ dùng loại: `TextInput`, `TextArea`, `Number`, `Select`, `MultiSelect`, `Checkbox`, `Radio`, `DatePicker`, `DateTimePicker`, `FileUpload`, `Button`, `Text`, `ListForm`.

- `Bắt buộc`: `x` hoặc rỗng.
- Field unique: thêm `(U)` sau tên.
- Field lưu DB: `TABLE.COLUMN`.
- Field chỉ đọc: `[Projection: TABLE.COLUMN]`.
- Field tính toán: `[Computed: COUNT CHILD_TABLE]` hoặc công thức thật từ DB design.
- Auto-fill qua nhiều bảng: `TABLE_A.X join TABLE_B.Y -> TABLE_B.Z`.
- Tệp đính kèm: `DOCUMENT_LINK(OBJECT_TYPE='X', LINK_ROLE='ATTACHMENT')`.
- Field không lưu: `—`.
- Field disabled/auto-fill: ghi nguồn dữ liệu và điều kiện trong `Mô tả`.
- Select: ghi danh sách giá trị và điều kiện lọc.
- Placeholder: in đậm trong cột `Mô tả`.
- Không có cột trong DB design: ghi `[CẦN BỔ SUNG DB: <mô tả>]` và đưa vào gap.

## Ownership

- File màn hình nào sở hữu field, button, validation và business rule của màn hình đó.
- File index chỉ mô tả mục tiêu, actor, luồng tổng và wikilink.
- Quy tắc dùng chung đặt tại spec module hoặc `docs/Component_dung_chung/`.
- Không lặp bảng field giữa các file.

## Popup và trạng thái

- Mô tả popup bằng section đánh số như `2.3`, `2.3.1`.
- Ghi tiêu đề, trigger, cách đóng, field, action và phân trang nếu có.
- Thêm `Luồng trạng thái` khi đối tượng có vòng đời; nêu trạng thái nguồn, hành động, trạng thái đích, actor và điều kiện.
- Cross-reference bằng wikilink, ví dụ `[[Màn hình chính]]`, `[[Trình ký]]`.

## Self-review

- [ ] Đúng một feature/folder và ownership rõ.
- [ ] Mọi bảng field có đúng sáu cột.
- [ ] Không có loại dữ liệu ngoài enum.
- [ ] Bắt buộc chỉ là `x` hoặc rỗng.
- [ ] `(U)`, mapping DB, projection và `—` đúng quy ước.
- [ ] Field auto-fill/disabled có nguồn và điều kiện.
- [ ] Popup có trigger, đóng và phân trang.
- [ ] Có luồng trạng thái nếu cần.
- [ ] Transaction dùng cặp Người dùng/Hệ thống và map tới section.
- [ ] Danh sách có mã link, trạng thái, audit field, row action và empty state.
- [ ] Wikilink resolve được.
- [ ] Câu hỏi mở chứa mọi dữ liệu chưa xác định.

## Anti-pattern

| Sai | Đúng |
|---|---|
| Mô tả field bằng văn xuôi rời rạc | Dùng bảng sáu cột |
| Thiếu `Mô tả Database` hoặc `Độ dài` | Ghi mapping thật hoặc `chưa xác định` |
| Field mơ hồ không nêu nguồn | Ghi nguồn, trigger và điều kiện |
| File tổng lặp toàn bộ spec con | File tổng dùng wikilink và ownership |
| Tự đặt bảng/cột DB | Dừng và hỏi BA/DBA |
| Tạo màn hình CRUD mặc định | Chỉ tạo màn hình có trong nghiệp vụ |

## Output

Liệt kê file tạo/sửa, gap, câu hỏi mở và kết quả self-review. Không commit.
