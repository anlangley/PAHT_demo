# Page-by-page UI coverage report

Ngày: 2026-08-21

## Phạm vi

- 39 prototype đã regenerate theo `scripts/prototype-page-designs.json`.
- Ba nhóm giữ nguyên: `citizen-portal`, `officer-portal`, `system-admin`.
- Không chỉnh sửa `models`.
- Không đưa nội dung BCA hoặc `business-document-bca`.

## Kết quả thiết kế

| Nhóm | Số trang | Hướng UI |
| --- | ---: | --- |
| Citizen Portal | 12 | Landing, auth, wizard gửi phản ánh, tra cứu, detail, profile/privacy |
| Officer Portal | 9 | Login, dashboard workbench, queue tiếp nhận, AI review, phân công, task board, xử lý, chuyển đơn vị, tra cứu nội bộ |
| System Admin | 18 | Console, dashboard vận hành, supervision, AI monitoring, SLA, thông báo, báo cáo, audit, workflow, CRUD và permission matrix |

## Coverage chức năng giao diện

- Mỗi trang có `data-page-layout` riêng, phản ánh đúng nghiệp vụ chính.
- Mỗi trang có `PAGE_DESIGN` trong `mock-data.js` gồm title, summary, layout, action, field/filter/column/card/step tương ứng.
- `script.js` render động theo `PAGE_DESIGN`: hero, cards, stepper, form/filter, table/list, case drawer, timeline, KPI, metric bar, board, permission matrix.
- Button mock có validate trường bắt buộc bằng `data-required="true"` và phản hồi thao tác bằng alert prototype.
- Trang nghiệp vụ nhạy cảm có audit/timeline/detail read-only ở UI mock.

## Verification

Đã chạy:

```powershell
node --check scripts/generate-module-prototype.js
node --check scripts/verify-prototype-mvp.js
node scripts/generate-module-prototype.js
node scripts/verify-prototype-mvp.js
rg -n "https?://|MENU_CONFIG\s*=|\bBCA\b|business-document-bca|Bộ Công an" modules/citizen-portal modules/officer-portal modules/system-admin
rg -n "#[0-9A-Fa-f]{3,6}|[0-9]+px" -g "index.html" modules/citizen-portal modules/officer-portal modules/system-admin
node --check modules/**/script.js
node --check modules/**/mock-data.js
```

Kết quả:

- `PASS prototype page-specific static verification (39 features)`
- Không phát hiện URL mạng, inline `MENU_CONFIG`, BCA, `business-document-bca`.
- Không phát hiện hardcoded hex/px trong `index.html`.
- Toàn bộ generated `script.js` và `mock-data.js` pass syntax check.

## File nguồn chính

- Spec thiết kế từng trang: `docs/superpowers/specs/2026-08-21-page-by-page-ui-design.md`
- Config sinh UI: `scripts/prototype-page-designs.json`
- Generator: `scripts/generate-module-prototype.js`
- Verifier: `scripts/verify-prototype-mvp.js`
- UI shared bổ sung: `modules/shared/prototype-layout.css`
