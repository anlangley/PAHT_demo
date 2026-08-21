(function () {
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  }

  function byId(id) {
    return document.getElementById(id);
  }

  function featureHref(featureId) {
    var registry = window.FEATURE_REGISTRY || [];
    var feature = registry.filter(function (item) { return item.id === featureId; })[0];
    if (!feature) return "#";
    return (window.ROOT_HREF || "../../") + feature.module + "/" + feature.feature + "/index.html";
  }

  function reportRows(publicOnly) {
    var reports = (window.REPORT_DOMAIN && window.REPORT_DOMAIN.reports) || [];
    return reports.map(function (report) {
      return {
        code: report.code,
        title: report.title,
        category: categoryLabel(report.category),
        publicStatus: window.getPublicReportStatus ? window.getPublicReportStatus(report.state) : report.state,
        internalState: report.state,
        organization: organizationName(report.organizationId),
        officer: officerName(report.assignedTo),
        updatedAt: report.updatedAt,
        sla: slaStatus(report.id),
        description: report.description,
        location: report.location ? report.location.address : "",
        result: report.publicResult
      };
    }).map(function (row) {
      if (!publicOnly) return row;
      return {
        code: row.code,
        title: row.title,
        category: row.category,
        status: row.publicStatus,
        updatedAt: row.updatedAt,
        location: row.location,
        result: row.result
      };
    });
  }

  function categoryLabel(categoryId) {
    var found = ((window.REPORT_DOMAIN && window.REPORT_DOMAIN.categories) || []).filter(function (category) { return category.id === categoryId; })[0];
    return found ? found.label : categoryId;
  }

  function organizationName(organizationId) {
    var found = ((window.REPORT_DOMAIN && window.REPORT_DOMAIN.organizations) || []).filter(function (organization) { return organization.id === organizationId; })[0];
    return found ? found.name : "Chưa định tuyến";
  }

  function officerName(officerId) {
    var found = ((window.REPORT_DOMAIN && window.REPORT_DOMAIN.officers) || []).filter(function (officer) { return officer.id === officerId; })[0];
    return found ? found.fullName : "Chưa phân công";
  }

  function slaStatus(reportId) {
    var found = ((window.REPORT_DOMAIN && window.REPORT_DOMAIN.slaInstances) || []).filter(function (sla) { return sla.reportId === reportId; })[0];
    return found ? found.status : "IN_TIME";
  }

  function toast(message) {
    var host = byId("e2e-toast");
    if (!host) return;
    host.textContent = message;
    host.classList.add("is-visible");
    window.setTimeout(function () { host.classList.remove("is-visible"); }, 3000);
  }

  function openModal(title, content) {
    var host = byId("e2e-modal");
    if (!host) return;
    host.innerHTML = '<div class="e2e-modal-card" role="dialog" aria-modal="true"><div class="e2e-modal-head"><h3>' + esc(title) + '</h3><button class="btn" data-close-modal>Đóng</button></div><div>' + content + '</div></div>';
    host.hidden = false;
  }

  function openDrawer(title, content) {
    var host = byId("e2e-drawer");
    if (!host) return;
    host.innerHTML = '<aside class="e2e-drawer-card"><div class="e2e-modal-head"><h3>' + esc(title) + '</h3><button class="btn" data-close-drawer>Đóng</button></div>' + content + '</aside>';
    host.hidden = false;
  }

  function bindChrome() {
    document.addEventListener("click", function (event) {
      var actionButton = event.target.closest("[data-e2e-action]");
      if (actionButton) {
        var action = actionButton.getAttribute("data-e2e-action");
        if (/phân công|chuyển|bổ sung|đóng|khóa|export|xóa|hủy/i.test(action)) {
          openModal(action, '<p>Prototype modal cho thao tác "' + esc(action) + '". Người dùng nhập lý do ngắn, xác nhận, hệ thống ghi timeline/audit mock.</p><div class="modern-field is-wide"><label>Lý do / ghi chú</label><textarea></textarea></div><div class="modern-action-row"><button class="btn primary" data-modal-confirm>Đồng ý</button></div>');
        } else {
          toast("Prototype: " + action + " đã được ghi nhận.");
        }
      }
      if (event.target.closest("[data-open-drawer]")) {
        openDrawer("Chi tiết hồ sơ", reportDetail(false));
      }
      if (event.target.closest("[data-close-modal]")) byId("e2e-modal").hidden = true;
      if (event.target.closest("[data-close-drawer]")) byId("e2e-drawer").hidden = true;
      if (event.target.closest("[data-modal-confirm]")) {
        byId("e2e-modal").hidden = true;
        toast("Đã lưu thao tác mock và ghi nhận timeline/audit nội bộ.");
      }
    });
  }

  function renderHero(feature) {
    return '<section class="modern-hero"><div><p>' + esc(systemShort()) + '</p><h2>' + esc(feature.title) + '</h2><p>' + esc(summaryFor(feature)) + '</p></div><div class="modern-hero-actions">' + primaryActions(feature).map(button).join("") + '</div></section>';
  }

  function systemShort() {
    return window.SYSTEM_CONFIG ? window.SYSTEM_CONFIG.SYSTEM_SHORT_NAME : "Phản ánh hiện trường";
  }

  function summaryFor(feature) {
    var summaries = {
      "citizen.submitReport": "Gửi phản ánh theo 5 bước: chọn danh mục, mô tả, đính kèm, chọn vị trí, xác nhận và nhận mã.",
      "officer.caseWorkspace": "Màn hình trung tâm xử lý một hồ sơ với tab Tổng quan, AI, Xử lý, Phối hợp, Tài liệu, Lịch sử.",
      "admin.aiManagement": "Quản lý năng lực AI nội bộ: dự đoán, sai lệch, model, cấu hình và lịch sử huấn luyện."
    };
    return summaries[feature.id] || "Prototype thống nhất theo workflow tiếp nhận, phân loại, định tuyến và xử lý phản ánh.";
  }

  function primaryActions(feature) {
    if (feature.id === "citizen.home") return ["Gửi phản ánh", "Xem phản ánh cộng đồng"];
    if (feature.id === "citizen.submitReport") return ["Gửi phản ánh", "Lưu nháp"];
    if (feature.portal === "officer") return ["Mở Case Workspace", "Lọc danh sách"];
    if (feature.portal === "admin") return ["Lọc dữ liệu", "Mở cấu hình"];
    return ["Tìm kiếm", "Xem chi tiết"];
  }

  function button(label) {
    return '<button class="btn primary" data-e2e-action="' + esc(label) + '">' + esc(label) + '</button>';
  }

  function citizenHeader(activeId) {
    var items = [
      ["citizen.home", "Trang chủ"],
      ["citizen.news", "Tin tức"],
      ["citizen.communityReports", "Phản ánh"],
      ["citizen.map", "Bản đồ"],
      ["citizen.guide", "Hướng dẫn"]
    ];
    return '<header class="citizen-unified-header"><a class="citizen-brand" href="' + featureHref("citizen.home") + '">' + esc(systemShort()) + '</a><nav>' + items.map(function (item) {
      return '<a class="' + (item[0] === activeId ? "active" : "") + '" href="' + featureHref(item[0]) + '">' + item[1] + '</a>';
    }).join("") + '</nav><div class="citizen-header-tools"><input aria-label="Search" placeholder="Tìm kiếm"><a class="btn primary" href="' + featureHref("citizen.submitReport") + '">Gửi phản ánh</a><a href="' + featureHref("citizen.notifications") + '">Thông báo</a><a href="' + featureHref("citizen.account") + '">Tài khoản</a></div></header>';
  }

  function cards(items) {
    return '<section class="modern-card-grid">' + items.map(function (item) {
      return '<article class="modern-card"><h3>' + esc(item.title) + '</h3><p>' + esc(item.text) + '</p></article>';
    }).join("") + '</section>';
  }

  function table(columns, rows, internal) {
    var tools = '<div class="e2e-table-tools"><input placeholder="Search"><select><option>Filter</option></select><button class="btn">Sort</button><button class="btn">Columns</button><button class="btn">Bulk action</button></div>';
    var header = columns.map(function (column) { return '<th data-sort-state="none">' + esc(column) + '</th>'; }).join("");
    var body = rows.map(function (row) {
      return '<tr data-open-drawer><td><input type="checkbox"></td>' + columns.map(function (column) {
        var value = row[column.key] || "—";
        return '<td>' + esc(value) + '</td>';
      }).join("") + '</tr>';
    }).join("");
    var loading = '<div class="e2e-loading" hidden>Đang tải dữ liệu...</div>';
    var empty = rows.length ? "" : '<div class="modern-empty">Không có dữ liệu phù hợp.</div>';
    return '<section class="modern-panel">' + tools + loading + '<div class="table-wrap"><table><thead><tr><th><input type="checkbox"></th>' + header + '</tr></thead><tbody>' + body + '</tbody></table></div><div class="e2e-pagination">1-3 trong 3 bản ghi · page=1 · sort=none</div>' + empty + '</section>';
  }

  function publicReportTable() {
    return table([
      { key: "code", label: "Mã" },
      { key: "title", label: "Tiêu đề" },
      { key: "category", label: "Danh mục" },
      { key: "status", label: "Trạng thái" },
      { key: "updatedAt", label: "Cập nhật" }
    ], reportRows(true), false);
  }

  function internalReportTable() {
    return table([
      { key: "code", label: "Mã" },
      { key: "title", label: "Tiêu đề" },
      { key: "internalState", label: "State" },
      { key: "organization", label: "Đơn vị" },
      { key: "officer", label: "Cán bộ" },
      { key: "sla", label: "SLA" }
    ], reportRows(false), true);
  }

  function wizard() {
    var steps = ["Chọn danh mục", "Mô tả vấn đề + ảnh/video", "Chọn vị trí", "Xác nhận", "Gửi thành công"];
    return '<section class="modern-stepper">' + steps.map(function (step, index) {
      return '<div class="modern-step ' + (index === 0 ? "is-active" : "") + '"><strong>0' + (index + 1) + '</strong><p>' + esc(step) + '</p></div>';
    }).join("") + '</section><section class="modern-layout-grid"><div class="modern-panel"><h3>Thông tin người dân nhập</h3><div class="modern-form-grid"><div class="modern-field"><label>Danh mục</label><select><option>Hạ tầng giao thông</option><option>Môi trường đô thị</option><option>An toàn công cộng</option></select></div><div class="modern-field"><label>Tiêu đề</label><input placeholder="Nhập tiêu đề phản ánh"></div><div class="modern-field is-wide"><label>Mô tả</label><textarea placeholder="Mô tả vấn đề cần phản ánh"></textarea></div><div class="modern-field"><label>Ảnh/video</label><input type="file"></div><div class="modern-field"><label>Vị trí</label><input placeholder="Địa chỉ hoặc tọa độ"></div></div><div class="modern-action-row">' + button("Gửi phản ánh") + button("Lưu nháp") + '</div></div><div class="modern-panel"><h3>Sau khi gửi</h3><p>Hệ thống sinh mã PAH-2026-001234 và tạo hồ sơ ở state SUBMITTED. Người dân chỉ thấy trạng thái công khai "Đã gửi".</p><div class="modern-receipt-code">PAH-2026-001234</div></div></section>';
  }

  function reportDetail(internal) {
    var report = reportRows(!internal)[0];
    var timeline = internal ? window.getInternalTimeline("RPT-001") : window.getPublicTimeline("RPT-001");
    return '<div class="case-header"><div><p>' + esc(report.code) + '</p><h2>' + esc(report.title) + '</h2><p>' + esc(report.location || "") + '</p></div><div class="case-status"><strong>' + esc(internal ? report.internalState : report.status) + '</strong><span>' + esc(report.updatedAt) + '</span></div></div><ol class="case-timeline">' + timeline.map(function (event) { return '<li><strong>' + esc(event.timestamp) + '</strong><span>' + esc(event.label) + '</span></li>'; }).join("") + '</ol>';
  }

  function caseWorkspace() {
    var report = ((window.REPORT_DOMAIN && window.REPORT_DOMAIN.reports) || [])[0] || {};
    var actions = window.getStateTransitionActions ? window.getStateTransitionActions(report.state) : ["Xem hồ sơ"];
    var inference = ((window.REPORT_DOMAIN && window.REPORT_DOMAIN.aiInferences) || [])[0] || {};
    return '<section class="workbench-shell"><div><div class="e2e-tabs"><button class="active">Tổng quan</button><button>AI</button><button>Xử lý</button><button>Phối hợp</button><button>Tài liệu</button><button>Lịch sử</button></div>' + reportDetail(true) + '<div class="modern-layout-grid"><div class="modern-panel"><h3>AI nội bộ</h3><p>Text: ' + esc(inference.textPrediction) + '</p><p>Image: ' + esc(inference.imagePrediction) + '</p><p>Fusion: ' + esc(inference.fusionPrediction) + '</p><p>Confidence: ' + esc(Math.round((inference.confidence || 0) * 100)) + '%</p></div><div class="modern-panel"><h3>Routing</h3><p>Suggested category: ' + esc(inference.suggestedCategory) + '</p><p>Suggested department: ' + esc(organizationName(inference.suggestedDepartment)) + '</p><p>Priority: ' + esc(inference.suggestedPriority) + '</p></div></div></div><aside class="workbench-detail"><h3>Action panel</h3><p>State hiện tại: <strong>' + esc(report.state) + '</strong></p><div class="modern-action-row">' + actions.map(button).join("") + '</div></aside></section>';
  }

  function aiManagement() {
    return '<section class="modern-command"><div class="e2e-tabs"><button class="active">Tổng quan</button><button>Dự đoán</button><button>Sai lệch / Corrections</button><button>Models</button><button>Cấu hình</button><button>Lịch sử huấn luyện</button></div></section>' + cards([
      { title: "Accuracy", text: "87% trên tập feedback gần nhất." },
      { title: "F1-score", text: "0.84 cho nhóm hạ tầng và môi trường." },
      { title: "Routing accuracy", text: "82% routing đúng rule ưu tiên." }
    ]) + internalReportTable();
  }

  function adminPage(feature) {
    if (feature.id === "admin.aiManagement") return aiManagement();
    if (feature.id === "admin.identityAccess") {
      return cards([
        { title: "Người dùng", text: "Quản lý tài khoản và trạng thái khóa." },
        { title: "Vai trò", text: "OFFICER, AGENCY_MANAGER, SUPERVISOR, SYSTEM_ADMIN." },
        { title: "Ma trận quyền", text: "Quyền dựa trên role, organization, data scope và state." }
      ]) + '<section class="modern-command"><h3>Permission matrix</h3><div class="modern-permission-grid">' + Object.keys(window.ROLES || {}).map(function (role) { return '<div class="modern-permission-cell"><strong>' + esc(role) + '</strong><br>' + esc((window.ROLES[role] || {}).label) + '</div>'; }).join("") + '</div></section>';
    }
    if (feature.id === "admin.routing") {
      return cards([
        { title: "Rule", text: "IF category = X AND district = Y THEN organization = Z." },
        { title: "Fallback", text: "Không khớp rule thì vào manual routing queue." },
        { title: "Low confidence", text: "Confidence dưới ngưỡng thì bắt buộc manual review." }
      ]) + internalReportTable();
    }
    if (feature.id === "admin.sla") {
      return cards([
        { title: "acceptanceSla", text: "SLA tiếp nhận theo category/priority." },
        { title: "processingSla", text: "SLA xử lý theo đơn vị và override." },
        { title: "escalationSteps", text: "Nhắc cán bộ, báo lãnh đạo, báo giám sát." }
      ]) + internalReportTable();
    }
    return internalReportTable() + cards([
      { title: "Right Drawer", text: "Xem nhanh chi tiết hoặc preview bản ghi." },
      { title: "Modal", text: "Đổi trạng thái, export, khóa hoặc xác nhận." },
      { title: "Audit", text: "Audit nội bộ tách khỏi timeline nghiệp vụ." }
    ]);
  }

  function officerPage(feature) {
    if (feature.id === "officer.caseWorkspace") return caseWorkspace();
    return internalReportTable() + '<section class="workbench-shell"><div class="modern-panel"><h3>Case queue</h3>' + reportDetail(true) + '</div><aside class="workbench-detail"><h3>Action panel theo state</h3><div class="modern-action-row">' + (window.getStateTransitionActions ? window.getStateTransitionActions("IN_PROGRESS").map(button).join("") : "") + '</div></aside></section>';
  }

  function citizenPage(feature) {
    if (feature.id === "citizen.submitReport") return wizard();
    if (feature.id === "citizen.reportDetail") return reportDetail(false);
    if (feature.id === "citizen.home") {
      return cards([
        { title: "Tin tức đô thị", text: "Cập nhật tình hình đô thị và hướng dẫn phản ánh đúng cách." },
        { title: "Phản ánh cộng đồng", text: "Theo dõi vấn đề đã công khai, không hiển thị dữ liệu nội bộ." },
        { title: "Bản đồ phản ánh", text: "Xem phân bố phản ánh theo khu vực và trạng thái công khai." }
      ]) + publicReportTable();
    }
    if (feature.id === "citizen.news") {
      return cards([
        { title: "Cảnh báo mưa lớn", text: "Người dân chú ý phản ánh cây xanh, ngập úng và hạ tầng nguy hiểm." },
        { title: "Lịch duy tu đô thị", text: "Thông tin kế hoạch xử lý hạ tầng trong tuần." },
        { title: "Hướng dẫn gửi ảnh", text: "Ảnh rõ vị trí giúp rút ngắn thời gian tiếp nhận." }
      ]);
    }
    if (feature.id === "citizen.guide") {
      return cards([
        { title: "Bước 1", text: "Chọn danh mục đúng vấn đề." },
        { title: "Bước 2", text: "Mô tả rõ hiện trạng, đính kèm ảnh/video." },
        { title: "Bước 3", text: "Theo dõi trạng thái công khai và bổ sung khi được yêu cầu." }
      ]);
    }
    if (feature.id === "citizen.map") {
      return '<section class="modern-layout-grid"><div class="modern-panel"><h3>Bản đồ phản ánh</h3><div class="modern-map">Bản đồ mock hiển thị marker theo trạng thái công khai</div></div><div>' + publicReportTable() + '</div></section>';
    }
    if (feature.id === "citizen.notifications") {
      return cards(((window.REPORT_DOMAIN && window.REPORT_DOMAIN.notifications) || []).filter(function (notification) { return /^CIT/.test(notification.recipientId); }).map(function (notification) { return { title: notification.title, text: "Liên quan hồ sơ " + notification.reportId }; }));
    }
    return publicReportTable();
  }

  function deprecatedPage(feature) {
    return '<section class="modern-empty"><h3>Trang compatibility</h3><p>Chức năng này đã được gom vào workflow mới: ' + esc(feature.replacement || "") + '. Trang không xuất hiện trong menu chính.</p></section>';
  }

  window.renderE2EPage = function (feature) {
    var root = byId("e2e-root");
    if (!root || !feature) return;
    var content = feature.deprecated ? deprecatedPage(feature) : feature.portal === "citizen" ? citizenPage(feature) : feature.portal === "officer" ? officerPage(feature) : adminPage(feature);
    root.innerHTML = (feature.portal === "citizen" ? citizenHeader(feature.id) : "") + renderHero(feature) + content;
    bindChrome();
  };
})();
