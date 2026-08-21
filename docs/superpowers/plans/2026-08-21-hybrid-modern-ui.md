# Hybrid Modern UI Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Nâng giao diện 39 prototype trong `modules/` lên phong cách hybrid modern, giữ màu hiện tại theo `modules`.

**Architecture:** Mở rộng shared layer (`prototype-layout.css`, `prototype-widgets.js`) bằng các primitive modern, sau đó cập nhật generator để render citizen/service flow, officer/workbench và admin/command center khác biệt rõ. Verifier được mở rộng để bắt modern markers trên toàn bộ feature.

**Tech Stack:** Static HTML, vanilla JavaScript, CSS token-safe, Node.js generator/verifier, không npm/CDN/framework.

---

## File Structure

- Modify: `modules/shared/prototype-layout.css` — thêm modern hero, modern card grid, command cards, stepper, split panel.
- Modify: `modules/shared/prototype-widgets.js` — thêm `hero`, `stepper`, `commandCards`, `splitPanel`.
- Modify: `scripts/generate-module-prototype.js` — render modern markup theo cluster.
- Modify: `scripts/verify-prototype-mvp.js` — kiểm tra modern classes/markers.
- Modify: `modules/**/index.html` — regenerate từ generator.
- Modify: `modules/**/script.js` — regenerate logic dùng widgets modern.
- Modify: `modules/**/mock-data.js` — giữ config cluster/title/spec.
- Create: `plans/reports/hybrid-modern-ui-coverage.md` — báo cáo kiểm chứng.

---

### Task 1: Modern Shared Layer

**Files:**
- Modify: `modules/shared/prototype-layout.css`
- Modify: `modules/shared/prototype-widgets.js`

- [ ] **Step 1: Extend CSS with token-safe modern primitives**

Append to `modules/shared/prototype-layout.css`:

```css
.modern-hero{margin:0 24px 16px;padding:24px;border:1px solid #e8eaf0;border-radius:10px;background:#ffffff;display:flex;justify-content:space-between;gap:24px}
.modern-hero h2{margin:0 0 8px;font-size:24px;color:#0f172a}
.modern-hero p{margin:0;color:#4b5563;font-size:13px}
.modern-hero-actions{display:flex;gap:8px;align-items:flex-start}
.modern-card-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin:0 24px 16px}
.modern-card{border:1px solid #e8eaf0;border-radius:10px;background:#ffffff;padding:16px}
.modern-card h3{margin:0 0 8px;font-size:15px;color:#0f172a}
.modern-card p{margin:0;color:#6b7280;font-size:12px}
.modern-stepper{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:0 24px 16px}
.modern-step{border:1px solid #e8eaf0;border-radius:8px;background:#ffffff;padding:12px;color:#374151}
.modern-step.is-active{border-color:#105E96;box-shadow:0 0 0 2px rgba(16,94,150,.1)}
.modern-command{margin:0 24px 16px;border:1px solid #e8eaf0;border-radius:10px;background:#ffffff;padding:16px}
.modern-split{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:0 24px 16px}
@media(max-width:900px){.modern-hero,.modern-card-grid,.modern-stepper,.modern-split{display:block}.modern-hero-actions{margin-top:12px}}
```

- [ ] **Step 2: Extend widgets**

Add to the returned object in `modules/shared/prototype-widgets.js`:

```javascript
function hero(title, description, actions) {
  return '<section class="modern-hero"><div><h2>' + esc(title) + '</h2><p>' + esc(description) + '</p></div><div class="modern-hero-actions">' + (actions || []).map(function (action) {
    return '<button class="' + esc(action.className || 'btn-default') + '" type="button">' + esc(action.label) + '</button>';
  }).join('') + '</div></section>';
}
function stepper(steps, activeIndex) {
  return '<section class="modern-stepper">' + (steps || []).map(function (step, index) {
    return '<div class="modern-step' + (index === activeIndex ? ' is-active' : '') + '"><strong>' + (index + 1) + '. ' + esc(step[0]) + '</strong><p>' + esc(step[1]) + '</p></div>';
  }).join('') + '</section>';
}
function commandCards(cards) {
  return '<section class="modern-card-grid">' + (cards || []).map(function (card) {
    return '<article class="modern-card"><h3>' + esc(card[0]) + '</h3><p>' + esc(card[1]) + '</p></article>';
  }).join('') + '</section>';
}
function splitPanel(left, right) {
  return '<section class="modern-split"><div class="modern-card">' + left + '</div><div class="modern-card">' + right + '</div></section>';
}
```

Return object must include:

```javascript
hero: hero,
stepper: stepper,
commandCards: commandCards,
splitPanel: splitPanel
```

- [ ] **Step 3: Verify shared syntax**

Run:

```powershell
node --check modules/shared/prototype-widgets.js
```

Expected: exit `0`.

---

### Task 2: Modern Generator Rendering

**Files:**
- Modify: `scripts/generate-module-prototype.js`

- [ ] **Step 1: Update generated markup**

Update generator bodies so:

- Citizen pages include `id="modernHero"` and `id="modernStepper"`.
- Officer pages include `id="modernHero"` and `.workbench-shell`.
- Admin ops pages include `id="modernHero"` and `.modern-command`.
- CRUD/auth pages include `id="modernHero"` and `.modern-card-grid`.

- [ ] **Step 2: Update generated script**

Update generated script so:

```javascript
if ($('#modernHero')) {
  $('#modernHero').innerHTML = widgets.hero(config.title, 'Giao diện hiện đại theo cụm ' + config.cluster, [
    { label: 'Thao tác chính', className: 'btn-primary' },
    { label: 'Xem hướng dẫn', className: 'btn-default' }
  ]);
}
if ($('#modernStepper')) {
  $('#modernStepper').innerHTML = widgets.stepper([
    ['Nhập thông tin', 'Ảnh, mô tả và vị trí'],
    ['Kiểm tra', 'Xác nhận nội dung trước khi gửi'],
    ['Tiếp nhận', 'Cán bộ kiểm tra và phân loại'],
    ['Kết quả', 'Công khai kết quả xử lý']
  ], 1);
}
```

Admin ops should render command cards:

```javascript
if ($('#commandCards')) {
  $('#commandCards').innerHTML = widgets.commandCards([
    ['SLA', 'Theo dõi và cảnh báo quá hạn'],
    ['AI', 'Giám sát confidence và fallback'],
    ['Audit', 'Truy vết thao tác quan trọng']
  ]);
}
```

- [ ] **Step 3: Regenerate all pages**

Run:

```powershell
node scripts/generate-module-prototype.js
```

Expected: all 39 feature HTML/script/mock-data files are regenerated.

---

### Task 3: Modern Verifier And Coverage

**Files:**
- Modify: `scripts/verify-prototype-mvp.js`
- Create: `plans/reports/hybrid-modern-ui-coverage.md`

- [ ] **Step 1: Extend verifier**

Add checks:

- every feature HTML includes `prototype-layout.css`.
- every feature HTML includes `id="modernHero"`.
- citizen case pages include `id="modernStepper"`.
- officer pages include `workbench-shell`.
- admin ops pages include `modern-command`.
- CRUD/form pages include `modern-card-grid`.

- [ ] **Step 2: Run full verification**

Run:

```powershell
node scripts/verify-prototype-mvp.js
rg -n 'https?://|MENU_CONFIG\s*=|\bBCA\b|business-document-bca|Bộ Công an' modules/citizen-portal modules/officer-portal modules/system-admin
rg -n '#[0-9A-Fa-f]{3,6}|[0-9]+px' -g 'index.html' modules/citizen-portal modules/officer-portal modules/system-admin
$files = Get-ChildItem -Recurse -File modules -Include script.js,mock-data.js | Where-Object { $_.FullName -match 'modules\\(citizen-portal|officer-portal|system-admin|shared)\\' }; foreach ($file in $files) { node --check $file.FullName; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE } }
```

Expected:

- verifier exits `0`.
- forbidden scan has no hits.
- feature HTML token scan has no hits.
- JS syntax check exits `0`.

- [ ] **Step 3: Write coverage report**

Create `plans/reports/hybrid-modern-ui-coverage.md`:

```markdown
# Hybrid Modern UI Coverage

## Coverage

- Citizen service flow: modernized.
- Officer workbench: modernized.
- Admin operations: modernized.
- CRUD/auth/config: modernized.
- Total prototype scope: 39/39.

## Verification

- Static verifier: PASS.
- Forbidden URL / inline menu / BCA scan: PASS.
- Feature HTML token scan: PASS.
- JavaScript syntax: PASS.

## Notes

- Color design giữ nguyên theo `modules/shared/style.css`.
- Modern layer nằm ở `modules/shared/prototype-layout.css` và `modules/shared/prototype-widgets.js`.
- Không commit.
```

---

## Self-Review

- Spec coverage: plan covers shared modern layer, generator rendering, verifier, coverage.
- Placeholder scan: no placeholder or deferred task remains.
- File consistency: all modern markers are named consistently.
- Constraint coverage: no palette change, no CDN/npm/framework, no commit.
