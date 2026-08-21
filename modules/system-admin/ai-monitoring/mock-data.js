window.PAGE_CONFIG={
  "module": "system-admin",
  "feature": "ai-monitoring",
  "title": "AI Monitoring"
};
window.PAGE_DESIGN={
  "fields": [],
  "filters": [
    "Model",
    "Version",
    "Confidence",
    "Lỗi"
  ],
  "columns": [
    "Mã",
    "Model",
    "Confidence",
    "Fallback"
  ],
  "cards": [],
  "steps": [],
  "actions": [
    "Lọc queue",
    "Mở log AI"
  ],
  "title": "AI Monitoring",
  "layout": "admin-ai-monitoring",
  "summary": "Theo dõi sức khỏe AI, confidence, fallback và lỗi mô hình.",
  "emptyState": "Không có cảnh báo AI phù hợp.",
  "moduleLabel": "Quản trị hệ thống",
  "slug": "system-admin/ai-monitoring"
};
window.PAGE_ROWS=[
  { code:'PA-2026-0001', name:'Đèn chiếu sáng hư hỏng', status:'Mới tiếp nhận', sla:'22 giờ', owner:'Đội hạ tầng', trend:'+8%' },
  { code:'PA-2026-0002', name:'Nắp cống mất an toàn', status:'Đang xử lý', sla:'6 giờ', owner:'Phường trung tâm', trend:'-3%' },
  { code:'PA-2026-0003', name:'Rác thải tồn đọng', status:'Hoàn tất', sla:'Đúng hạn', owner:'Môi trường đô thị', trend:'+2%' }
];