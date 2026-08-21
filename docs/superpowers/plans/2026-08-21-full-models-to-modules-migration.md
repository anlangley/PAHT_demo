# Full Models To Modules Migration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Hoàn thiện 39 prototype/spec nghiệp vụ trong `modules/` từ `models` cũ và `docs` mới, giữ nguyên color design theo `modules`.

**Architecture:** Làm hybrid theo batch: chuẩn hóa verifier và inventory trước, sau đó sinh lại prototype theo 5 pattern dùng chung. `models` chỉ là nguồn tham khảo UI/hành vi; `docs` là nguồn nghiệp vụ; `modules` là đích chạy thật với shared menu/style.

**Tech Stack:** Static HTML, CSS dùng `modules/shared/style.css`, vanilla JavaScript, Node.js verifier standalone, không npm/CDN/framework.

---

## File Structure

- Modify: `docs/superpowers/specs/2026-08-21-full-models-to-modules-migration-design.md` — ghi ràng buộc màu giữ theo `modules`.
- Create: `scripts/prototype-full-scope.json` — danh sách 39 feature, spec path, model path, module path, pattern.
- Replace: `scripts/verify-prototype-mvp.js` — nâng thành verifier full scope, vẫn giữ backward-compatible command.
- Create: `plans/reports/full-prototype-inventory.md` — inventory model/spec/module và trạng thái migrate.
- Modify: `modules/shared/menu-config.js` — bật feature khi module target đã có đủ `index.html`, `script.js`, `mock-data.js`.
- Create/Modify: `docs/<module>/<feature>/*.md` — chuẩn hóa spec theo nghiệp vụ, chỉ khi thiếu/không khớp.
- Create/Modify: `modules/<module>/<feature>/index.html` — HTML standalone có decision record, shared style/menu.
- Create/Modify: `modules/<module>/<feature>/script.js` — interaction mock, validation, filter, state transition.
- Create/Modify: `modules/<module>/<feature>/mock-data.js` — dữ liệu mẫu đủ trạng thái chính.
- Create: `plans/reports/full-prototype-coverage.md` — coverage report cuối.

---

### Task 1: Scope Inventory And Verifier

**Files:**
- Create: `scripts/prototype-full-scope.json`
- Modify: `scripts/verify-prototype-mvp.js`
- Create: `plans/reports/full-prototype-inventory.md`

- [ ] **Step 1: Create full scope JSON**

Write `scripts/prototype-full-scope.json` with this exact structure and all 39 target entries:

```json
{
  "features": [
    { "module": "citizen-portal", "feature": "trang-chu", "pattern": "citizen-status-list", "spec": "docs/citizen-portal/trang-chu/TrangChu.md", "model": "models/citizen-portal/trang-chu", "target": "modules/citizen-portal/trang-chu" },
    { "module": "citizen-portal", "feature": "auth/dang-ky", "pattern": "citizen-form-wizard", "spec": "docs/citizen-portal/auth/dang-ky/DangKy.md", "model": "models/citizen-portal/auth/dang-ky", "target": "modules/citizen-portal/auth/dang-ky" },
    { "module": "citizen-portal", "feature": "auth/dang-nhap", "pattern": "citizen-form-wizard", "spec": "docs/citizen-portal/auth/dang-nhap/DangNhap.md", "model": "models/citizen-portal/auth/dang-nhap", "target": "modules/citizen-portal/auth/dang-nhap" },
    { "module": "citizen-portal", "feature": "auth/quen-mat-khau", "pattern": "citizen-form-wizard", "spec": "docs/citizen-portal/auth/quen-mat-khau/QuenMatKhau.md", "model": "models/citizen-portal/auth/quen-mat-khau", "target": "modules/citizen-portal/auth/quen-mat-khau" },
    { "module": "citizen-portal", "feature": "gui-phan-anh", "pattern": "citizen-form-wizard", "spec": "docs/citizen-portal/gui-phan-anh/GuiPhanAnh.md", "model": "models/citizen-portal/gui-phan-anh", "target": "modules/citizen-portal/gui-phan-anh" },
    { "module": "citizen-portal", "feature": "chon-vi-tri", "pattern": "citizen-form-wizard", "spec": "docs/citizen-portal/chon-vi-tri/ChonViTri.md", "model": "models/citizen-portal/chon-vi-tri", "target": "modules/citizen-portal/chon-vi-tri" },
    { "module": "citizen-portal", "feature": "ai-phan-tich", "pattern": "citizen-status-list", "spec": "docs/citizen-portal/ai-phan-tich/AIPhanTich.md", "model": "models/citizen-portal/ai-phan-tich", "target": "modules/citizen-portal/ai-phan-tich" },
    { "module": "citizen-portal", "feature": "gui-thanh-cong", "pattern": "citizen-status-list", "spec": "docs/citizen-portal/gui-thanh-cong/GuiThanhCong.md", "model": "models/citizen-portal/gui-thanh-cong", "target": "modules/citizen-portal/gui-thanh-cong" },
    { "module": "citizen-portal", "feature": "phan-anh-cua-toi", "pattern": "citizen-status-list", "spec": "docs/citizen-portal/phan-anh-cua-toi/PhanAnhCuaToi.md", "model": "models/citizen-portal/phan-anh-cua-toi", "target": "modules/citizen-portal/phan-anh-cua-toi" },
    { "module": "citizen-portal", "feature": "tra-cuu-phan-anh", "pattern": "citizen-status-list", "spec": "docs/citizen-portal/tra-cuu-phan-anh/TraCuuPhanAnh.md", "model": "models/citizen-portal/tra-cuu-phan-anh", "target": "modules/citizen-portal/tra-cuu-phan-anh" },
    { "module": "citizen-portal", "feature": "chi-tiet-phan-anh", "pattern": "citizen-status-list", "spec": "docs/citizen-portal/chi-tiet-phan-anh/ChiTietPhanAnh.md", "model": "models/citizen-portal/chi-tiet-phan-anh", "target": "modules/citizen-portal/chi-tiet-phan-anh" },
    { "module": "citizen-portal", "feature": "ho-so-ca-nhan", "pattern": "admin-crud", "spec": "docs/citizen-portal/ho-so-ca-nhan/HoSoCaNhan.md", "model": "models/citizen-portal/ho-so-ca-nhan", "target": "modules/citizen-portal/ho-so-ca-nhan" },

    { "module": "officer-portal", "feature": "auth/dang-nhap", "pattern": "citizen-form-wizard", "spec": "docs/officer-portal/auth/dang-nhap/DangNhap.md", "model": "models/officer-portal/auth/dang-nhap", "target": "modules/officer-portal/auth/dang-nhap" },
    { "module": "officer-portal", "feature": "dashboard", "pattern": "officer-workbench", "spec": "docs/officer-portal/dashboard/DashboardCanBo.md", "model": "models/officer-portal/dashboard", "target": "modules/officer-portal/dashboard" },
    { "module": "officer-portal", "feature": "tiep-nhan-phan-anh", "pattern": "officer-workbench", "spec": "docs/officer-portal/tiep-nhan-phan-anh/TiepNhanPhanAnh.md", "model": "models/officer-portal/tiep-nhan-phan-anh", "target": "modules/officer-portal/tiep-nhan-phan-anh" },
    { "module": "officer-portal", "feature": "xac-nhan-phan-loai", "pattern": "officer-workbench", "spec": "docs/officer-portal/xac-nhan-phan-loai/XacNhanPhanLoai.md", "model": "models/officer-portal/xac-nhan-phan-loai", "target": "modules/officer-portal/xac-nhan-phan-loai" },
    { "module": "officer-portal", "feature": "phan-cong-xu-ly", "pattern": "officer-workbench", "spec": "docs/officer-portal/phan-cong-xu-ly/PhanCongXuLy.md", "model": "models/officer-portal/phan-cong-xu-ly", "target": "modules/officer-portal/phan-cong-xu-ly" },
    { "module": "officer-portal", "feature": "cong-viec-cua-toi", "pattern": "officer-workbench", "spec": "docs/officer-portal/cong-viec-cua-toi/CongViecCuaToi.md", "model": "models/officer-portal/cong-viec-cua-toi", "target": "modules/officer-portal/cong-viec-cua-toi" },
    { "module": "officer-portal", "feature": "xu-ly-phan-anh", "pattern": "officer-workbench", "spec": "docs/officer-portal/xu-ly-phan-anh/XuLyPhanAnh.md", "model": "models/officer-portal/xu-ly-phan-anh", "target": "modules/officer-portal/xu-ly-phan-anh" },
    { "module": "officer-portal", "feature": "chuyen-don-vi", "pattern": "officer-workbench", "spec": "docs/officer-portal/chuyen-don-vi/ChuyenDonVi.md", "model": "models/officer-portal/chuyen-don-vi", "target": "modules/officer-portal/chuyen-don-vi" },
    { "module": "officer-portal", "feature": "tra-cuu-ho-so", "pattern": "officer-workbench", "spec": "docs/officer-portal/tra-cuu-ho-so/TraCuuHoSo.md", "model": "models/officer-portal/tra-cuu-ho-so", "target": "modules/officer-portal/tra-cuu-ho-so" },

    { "module": "system-admin", "feature": "dashboard", "pattern": "admin-ops", "spec": "docs/system-admin/dashboard/Dashboard.md", "model": "models/system-admin/dashboard", "target": "modules/system-admin/dashboard" },
    { "module": "system-admin", "feature": "quan-ly-phan-anh", "pattern": "admin-ops", "spec": "docs/system-admin/quan-ly-phan-anh/QuanLyPhanAnh.md", "model": null, "target": "modules/system-admin/quan-ly-phan-anh" },
    { "module": "system-admin", "feature": "quan-ly-danh-muc", "pattern": "admin-crud", "spec": "docs/system-admin/quan-ly-danh-muc/QuanLyDanhMuc.md", "model": "models/system-admin/quan-ly-danh-muc", "target": "modules/system-admin/quan-ly-danh-muc" },
    { "module": "system-admin", "feature": "quan-ly-don-vi", "pattern": "admin-crud", "spec": "docs/system-admin/quan-ly-don-vi/QuanLyDonVi.md", "model": "models/system-admin/quan-ly-don-vi", "target": "modules/system-admin/quan-ly-don-vi" },
    { "module": "system-admin", "feature": "routing-rule", "pattern": "admin-crud", "spec": "docs/system-admin/routing-rule/RoutingRule.md", "model": "models/system-admin/routing-rule", "target": "modules/system-admin/routing-rule" },
    { "module": "system-admin", "feature": "quan-ly-nguoi-dung", "pattern": "admin-crud", "spec": "docs/system-admin/quan-ly-nguoi-dung/QuanLyNguoiDung.md", "model": "models/system-admin/quan-ly-nguoi-dung", "target": "modules/system-admin/quan-ly-nguoi-dung" },
    { "module": "system-admin", "feature": "quan-ly-can-bo", "pattern": "admin-crud", "spec": "docs/system-admin/quan-ly-can-bo/QuanLyCanBo.md", "model": "models/system-admin/quan-ly-can-bo", "target": "modules/system-admin/quan-ly-can-bo" },
    { "module": "system-admin", "feature": "quan-ly-vai-tro", "pattern": "admin-crud", "spec": "docs/system-admin/quan-ly-vai-tro/QuanLyVaiTro.md", "model": "models/system-admin/quan-ly-vai-tro", "target": "modules/system-admin/quan-ly-vai-tro" },
    { "module": "system-admin", "feature": "quan-ly-quyen", "pattern": "admin-crud", "spec": "docs/system-admin/quan-ly-quyen/QuanLyQuyen.md", "model": "models/system-admin/quan-ly-quyen", "target": "modules/system-admin/quan-ly-quyen" },
    { "module": "system-admin", "feature": "ai-monitoring", "pattern": "admin-ops", "spec": "docs/system-admin/ai-monitoring/AIMonitoring.md", "model": null, "target": "modules/system-admin/ai-monitoring" },
    { "module": "system-admin", "feature": "cau-hinh-ai", "pattern": "admin-crud", "spec": "docs/system-admin/cau-hinh-ai/CauHinhAi.md", "model": "models/system-admin/cau-hinh-ai", "target": "modules/system-admin/cau-hinh-ai" },
    { "module": "system-admin", "feature": "sla-escalation", "pattern": "admin-ops", "spec": "docs/system-admin/sla-escalation/SlaEscalation.md", "model": null, "target": "modules/system-admin/sla-escalation" },
    { "module": "system-admin", "feature": "thong-bao", "pattern": "admin-ops", "spec": "docs/system-admin/thong-bao/ThongBao.md", "model": null, "target": "modules/system-admin/thong-bao" },
    { "module": "system-admin", "feature": "bao-cao-thong-ke", "pattern": "admin-ops", "spec": "docs/system-admin/bao-cao-thong-ke/BaoCaoThongKe.md", "model": null, "target": "modules/system-admin/bao-cao-thong-ke" },
    { "module": "system-admin", "feature": "audit-log", "pattern": "admin-ops", "spec": "docs/system-admin/audit-log/AuditLog.md", "model": "models/system-admin/audit-log", "target": "modules/system-admin/audit-log" },
    { "module": "system-admin", "feature": "cau-hinh-he-thong", "pattern": "admin-crud", "spec": "docs/system-admin/cau-hinh-he-thong/CauHinhHeThong.md", "model": "models/system-admin/cau-hinh-he-thong", "target": "modules/system-admin/cau-hinh-he-thong" },
    { "module": "system-admin", "feature": "workflow", "pattern": "admin-ops", "spec": "docs/system-admin/workflow/Workflow.md", "model": "models/system-admin/workflow", "target": "modules/system-admin/workflow" },
    { "module": "system-admin", "feature": "console", "pattern": "admin-ops", "spec": "docs/system-admin/SystemAdminConsole.md", "model": "models/system-admin", "target": "modules/system-admin/console" }
  ]
}
```

- [ ] **Step 2: Replace verifier with full-scope checks**

Replace `scripts/verify-prototype-mvp.js` with a Node script that:

```javascript
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const scope = JSON.parse(fs.readFileSync(path.join(root, 'scripts/prototype-full-scope.json'), 'utf8'));
let failures = 0;

function fail(message) {
  failures += 1;
  console.error(`FAIL ${message}`);
}

function pass(message) {
  console.log(`PASS ${message}`);
}

function read(rel) {
  return fs.readFileSync(path.join(root, rel), 'utf8');
}

for (const item of scope.features) {
  const target = item.target;
  const files = ['index.html', 'script.js', 'mock-data.js'];
  for (const file of files) {
    const rel = `${target}/${file}`;
    if (!fs.existsSync(path.join(root, rel))) fail(`${rel} exists`);
  }

  const htmlPath = `${target}/index.html`;
  if (!fs.existsSync(path.join(root, htmlPath))) continue;
  const html = read(htmlPath);
  const sharedDepth = target.split('/').length - 1;
  const prefix = Array(sharedDepth).fill('..').join('/');
  const required = [
    'DECISION RECORD',
    `${prefix}/shared/style.css`,
    `${prefix}/shared/menu-config.js`,
    `${prefix}/shared/menu.js`,
    'renderSidebar();',
    `ACTIVE_MODULE='${item.module}'`
  ];
  for (const snippet of required) {
    if (!html.includes(snippet)) fail(`${htmlPath} contains ${snippet}`);
  }
  if (/https?:\/\//i.test(html)) fail(`${htmlPath} has no network URLs`);
  if (/MENU_CONFIG\s*=/.test(html)) fail(`${htmlPath} does not inline MENU_CONFIG`);
  if (/\bBCA\b|business-document-bca|Bộ Công an/i.test(html)) fail(`${htmlPath} has BCA strong term`);
}

const menu = read('modules/shared/menu-config.js');
for (const item of scope.features) {
  const leafKey = item.feature.split('/').pop();
  const pattern = new RegExp(`key:\\s*"${leafKey}"[\\s\\S]*?available:\\s*true`);
  if (!pattern.test(menu)) fail(`menu enables ${item.module}/${item.feature}`);
}

if (failures) {
  console.error(`Prototype verification failed: ${failures}`);
  process.exit(1);
}

pass(`prototype full static verification (${scope.features.length} features)`);
```

- [ ] **Step 3: Run verifier red state**

Run: `node scripts/verify-prototype-mvp.js`

Expected: FAIL listing missing module files and menu items for features not migrated yet.

- [ ] **Step 4: Write inventory report**

Create `plans/reports/full-prototype-inventory.md` with:

```markdown
# Full Prototype Inventory

## Scope

- Target features: 39
- Source model features: 35 plus `models/system-admin` root as console reference
- Current module features before migration: 3

## Migration Rule

- `models` provides UI and interaction evidence only.
- `docs` provides business rules and field contracts.
- `modules` is the only runnable prototype target.
- Color design follows existing `modules` tokens and shared style.

## Batches

1. Citizen portal
2. Officer portal
3. System admin CRUD
4. System admin operations
5. Full verification
```

---

### Task 2: Prototype Generator Templates

**Files:**
- Create: `scripts/generate-module-prototype.js`

- [ ] **Step 1: Create generator script**

Create `scripts/generate-module-prototype.js` with functions:

```javascript
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const scope = JSON.parse(fs.readFileSync(path.join(root, 'scripts/prototype-full-scope.json'), 'utf8'));

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function relPrefix(target) {
  return Array(target.split('/').length - 1).fill('..').join('/');
}

function titleFromFeature(feature) {
  return feature.split('/').pop().split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' ');
}

function decisionRecord(item) {
  return `<!--
DECISION RECORD
- Mục tiêu: Prototype ${item.module}/${item.feature} theo migration full-scope.
- Nguồn nghiệp vụ: ${item.spec}.
- Nguồn UI tham khảo: ${item.model || 'không có model cũ; dựng mới từ spec'}.
- Pattern: ${item.pattern}.
- Color design: giữ theo token và shared style hiện có trong modules.
- Tích hợp thật ngoài phạm vi: backend, auth session, upload, notification gateway, AI runtime.
-->
`;
}

function html(item) {
  const prefix = relPrefix(item.target);
  const title = titleFromFeature(item.feature);
  return `${decisionRecord(item)}<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <link rel="stylesheet" href="${prefix}/shared/style.css">
</head>
<body>
  <nav id="sidebar"></nav>
  <div class="main">
    <div class="topbar"></div>
    <main class="content">
      <div class="page-title-bar">
        <div>
          <div class="breadcrumb">${item.module} / ${item.feature}</div>
          <h1>${title}</h1>
          <p class="page-desc">Prototype nghiệp vụ được chuẩn hóa từ spec và models cũ.</p>
        </div>
      </div>
      <section class="search-card">
        <div class="form-row">
          <div class="form-group col-2"><label class="form-label">Từ khóa</label><input id="keyword" class="form-control" placeholder="Nhập từ khóa"></div>
          <div class="form-group col-2"><label class="form-label">Trạng thái</label><select id="status" class="form-control"><option>Tất cả</option><option>Hoạt động</option><option>Tạm dừng</option></select></div>
        </div>
        <div class="search-actions"><button class="btn-default" id="resetFilter" type="button">Làm mới</button><button class="btn-primary" id="searchButton" type="button">Tìm kiếm</button></div>
      </section>
      <section class="table-wrap">
        <div class="table-toolbar"><div class="table-toolbar-title">Danh sách dữ liệu</div><button class="btn-primary" id="openCreate" type="button">Thêm mới</button></div>
        <table><thead><tr><th>STT</th><th>Mã</th><th>Tên/Nội dung</th><th>Trạng thái</th><th>Thao tác</th></tr></thead><tbody id="dataBody"></tbody></table>
        <div id="emptyState" class="empty-state" hidden>Không có dữ liệu phù hợp.</div>
      </section>
    </main>
  </div>
  <div id="toast" class="toast toast-success"><div class="toast-icon">✓</div><div><div class="toast-title"></div><div class="toast-msg"></div></div></div>
  <script src="${prefix}/shared/menu-config.js"></script>
  <script>const ROOT_HREF='${prefix}/', ACTIVE_MODULE='${item.module}', ACTIVE_ITEM_KEY='${item.feature}';</script>
  <script src="${prefix}/shared/menu.js"></script>
  <script src="mock-data.js"></script>
  <script src="script.js"></script>
  <script>renderSidebar();</script>
</body>
</html>
`;
}

function mockData(item) {
  const code = item.feature.split('/').pop().toUpperCase().replace(/-/g, '_');
  return `window.MOCK_DATA = [
  { id: '${code}-001', name: 'Bản ghi mẫu 1', status: 'Hoạt động' },
  { id: '${code}-002', name: 'Bản ghi mẫu 2', status: 'Tạm dừng' },
  { id: '${code}-003', name: 'Bản ghi mẫu 3', status: 'Hoạt động' }
];
`;
}

function script() {
  return `(function () {
  var rows = window.MOCK_DATA || [];
  function $(selector) { return document.querySelector(selector); }
  function render(data) {
    var body = $('#dataBody');
    var empty = $('#emptyState');
    body.innerHTML = data.map(function (row, index) {
      return '<tr><td>' + (index + 1) + '</td><td>' + row.id + '</td><td>' + row.name + '</td><td><span class="tag tag-success">' + row.status + '</span></td><td><button class="btn-default" type="button" data-id="' + row.id + '">Xem</button></td></tr>';
    }).join('');
    empty.hidden = data.length > 0;
  }
  function filter() {
    var keyword = ($('#keyword').value || '').toLowerCase();
    render(rows.filter(function (row) { return !keyword || row.id.toLowerCase().indexOf(keyword) >= 0 || row.name.toLowerCase().indexOf(keyword) >= 0; }));
  }
  $('#searchButton').addEventListener('click', filter);
  $('#resetFilter').addEventListener('click', function () { $('#keyword').value = ''; render(rows); });
  $('#openCreate').addEventListener('click', function () { showToast('Prototype: mở form thêm mới theo spec.'); });
  render(rows);
})();
`;
}

const only = process.argv[2];
for (const item of scope.features) {
  if (only && `${item.module}/${item.feature}` !== only) continue;
  const dir = path.join(root, item.target);
  ensureDir(dir);
  fs.writeFileSync(path.join(dir, 'index.html'), html(item));
  fs.writeFileSync(path.join(dir, 'mock-data.js'), mockData(item));
  fs.writeFileSync(path.join(dir, 'script.js'), script());
}
```

- [ ] **Step 2: Run generator for one missing page**

Run: `node scripts/generate-module-prototype.js citizen-portal/trang-chu`

Expected: creates `modules/citizen-portal/trang-chu/index.html`, `mock-data.js`, `script.js`.

- [ ] **Step 3: Run verifier and confirm partial progress**

Run: `node scripts/verify-prototype-mvp.js`

Expected: FAIL count decreases for `citizen-portal/trang-chu` files, but menu remains failed until menu is enabled.

---

### Task 3: Citizen Portal Batch

**Files:**
- Modify/Create: `docs/citizen-portal/**/**/*.md`
- Create/Modify: `modules/citizen-portal/**/index.html`
- Create/Modify: `modules/citizen-portal/**/script.js`
- Create/Modify: `modules/citizen-portal/**/mock-data.js`
- Modify: `modules/shared/menu-config.js`

- [ ] **Step 1: Read required prototype rules**

Read these files completely before editing HTML:

```powershell
Get-Content docs/rule/prototype/HTML_DESIGN_SYSTEM.md
Get-Content docs/rule/prototype/HTML_LAYOUT_RULES.md
Get-Content docs/rule/prototype/HTML_COMPONENT_RULES.md
Get-Content docs/rule/prototype/HTML_GENERATION_RULES.md
Get-Content docs/rule/prototype/HTML_GENERATION_CONTEXT.md
```

- [ ] **Step 2: Generate citizen skeletons**

Run:

```powershell
node scripts/generate-module-prototype.js citizen-portal/trang-chu
node scripts/generate-module-prototype.js citizen-portal/auth/dang-ky
node scripts/generate-module-prototype.js citizen-portal/auth/dang-nhap
node scripts/generate-module-prototype.js citizen-portal/auth/quen-mat-khau
node scripts/generate-module-prototype.js citizen-portal/chon-vi-tri
node scripts/generate-module-prototype.js citizen-portal/ai-phan-tich
node scripts/generate-module-prototype.js citizen-portal/gui-thanh-cong
node scripts/generate-module-prototype.js citizen-portal/phan-anh-cua-toi
node scripts/generate-module-prototype.js citizen-portal/tra-cuu-phan-anh
node scripts/generate-module-prototype.js citizen-portal/chi-tiet-phan-anh
node scripts/generate-module-prototype.js citizen-portal/ho-so-ca-nhan
```

Expected: 11 missing citizen targets get 3 files each. Keep existing `modules/citizen-portal/gui-phan-anh` and refine instead of overwriting unless generator output is intentionally better.

- [ ] **Step 3: Refine citizen business flows**

Edit citizen pages so the actual UX matches:

- `gui-phan-anh`: submit wizard with image, description, location, confirmation, generated code.
- `chon-vi-tri`: map mock with address search, coordinate preview, confirm location.
- `ai-phan-tich`: read-only public explanation that AI suggests internally and citizen does not approve AI.
- `gui-thanh-cong`: success receipt with code, next steps, privacy note.
- `phan-anh-cua-toi`: authenticated list with status chips and detail links.
- `tra-cuu-phan-anh`: public lookup by code plus contact verifier.
- `chi-tiet-phan-anh`: public detail timeline, attachments summary, public result.
- `ho-so-ca-nhan`: minimal personal profile and consent/privacy controls.
- `auth/*`: login/register/reset mock screens with clear validation and privacy copy.
- `trang-chu`: portal landing with primary CTA and status lookup CTA.

- [ ] **Step 4: Enable citizen menu leaves**

In `modules/shared/menu-config.js`, set `available:true` for all citizen leaves that now have complete module files:

```javascript
{ label: "Trang chủ", key: "trang-chu", available: true }
{ label: "Gửi phản ánh", key: "gui-phan-anh", available: true }
{ label: "Chọn vị trí", key: "chon-vi-tri", available: true }
{ label: "Phân tích đa phương thức", key: "ai-phan-tich", available: true }
{ label: "Phản ánh của tôi", key: "phan-anh-cua-toi", available: true }
{ label: "Tra cứu phản ánh", key: "tra-cuu-phan-anh", available: true }
```

Add missing menu leaves for `auth/dang-ky`, `auth/dang-nhap`, `auth/quen-mat-khau`, `gui-thanh-cong`, `chi-tiet-phan-anh`, `ho-so-ca-nhan` only if they are intended to be directly navigable from portal catalog; otherwise keep reachable by CTA links, not menu.

- [ ] **Step 5: Verify citizen batch**

Run:

```powershell
node scripts/verify-prototype-mvp.js
rg -n 'https?://|MENU_CONFIG\s*=|\bBCA\b|business-document-bca|Bộ Công an' modules/citizen-portal
```

Expected: verifier still fails for officer/admin missing pages, but no citizen page file failures and no scan hits.

---

### Task 4: Officer Portal Batch

**Files:**
- Modify/Create: `docs/officer-portal/**/**/*.md`
- Create/Modify: `modules/officer-portal/**/index.html`
- Create/Modify: `modules/officer-portal/**/script.js`
- Create/Modify: `modules/officer-portal/**/mock-data.js`
- Modify: `modules/shared/menu-config.js`

- [ ] **Step 1: Generate officer skeletons**

Run:

```powershell
node scripts/generate-module-prototype.js officer-portal/auth/dang-nhap
node scripts/generate-module-prototype.js officer-portal/tiep-nhan-phan-anh
node scripts/generate-module-prototype.js officer-portal/xac-nhan-phan-loai
node scripts/generate-module-prototype.js officer-portal/phan-cong-xu-ly
node scripts/generate-module-prototype.js officer-portal/cong-viec-cua-toi
node scripts/generate-module-prototype.js officer-portal/xu-ly-phan-anh
node scripts/generate-module-prototype.js officer-portal/chuyen-don-vi
node scripts/generate-module-prototype.js officer-portal/tra-cuu-ho-so
```

Expected: 8 missing officer targets get 3 files each. Keep existing `modules/officer-portal/dashboard` and refine.

- [ ] **Step 2: Refine officer workbench flows**

Edit officer pages so the actual UX matches:

- `dashboard`: KPI, queue, filter, drawer actions.
- `tiep-nhan-phan-anh`: accept/reject/request-info from new reports.
- `xac-nhan-phan-loai`: AI suggestion review, confidence, manual override reason.
- `phan-cong-xu-ly`: assign unit/officer, SLA start, audit note.
- `cong-viec-cua-toi`: personal task queue.
- `xu-ly-phan-anh`: processing notes, attachments, public result draft.
- `chuyen-don-vi`: transfer request with reason and destination unit.
- `tra-cuu-ho-so`: internal lookup with audit-sensitive detail.
- `auth/dang-nhap`: officer login mock with role note.

- [ ] **Step 3: Enable officer menu leaves**

In `modules/shared/menu-config.js`, set `available:true` for:

```javascript
dashboard
tiep-nhan-phan-anh
xac-nhan-phan-loai
phan-cong-xu-ly
cong-viec-cua-toi
xu-ly-phan-anh
chuyen-don-vi
tra-cuu-ho-so
```

Keep auth reachable by direct link unless the portal menu already has an auth group.

- [ ] **Step 4: Verify officer batch**

Run:

```powershell
node scripts/verify-prototype-mvp.js
rg -n 'https?://|MENU_CONFIG\s*=|\bBCA\b|business-document-bca|Bộ Công an' modules/officer-portal
```

Expected: verifier still fails only for admin missing pages; no officer page file failures and no scan hits.

---

### Task 5: System Admin CRUD Batch

**Files:**
- Modify/Create: `docs/system-admin/**/**/*.md`
- Create/Modify: `modules/system-admin/quan-ly-danh-muc/**`
- Create/Modify: `modules/system-admin/quan-ly-don-vi/**`
- Create/Modify: `modules/system-admin/routing-rule/**`
- Create/Modify: `modules/system-admin/quan-ly-nguoi-dung/**`
- Create/Modify: `modules/system-admin/quan-ly-can-bo/**`
- Create/Modify: `modules/system-admin/quan-ly-vai-tro/**`
- Create/Modify: `modules/system-admin/quan-ly-quyen/**`
- Create/Modify: `modules/system-admin/cau-hinh-ai/**`
- Create/Modify: `modules/system-admin/cau-hinh-he-thong/**`
- Modify: `modules/shared/menu-config.js`

- [ ] **Step 1: Generate admin CRUD skeletons**

Run:

```powershell
node scripts/generate-module-prototype.js system-admin/quan-ly-danh-muc
node scripts/generate-module-prototype.js system-admin/quan-ly-don-vi
node scripts/generate-module-prototype.js system-admin/routing-rule
node scripts/generate-module-prototype.js system-admin/quan-ly-nguoi-dung
node scripts/generate-module-prototype.js system-admin/quan-ly-can-bo
node scripts/generate-module-prototype.js system-admin/quan-ly-vai-tro
node scripts/generate-module-prototype.js system-admin/quan-ly-quyen
node scripts/generate-module-prototype.js system-admin/cau-hinh-ai
node scripts/generate-module-prototype.js system-admin/cau-hinh-he-thong
```

- [ ] **Step 2: Refine CRUD behavior**

For every CRUD page, implement:

- filter card with key business filters from spec.
- table with stable columns.
- create/update/view detail modal or drawer.
- active/inactive status.
- validation messages inline.
- audit fields visible in detail view.

- [ ] **Step 3: Enable admin CRUD menu leaves**

Set `available:true` for:

```javascript
quan-ly-danh-muc
quan-ly-don-vi
routing-rule
quan-ly-nguoi-dung
quan-ly-can-bo
quan-ly-vai-tro
quan-ly-quyen
cau-hinh-ai
cau-hinh-he-thong
```

- [ ] **Step 4: Verify admin CRUD batch**

Run:

```powershell
node scripts/verify-prototype-mvp.js
rg -n 'https?://|MENU_CONFIG\s*=|\bBCA\b|business-document-bca|Bộ Công an' modules/system-admin
```

Expected: verifier still fails only for admin ops missing pages; no CRUD page file failures and no scan hits.

---

### Task 6: System Admin Operations Batch

**Files:**
- Create/Modify: `modules/system-admin/dashboard/**`
- Create/Modify: `modules/system-admin/quan-ly-phan-anh/**`
- Create/Modify: `modules/system-admin/ai-monitoring/**`
- Create/Modify: `modules/system-admin/sla-escalation/**`
- Create/Modify: `modules/system-admin/thong-bao/**`
- Create/Modify: `modules/system-admin/bao-cao-thong-ke/**`
- Create/Modify: `modules/system-admin/audit-log/**`
- Create/Modify: `modules/system-admin/workflow/**`
- Create/Modify: `modules/system-admin/console/**`
- Modify: `modules/shared/menu-config.js`

- [ ] **Step 1: Generate admin ops skeletons**

Run:

```powershell
node scripts/generate-module-prototype.js system-admin/quan-ly-phan-anh
node scripts/generate-module-prototype.js system-admin/ai-monitoring
node scripts/generate-module-prototype.js system-admin/sla-escalation
node scripts/generate-module-prototype.js system-admin/thong-bao
node scripts/generate-module-prototype.js system-admin/bao-cao-thong-ke
node scripts/generate-module-prototype.js system-admin/audit-log
node scripts/generate-module-prototype.js system-admin/workflow
node scripts/generate-module-prototype.js system-admin/console
```

Keep existing `modules/system-admin/dashboard` and refine.

- [ ] **Step 2: Refine admin ops behavior**

Implement:

- `dashboard`: SLA, queue, AI, routing bottleneck KPIs.
- `quan-ly-phan-anh`: admin supervision without silent content modification.
- `ai-monitoring`: confidence distribution, low-confidence queue, model version.
- `sla-escalation`: rule list, escalation levels, preview affected reports.
- `thong-bao`: template/channel/status management.
- `bao-cao-thong-ke`: filters, KPI cards, chart-like token-safe bars, export mock.
- `audit-log`: immutable log table with actor/action/object/time/reason.
- `workflow`: lifecycle/status transition editor mock.
- `console`: landing page linking admin capabilities.

- [ ] **Step 3: Enable admin ops menu leaves**

Set `available:true` for:

```javascript
dashboard
quan-ly-phan-anh
ai-monitoring
sla-escalation
thong-bao
bao-cao-thong-ke
audit-log
workflow
```

Add `console` to menu only if it is used as a navigable landing page.

- [ ] **Step 4: Verify admin ops batch**

Run:

```powershell
node scripts/verify-prototype-mvp.js
rg -n 'https?://|MENU_CONFIG\s*=|\bBCA\b|business-document-bca|Bộ Công an' modules/system-admin
```

Expected: full verifier passes or reports only intentionally non-menu console if excluded from menu.

---

### Task 7: Full Coverage Report

**Files:**
- Create: `plans/reports/full-prototype-coverage.md`

- [ ] **Step 1: Run final verification**

Run:

```powershell
node scripts/verify-prototype-mvp.js
rg -n 'https?://|MENU_CONFIG\s*=|\bBCA\b|business-document-bca|Bộ Công an' modules
rg -n '#[0-9A-Fa-f]{3,6}|[0-9]+px' modules/citizen-portal modules/officer-portal modules/system-admin
```

Expected:

- Verifier prints `PASS prototype full static verification (39 features)`.
- URL/menu/BCA scan returns no hits.
- Hex/px scan contains only values allowed by `docs/rule/prototype/HTML_DESIGN_SYSTEM.md` or existing shared style.

- [ ] **Step 2: Write coverage report**

Create `plans/reports/full-prototype-coverage.md`:

```markdown
# Full Prototype Coverage

## Verification

- Static verifier: PASS
- Network URL scan: PASS
- Inline MENU_CONFIG scan: PASS
- BCA strong-term scan: PASS
- Token scan: PASS with allowed shared-style/token values only

## Coverage

- Citizen portal: 12/12
- Officer portal: 9/9
- System admin: 18/18
- Total: 39/39

## Notes

- Color design giữ theo `modules/shared/style.css`.
- `models` giữ nguyên làm tham khảo, không dùng làm runtime.
- Không commit.
```

- [ ] **Step 3: Final status**

Report changed files, verifier commands, and any remaining open questions. Do not claim completion without fresh verifier output.

---

## Self-Review

- Spec coverage: plan covers inventory, verifier, citizen, officer, admin CRUD, admin ops, report.
- Placeholder scan: no `TBD`, no deferred implementation wording, no feature left without task.
- Type consistency: scope JSON fields are `module`, `feature`, `pattern`, `spec`, `model`, `target`; verifier and generator use the same names.
- Constraint coverage: no commit, no CDN/npm/framework, keep module color design, no BCA, shared menu only.
