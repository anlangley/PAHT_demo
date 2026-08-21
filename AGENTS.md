# PHẢN ÁNH HIỆN TRƯỜNG — repo tài liệu & prototype

Repo này KHÔNG phải application code. Nội dung: spec BA (Markdown) + prototype HTML tĩnh.
Không build, không framework, không CDN. Prototype mở trực tiếp bằng Live Server.

## Bắt buộc đọc trước khi tạo/sửa bất kỳ file HTML nào

Đọc đủ 5 file, không skim:
- docs/rule/prototype/HTML_DESIGN_SYSTEM.md      # token — nguồn duy nhất cho hex/px
- docs/rule/prototype/HTML_LAYOUT_RULES.md       # layout pattern + pre-flight checklist
- docs/rule/prototype/HTML_COMPONENT_RULES.md    # component + field classification
- docs/rule/prototype/HTML_GENERATION_RULES.md   # workflow 9 bước + smoke test + anti-pattern
- docs/rule/prototype/HTML_GENERATION_CONTEXT.md # context đã cắt theo spec (nếu có)

## Ràng buộc cứng (vi phạm = reject)

- KHÔNG hardcode hex/px ngoài bảng token trong HTML_DESIGN_SYSTEM.md.
- KHÔNG dùng spacing ngoài scale 4 / 6 / 8 / 12 / 16 / 24 / 40.
- KHÔNG đổi font-family.
- Prototype phải chạy standalone: không npm, không import từ mạng.
- Menu render từ modules/shared/menu.js đọc window.MENU_CONFIG — KHÔNG inline MENU_CONFIG,
  KHÔNG hardcode menu item trong HTML.
- Field spec không đủ thông tin → render placeholder + ghi vào decision record. KHÔNG bịa.
- Thiếu thông tin ở bước PRE-FLIGHT → DỪNG và hỏi. KHÔNG tự quyết.
- Mọi file HTML mới phải có decision-record comment block ở đầu file.

## Spec BA — input contract

1 chức năng = đúng 1 folder trong `docs/<module>/<feature>/`, gồm 5 file:

1. `<Tên nghiệp vụ>.md` — index: thông tin chung, usecase, transaction và mục lục wikilink.
2. `Màn hình chính.md` — danh sách, tìm kiếm, bảng, button và phân trang.
3. `Thêm mới <đối tượng>.md`.
4. `Cập nhật <đối tượng>.md`.
5. `Xem chi tiết <đối tượng>.md`.

Nếu nghiệp vụ thực sự không có một trong ba màn CRUD, index phải ghi rõ lý do và
không được tạo màn hình giả để đủ số lượng.

Mọi bảng field dùng đúng 6 cột:
| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |

- Loại dữ liệu ∈ {TextInput, TextArea, Number, Select, MultiSelect, Checkbox, Radio,
  DatePicker, DateTimePicker, FileUpload, Button, Text, ListForm}
- Bắt buộc = "x" hoặc rỗng. "(U)" sau tên field = unique.
- Mô tả Database nhận một trong các dạng:
  - `TABLE.COLUMN` — lưu trực tiếp.
  - `[Projection: TABLE.COLUMN]` — chỉ đọc/join ra.
  - `[Computed: COUNT CHILD_TABLE]` — giá trị tính toán.
  - `TABLE_A.X join TABLE_B.Y -> TABLE_B.Z` — đường join tường minh.
  - `DOCUMENT_LINK(OBJECT_TYPE='X', LINK_ROLE='ATTACHMENT')` — liên kết tệp.
  - `—` — không lưu DB.
- Cột không tồn tại trong DB design phải ghi `[CẦN BỔ SUNG DB: <mô tả>]`; không bịa.
- Field disable/auto-fill phải nêu nguồn và điều kiện; Select phải nêu danh sách giá trị
  và điều kiện lọc; placeholder phải in đậm trong cột Mô tả.
- Transaction viết theo cặp `Người dùng <hành động>; Hệ thống <phản hồi>` và có cột
  `Map` trỏ tới section màn hình tương ứng.
- Cross-reference bằng wikilink Obsidian: [[Màn hình chính]], [[Trình ký]]

## Layout repo

docs/design/design-system.html   # nguồn chân lý token
docs/rule/prototype/             # rule nạp làm context
docs/<module>/<feature>/         # spec BA
docs/Component_dung_chung/       # spec component tái dùng
docs/dbdd/  docs/dscn/           # DDL, usecase xlsx
modules/index.html               # portal
modules/shared/                  # style.css, menu-config.js, menu.js, pickers.js
modules/<module>/<feature>/      # index.html, script.js, mock-data.js
artifacts/test/<feature>/        # testcase xlsx, spec-ir.json, coverage-report.md
plans/reports/                   # report mỗi lần gen/verify
.agents/skills/                  # workflow Codex dùng chung cho repo

## Workflow Codex của project

- `ba-write-spec`: viết hoặc chuẩn hóa spec BA theo contract 6 cột.
- `ba-gen-prototype`: sinh prototype từ một feature spec sau khi pre-flight đạt.
- `ba-verify-prototype`: chạy smoke test và đối chiếu spec ↔ prototype.

Các skill nằm tại `.agents/skills/` để Codex tự phát hiện trong repo. Custom prompt
`~/.codex/prompts/` đã deprecated và không phải nguồn chân lý của team.

## Không tự commit

Chỉ commit khi tôi yêu cầu rõ. Commit message 1 dòng, không body.
