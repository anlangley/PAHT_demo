window.REPORT_DOMAIN = {
  reports: [
    {
      reportCode: "PA-2026-000123",
      publicStatus: "Đang xử lý",
      internalStatus: "PENDING_AI_CONFIRM",
      description: "Ổ gà lớn trước số nhà 125, gây nguy hiểm cho xe máy.",
      locationText: "125 Nguyễn Trãi, phường Thanh Xuân Trung",
      coordinates: "21.0021,105.8152",
      attachments: ["Ảnh hiện trường 1", "Ảnh hiện trường 2"],
      submittedAt: "21/08/2026 08:30",
      unit: "Đội hạ tầng đô thị",
      officer: "Nguyễn Văn Minh",
      sla: "Sắp quá hạn",
      aiSuggestion: "Hạ tầng giao thông",
      aiConfidence: 82,
      publicResult: "Đơn vị xử lý đã tiếp nhận và đang khảo sát.",
      timeline: [
        ["21/08/2026 08:30", "Người dân gửi phản ánh"],
        ["21/08/2026 08:32", "Hệ thống ghi nhận mã PA-2026-000123"],
        ["21/08/2026 08:35", "AI gợi ý phân loại hạ tầng giao thông"],
        ["21/08/2026 09:10", "Cán bộ tiếp nhận kiểm tra thông tin"]
      ],
      audit: [
        ["system.demo", "Tạo phản ánh", "21/08/2026 08:32"],
        ["officer.demo", "Tiếp nhận", "21/08/2026 09:10"]
      ]
    },
    {
      reportCode: "PA-2026-000124",
      publicStatus: "Cần bổ sung",
      internalStatus: "NEED_INFO",
      description: "Rác thải tập kết sai nơi quy định gần khu dân cư.",
      locationText: "Ngõ 42 Trần Duy Hưng, phường Trung Hòa",
      coordinates: "21.0120,105.7988",
      attachments: ["Ảnh rác thải"],
      submittedAt: "21/08/2026 09:05",
      unit: "Đội môi trường",
      officer: "Trần Thị Hạnh",
      sla: "Trong hạn",
      aiSuggestion: "Môi trường đô thị",
      aiConfidence: 76,
      publicResult: "Cần bổ sung ảnh rõ khu vực và thời điểm phát sinh.",
      timeline: [
        ["21/08/2026 09:05", "Người dân gửi phản ánh"],
        ["21/08/2026 09:08", "Hệ thống ghi nhận mã PA-2026-000124"],
        ["21/08/2026 09:20", "Cán bộ yêu cầu bổ sung thông tin"]
      ],
      audit: [
        ["system.demo", "Tạo phản ánh", "21/08/2026 09:08"],
        ["officer.demo", "Yêu cầu bổ sung", "21/08/2026 09:20"]
      ]
    }
  ],
  internalStatuses: ["NEW", "PENDING_AI_CONFIRM", "ASSIGNED", "IN_PROGRESS", "NEED_INFO", "TRANSFERRED", "DONE"],
  publicStatuses: ["Mới gửi", "Đang xử lý", "Cần bổ sung", "Hoàn thành"],
  units: ["Tổ tiếp nhận", "Đội hạ tầng đô thị", "Đội môi trường", "UBND phường Trung Hòa"]
};
