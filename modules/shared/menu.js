/*
 * menu.js — render-logic dùng chung cho portal 2 cấp (Hub-and-Spoke).
 *
 * Mỗi trang PHẢI khai báo 3 biến global TRƯỚC khi nạp file này:
 *   ROOT_HREF       : đường dẫn tương đối về thư mục modules/  ('' | '../' | '../../')
 *   ACTIVE_MODULE   : key module đang xem (null nếu đang ở Home)
 *   ACTIVE_ITEM_KEY : key chức năng đang mở (''/null nếu không)
 *
 * Và nạp shared/menu-config.js TRƯỚC file này (cung cấp window.MENU_CONFIG).
 */
(function () {
  /* Compatibility for migrated feature pages that declare ACTIVE_* on window but
     omitted ROOT_HREF. Every current feature sits two levels below modules/. */
  if (typeof window.ROOT_HREF === "undefined") window.ROOT_HREF = "../../";
  var CFG = window.MENU_CONFIG;
  if (!CFG) { console.error("[menu] MENU_CONFIG chưa được nạp — kiểm tra thứ tự <script>."); return; }

  /* ===== helpers ===== */
  function nodeIsGroup(node) { return Array.isArray(node.items); }
  function hasAvailableDescendant(node) {
    if (!nodeIsGroup(node)) return node.available === true;
    return node.items.some(hasAvailableDescendant);
  }
  function countAvailable(node) {
    if (!nodeIsGroup(node)) return node.available === true ? 1 : 0;
    return node.items.reduce(function (s, c) { return s + countAvailable(c); }, 0);
  }
  function countTotal(node) {
    if (!nodeIsGroup(node)) return 1;
    return node.items.reduce(function (s, c) { return s + countTotal(c); }, 0);
  }
  function findModule(key) {
    return CFG.modules.filter(function (m) { return m.key === key; })[0] || null;
  }
  /* Tìm 1 nhóm (group/sub-group) theo key ở BẤT KỲ độ sâu trong cây của module */
  function findGroupByKey(m, key) {
    function walk(node) {
      if (!nodeIsGroup(node)) return null;
      if (node.key === key) return node;
      for (var i = 0; i < node.items.length; i++) {
        var hit = walk(node.items[i]);
        if (hit) return hit;
      }
      return null;
    }
    for (var i = 0; i < m.groups.length; i++) {
      var g = walk(m.groups[i]);
      if (g) return g;
    }
    return null;
  }
  /* Các nhóm gốc của MODULE CON đang xem — trang khai báo global ACTIVE_SUBMODULE_GROUPS
     (mảng key nhóm) thì menu trái + catalog chỉ giới hạn trong các nhóm đó.
     Không khai báo -> trả null (hiển thị toàn bộ module như cũ). */
  function activeSubmoduleGroups(m) {
    /* trang có thể khai báo bằng `const` (không tạo property trên window) -> đọc cả 2 dạng */
    var keys = (typeof ACTIVE_SUBMODULE_GROUPS !== "undefined") ? ACTIVE_SUBMODULE_GROUPS : window.ACTIVE_SUBMODULE_GROUPS;
    if (!m || !keys || !keys.length) return null;
    var gs = keys.map(function (k) { return findGroupByKey(m, k); }).filter(Boolean);
    return gs.length ? gs : null;
  }
  // Module clickable nếu có cờ available:true ở cấp module (portal đã tồn tại) HOẶC có leaf available
  function moduleAvailable(m) { return m.available === true || m.groups.some(hasAvailableDescendant); }
  function moduleHref(moduleKey) { return ROOT_HREF + moduleKey + "/index.html"; }
  /* leaf hiệu lực ĐẦU TIÊN trong cây (đệ quy theo thứ tự khai báo) */
  function firstAvailableLeaf(node) {
    if (!nodeIsGroup(node)) return node.available === true ? node : null;
    for (var i = 0; i < node.items.length; i++) {
      var r = firstAvailableLeaf(node.items[i]);
      if (r) return r;
    }
    return null;
  }
  /* leaf "dashboard" hiệu lực trong cây (key = "dashboard" hoặc kết thúc bằng "/dashboard") */
  function dashboardLeaf(node) {
    if (!nodeIsGroup(node)) {
      var isDash = node.key === "dashboard" || /\/dashboard$/.test(node.key || "");
      return (node.available === true && isDash) ? node : null;
    }
    for (var i = 0; i < node.items.length; i++) {
      var r = dashboardLeaf(node.items[i]);
      if (r) return r;
    }
    return null;
  }
  /* Link khi chọn module: ưu tiên chức năng dashboard; nếu không có -> chức năng đầu tiên; fallback trang module */
  function moduleEntryHref(m) {
    /* landing: true -> card ở Home mở TRANG CHỦ CON của module (modules/<key>/index.html)
       thay vì deep-link thẳng vào 1 chức năng */
    if (m.landing === true) return moduleHref(m.key);
    for (var i = 0; i < m.groups.length; i++) {
      var dash = dashboardLeaf(m.groups[i]);
      if (dash) return featureHref(m.key, dash.key);
    }
    for (var j = 0; j < m.groups.length; j++) {
      var leaf = firstAvailableLeaf(m.groups[j]);
      if (leaf) return featureHref(m.key, leaf.key);
    }
    return moduleHref(m.key);
  }
  /* leaf folder luôn nằm phẳng dưới module: modules/<module>/<itemKey>/index.html */
  function featureHref(moduleKey, itemKey) { return ROOT_HREF + moduleKey + "/" + itemKey + "/index.html"; }

  /* Link vào 1 MODULE CON (tập con các nhóm của module): mặc định mở màn hình chính của
     chức năng ĐẦU TIÊN trong danh sách — cùng quy tắc moduleEntryHref (ưu tiên dashboard,
     nếu không có thì leaf hiệu lực đầu tiên theo thứ tự khai báo). Trả null nếu không có
     chức năng nào hiệu lực (card hiển thị disabled). */
  window.submoduleEntryHref = function (moduleKey, groupKeys) {
    var m = findModule(moduleKey);
    if (!m) return null;
    var groups = (groupKeys || []).map(function (k) { return findGroupByKey(m, k); }).filter(Boolean);
    for (var a = 0; a < groups.length; a++) {
      var dash = dashboardLeaf(groups[a]);
      if (dash) return featureHref(moduleKey, dash.key);
    }
    for (var b = 0; b < groups.length; b++) {
      var leaf = firstAvailableLeaf(groups[b]);
      if (leaf) return featureHref(moduleKey, leaf.key);
    }
    return null;
  };

  /* ===== SIDEBAR ===== */
  function emblemSrc() { return ROOT_HREF + "shared/" + (CFG.logo.emblem || "logo.png"); }
  function logoHtml() {
    /* Góc trên-trái: phần xanh liền mạch của header, click về Home (logo + tên đặt ở topbar). */
    return '<a class="sidebar-logo" href="' + ROOT_HREF + 'index.html" title="Về trang chủ"></a>';
  }
  /* Brand cố định SÁT MÉP TRÁI header: quốc huy + tiêu đề hệ thống đặt cạnh nhau (trắng, in hoa).
   * Đè lên dải xanh liền mạch (sidebar-logo + topbar) nên hiển thị ở góc trái trên mọi trang. */
  window.renderTopbar = function () {
    var brand = document.getElementById("app-brand");
    if (!brand) {
      brand = document.createElement("a");
      brand.id = "app-brand";
      brand.href = ROOT_HREF + "index.html";
      brand.title = "Về trang chủ";
      document.body.appendChild(brand);
    }
    brand.innerHTML =
      '<img class="topbar-emblem" src="' + emblemSrc() + '" alt="Biểu trưng hệ thống">' +
      '<span class="topbar-title">' + (CFG.logo.systemTitle || CFG.logo.title) + "</span>";
    var bar = document.querySelector(".topbar");   /* xoá brand cũ hardcode trong .topbar */
    if (bar) bar.innerHTML = "";
  };
  /* Home: sidebar = danh sách module (chỉ module có ≥1 chức năng hiệu lực mới link được) */
  function sidebarModuleList() {
    return CFG.modules.map(function (m) {
      var enabled = moduleAvailable(m);
      var cls = "nav-item" + (m.key === ACTIVE_MODULE ? " active" : "");
      if (enabled) return '<a class="' + cls + '" href="' + moduleEntryHref(m) + '">' + m.label + "</a>";
      return '<a class="' + cls + '" style="opacity:.45;cursor:not-allowed" onclick="return false">' + m.label + "</a>";
    }).join("");
  }
  /* Module/Feature: sidebar = các nhóm/chức năng CHỈ của module đang xem */
  function navNode(moduleKey, node, depth, pathPrefix) {
    if (!hasAvailableDescendant(node)) return "";
    return nodeIsGroup(node) ? navGroup(moduleKey, node, depth, pathPrefix) : navLeaf(moduleKey, node, depth);
  }
  function navGroup(moduleKey, g, depth, pathPrefix) {
    var visible = g.items.filter(hasAvailableDescendant);
    if (!visible.length) return "";
    var pad = 16 + depth * 12;
    var gid = pathPrefix + "|" + (g.key || g.label);
    /* Chỉ mở nhóm cha/con chứa chức năng đang chọn (active); các nhóm khác luôn đóng khi tải trang. */
    var activeOpen = visible.some(function (c) { return leafKeyInSubtree(c, ACTIVE_ITEM_KEY); });
    var openCls = activeOpen ? " open" : "";
    var cls = "nav-group" + (depth > 0 ? " nav-subgroup" : "") + openCls;
    var children = visible.map(function (c) { return navNode(moduleKey, c, depth + 1, gid); }).join("");
    var gico = depth === 0 ? topIcon(g, true) : "";   // icon chỉ ở nhóm menu cấp 1
    return '<div class="' + cls + '"><div class="nav-group-title" onclick="toggleGroup(this)" style="padding-left:' + pad + 'px">' +
      "<span>" + gico + g.label + "</span>" +
      '<svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>' +
      '</div><div class="nav-group-items">' + children + "</div></div>";
  }
  /* Icon menu cấp 1 (depth 0): Dashboard -> lưới; node có .icon -> icon riêng; còn lại -> mặc định (group/leaf) */
  function iconSvg(paths) {
    return '<svg class="nav-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + paths + "</svg>";
  }
  var NAV_GRID_ICON = iconSvg('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>');
  var NAV_DEFAULT_LEAF = iconSvg('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>');
  var NAV_DEFAULT_GROUP = iconSvg('<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/>');
  function isDashboardKey(k) { return k === "dashboard" || /\/dashboard$/.test(k || ""); }
  function topIcon(node, isGroup) {
    if (isDashboardKey(node.key)) return NAV_GRID_ICON;
    if (node.icon) return iconSvg(node.icon);
    return isGroup ? NAV_DEFAULT_GROUP : NAV_DEFAULT_LEAF;
  }
  function navLeaf(moduleKey, it, depth) {
    var active = it.key === ACTIVE_ITEM_KEY;
    var ico = depth === 0 ? topIcon(it, false) : "";   // icon chỉ ở menu cấp 1
    if (it.groupStyle) {
      var pad = 16 + depth * 12;
      var cls = "nav-item nav-item-group" + (active ? " active" : "");
      return '<a class="' + cls + '" data-key="' + it.key + '" href="' + featureHref(moduleKey, it.key) + '" style="padding-left:' + pad + 'px">' + ico + it.label + "</a>";
    }
    var pad = 28 + (depth - 1) * 12;
    var cls = "nav-item" + (active ? " active" : "");
    return '<a class="' + cls + '" data-key="' + it.key + '" href="' + featureHref(moduleKey, it.key) + '" style="padding-left:' + pad + 'px">' + ico + it.label + "</a>";
  }
  function leafKeyInSubtree(node, key) {
    if (!key) return false;
    if (!nodeIsGroup(node)) return node.key === key;
    return node.items.some(function (c) { return leafKeyInSubtree(c, key); });
  }

  window.renderSidebar = function () {
    var el = document.getElementById("sidebar");
    if (!el) return;
    var body;
    if (!ACTIVE_MODULE) {
      body = sidebarModuleList();
    } else {
      var m = findModule(ACTIVE_MODULE);
      /* Trong 1 module con -> menu trái chỉ hiện nhóm của module con đó (không lẫn module con khác) */
      var roots = m ? (activeSubmoduleGroups(m) || m.groups) : [];
      body = roots.map(function (n) { return navNode(ACTIVE_MODULE, n, 0, ACTIVE_MODULE); }).join("");
    }
    el.innerHTML = logoHtml() + body;
    renderTopbar();   /* đồng bộ tiêu đề topbar trên mọi trang */
    initSidebarChrome();
  };
  /* Cho phép user bung/đóng nhóm thủ công trong phiên (không lưu qua lần tải trang). */
  window.toggleGroup = function (elTitle) {
    elTitle.closest(".nav-group").classList.toggle("open");
  };

  /* ===== SIDEBAR CHROME — thu gọn + kéo chỉnh rộng (nhớ qua localStorage) ===== */
  var SW_KEY = "report.sidebarWidth", SC_KEY = "report.sidebarCollapsed";
  function applyStored() {
    var w = parseInt(localStorage.getItem(SW_KEY), 10);
    if (w) document.documentElement.style.setProperty("--sidebar-w", w + "px");
    if (localStorage.getItem(SC_KEY) === "1") document.body.classList.add("sidebar-collapsed");
  }
  function makeToggle() {
    if (document.querySelector(".sidebar-toggle")) return;
    var b = document.createElement("button");
    b.className = "sidebar-toggle"; b.type = "button"; b.title = "Thu gọn/mở menu";
    b.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>';
    b.onclick = function () {
      var c = document.body.classList.toggle("sidebar-collapsed");
      localStorage.setItem(SC_KEY, c ? "1" : "0");
    };
    document.body.appendChild(b);   /* nút nổi (fixed) -> luôn thấy kể cả khi menu ẩn */
  }
  function makeResizer() {
    var sb = document.getElementById("sidebar");
    if (!sb || document.querySelector(".sidebar-resizer")) return;
    var r = document.createElement("div");
    r.className = "sidebar-resizer";
    sb.parentNode.insertBefore(r, sb.nextSibling);
    var dragging = false;
    r.addEventListener("mousedown", function (e) {
      dragging = true; r.classList.add("dragging");
      document.body.style.userSelect = "none"; e.preventDefault();
    });
    document.addEventListener("mousemove", function (e) {
      if (!dragging) return;
      var w = Math.min(420, Math.max(180, e.clientX));   /* sidebar sát mép trái -> clientX ≈ độ rộng */
      document.documentElement.style.setProperty("--sidebar-w", w + "px");
    });
    document.addEventListener("mouseup", function () {
      if (!dragging) return;
      dragging = false; r.classList.remove("dragging"); document.body.style.userSelect = "";
      var w = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--sidebar-w"), 10);
      if (w) localStorage.setItem(SW_KEY, w);
    });
  }
  /* ===== TABLE COLUMN RESIZE — kéo mép phải header cột ===== */
  function makeColumnResizers() {
    var table = document.getElementById("data-table");
    if (!table) return;
    var ths = table.querySelectorAll("thead th");
    Array.prototype.forEach.call(ths, function (th) {
      /* bỏ qua cột tiện ích (checkbox / STT / thao tác) — width cố định */
      if (th.classList.contains("col-check") || th.classList.contains("col-stt") || th.classList.contains("col-action")) return;
      if (th.querySelector(".col-resizer")) return;
      var grip = document.createElement("span");
      grip.className = "col-resizer";
      th.appendChild(grip);
      var startX = 0, startW = 0, dragging = false;
      grip.addEventListener("mousedown", function (e) {
        dragging = true; startX = e.clientX; startW = th.offsetWidth;
        grip.classList.add("dragging"); document.body.style.userSelect = "none";
        e.preventDefault(); e.stopPropagation();   /* chặn sort khi bắt đầu kéo */
      });
      grip.addEventListener("click", function (e) { e.stopPropagation(); });   /* chặn sort khi nhả chuột trên grip */
      document.addEventListener("mousemove", function (e) {
        if (!dragging) return;
        var w = Math.max(60, startW + (e.clientX - startX));
        th.style.width = w + "px"; th.style.minWidth = w + "px"; th.style.maxWidth = w + "px";
      });
      document.addEventListener("mouseup", function () {
        if (!dragging) return;
        dragging = false; grip.classList.remove("dragging"); document.body.style.userSelect = "";
      });
    });
  }

  function initSidebarChrome() { applyStored(); makeToggle(); makeResizer(); makeColumnResizers(); }

  /* ===== HOME — MODULE CARDS ===== */
  function moduleIconHtml(m) {
    var color = m.color || "#105E96";
    var svg = m.icon
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + m.icon + "</svg>"
      : "";
    return '<div class="module-card-icon" style="background:' + color + '1a;color:' + color + '">' + svg + "</div>";
  }
  window.renderModuleCards = function (targetId) {
    renderTopbar();   /* Home cũng đồng bộ tiêu đề + quốc huy trên topbar */
    var wrap = document.getElementById(targetId || "module-cards");
    if (!wrap) return;
    wrap.innerHTML = CFG.modules.map(function (m) {
      var enabled = moduleAvailable(m);
      var inner = moduleIconHtml(m) +
        '<div class="module-card-title">' + m.label + "</div>" +
        '<div class="module-card-desc">' + (m.desc || "") + "</div>";
      if (enabled) return '<a class="module-card" href="' + moduleEntryHref(m) + '">' + inner + "</a>";
      return '<div class="module-card disabled">' + inner + "</div>";
    }).join("");
  };

  /* ===== MODULE LANDING — FEATURE LIST ===== */
  function featureGroup(moduleKey, g, isSub) {
    if (!g.items || !g.items.length) return "";
    var avail = countAvailable(g);
    var cls = "feature-group" + (isSub ? " feature-subgroup" : "");
    var body = g.items.map(function (c) { return nodeIsGroup(c) ? featureGroup(moduleKey, c, true) : featureRow(moduleKey, c); }).join("");
    return '<div class="' + cls + '"><div class="feature-group-header" onclick="toggleFeatureGroup(this)">' +
      '<span class="feature-group-chevron"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg></span>' +
      '<span class="feature-group-title">' + g.label + "</span>" +
      '<span class="feature-group-count">' + avail + " hiệu lực</span></div>" +
      '<div class="feature-group-body">' + body + "</div></div>";
  }
  function featureRow(moduleKey, it) {
    var badge = it.available
      ? '<span class="feature-badge available">Hiệu lực</span>'
      : '<span class="feature-badge unavailable">Chưa có</span>';
    var label = '<span class="feature-row-label">' + it.label + "</span>";
    var key = '<span class="feature-row-key">' + it.key + "</span>";
    var arrow = '<span class="feature-row-arrow">&#8250;</span>';
    if (it.available) return '<a class="feature-row" href="' + featureHref(moduleKey, it.key) + '">' + label + key + badge + arrow + "</a>";
    return '<div class="feature-row disabled">' + label + key + badge + arrow + "</div>";
  }
  window.toggleFeatureGroup = function (el) { el.closest(".feature-group").classList.toggle("open"); };

  window.renderFeatureList = function (moduleKey, targetId) {
    var wrap = document.getElementById(targetId || "features-list");
    if (!wrap) return;
    var m = findModule(moduleKey);
    if (!m) { wrap.innerHTML = '<div class="empty-state">Không tìm thấy module</div>'; return; }
    /* mỗi entry cấp 2: leaf -> hiển thị như 1 group 1-dòng để đồng nhất; group -> đệ quy */
    wrap.innerHTML = m.groups.map(function (n) {
      return nodeIsGroup(n) ? featureGroup(moduleKey, n, false)
        : '<div class="feature-group open"><div class="feature-group-body">' + featureRow(moduleKey, n) + "</div></div>";
    }).join("");
  };

  /* Render CHỈ một số nhóm chức năng của module (dùng cho trang chính con cấp 3).
     groupKeys: mảng key của group/sub-group cần hiển thị, theo đúng thứ tự truyền vào. */
  window.renderFeatureGroups = function (moduleKey, groupKeys, targetId) {
    var wrap = document.getElementById(targetId || "features-list");
    if (!wrap) return;
    var m = findModule(moduleKey);
    if (!m) { wrap.innerHTML = '<div class="empty-state">Không tìm thấy module</div>'; return; }
    var html = (groupKeys || []).map(function (k) {
      var g = findGroupByKey(m, k);
      return g ? featureGroup(moduleKey, g, false) : "";
    }).join("");
    wrap.innerHTML = html || '<div class="empty-state">Chưa có chức năng nào hiệu lực</div>';
  };

  /* ===== STATS (tùy trang dùng) ===== */
  window.updateStats = function () {
    var set = function (id, v) { var e = document.getElementById(id); if (e) e.textContent = v; };
    var total = 0, avail = 0;
    CFG.modules.forEach(function (m) {
      m.groups.forEach(function (n) { total += countTotal(n); avail += countAvailable(n); });
    });
    set("stat-available", avail);
    set("stat-total", total);
    set("stat-groups", CFG.modules.length);
  };
})();
