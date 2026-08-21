(function () {
  var ROLES = {
    OFFICER: { label: "Cán bộ xử lý", scope: "ASSIGNED_REPORTS" },
    AGENCY_MANAGER: { label: "Lãnh đạo đơn vị", scope: "ORGANIZATION_REPORTS" },
    SUPERVISOR: { label: "Giám sát viên", scope: "SUPERVISION_AREA" },
    SYSTEM_ADMIN: { label: "Quản trị hệ thống", scope: "SYSTEM" }
  };

  var PERMISSIONS = {
    OFFICER: ["REPORT_READ_ASSIGNED", "REPORT_UPDATE_ASSIGNED", "REQUEST_SUPPLEMENT", "REQUEST_COORDINATION", "RESOLVE_REPORT"],
    AGENCY_MANAGER: ["REPORT_READ_ORG", "ASSIGN_REPORT", "TRANSFER_HANDLER", "VIEW_ORG_SLA", "REQUEST_COORDINATION"],
    SUPERVISOR: ["REPORT_READ_SUPERVISION", "VIEW_REPORTING", "VIEW_AUDIT_SUMMARY"],
    SYSTEM_ADMIN: ["SYSTEM_CONFIG", "RBAC_MANAGE", "ROUTING_MANAGE", "SLA_MANAGE", "AI_MANAGE", "AUDIT_READ"]
  };

  function hasPermission(role, permission) {
    return Boolean(PERMISSIONS[role] && PERMISSIONS[role].indexOf(permission) >= 0);
  }

  window.ROLES = ROLES;
  window.PERMISSIONS = PERMISSIONS;
  window.hasPermission = hasPermission;
})();
