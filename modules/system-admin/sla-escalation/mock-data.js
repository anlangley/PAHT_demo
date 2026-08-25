window.PAGE_CONFIG={
  "module": "system-admin",
  "feature": "sla-escalation",
  "title": "Ma trận SLA 6 Luồng Nghiệp vụ & Cấu hình Escalation"
};
window.PAGE_DESIGN={
  "fields": [
    "Luồng nghiệp vụ (A-F)",
    "Hạn xử lý chuẩn (SLA)",
    "Cấp báo động (Yellow/Red)",
    "Đơn vị chủ trì / Tiếp nhận"
  ],
  "filters": [],
  "columns": [
    "Luồng nghiệp vụ",
    "Mức ưu tiên",
    "SLA Tiếp nhận",
    "SLA Giải quyết",
    "Cơ chế Escalation"
  ],
  "cards": [],
  "steps": [],
  "actions": [
    "Kiểm tra mô phỏng SLA",
    "Lưu Ma trận SLA"
  ],
  "title": "Ma trận SLA 6 Luồng Nghiệp vụ & Cấu hình Escalation",
  "layout": "admin-sla",
  "summary": "Cấu hình chuẩn hóa SLA cho 6 luồng BPMN (Khẩn cấp P0 tính bằng phút, Dân sinh 48h, Khiếu nại/Tố cáo theo luật 30 ngày).",
  "emptyState": "Không có cấu hình SLA nào.",
  "moduleLabel": "Quản trị hệ thống",
  "slug": "system-admin/sla-escalation"
};
window.PAGE_ROWS=[
  { code:'LUỒNG F (Khẩn cấp P0)', name:'Cháy nổ, sập đổ, nguy hiểm tính mạng', status:'P0', sla:'Tiếp nhận: 15 phút · Xử lý: 1 giờ', owner:'PCCC / Cảnh sát 113 / Cứu nạn', trend:'Báo động tức thời' },
  { code:'LUỒNG E (Tố giác tội phạm)', name:'Tin báo tội phạm, trật tự hình sự', status:'P1', sla:'Tiếp nhận: 2 giờ · Bàn giao: 24 giờ', owner:'Cơ quan Cảnh sát Điều tra', trend:'Escalation sau 12h' },
  { code:'LUỒNG A (Hiện trường dân sinh)', name:'Hạ tầng, cây xanh, rác thải, ngập úng', status:'P2', sla:'Tiếp nhận: 4 giờ · Khắc phục: 48 giờ', owner:'UBND Phường/Quận & Đơn vị kỹ thuật', trend:'Cảnh báo vàng sau 36h' },
  { code:'LUỒNG B (Kiến nghị chính sách)', name:'Đề xuất cải tiến hạ tầng, quy trình, TTHC', status:'P3', sla:'Tiếp nhận: 24 giờ · Phản hồi: 15 ngày', owner:'Sở ban ngành chuyên môn', trend:'Escalation sau 10 ngày' },
  { code:'LUỒNG C (Khiếu nại hành chính)', name:'Quyết định/hành vi hành chính (Luật KN)', status:'P1', sla:'Thụ lý: 10 ngày · Giải quyết: 30 ngày', owner:'Chủ tịch UBND & Phòng Tư pháp', trend:'Cảnh báo vàng sau 20 ngày' },
  { code:'LUỒNG D (Tố cáo sai phạm)', name:'Vi phạm pháp luật, tham nhũng (Bảo mật)', status:'P1', sla:'Thụ lý: 10 ngày · Giải quyết: 30 ngày', owner:'Thanh tra & Cơ quan có thẩm quyền', trend:'Giám sát bảo mật cao' }
];