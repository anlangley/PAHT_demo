(function () {
  function now() {
    return new Date().toLocaleString("vi-VN", { hour12: false });
  }

  function actor(user) {
    return user && (user.username || user.fullName || user.id) || "prototype.user";
  }

  function hasActionPermission(user, permission) {
    if (!user) return false;
    if (user.role === "SYSTEM_ADMIN") return true;
    return window.hasPermission ? window.hasPermission(user.role, permission) : false;
  }

  function inScope(report, user) {
    if (!report || !user) return false;
    if (user.role === "SYSTEM_ADMIN" || user.role === "SUPERVISOR") return true;
    if (["SUBMITTED", "RECEIVED", "AI_ANALYZED", "PENDING_VERIFICATION"].indexOf(report.state) >= 0) {
      return user.role === "OFFICER" || user.role === "AGENCY_MANAGER";
    }
    if (user.role === "AGENCY_MANAGER") return report.organizationId === user.organizationId;
    return report.assignedTo === user.officerId || report.assignedTo === "OFF-001";
  }

  function reportById(reportId) {
    return ((window.REPORT_DOMAIN && window.REPORT_DOMAIN.reports) || []).filter(function (report) {
      return report.id === reportId || report.code === reportId;
    })[0] || null;
  }

  function addTimeline(report, action) {
    window.REPORT_DOMAIN.timelineEvents.unshift({
      reportId: report.id,
      state: report.state,
      label: action.timelineLabel,
      visibility: action.timelineVisibility || "INTERNAL",
      timestamp: now()
    });
  }

  function addAudit(report, action, user, before, reason) {
    window.REPORT_DOMAIN.auditEvents.unshift({
      actor: actor(user),
      action: action.auditAction,
      target: report.code,
      before: before,
      after: report.state,
      reason: reason || action.label,
      ip: "127.0.0.1",
      requestId: "REQ-" + String(window.REPORT_DOMAIN.auditEvents.length + 1).padStart(3, "0"),
      timestamp: now()
    });
  }

  function addNotification(report, title, recipientId) {
    window.REPORT_DOMAIN.notifications.unshift({
      id: "NOTI-" + String(window.REPORT_DOMAIN.notifications.length + 1).padStart(3, "0"),
      recipientId: recipientId || report.citizenId,
      channel: "PORTAL",
      title: title,
      reportId: report.id,
      read: false
    });
  }

  function setState(report, state) {
    report.state = state;
    report.updatedAt = now();
  }

  function mutateReceive(report) {
    setState(report, "RECEIVED");
    addNotification(report, "Phản ánh đã được tiếp nhận");
  }

  function mutateConfirmAi(report) {
    setState(report, "VERIFIED");
  }

  function mutateAdjustAi(report, user, payload) {
    window.REPORT_DOMAIN.aiCorrections.push({
      id: "AIC-" + String(window.REPORT_DOMAIN.aiCorrections.length + 1).padStart(3, "0"),
      reportId: report.id,
      correctedBy: actor(user),
      reason: payload.reason,
      correctedAt: now()
    });
    setState(report, "VERIFIED");
  }

  function mutateAssign(report, user, payload) {
    report.assignedTo = payload.officerId || "OFF-001";
    report.organizationId = payload.organizationId || report.organizationId || "ORG_INFRA";
    window.REPORT_DOMAIN.assignments.push({
      id: "ASN-" + String(window.REPORT_DOMAIN.assignments.length + 1).padStart(3, "0"),
      reportId: report.id,
      officerId: report.assignedTo,
      assignedBy: actor(user),
      assignedAt: now()
    });
    setState(report, "ASSIGNED");
    addNotification(report, "Bạn có hồ sơ mới được phân công", "USR-001");
  }

  function mutateTransfer(report, user, payload) {
    window.REPORT_DOMAIN.transferRequests.push({
      id: "TRF-" + String(window.REPORT_DOMAIN.transferRequests.length + 1).padStart(3, "0"),
      reportId: report.id,
      fromOrganizationId: report.organizationId || "ORG_INFRA",
      toOrganizationId: payload.organizationId || "ORG_CITY",
      reason: payload.reason,
      state: "PENDING"
    });
    setState(report, "TRANSFER_PENDING");
  }

  function mutateCoordinate(report, user, payload) {
    window.REPORT_DOMAIN.coordinationRequests.push({
      id: "COR-" + String(window.REPORT_DOMAIN.coordinationRequests.length + 1).padStart(3, "0"),
      reportId: report.id,
      requestedBy: actor(user),
      organizationId: payload.organizationId || "ORG_CITY",
      reason: payload.reason,
      createdAt: now()
    });
  }

  function mutateSupplement(report, user, payload) {
    window.REPORT_DOMAIN.supplementRequests.push({
      id: "SUP-" + String(window.REPORT_DOMAIN.supplementRequests.length + 1).padStart(3, "0"),
      reportId: report.id,
      requestedBy: actor(user),
      reason: payload.reason,
      dueAt: payload.dueAt || "Sau 24 giờ",
      state: "OPEN"
    });
    setState(report, "WAITING_FOR_CITIZEN");
    addNotification(report, "Cần bổ sung thông tin cho phản ánh");
  }

  function mutateProgress(report, user, payload) {
    setState(report, "IN_PROGRESS");
    window.REPORT_DOMAIN.publicUpdates.unshift({ reportId: report.id, message: payload.reason, timestamp: now() });
    addNotification(report, "Phản ánh có cập nhật tiến độ mới");
  }

  function mutateResolve(report, user, payload) {
    report.publicResult = payload.reason;
    setState(report, "RESOLVED");
    addNotification(report, "Phản ánh đã có kết quả xử lý");
  }

  function mutateClose(report) {
    setState(report, "CLOSED");
    addNotification(report, "Phản ánh đã hoàn thành");
  }

  function mutateReopen(report) {
    setState(report, "IN_PROGRESS");
    addNotification(report, "Phản ánh được mở lại để tiếp tục xử lý");
  }

  var REPORT_ACTIONS = [
    { id: "receive", label: "Tiếp nhận", trigger: "Action panel / queue row", permission: "REPORT_UPDATE_ASSIGNED", states: ["SUBMITTED"], uiResponse: "Modal", validation: "Hồ sơ đủ thông tin tối thiểu", requiresInput: false, auditAction: "REPORT_RECEIVE", timelineLabel: "Hồ sơ đã được tiếp nhận", timelineVisibility: "PUBLIC", mutate: mutateReceive },
    { id: "confirm_ai", label: "Xác nhận AI", trigger: "Case Workspace tab AI", permission: "REPORT_UPDATE_ASSIGNED", states: ["AI_ANALYZED", "PENDING_VERIFICATION"], uiResponse: "Modal", validation: "Có AI inference và nhãn cuối cùng", requiresInput: false, auditAction: "AI_CONFIRM", timelineLabel: "Cán bộ xác nhận phân loại", timelineVisibility: "INTERNAL", mutate: mutateConfirmAi },
    { id: "adjust_ai", label: "Điều chỉnh AI", trigger: "Case Workspace tab AI", permission: "REPORT_UPDATE_ASSIGNED", states: ["AI_ANALYZED", "PENDING_VERIFICATION"], uiResponse: "Modal", validation: "Bắt buộc nhập lý do điều chỉnh", requiresInput: true, auditAction: "AI_OVERRIDE", timelineLabel: "Cán bộ điều chỉnh phân loại AI", timelineVisibility: "INTERNAL", mutate: mutateAdjustAi },
    { id: "assign", label: "Phân công", trigger: "Assignment panel", permission: "ASSIGN_REPORT", states: ["VERIFIED", "ROUTED"], uiResponse: "Modal", validation: "Chọn cán bộ và đơn vị xử lý hợp lệ", requiresInput: false, auditAction: "REPORT_ASSIGN", timelineLabel: "Hồ sơ đã được phân công", timelineVisibility: "INTERNAL", mutate: mutateAssign },
    { id: "transfer", label: "Chuyển đơn vị", trigger: "Transfer action", permission: "TRANSFER_HANDLER", states: ["VERIFIED", "ROUTED", "ASSIGNED", "IN_PROGRESS"], uiResponse: "Modal", validation: "Chọn đơn vị đích và nhập lý do", requiresInput: true, auditAction: "TRANSFER_REQUEST", timelineLabel: "Đề nghị chuyển đơn vị xử lý", timelineVisibility: "INTERNAL", mutate: mutateTransfer },
    { id: "coordinate", label: "Phối hợp", trigger: "Coordination action", permission: "REQUEST_COORDINATION", states: ["ASSIGNED", "IN_PROGRESS"], uiResponse: "Right Drawer", validation: "Chọn đơn vị phối hợp và nội dung cần hỗ trợ", requiresInput: true, auditAction: "COORDINATION_REQUEST", timelineLabel: "Yêu cầu phối hợp xử lý", timelineVisibility: "INTERNAL", mutate: mutateCoordinate },
    { id: "request_supplement", label: "Yêu cầu bổ sung", trigger: "Supplement action", permission: "REQUEST_SUPPLEMENT", states: ["SUBMITTED", "ASSIGNED", "IN_PROGRESS"], uiResponse: "Modal", validation: "Bắt buộc nêu nội dung cần bổ sung", requiresInput: true, auditAction: "SUPPLEMENT_REQUEST", timelineLabel: "Yêu cầu người dân bổ sung thông tin", timelineVisibility: "PUBLIC", mutate: mutateSupplement },
    { id: "update_progress", label: "Cập nhật tiến độ", trigger: "Processing tab", permission: "REPORT_UPDATE_ASSIGNED", states: ["ASSIGNED", "IN_PROGRESS", "WAITING_FOR_CITIZEN"], uiResponse: "Inline action", validation: "Có nội dung cập nhật", requiresInput: true, auditAction: "PROGRESS_UPDATE", timelineLabel: "Cập nhật tiến độ xử lý", timelineVisibility: "PUBLIC", mutate: mutateProgress },
    { id: "resolve", label: "Hoàn thành", trigger: "Resolution action", permission: "RESOLVE_REPORT", states: ["IN_PROGRESS"], uiResponse: "Modal", validation: "Có kết quả xử lý công khai", requiresInput: true, auditAction: "REPORT_RESOLVE", timelineLabel: "Hồ sơ đã xử lý", timelineVisibility: "PUBLIC", mutate: mutateResolve },
    { id: "close", label: "Đóng hồ sơ", trigger: "Close action", permission: "ASSIGN_REPORT", states: ["RESOLVED"], uiResponse: "Confirm Dialog", validation: "Kết quả đã được xác nhận", requiresInput: false, auditAction: "REPORT_CLOSE", timelineLabel: "Hồ sơ hoàn thành", timelineVisibility: "PUBLIC", mutate: mutateClose },
    { id: "reopen", label: "Mở lại", trigger: "Reopen action", permission: "ASSIGN_REPORT", states: ["RESOLVED", "CLOSED"], uiResponse: "Confirm Dialog", validation: "Bắt buộc có lý do mở lại", requiresInput: true, auditAction: "REPORT_REOPEN", timelineLabel: "Hồ sơ được mở lại", timelineVisibility: "INTERNAL", mutate: mutateReopen }
  ];

  function getAvailableActions(report, currentUser) {
    return REPORT_ACTIONS.filter(function (action) {
      return report && action.states.indexOf(report.state) >= 0 && hasActionPermission(currentUser, action.permission) && inScope(report, currentUser);
    });
  }

  function applyReportAction(actionId, reportId, currentUser, payload) {
    var action = REPORT_ACTIONS.filter(function (item) { return item.id === actionId; })[0];
    var report = reportById(reportId);
    if (!action || !report) return { ok: false, message: "Không tìm thấy action hoặc hồ sơ." };
    if (getAvailableActions(report, currentUser).map(function (item) { return item.id; }).indexOf(actionId) < 0) {
      return { ok: false, message: "Không đủ quyền hoặc state không cho phép thao tác." };
    }
    if (action.requiresInput && !(payload && payload.reason)) {
      return { ok: false, message: "Vui lòng nhập nội dung bắt buộc." };
    }
    var before = report.state;
    action.mutate(report, currentUser, payload || {});
    addTimeline(report, action);
    addAudit(report, action, currentUser, before, payload && payload.reason);
    if (window.saveReportDomain) window.saveReportDomain();
    return { ok: true, message: action.label + " thành công.", report: report, action: action };
  }

  window.REPORT_ACTIONS = REPORT_ACTIONS;
  window.getAvailableActions = getAvailableActions;
  window.applyReportAction = applyReportAction;
})();
