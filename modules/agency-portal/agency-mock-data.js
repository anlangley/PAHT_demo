window.AGENCY_MOCK_DATA = {
  agencyInfo: {
    name: "Công ty TNHH MTV Môi trường Đô thị Hà Nội (URENCO)",
    code: "URENCO-HN",
    unit: "Đội Xử lý Sự cố & Duy tu Đô thị số 3",
    officer: "Nguyễn Văn Hùng",
    role: "Kỹ thuật trưởng / Điều phối viên",
    hotline: "024.3825.9999"
  },
  kpi: {
    totalAssigned: 42,
    inProgress: 15,
    pendingAcceptance: 8,
    overdueSLA: 2,
    emergencyP0: 3,
    completedMonth: 128,
    satisfactionRate: "98.4%",
    avgResponseTime: "24 phút"
  },
  fieldTeams: [
    { id: "TEAM-01", name: "Tổ Cầu đường 2 - Đội 3", leader: "KS. Trần Văn Toàn", phone: "0983.567.890", vehicle: "Xe lu tĩnh + Xe tải 29C-889.12", status: "Sẵn sàng nhận lệnh" },
    { id: "TEAM-02", name: "Tổ Cầu đường 1 - Đội 1", leader: "KS. Lê Văn Hùng", phone: "0912.345.678", vehicle: "Xe thảm asphalt 29C-112.33", status: "Đang rảnh" },
    { id: "TEAM-03", name: "Tổ Thu gom Môi trường số 1", leader: "KS. Phạm Văn Nam", phone: "0977.888.999", vehicle: "Xe ép rác 29C-554.12", status: "Sẵn sàng nhận lệnh" },
    { id: "TEAM-04", name: "Đội Phản ứng nhanh Cây xanh & Điện lực", leader: "KS. Hoàng Minh Đức", phone: "0904.111.222", vehicle: "Xe cẩu tự hành 10 tấn + Thang nâng", status: "Trực chiến 24/7 (Ưu tiên P0)" }
  ],
  flowDistribution: [
    { flow: "A", name: "Dân sinh & Hiện trường", count: 24, percent: 57, color: "#2563eb" },
    { flow: "B", name: "Kiến nghị & Góp ý", count: 6, percent: 14, color: "#7c3aed" },
    { flow: "C", name: "Khiếu nại TTHC", count: 4, percent: 10, color: "#ea580c" },
    { flow: "D", name: "Tố cáo cán bộ", count: 2, percent: 5, color: "#db2777" },
    { flow: "E", name: "Tin báo tội phạm", count: 3, percent: 7, color: "#dc2626" },
    { flow: "F", name: "Khẩn cấp Báo động P0", count: 3, percent: 7, color: "#991b1b" }
  ],
  liveActivities: [
    { time: "Vừa xong", text: "Xe cẩu 29C-889.12 đã đến hiện trường ngã tư Phạm Văn Bạch.", type: "urgent" },
    { time: "8 phút trước", text: "Đội Cầu đường 2 đã hoàn thành thảm nhựa số 233 Nguyễn Trãi.", type: "success" },
    { time: "25 phút trước", text: "Cán bộ Trung gian chuyển tiếp 01 ca P0 cây đổ tại Cầu Giấy.", type: "warning" },
    { time: "1 giờ trước", text: "Người dân chấm 5 sao cho ca xử lý rác ngõ 23 Hoàng Cầu.", type: "info" }
  ],
  tasks: [
    {
      id: "PA-20260824-00101",
      flow: "A",
      flowName: "Dân sinh & Hiện trường",
      title: "Ổ gà lớn sâu 15cm trên đường Nguyễn Trãi gây nguy hiểm",
      location: "Số 233 Nguyễn Trãi, P. Thượng Đình, Q. Thanh Xuân",
      gps: "20.9984° N, 105.8164° E",
      priority: "P1",
      priorityName: "Ưu tiên cao",
      status: "IN_PROGRESS",
      statusName: "Đang thi công",
      citizen: "Trần Văn Bình (0912***456)",
      reportedAt: "24/08/2026 08:30",
      slaRemaining: "04 giờ 15 phút",
      slaProgress: 65,
      photoBefore: "../citizen-portal/assets/pothole.png",
      photoAfter: "../citizen-portal/assets/pothole.png",
      aiSummary: "AI phát hiện: Vết nứt sụt lún mặt đường nhựa asphalt cấp độ 2, diện tích ~3.2m2, nguy cơ tai nạn giao thông cao.",
      assignedTeam: "Tổ Cầu đường 2 - Đội 3 (04 thợ + 01 máy lu)",
      teamLeader: { name: "KS. Trần Văn Toàn", phone: "0983.567.890", vehicle: "Xe lu tĩnh + Xe tải 29C-889.12" },
      materials: [
        { name: "Nhựa đường Asphalt hạt mịn", qty: "450 kg", unitPrice: "3.200 đ/kg", total: "1.440.000 đ" },
        { name: "Nhũ tương dính bám CRS-1", qty: "30 lít", unitPrice: "18.000 đ/lít", total: "540.000 đ" },
        { name: "Nhân công thi công cơ giới", qty: "01 ca máy", unitPrice: "1.200.000 đ/ca", total: "1.200.000 đ" }
      ],
      workLog: [
        { time: "24/08 09:00", text: "Tiếp nhận điều phối từ Cán bộ Trung gian." },
        { time: "24/08 10:15", text: "Đội kỹ thuật đã có mặt, cắm biển cảnh báo và rào chắn tạm thời." },
        { time: "24/08 11:30", text: "Đang tiến hành đục bỏ nhựa cũ và rải thảm asphalt nóng." }
      ]
    },
    {
      id: "PA-20260824-00088",
      flow: "A",
      flowName: "Dân sinh & Hiện trường",
      title: "Rác thải sinh hoạt tràn ra lòng đường ngõ 23 Hoàng Cầu",
      location: "Ngõ 23 Hoàng Cầu, P. Ô Chợ Dừa, Q. Đống Đa",
      gps: "21.0189° N, 105.8236° E",
      priority: "P2",
      priorityName: "Trung bình",
      status: "IN_PROGRESS",
      statusName: "Đang xử lý",
      citizen: "Lê Thị Mai (0988***112)",
      reportedAt: "24/08/2026 09:10",
      slaRemaining: "11 giờ 40 phút",
      slaProgress: 35,
      photoBefore: "../citizen-portal/assets/garbage.png",
      photoAfter: "../citizen-portal/assets/garbage.png",
      aiSummary: "AI phát hiện: Bãi rác tự phát thể tích ước tính 2.8m3, lấn chiếm 1/2 mặt đường ngõ.",
      assignedTeam: "Tổ Thu gom Môi trường Đống Đa (Xe ép rác 29C-554)",
      materials: [
        { name: "Vận chuyển rác thải sinh hoạt", qty: "2.8 tấn", unitPrice: "480.000 đ/tấn", total: "1.344.000 đ" },
        { name: "Phun khử khuẩn Cloramin B", qty: "10 lít", unitPrice: "25.000 đ/lít", total: "250.000 đ" }
      ],
      workLog: [
        { time: "24/08 09:30", text: "Đã phân công xe cuốn ép rác số 12 và 04 công nhân." }
      ]
    },
    {
      id: "PA-20260824-00065",
      flow: "F",
      flowName: "Khẩn cấp / Báo động P0",
      title: "Cây xà cừ cổ thụ gãy cành đè ngang đường sau giông lốc",
      location: "Trước số 12 Nghĩa Đô, P. Dịch Vọng, Q. Cầu Giấy",
      gps: "21.0368° N, 105.7952° E",
      priority: "P0",
      priorityName: "Khẩn cấp P0",
      status: "IN_PROGRESS",
      statusName: "Xử lý khẩn cấp",
      citizen: "Hoàng Minh Tuấn (0903***789)",
      reportedAt: "24/08/2026 10:00",
      slaRemaining: "01 giờ 20 phút",
      slaProgress: 85,
      photoBefore: "../citizen-portal/assets/fallen-tree.png",
      photoAfter: "../citizen-portal/assets/fallen-tree.png",
      aiSummary: "CẢNH BÁO P0: Cành cây đường kính 45cm đè đứt dây điện chiếu sáng và tắc nghẽn toàn bộ tuyến phố.",
      assignedTeam: "Đội Phản ứng nhanh Cây xanh - CSGT Số 6",
      materials: [
        { name: "Xe cẩu 10 tấn cứu hộ", qty: "02 giờ", unitPrice: "1.500.000 đ/h", total: "3.000.000 đ" },
        { name: "Máy cưa xăng chuyên dụng Stihl", qty: "04 máy", unitPrice: "200.000 đ/máy", total: "800.000 đ" }
      ],
      workLog: [
        { time: "24/08 10:05", text: "Kích hoạt báo động khẩn cấp P0." },
        { time: "24/08 10:20", text: "Xe cẩu chuyên dụng và máy cưa đã tiếp cận hiện trường." }
      ]
    },
    {
      id: "PA-20260824-00054",
      flow: "A",
      flowName: "Dân sinh & Hiện trường",
      title: "Cột đèn chiếu sáng gãy chao đèn, chập tia lửa điện ban đêm",
      location: "Đầu phố Láng Hạ, P. Láng Hạ, Q. Đống Đa",
      gps: "21.0152° N, 105.8155° E",
      priority: "P1",
      priorityName: "Ưu tiên cao",
      status: "PENDING_ACCEPT",
      statusName: "Chờ tiếp nhận",
      citizen: "Phạm Quốc Dũng (0977***654)",
      reportedAt: "24/08/2026 10:45",
      slaRemaining: "05 giờ 50 phút",
      slaProgress: 10,
      photoBefore: "../citizen-portal/assets/streetlight.png",
      photoAfter: "../citizen-portal/assets/streetlight.png",
      aiSummary: "AI phát hiện: Hư hỏng kết cấu đèn chiếu sáng đô thị, có nguy cơ rò điện khi mưa.",
      assignedTeam: "Chưa phân công",
      materials: [],
      workLog: [
        { time: "24/08 10:48", text: "Hệ thống tự động chuyển tiếp từ Cán bộ Trung gian." }
      ]
    }
  ],
  progressReports: [
    {
      code: "DA-2026-081",
      project: "Cải tạo & Nạo vét tuyến cống thoát nước ngõ 165 Cầu Giấy",
      leadUnit: "Xí nghiệp Thoát nước số 2",
      startDate: "15/08/2026",
      endDate: "30/08/2026",
      percent: 75,
      budget: "480 Triệu VNĐ",
      workers: "18 công nhân",
      machinery: "02 máy bơm công suất lớn, 01 xe hút bùn",
      status: "Đang đúng tiến độ",
      lastUpdate: "24/08/2026 17:00",
      note: "Đã hoàn thành 180m/240m cống D600, đang hoàn trả mặt bằng đoạn 1."
    },
    {
      code: "DA-2026-082",
      project: "Xử lý thảm lại mặt đường hư hỏng diện rộng phố Huỳnh Thúc Kháng",
      leadUnit: "Đội Quản lý Giao thông 1",
      startDate: "20/08/2026",
      endDate: "28/08/2026",
      percent: 45,
      budget: "620 Triệu VNĐ",
      workers: "24 công nhân",
      machinery: "01 máy rải nhựa, 02 xe lu tĩnh, 04 xe tải",
      status: "Chậm tiến độ 1 ngày do thời tiết mưa",
      lastUpdate: "24/08/2026 16:30",
      note: "Đang tăng cường thi công ban đêm (22h - 05h sáng) để bù phụ tiến độ."
    }
  ],
  capitalProposals: [
    {
      id: "KHV-2026-001",
      sourceReport: "PA-20260820-001234",
      projectName: "Dự án Nâng cấp, mở rộng và ngầm hóa toàn tuyến đường Kim Giang",
      category: "Giao thông đô thị",
      location: "Đường Kim Giang, P. Đại Kim, Q. Hoàng Mai",
      estimatedCost: "45.0 Tỷ VNĐ",
      fiscalYear: "2026 - 2028",
      appraisalStep: "Bước 2/3: Thẩm định vốn Sở Kế hoạch & Đầu tư",
      status: "CHỜ THẨM ĐỊNH VỐN",
      statusBadge: "ag-badge-p1",
      breakdown: "Xây lắp: 28 Tỷ | GPMB: 12 Tỷ | Dự phòng: 5 Tỷ"
    },
    {
      id: "KHV-2026-002",
      sourceReport: "PA-20260819-000889",
      projectName: "Dự án Xây dựng hệ thống trạm bơm & cống ngăn triều Phố Triều Khúc",
      category: "Thoát nước & Xử lý nước thải",
      location: "Phố Triều Khúc, Xã Tân Triều, Huyện Thanh Trì",
      estimatedCost: "18.5 Tỷ VNĐ",
      fiscalYear: "2026 - 2027",
      appraisalStep: "Bước 3/3: Đã thông qua HĐND Thành phố",
      status: "ĐÃ ĐƯA VÀO KẾ HOẠCH",
      statusBadge: "ag-badge-p2",
      breakdown: "Trạm bơm 5m3/s: 11 Tỷ | Đường ống: 6 Tỷ | Khác: 1.5 Tỷ"
    }
  ],
  historyRecords: [
    {
      id: "PA-20260820-00099",
      title: "Dọn dẹp bãi phế thải xây dựng đổ trộm ngã ba Hoàng Đạo Thúy",
      location: "P. Trung Hòa, Q. Cầu Giấy",
      completedAt: "21/08/2026 14:00",
      team: "Tổ Môi trường số 1",
      rating: 5,
      ratingText: "Cán bộ đến nhanh, dọn sạch sẽ và phun rửa đường rất sạch!",
      citizenName: "Bác Nguyễn Văn Tài",
      photoBefore: "../citizen-portal/assets/garbage.png",
      photoAfter: "../citizen-portal/assets/garbage.png"
    },
    {
      id: "PA-20260819-00072",
      title: "Thay thế nắp hố ga gang bị nứt vỡ đường Lê Văn Lương",
      location: "P. Nhân Chính, Q. Thanh Xuân",
      completedAt: "20/08/2026 09:30",
      team: "Tổ Cầu đường 2",
      rating: 5,
      ratingText: "Xử lý ngay trong đêm, không gây tắc đường buổi sáng.",
      citizenName: "Chị Hoàng Thùy Linh",
      photoBefore: "../citizen-portal/assets/pothole.png",
      photoAfter: "../citizen-portal/assets/pothole.png"
    }
  ]
};
