# Hybrid Related UI Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Thiết kế lại 39 prototype trong `modules/` theo 4 cụm liên quan: phản ánh end-to-end, officer workbench, admin operations, admin CRUD/config.

**Architecture:** Tạo shared domain/widget/layout bổ trợ trong `modules/shared/`, sau đó regenerate từng cụm bằng renderer riêng thay vì template đồng loạt. Menu vẫn dùng `modules/shared/menu-config.js`; color giữ nguyên theo `modules/shared/style.css` và token prototype.

**Tech Stack:** Static HTML, vanilla JavaScript, CSS token-safe, Node.js verifier/generator, không npm/CDN/framework.

---

## File Structure

- Create: `modules/shared/report-domain.js` — mock domain dùng chung cho mã phản ánh, timeline, trạng thái public/internal, AI suggestion, SLA, audit.
- Create: `modules/shared/prototype-widgets.js` — helper render case header, timeline, KPI, drawer, metric bars, status tag, toast.
- Create: `modules/shared/prototype-layout.css` — CSS bổ trợ token-safe cho 4 cụm UI, không đổi palette.
- Modify: `scripts/generate-module-prototype.js` — tách renderer theo cluster thay vì một template chung.
- Modify: `scripts/verify-prototype-mvp.js` — kiểm tra shared assets mới và cluster wiring.
- Modify: `modules/citizen-portal/**/index.html|script.js|mock-data.js` — cụm phản ánh end-to-end + auth/profile.
- Modify: `modules/officer-portal/**/index.html|script.js|mock-data.js` — cụm workbench.
- Modify: `modules/system-admin/**/index.html|script.js|mock-data.js` — cụm admin ops + CRUD/config.
- Create: `plans/reports/hybrid-related-ui-coverage.md` — báo cáo coverage sau redesign.

---

### Task 1: Shared Domain And Widgets

**Files:**
- Create: `modules/shared/report-domain.js`
- Create: `modules/shared/prototype-widgets.js`
- Create: `modules/shared/prototype-layout.css`

- [ ] **Step 1: Create shared report domain**

Create `modules/shared/report-domain.js` with:

```javascript
window.REPORT_DOMAIN = {
  reports: [
    {
      reportCode: 'PA-2026-000123',
      publicStatus: 'Đang xử lý',
      internalStatus: 'PENDING_AI_CONFIRM',
      description: 'Ổ gà lớn trước số nhà 125, gây nguy hiểm cho xe máy.',
      locationText: '125 Nguyễn Trãi, phường Thanh Xuân Trung',
      coordinates: '21.0021,105.8152',
      attachments: ['Ảnh hiện trường 1', 'Ảnh hiện trường 2'],
      submittedAt: '21/08/2026 08:30',
      unit: 'Đội hạ tầng đô thị',
      officer: 'Nguyễn Văn Minh',
      sla: 'Sắp quá hạn',
      aiSuggestion: 'Hạ tầng giao thông',
      aiConfidence: 82,
      publicResult: 'Đơn vị xử lý đã tiếp nhận và đang khảo sát.',
      timeline: [
        ['21/08/2026 08:30', 'Người dân gửi phản ánh'],
        ['21/08/2026 08:32', 'Hệ thống ghi nhận mã PA-2026-000123'],
        ['21/08/2026 08:35', 'AI gợi ý phân loại hạ tầng giao thông'],
        ['21/08/2026 09:10', 'Cán bộ tiếp nhận kiểm tra thông tin']
      ],
      audit: [
        ['system.demo', 'Tạo phản ánh', '21/08/2026 08:32'],
        ['officer.demo', 'Tiếp nhận', '21/08/2026 09:10']
      ]
    }
  ],
  internalStatuses: ['NEW', 'PENDING_AI_CONFIRM', 'ASSIGNED', 'IN_PROGRESS', 'NEED_INFO', 'TRANSFERRED', 'DONE'],
  publicStatuses: ['Mới gửi', 'Đang xử lý', 'Cần bổ sung', 'Hoàn thành'],
  units: ['Tổ tiếp nhận', 'Đội hạ tầng đô thị', 'Đội môi trường', 'UBND phường Trung Hòa']
};
```

- [ ] **Step 2: Create shared widgets**

Create `modules/shared/prototype-widgets.js` with:

```javascript
window.PrototypeWidgets = (function () {
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (char) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char];
    });
  }
  function statusClass(status) {
    if (/quá hạn|cần bổ sung|warning|need/i.test(status)) return 'tag-warning';
    if (/lỗi|từ chối|error/i.test(status)) return 'tag-error';
    return 'tag-success';
  }
  function statusTag(status) {
    return '<span class="tag ' + statusClass(status) + '">' + esc(status) + '</span>';
  }
  function caseHeader(report) {
    return '<section class="case-header"><div><div class="breadcrumb">Mã phản ánh</div><h2>' + esc(report.reportCode) + '</h2><p>' + esc(report.description) + '</p></div><div class="case-status">' + statusTag(report.publicStatus || report.internalStatus) + '<span>' + esc(report.locationText) + '</span></div></section>';
  }
  function timeline(items) {
    return '<ol class="case-timeline">' + (items || []).map(function (item) {
      return '<li><strong>' + esc(item[0]) + '</strong><span>' + esc(item[1]) + '</span></li>';
    }).join('') + '</ol>';
  }
  function kpis(items) {
    return '<section class="stats-grid">' + items.map(function (item) {
      return '<div class="stat-card"><div class="stat-num">' + esc(item[1]) + '</div><div class="stat-label">' + esc(item[0]) + '</div></div>';
    }).join('') + '</section>';
  }
  function bars(items) {
    return '<div class="metric-bars">' + items.map(function (item) {
      return '<div class="metric-row"><span>' + esc(item[0]) + '</span><div class="metric-track"><i style="width:' + Number(item[1]) + '%"></i></div><b>' + Number(item[1]) + '%</b></div>';
    }).join('') + '</div>';
  }
  function readonlyGrid(items) {
    return '<div class="readonly-grid">' + items.map(function (item) {
      return '<div class="readonly-field"><div class="form-label">' + esc(item[0]) + '</div><div class="ro-value">' + esc(item[1]) + '</div></div>';
    }).join('') + '</div>';
  }
  function toast(title, message) {
    var toastEl = document.getElementById('toast');
    if (!toastEl) return;
    toastEl.querySelector('.toast-title').textContent = title;
    toastEl.querySelector('.toast-msg').textContent = message;
    toastEl.classList.add('show');
    setTimeout(function () { toastEl.classList.remove('show'); }, 3000);
  }
  return { esc: esc, statusTag: statusTag, caseHeader: caseHeader, timeline: timeline, kpis: kpis, bars: bars, readonlyGrid: readonlyGrid, toast: toast };
})();
```

- [ ] **Step 3: Create token-safe layout CSS**

Create `modules/shared/prototype-layout.css` with only allowed token values:

```css
.case-header{display:flex;justify-content:space-between;gap:24px;margin:0 24px 16px;padding:16px;border:1px solid #e8eaf0;border-radius:8px;background:#ffffff}
.case-header h2{margin:4px 0 8px;font-size:20px;color:#0f172a}
.case-header p{margin:0;color:#4b5563;font-size:13px}
.case-status{display:flex;flex-direction:column;gap:8px;align-items:flex-end;color:#6b7280;font-size:12px}
.case-timeline{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}
.case-timeline li{display:grid;grid-template-columns:24% 1fr;gap:12px;padding:8px 0;border-bottom:1px solid #f3f4f6;font-size:13px}
.metric-bars{display:flex;flex-direction:column;gap:12px}
.metric-row{display:grid;grid-template-columns:24% 1fr 12%;gap:12px;align-items:center;font-size:13px;color:#374151}
.metric-track{height:12px;background:#f0f2f5;border-radius:100px;overflow:hidden}
.metric-track i{display:block;height:100%;background:#105E96;border-radius:100px}
.workbench-shell{display:grid;grid-template-columns:1fr 40%;gap:16px;padding:0 24px 24px}
.workbench-detail{border:1px solid #e8eaf0;border-radius:8px;background:#ffffff;padding:16px}
.ops-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;padding:0 24px 24px}
@media(max-width:900px){.case-header,.workbench-shell,.ops-grid{display:block}.case-status{align-items:flex-start;margin-top:12px}}
```

- [ ] **Step 4: Syntax check**

Run:

```powershell
node --check modules/shared/report-domain.js
node --check modules/shared/prototype-widgets.js
```

Expected: both commands exit `0`.

---

### Task 2: Citizen End-To-End Redesign

**Files:**
- Modify: `modules/citizen-portal/gui-phan-anh/index.html`
- Modify: `modules/citizen-portal/chon-vi-tri/index.html`
- Modify: `modules/citizen-portal/gui-thanh-cong/index.html`
- Modify: `modules/citizen-portal/phan-anh-cua-toi/index.html`
- Modify: `modules/citizen-portal/tra-cuu-phan-anh/index.html`
- Modify: `modules/citizen-portal/chi-tiet-phan-anh/index.html`
- Modify: `modules/citizen-portal/ai-phan-tich/index.html`
- Modify: corresponding `script.js` and `mock-data.js`

- [ ] **Step 1: Update HTML wiring for citizen case pages**

For each citizen case page, include:

```html
<link rel="stylesheet" href="../../shared/prototype-layout.css">
<script src="../../shared/report-domain.js"></script>
<script src="../../shared/prototype-widgets.js"></script>
```

For auth pages under `auth/*`, use `../../../shared/prototype-layout.css` and do not load `report-domain.js` unless needed.

- [ ] **Step 2: Redesign citizen case pages**

Each case page must render:

- shared case header using `PrototypeWidgets.caseHeader(report)`.
- timeline using `PrototypeWidgets.timeline(report.timeline)`.
- primary page-specific section:
  - `gui-phan-anh`: submit form/wizard.
  - `chon-vi-tri`: address + coordinate confirmation.
  - `gui-thanh-cong`: receipt and next-step cards.
  - `phan-anh-cua-toi`: list of reports.
  - `tra-cuu-phan-anh`: lookup form.
  - `chi-tiet-phan-anh`: public detail and result.
  - `ai-phan-tich`: AI explanation for citizen-facing transparency.

- [ ] **Step 3: Verify citizen cluster**

Run:

```powershell
node scripts/verify-prototype-mvp.js
rg -n 'report-domain.js|prototype-widgets.js|prototype-layout.css' modules/citizen-portal
rg -n 'https?://|MENU_CONFIG\s*=|\bBCA\b|business-document-bca|Bộ Công an' modules/citizen-portal
```

Expected: verifier passes; shared asset scan has hits on case pages; forbidden scan has no hits.

---

### Task 3: Officer Workbench Redesign

**Files:**
- Modify: `modules/officer-portal/dashboard/**`
- Modify: `modules/officer-portal/tiep-nhan-phan-anh/**`
- Modify: `modules/officer-portal/xac-nhan-phan-loai/**`
- Modify: `modules/officer-portal/phan-cong-xu-ly/**`
- Modify: `modules/officer-portal/cong-viec-cua-toi/**`
- Modify: `modules/officer-portal/xu-ly-phan-anh/**`
- Modify: `modules/officer-portal/chuyen-don-vi/**`
- Modify: `modules/officer-portal/tra-cuu-ho-so/**`

- [ ] **Step 1: Update HTML wiring for officer pages**

Each officer workbench page includes:

```html
<link rel="stylesheet" href="../../shared/prototype-layout.css">
<script src="../../shared/report-domain.js"></script>
<script src="../../shared/prototype-widgets.js"></script>
```

- [ ] **Step 2: Redesign officer layout**

Each officer page uses:

- `PrototypeWidgets.kpis()` for queue/SLA/AI counters.
- `.workbench-shell` with left queue table and right detail panel.
- internal status display using `REPORT_DOMAIN.internalStatuses`.
- action bar matching page purpose: tiếp nhận, xác nhận AI, phân công, xử lý, chuyển đơn vị.

- [ ] **Step 3: Verify officer cluster**

Run:

```powershell
node scripts/verify-prototype-mvp.js
rg -n 'workbench-shell|report-domain.js|prototype-widgets.js' modules/officer-portal
rg -n 'https?://|MENU_CONFIG\s*=|\bBCA\b|business-document-bca|Bộ Công an' modules/officer-portal
```

Expected: verifier passes; workbench/shared scan has hits; forbidden scan has no hits.

---

### Task 4: Admin Operations Redesign

**Files:**
- Modify: `modules/system-admin/dashboard/**`
- Modify: `modules/system-admin/quan-ly-phan-anh/**`
- Modify: `modules/system-admin/ai-monitoring/**`
- Modify: `modules/system-admin/sla-escalation/**`
- Modify: `modules/system-admin/thong-bao/**`
- Modify: `modules/system-admin/bao-cao-thong-ke/**`
- Modify: `modules/system-admin/audit-log/**`
- Modify: `modules/system-admin/workflow/**`
- Modify: `modules/system-admin/console/**`

- [ ] **Step 1: Update HTML wiring for admin ops pages**

Each admin ops page includes:

```html
<link rel="stylesheet" href="../../shared/prototype-layout.css">
<script src="../../shared/report-domain.js"></script>
<script src="../../shared/prototype-widgets.js"></script>
```

- [ ] **Step 2: Redesign admin ops layout**

Each admin ops page uses:

- KPI overview with `PrototypeWidgets.kpis()`.
- metric bars with `PrototypeWidgets.bars()`.
- `.ops-grid` for alert list + drill-down table.
- audit/operation cards based on shared report domain.

- [ ] **Step 3: Verify admin ops cluster**

Run:

```powershell
node scripts/verify-prototype-mvp.js
rg -n 'ops-grid|metric-bars|report-domain.js|prototype-widgets.js' modules/system-admin
rg -n 'https?://|MENU_CONFIG\s*=|\bBCA\b|business-document-bca|Bộ Công an' modules/system-admin
```

Expected: verifier passes; ops/shared scan has hits; forbidden scan has no hits.

---

### Task 5: Admin CRUD And Auth/Form Redesign

**Files:**
- Modify: `modules/system-admin/quan-ly-danh-muc/**`
- Modify: `modules/system-admin/quan-ly-don-vi/**`
- Modify: `modules/system-admin/routing-rule/**`
- Modify: `modules/system-admin/quan-ly-nguoi-dung/**`
- Modify: `modules/system-admin/quan-ly-can-bo/**`
- Modify: `modules/system-admin/quan-ly-vai-tro/**`
- Modify: `modules/system-admin/quan-ly-quyen/**`
- Modify: `modules/system-admin/cau-hinh-ai/**`
- Modify: `modules/system-admin/cau-hinh-he-thong/**`
- Modify: `modules/citizen-portal/auth/**`
- Modify: `modules/citizen-portal/ho-so-ca-nhan/**`
- Modify: `modules/officer-portal/auth/dang-nhap/**`

- [ ] **Step 1: Update CRUD/form layouts**

Admin CRUD pages keep filter/table/modal but must add:

- clear title and business-specific fields.
- audit section.
- validation inline.
- action labels matching feature.

Auth/profile pages use compact form cards and privacy copy; do not use ops/workbench layout.

- [ ] **Step 2: Verify CRUD/form cluster**

Run:

```powershell
node scripts/verify-prototype-mvp.js
rg -n 'readonly-grid|form-section-title|modal|audit|dữ liệu cá nhân' modules/system-admin modules/citizen-portal/auth modules/officer-portal/auth
rg -n 'https?://|MENU_CONFIG\s*=|\bBCA\b|business-document-bca|Bộ Công an' modules/system-admin modules/citizen-portal/auth modules/officer-portal/auth
```

Expected: verifier passes; form/audit scan has hits; forbidden scan has no hits.

---

### Task 6: Final Verification And Report

**Files:**
- Modify: `scripts/verify-prototype-mvp.js`
- Create: `plans/reports/hybrid-related-ui-coverage.md`

- [ ] **Step 1: Extend verifier for cluster assets**

Update `scripts/verify-prototype-mvp.js` so it checks:

- every feature still has `index.html`, `script.js`, `mock-data.js`.
- every feature HTML includes shared menu/style and `renderSidebar();`.
- cluster pages include `prototype-layout.css`.
- citizen case/officer/admin ops pages include `report-domain.js` and `prototype-widgets.js`.
- no network URL, no inline `MENU_CONFIG`, no BCA strong terms.

- [ ] **Step 2: Run final verification**

Run:

```powershell
node scripts/verify-prototype-mvp.js
rg -n 'https?://|MENU_CONFIG\s*=|\bBCA\b|business-document-bca|Bộ Công an' modules/citizen-portal modules/officer-portal modules/system-admin
rg -n '#[0-9A-Fa-f]{3,6}|[0-9]+px' -g 'index.html' modules/citizen-portal modules/officer-portal modules/system-admin
$files = Get-ChildItem -Recurse -File modules -Include script.js,mock-data.js | Where-Object { $_.FullName -match 'modules\\(citizen-portal|officer-portal|system-admin)\\' }; foreach ($file in $files) { node --check $file.FullName; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE } }
```

Expected:

- verifier exits `0`.
- forbidden scan has no hits.
- feature HTML token scan has no hits or only allowed token values.
- JS syntax check exits `0`.

- [ ] **Step 3: Write coverage report**

Create `plans/reports/hybrid-related-ui-coverage.md`:

```markdown
# Hybrid Related UI Coverage

## Coverage

- Citizen end-to-end: redesigned.
- Officer workbench: redesigned.
- Admin operations: redesigned.
- Admin CRUD/config/auth: redesigned.
- Total prototype scope: 39/39.

## Verification

- Static verifier: PASS.
- Forbidden URL / inline menu / BCA scan: PASS.
- Feature HTML token scan: PASS.
- JavaScript syntax: PASS.

## Notes

- Color design giữ nguyên theo `modules/shared/style.css`.
- Shared domain/widget được dùng để liên kết các màn hình liên quan.
- Không commit.
```

---

## Self-Review

- Spec coverage: plan covers all 4 hybrid clusters plus shared assets and final verification.
- Placeholder scan: no deferred or ambiguous task remains.
- File consistency: shared files are referenced consistently as `report-domain.js`, `prototype-widgets.js`, `prototype-layout.css`.
- Constraint coverage: no npm/CDN/framework, no menu inline, no palette change, no commit.
