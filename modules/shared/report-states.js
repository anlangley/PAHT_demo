(function () {
  var REPORT_STATES = {
    DRAFT: "DRAFT",
    SUBMITTED: "SUBMITTED",
    RECEIVED: "RECEIVED",
    AI_ANALYZED: "AI_ANALYZED",
    PENDING_VERIFICATION: "PENDING_VERIFICATION",
    VERIFIED: "VERIFIED",
    ROUTED: "ROUTED",
    ASSIGNED: "ASSIGNED",
    IN_PROGRESS: "IN_PROGRESS",
    WAITING_FOR_CITIZEN: "WAITING_FOR_CITIZEN",
    TRANSFER_PENDING: "TRANSFER_PENDING",
    RESOLVED: "RESOLVED",
    CLOSED: "CLOSED",
    REJECTED: "REJECTED",
    CANCELLED: "CANCELLED"
  };

  var PUBLIC_STATUS_MAP = {
    SUBMITTED: "Đã gửi",
    RECEIVED: "Đã tiếp nhận",
    AI_ANALYZED: "Đã tiếp nhận",
    PENDING_VERIFICATION: "Đã tiếp nhận",
    VERIFIED: "Đã chuyển xử lý",
    ROUTED: "Đã chuyển xử lý",
    ASSIGNED: "Đã chuyển xử lý",
    IN_PROGRESS: "Đang xử lý",
    TRANSFER_PENDING: "Đang xử lý",
    WAITING_FOR_CITIZEN: "Cần bổ sung",
    RESOLVED: "Đã xử lý",
    CLOSED: "Hoàn thành",
    REJECTED: "Không tiếp nhận",
    CANCELLED: "Đã hủy",
    DRAFT: "Bản nháp"
  };

  var INTERNAL_TRANSITIONS = [
    ["DRAFT", "SUBMITTED", "Citizen gửi phản ánh"],
    ["SUBMITTED", "RECEIVED", "Cán bộ tiếp nhận sơ bộ"],
    ["RECEIVED", "AI_ANALYZED", "AI phân tích nội bộ"],
    ["AI_ANALYZED", "PENDING_VERIFICATION", "Chuyển cán bộ xác nhận"],
    ["PENDING_VERIFICATION", "VERIFIED", "Cán bộ xác nhận phân loại"],
    ["VERIFIED", "ROUTED", "Routing engine định tuyến"],
    ["ROUTED", "ASSIGNED", "Lãnh đạo đơn vị phân công"],
    ["ASSIGNED", "IN_PROGRESS", "Cán bộ nhận xử lý"],
    ["IN_PROGRESS", "WAITING_FOR_CITIZEN", "Yêu cầu người dân bổ sung"],
    ["WAITING_FOR_CITIZEN", "IN_PROGRESS", "Người dân bổ sung hợp lệ"],
    ["IN_PROGRESS", "TRANSFER_PENDING", "Đề nghị chuyển/phối hợp"],
    ["TRANSFER_PENDING", "ROUTED", "Xác nhận chuyển đơn vị"],
    ["IN_PROGRESS", "RESOLVED", "Hoàn tất xử lý"],
    ["RESOLVED", "CLOSED", "Đóng hồ sơ"],
    ["SUBMITTED", "REJECTED", "Không thuộc phạm vi"],
    ["DRAFT", "CANCELLED", "Người dân hủy nháp"]
  ];

  function getPublicReportStatus(state) {
    return PUBLIC_STATUS_MAP[state] || "Đã tiếp nhận";
  }

  function getStateTransitionActions(state) {
    var map = {
      SUBMITTED: ["Tiếp nhận", "Yêu cầu bổ sung", "Không thuộc phạm vi"],
      AI_ANALYZED: ["Xác nhận AI", "Điều chỉnh phân loại"],
      PENDING_VERIFICATION: ["Xác nhận AI", "Điều chỉnh phân loại"],
      VERIFIED: ["Phân công", "Chuyển đơn vị"],
      ROUTED: ["Phân công", "Chuyển đơn vị"],
      ASSIGNED: ["Cập nhật tiến độ", "Yêu cầu bổ sung", "Phối hợp", "Chuyển xử lý", "Hoàn thành"],
      IN_PROGRESS: ["Cập nhật tiến độ", "Yêu cầu bổ sung", "Phối hợp", "Chuyển xử lý", "Hoàn thành"],
      WAITING_FOR_CITIZEN: ["Xem nội dung bổ sung", "Tiếp tục xử lý", "Nhắc người dân"],
      RESOLVED: ["Xác nhận kết quả", "Đóng hồ sơ", "Mở lại nếu có quyền"]
    };
    return map[state] || ["Xem hồ sơ"];
  }

  window.REPORT_STATES = REPORT_STATES;
  window.PUBLIC_STATUS_MAP = PUBLIC_STATUS_MAP;
  window.INTERNAL_TRANSITIONS = INTERNAL_TRANSITIONS;
  window.getPublicReportStatus = getPublicReportStatus;
  window.getStateTransitionActions = getStateTransitionActions;
})();
