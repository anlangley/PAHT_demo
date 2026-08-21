(function () {
  var state = window.REPORT_STATES || {};
  var reportCode = window.SYSTEM_CONFIG ? window.SYSTEM_CONFIG.PRIMARY_REPORT_CODE : "PAH-2026-001234";

  window.REPORT_DOMAIN = {
    citizens: [
      { id: "CIT-001", fullName: "Nguyễn Minh An", phone: "0987654321", email: "an@example.local", address: "Thanh Xuân, Hà Nội" }
    ],
    users: [
      { id: "USR-001", username: "officer.demo", role: "OFFICER", organizationId: "ORG_INFRA" },
      { id: "USR-002", username: "manager.demo", role: "AGENCY_MANAGER", organizationId: "ORG_INFRA" },
      { id: "USR-003", username: "supervisor.demo", role: "SUPERVISOR", organizationId: "ORG_CITY" },
      { id: "USR-004", username: "admin.demo", role: "SYSTEM_ADMIN", organizationId: "ORG_CITY" }
    ],
    officers: [
      { id: "OFF-001", userId: "USR-001", fullName: "Nguyễn Văn Bình", organizationId: "ORG_INFRA", role: "OFFICER" },
      { id: "OFF-002", userId: "USR-002", fullName: "Trần Thu Hà", organizationId: "ORG_INFRA", role: "AGENCY_MANAGER" }
    ],
    organizations: [
      { id: "ORG_CITY", name: "Trung tâm điều phối đô thị", level: "CITY", coverage: ["ALL"] },
      { id: "ORG_INFRA", name: "Đội quản lý hạ tầng", level: "DISTRICT", coverage: ["THANH_XUAN"] },
      { id: "ORG_ENV", name: "Đội môi trường đô thị", level: "DISTRICT", coverage: ["THANH_XUAN", "CAU_GIAY"] },
      { id: "ORG_PARK", name: "Đơn vị cây xanh", level: "CITY", coverage: ["ALL"] }
    ],
    categories: [
      { id: "INFRASTRUCTURE", label: "Hạ tầng giao thông", processingSlaHours: 48, acceptanceSlaHours: 4 },
      { id: "ENVIRONMENT", label: "Môi trường đô thị", processingSlaHours: 24, acceptanceSlaHours: 4 },
      { id: "PUBLIC_SAFETY", label: "An toàn công cộng", processingSlaHours: 12, acceptanceSlaHours: 2 },
      { id: "GREENERY", label: "Cây xanh", processingSlaHours: 36, acceptanceSlaHours: 4 }
    ],
    reports: [
      {
        id: "RPT-001",
        code: reportCode,
        citizenId: "CIT-001",
        category: "INFRASTRUCTURE",
        title: "Ổ gà lớn gây nguy hiểm",
        description: "Mặt đường hư hỏng trước số 125 Nguyễn Trãi, gây nguy hiểm cho xe máy khi trời tối.",
        attachments: [{ id: "ATT-001", name: "hien-truong-125.jpg", type: "image" }],
        location: { district: "THANH_XUAN", address: "125 Nguyễn Trãi, Thanh Xuân, Hà Nội", coordinates: "21.0021,105.8152" },
        state: state.IN_PROGRESS || "IN_PROGRESS",
        createdAt: "21/08/2026 08:30",
        updatedAt: "21/08/2026 10:20",
        assignedTo: "OFF-001",
        organizationId: "ORG_INFRA",
        publicResult: "Đơn vị xử lý đang khảo sát và sẽ cập nhật kết quả sau khi khắc phục."
      },
      {
        id: "RPT-002",
        code: "PAH-2026-001235",
        citizenId: "CIT-001",
        category: "ENVIRONMENT",
        title: "Rác thải tồn đọng trong khu dân cư",
        description: "Điểm tập kết rác tự phát gây mùi khó chịu.",
        attachments: [{ id: "ATT-002", name: "rac-thai.jpg", type: "image" }],
        location: { district: "THANH_XUAN", address: "Ngõ 82 Nguyễn Tuân, Thanh Xuân, Hà Nội", coordinates: "21.0120,105.7988" },
        state: state.WAITING_FOR_CITIZEN || "WAITING_FOR_CITIZEN",
        createdAt: "21/08/2026 09:05",
        updatedAt: "21/08/2026 09:20",
        assignedTo: "OFF-001",
        organizationId: "ORG_ENV",
        publicResult: "Cần bổ sung ảnh rõ khu vực và thời điểm phát sinh."
      },
      {
        id: "RPT-003",
        code: "PAH-2026-001236",
        citizenId: "CIT-001",
        category: "GREENERY",
        title: "Cây xanh gãy sau mưa lớn",
        description: "Cành cây lớn gãy sát vỉa hè, cản trở người đi bộ.",
        attachments: [{ id: "ATT-003", name: "cay-gay.jpg", type: "image" }],
        location: { district: "BA_DINH", address: "Đường Kim Mã, Ba Đình, Hà Nội", coordinates: "21.0312,105.8221" },
        state: state.RESOLVED || "RESOLVED",
        createdAt: "20/08/2026 17:10",
        updatedAt: "21/08/2026 08:10",
        assignedTo: "OFF-002",
        organizationId: "ORG_PARK",
        publicResult: "Đơn vị cây xanh đã thu dọn cành gãy và kiểm tra an toàn khu vực."
      }
    ],
    aiInferences: [
      { id: "AI-001", reportId: "RPT-001", textPrediction: "INFRASTRUCTURE", imagePrediction: "POTHOLE", fusionPrediction: "INFRASTRUCTURE", confidence: 0.87, suggestedCategory: "INFRASTRUCTURE", suggestedDepartment: "ORG_INFRA", suggestedPriority: "HIGH", modelVersion: "urban-mm-2026.08" },
      { id: "AI-002", reportId: "RPT-002", textPrediction: "ENVIRONMENT", imagePrediction: "WASTE", fusionPrediction: "ENVIRONMENT", confidence: 0.76, suggestedCategory: "ENVIRONMENT", suggestedDepartment: "ORG_ENV", suggestedPriority: "NORMAL", modelVersion: "urban-mm-2026.08" }
    ],
    routingRules: [
      { id: "RULE-001", priority: 10, category: "INFRASTRUCTURE", district: "THANH_XUAN", organizationId: "ORG_INFRA", confidenceThreshold: 0.8 },
      { id: "RULE-002", priority: 9, category: "ENVIRONMENT", district: "THANH_XUAN", organizationId: "ORG_ENV", confidenceThreshold: 0.75 }
    ],
    routingDecisions: [
      { id: "ROUTE-001", reportId: "RPT-001", matchedRuleId: "RULE-001", organizationId: "ORG_INFRA", reason: "category + district + confidence threshold matched" }
    ],
    assignments: [
      { id: "ASN-001", reportId: "RPT-001", officerId: "OFF-001", assignedBy: "USR-002", assignedAt: "21/08/2026 09:40" }
    ],
    slaInstances: [
      { id: "SLA-001", reportId: "RPT-001", acceptanceSla: "4 giờ", processingSla: "48 giờ", warningBeforeDeadline: "6 giờ", status: "WARNING", escalationSteps: ["Nhắc cán bộ", "Báo lãnh đạo đơn vị"] }
    ],
    supplementRequests: [
      { id: "SUP-001", reportId: "RPT-002", requestedBy: "OFF-001", reason: "Ảnh chưa thể hiện rõ vị trí", dueAt: "22/08/2026 09:20", state: "OPEN" }
    ],
    transferRequests: [
      { id: "TRF-001", reportId: "RPT-001", fromOrganizationId: "ORG_INFRA", toOrganizationId: "ORG_CITY", reason: "Cần phối hợp kiểm tra liên đơn vị", state: "PENDING" }
    ],
    timelineEvents: [
      { reportId: "RPT-001", state: "SUBMITTED", label: "Người dân gửi phản ánh", visibility: "PUBLIC", timestamp: "21/08/2026 08:30" },
      { reportId: "RPT-001", state: "RECEIVED", label: "Hồ sơ đã được tiếp nhận", visibility: "PUBLIC", timestamp: "21/08/2026 08:35" },
      { reportId: "RPT-001", state: "AI_ANALYZED", label: "AI phân tích nội bộ", visibility: "INTERNAL", timestamp: "21/08/2026 08:36" },
      { reportId: "RPT-001", state: "VERIFIED", label: "Cán bộ xác nhận phân loại", visibility: "INTERNAL", timestamp: "21/08/2026 09:05" },
      { reportId: "RPT-001", state: "ROUTED", label: "Hồ sơ đã chuyển xử lý", visibility: "PUBLIC", timestamp: "21/08/2026 09:10" },
      { reportId: "RPT-001", state: "ASSIGNED", label: "Đã phân công cán bộ xử lý", visibility: "INTERNAL", timestamp: "21/08/2026 09:40" },
      { reportId: "RPT-001", state: "IN_PROGRESS", label: "Đang xử lý tại hiện trường", visibility: "PUBLIC", timestamp: "21/08/2026 10:20" }
    ],
    publicUpdates: [
      { reportId: "RPT-001", message: "Đơn vị xử lý đang khảo sát hiện trường.", timestamp: "21/08/2026 10:20" }
    ],
    notifications: [
      { id: "NOTI-001", recipientId: "CIT-001", channel: "PORTAL", title: "Phản ánh đã được tiếp nhận", reportId: "RPT-001", read: false },
      { id: "NOTI-002", recipientId: "USR-001", channel: "PORTAL", title: "Hồ sơ sắp tới hạn xử lý", reportId: "RPT-001", read: false }
    ],
    auditEvents: [
      { actor: "system", action: "REPORT_SUBMITTED", target: reportCode, before: null, after: "SUBMITTED", reason: "Citizen submit", ip: "127.0.0.1", requestId: "REQ-001", timestamp: "21/08/2026 08:30" },
      { actor: "officer.demo", action: "VERIFY_AI", target: reportCode, before: "PENDING_VERIFICATION", after: "VERIFIED", reason: "AI suggestion accepted", ip: "127.0.0.1", requestId: "REQ-002", timestamp: "21/08/2026 09:05" }
    ]
  };

  window.getReportByCode = function (code) {
    return window.REPORT_DOMAIN.reports.filter(function (report) { return report.code === code; })[0] || null;
  };

  window.getPublicTimeline = function (reportId) {
    return window.REPORT_DOMAIN.timelineEvents.filter(function (event) {
      return event.reportId === reportId && event.visibility === "PUBLIC";
    });
  };

  window.getInternalTimeline = function (reportId) {
    return window.REPORT_DOMAIN.timelineEvents.filter(function (event) { return event.reportId === reportId; });
  };
})();
