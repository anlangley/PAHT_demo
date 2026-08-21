# End-to-End Prototype Refactor Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refactor prototype and spec into one consistent end-to-end report workflow across Citizen, Officer, and Admin.

**Architecture:** Introduce shared domain/state/RBAC/branding/feature-registry files as the only source of truth, then generate menus, page prototypes, and coverage checks from that registry. Keep static HTML/CSS/JS and compatibility pages; hide deprecated pages from menu instead of deleting them.

**Tech Stack:** Plain HTML, CSS, browser JavaScript, Node.js scripts for generation and static verification.

---

### Task 1: Shared foundation

**Files:**
- Create: `modules/shared/system-config.js`
- Create: `modules/shared/report-states.js`
- Create: `modules/shared/roles-permissions.js`
- Replace: `modules/shared/report-domain.js`
- Create: `config/feature-registry.json`

- [ ] Define `SYSTEM_NAME`, `SYSTEM_SHORT_NAME`, `SYSTEM_DESCRIPTION`.
- [ ] Define final report states and `getPublicReportStatus(state)`.
- [ ] Define roles `OFFICER`, `AGENCY_MANAGER`, `SUPERVISOR`, `SYSTEM_ADMIN`.
- [ ] Define mock domain entities with shared report ID `PAH-2026-001234`.
- [ ] Define canonical/deprecated feature registry entries.

### Task 2: Generator and menu

**Files:**
- Replace: `scripts/generate-module-prototype.js`
- Replace: `modules/shared/menu-config.js`
- Modify: `modules/shared/prototype-layout.css`

- [ ] Read feature registry as source of truth.
- [ ] Generate `index.html`, `mock-data.js`, `script.js` for registry features.
- [ ] Generate menu from registry and exclude deprecated/sub-flow entries.
- [ ] Add modal/drawer/toast/standard table UI without browser alert API.

### Task 3: Citizen refactor

**Files:**
- Generate canonical Citizen pages under `modules/citizen-portal/`.
- Rewrite specs under `docs/citizen-portal/`.

- [ ] Citizen menu: Trang chủ, Tin tức, Phản ánh, Bản đồ, Hướng dẫn, Gửi phản ánh, Thông báo, Tài khoản.
- [ ] Gửi phản ánh wizard: category, title, description, attachments, location.
- [ ] Hide AI/internal SLA/routing/audit from Citizen.
- [ ] Use public status mapping only.

### Task 4: Officer refactor

**Files:**
- Generate canonical Officer pages under `modules/officer-portal/`.
- Rewrite specs under `docs/officer-portal/`.

- [ ] Officer menu: Tổng quan, Công việc của tôi, Phản ánh của đơn vị, Phân công xử lý, Phối hợp/Chuyển xử lý, Chờ người dân bổ sung, Đã hoàn thành, Báo cáo công việc, Thông báo.
- [ ] Create Case Workspace with tabs Tổng quan, AI, Xử lý, Phối hợp, Tài liệu, Lịch sử.
- [ ] Action panel changes by state and permission.

### Task 5: Admin refactor

**Files:**
- Generate canonical Admin pages under `modules/system-admin/`.
- Rewrite specs under `docs/system-admin/`.

- [ ] Admin IA: Dashboard, Quản lý phản ánh, danh mục, đơn vị, routing, SLA, users/RBAC, AI Management, thông báo, báo cáo, audit, cấu hình.
- [ ] AI Management replaces separate AI monitoring/config navigation.
- [ ] Keep compatibility/deprecated pages out of navigation.

### Task 6: Verification and reports

**Files:**
- Replace: `scripts/verify-prototype-mvp.js`
- Create: `docs/refactor/end-to-end-workflow.md`
- Create: `docs/refactor/refactor-summary.md`

- [ ] Verify registry route/spec/prototype/menu consistency.
- [ ] Verify no duplicate state constants or deprecated state names in active modules.
- [ ] Verify no public AI/internal SLA/audit exposure in Citizen pages.
- [ ] Verify end-to-end workflow has submit, receive, AI internal, verify, route, assign, process, resolve, public status.
