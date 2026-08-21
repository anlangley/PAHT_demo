# Prototype UI MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build three standalone `modules/` prototype pages that demonstrate the end-to-end citizen → officer → admin workflow for field-report handling.

**Architecture:** Keep the existing shared shell intact: `modules/shared/menu-config.js` owns navigation and `modules/shared/menu.js` renders it. Each MVP page is self-contained HTML with optional local `script.js` and `mock-data.js`, uses `modules/shared/style.css`, and avoids changing `models/`.

**Tech Stack:** Static HTML, CSS from `modules/shared/style.css`, vanilla JavaScript, local mock data only.

---

## File Structure

- Create `modules/citizen-portal/gui-phan-anh/index.html`: Citizen wizard page with decision record and shared menu wiring.
- Create `modules/citizen-portal/gui-phan-anh/mock-data.js`: Citizen demo data, draft defaults, generated report code.
- Create `modules/citizen-portal/gui-phan-anh/script.js`: Stepper, validation, submit success state, toast.
- Create `modules/officer-portal/dashboard/index.html`: Officer queue/workbench with decision record and shared menu wiring.
- Create `modules/officer-portal/dashboard/mock-data.js`: Shared report queue records for officer demo.
- Create `modules/officer-portal/dashboard/script.js`: Filter queue, open drawer, mock actions, status updates.
- Create `modules/system-admin/dashboard/index.html`: Admin operational dashboard with decision record and shared menu wiring.
- Create `modules/system-admin/dashboard/mock-data.js`: KPI, SLA, AI and alert demo data.
- Create `modules/system-admin/dashboard/script.js`: Render KPI/dashboard lists and simple interactions.
- Modify `modules/shared/menu-config.js`: set MVP module/features `available:true` while leaving non-MVP leaves unavailable.
- Create `scripts/verify-prototype-mvp.js`: Static verification for file existence, decision records, shared menu wiring, forbidden CDN/imports, protected menu config pattern, and expected labels.

## Task 1: Static Verification Script

**Files:**
- Create: `scripts/verify-prototype-mvp.js`

- [ ] **Step 1: Create verification script**

Write a Node.js script that checks:

```javascript
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const pages = [
  'modules/citizen-portal/gui-phan-anh/index.html',
  'modules/officer-portal/dashboard/index.html',
  'modules/system-admin/dashboard/index.html'
];

const requiredSnippets = [
  '<!--',
  'DECISION RECORD',
  '../../shared/style.css',
  '../../shared/menu-config.js',
  '../../shared/menu.js',
  'renderSidebar();'
];

let failures = 0;
function fail(message) {
  failures += 1;
  console.error(`FAIL ${message}`);
}
function pass(message) {
  console.log(`PASS ${message}`);
}

for (const rel of pages) {
  const file = path.join(root, rel);
  if (!fs.existsSync(file)) {
    fail(`${rel} exists`);
    continue;
  }
  const html = fs.readFileSync(file, 'utf8');
  for (const snippet of requiredSnippets) {
    if (!html.includes(snippet)) fail(`${rel} contains ${snippet}`);
  }
  if (/https?:\/\//i.test(html)) fail(`${rel} has no network URLs`);
  if (/MENU_CONFIG\s*=/.test(html)) fail(`${rel} does not inline MENU_CONFIG`);
}

const menu = fs.readFileSync(path.join(root, 'modules/shared/menu-config.js'), 'utf8');
for (const key of ['gui-phan-anh', 'dashboard']) {
  if (!menu.includes(`key: "${key}", available: true`)) fail(`menu enables ${key}`);
}
for (const label of ['Cổng người dân', 'Cổng cán bộ xử lý', 'Quản trị hệ thống']) {
  if (!menu.includes(label)) fail(`menu keeps module label ${label}`);
}

if (failures) {
  console.error(`Prototype verification failed: ${failures}`);
  process.exit(1);
}
pass('prototype MVP static verification');
```

- [ ] **Step 2: Run verifier before implementation**

Run: `node scripts/verify-prototype-mvp.js`

Expected: FAIL for missing MVP page files.

## Task 2: Citizen Wizard Prototype

**Files:**
- Create: `modules/citizen-portal/gui-phan-anh/index.html`
- Create: `modules/citizen-portal/gui-phan-anh/mock-data.js`
- Create: `modules/citizen-portal/gui-phan-anh/script.js`

- [ ] **Step 1: Create folder and mock data**

Use mock report code `PA-2026-000123`, example address, category suggestion hidden from citizen, and timeline labels `Đã gửi`, `Chờ tiếp nhận`.

- [ ] **Step 2: Create standalone HTML**

Include decision record, shared stylesheet, semantic form fields, stepper, upload zone, map mock, success panel, and shared menu wiring:

```html
<script src="../../shared/menu-config.js"></script>
<script>const ROOT_HREF='../../', ACTIVE_MODULE='citizen-portal', ACTIVE_ITEM_KEY='gui-phan-anh';</script>
<script src="../../shared/menu.js"></script>
<script src="mock-data.js"></script>
<script src="script.js"></script>
<script>renderSidebar();</script>
```

- [ ] **Step 3: Add JS interactions**

Implement local functions for next/back, validation, mock geolocation, submit success, and toast. Do not call network APIs.

- [ ] **Step 4: Run verifier**

Run: `node scripts/verify-prototype-mvp.js`

Expected: still FAIL until all three pages and menu updates exist.

## Task 3: Officer Workbench Prototype

**Files:**
- Create: `modules/officer-portal/dashboard/index.html`
- Create: `modules/officer-portal/dashboard/mock-data.js`
- Create: `modules/officer-portal/dashboard/script.js`

- [ ] **Step 1: Create folder and mock queue**

Use at least four report rows covering `NEW`, `PENDING_VERIFICATION`, `ASSIGNED`, and `NEED_MORE_INFORMATION`, with SLA/confidence variations.

- [ ] **Step 2: Create standalone HTML**

Include decision record, KPI cards, filter card, table, empty state, drawer shell, toast, and shared menu wiring for `ACTIVE_MODULE='officer-portal'`, `ACTIVE_ITEM_KEY='dashboard'`.

- [ ] **Step 3: Add JS interactions**

Implement render table, filter by text/status/SLA/confidence, open drawer, accept, verify, assign, request more information, complete, and toast. Updates are mock in-memory only.

- [ ] **Step 4: Run verifier**

Run: `node scripts/verify-prototype-mvp.js`

Expected: still FAIL until admin page and menu updates exist.

## Task 4: Admin Dashboard Prototype

**Files:**
- Create: `modules/system-admin/dashboard/index.html`
- Create: `modules/system-admin/dashboard/mock-data.js`
- Create: `modules/system-admin/dashboard/script.js`

- [ ] **Step 1: Create admin mock data**

Use KPI values, SLA overdue rows, AI quality rows, routing fallback alerts, and shortcut cards.

- [ ] **Step 2: Create standalone HTML**

Include decision record, KPI grid, HTML/CSS chart-like bars, overdue table, AI/routing alert cards, shortcuts, and shared menu wiring for `ACTIVE_MODULE='system-admin'`, `ACTIVE_ITEM_KEY='dashboard'`.

- [ ] **Step 3: Add JS interactions**

Render dashboard data from mock file, support period filter, alert focus, and toast for shortcut actions.

- [ ] **Step 4: Run verifier**

Run: `node scripts/verify-prototype-mvp.js`

Expected: still FAIL until menu updates exist.

## Task 5: Menu Integration

**Files:**
- Modify: `modules/shared/menu-config.js`

- [ ] **Step 1: Enable MVP module cards**

Set these exact items to `available:true`:

```javascript
{ label: "Cổng người dân", key: "citizen-portal", ... available: true }
{ label: "Gửi phản ánh", key: "gui-phan-anh", available: true }
{ label: "Cổng cán bộ xử lý", key: "officer-portal", ... available: true }
{ label: "Dashboard cán bộ", key: "dashboard", available: true }
{ label: "Quản trị hệ thống", key: "system-admin", ... available: true }
{ label: "Dashboard", key: "dashboard", available: true }
```

- [ ] **Step 2: Keep non-MVP pages disabled**

Leave all other feature leaves `available:false`.

- [ ] **Step 3: Run verifier**

Run: `node scripts/verify-prototype-mvp.js`

Expected: PASS.

## Task 6: Manual Smoke Review

**Files:**
- Inspect: `modules/index.html`
- Inspect: the three MVP page files

- [ ] **Step 1: Check static links**

Open `modules/index.html`, then verify module cards link to:

```text
modules/citizen-portal/gui-phan-anh/index.html
modules/officer-portal/dashboard/index.html
modules/system-admin/dashboard/index.html
```

- [ ] **Step 2: Check interactions manually or by static review**

Confirm citizen wizard can move steps and show success, officer drawer opens and mock actions update status, admin dashboard renders KPI/alerts.

- [ ] **Step 3: Run final verifier**

Run: `node scripts/verify-prototype-mvp.js`

Expected: PASS.

## Self-Review

- Spec coverage: Tasks 2-4 cover the three MVP pages; Task 5 covers menu; Task 6 covers verification.
- Placeholder scan: No implementation step relies on unresolved TBD/TODO. “Mock” is explicit because integrations are out of scope.
- Type consistency: `ACTIVE_MODULE`, `ACTIVE_ITEM_KEY`, `available:true`, and page paths match existing shared menu conventions.
- Commit policy: Do not commit unless explicitly requested by the user.

