window.PAGE_CONFIG={
  "module": "system-admin",
  "feature": "sla-escalation",
  "title": "SLA & Escalation"
};
window.PAGE_DESIGN={
  "fields": [
    "Loại phản ánh",
    "SLA",
    "Cấp cảnh báo",
    "Đơn vị nhận"
  ],
  "filters": [],
  "columns": [
    "Rule",
    "SLA",
    "Escalation",
    "Ảnh hưởng"
  ],
  "cards": [],
  "steps": [],
  "actions": [
    "Preview escalation",
    "Lưu rule"
  ],
  "title": "SLA & Escalation",
  "layout": "admin-sla",
  "summary": "Cấu hình SLA, cảnh báo quá hạn và preview escalation.",
  "emptyState": "Không có rule SLA phù hợp.",
  "moduleLabel": "Quản trị hệ thống",
  "slug": "system-admin/sla-escalation"
};
window.PAGE_ROWS=[
  { code:'PA-2026-0001', name:'Đèn chiếu sáng hư hỏng', status:'Mới tiếp nhận', sla:'22 giờ', owner:'Đội hạ tầng', trend:'+8%' },
  { code:'PA-2026-0002', name:'Nắp cống mất an toàn', status:'Đang xử lý', sla:'6 giờ', owner:'Phường trung tâm', trend:'-3%' },
  { code:'PA-2026-0003', name:'Rác thải tồn đọng', status:'Hoàn tất', sla:'Đúng hạn', owner:'Môi trường đô thị', trend:'+2%' }
];