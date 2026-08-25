/*
 * Cấu hình menu 2 cấp — nguồn duy nhất cho toàn portal.
 * Prototype dùng window.MENU_CONFIG qua modules/shared/menu.js.
 * Không inline menu trong HTML feature.
 */
window.MENU_CONFIG = {
  logo: {
    title: "PHẢN ÁNH HIỆN TRƯỜNG",
    subtitle: "Tiếp nhận · Phân loại · Định tuyến",
    emblem: "logo.png",
    systemTitle: "Hệ thống hỗ trợ tiếp nhận, phân loại và định tuyến phản ánh của người dân ứng dụng mô hình ngôn ngữ lớn đa phương thức"
  },
  modules: [
    {
      label: "Giao diện Người dân",
      key: "citizen-portal",
      desc: "Gửi phản ánh đa phương thức, theo dõi tiến độ và tra cứu kết quả.",
      available: true,
      color: "#2F6FED",
      icon: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/>',
      groups: [
        { label: "Trang chủ", key: "trang-chu", available: true },
        { label: "Tài khoản", key: "citizen-auth", items: [
          { label: "Đăng nhập", key: "auth/dang-nhap", available: true },
          { label: "Đăng ký", key: "auth/dang-ky", available: true },
          { label: "Quên mật khẩu", key: "auth/quen-mat-khau", available: true }
        ] },
        { label: "Gửi phản ánh", key: "gui-phan-anh", available: true },
        { label: "Chọn vị trí", key: "chon-vi-tri", available: true },
        { label: "Phân tích đa phương thức", key: "ai-phan-tich", available: true },
        { label: "Gửi thành công", key: "gui-thanh-cong", available: true },
        { label: "Phản ánh của tôi", key: "phan-anh-cua-toi", available: true },
        { label: "Tra cứu phản ánh", key: "tra-cuu-phan-anh", available: true },
        { label: "Bản đồ phản ánh", key: "ban-do", available: true },
        { label: "Chi tiết phản ánh", key: "chi-tiet-phan-anh", available: true },
        { label: "Hồ sơ cá nhân", key: "ho-so-ca-nhan", available: true }
      ]
    },
    {
      label: "Giao diện Trung gian",
      key: "officer-portal",
      desc: "Tiếp nhận, xác nhận phân loại, phân công và xử lý phản ánh.",
      available: true,
      color: "#2F6FED",
      icon: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
      groups: [
        { label: "Đăng nhập cán bộ", key: "auth/dang-nhap", available: true },
        { label: "Tổng quan", key: "dashboard", available: true },
        { label: "Công việc của tôi", key: "cong-viec-cua-toi", available: true },
        { label: "Phản ánh của đơn vị", key: "phan-anh-cua-don-vi", available: true },
        { label: "Phân công xử lý", key: "phan-cong-xu-ly", available: true },
        { label: "Phối hợp / Chuyển xử lý", key: "chuyen-don-vi", available: true },
        { label: "Yêu cầu bổ sung", key: "yeu-cau-bo-sung", available: true },
        { label: "Đã hoàn thành", key: "da-hoan-thanh", available: true },
        { label: "Báo cáo công việc", key: "bao-cao-cong-viec", available: true },
        { label: "Thông báo", key: "thong-bao", available: true },
        { label: "Tiếp nhận phản ánh", key: "tiep-nhan-phan-anh", available: true },
        { label: "Xác nhận phân loại", key: "xac-nhan-phan-loai", available: true },
        { label: "Tra cứu hồ sơ", key: "tra-cuu-ho-so", available: true }
      ]
    },
    {
      label: "Giao diện Bộ phận xử lý",
      key: "agency-portal",
      desc: "Giao diện tác nghiệp 1 màn hình 3 cột dành cho Đơn vị thực thi / Bên thứ 3: nhận ca P0-P2, xử lý hiện trường và nộp ảnh After.",
      available: true,
      landing: true,
      color: "#15803D",
      icon: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
      groups: [
        { label: "Bảng điều khiển", key: "dashboard", available: true },
        { label: "Tiếp nhận công việc", key: "tiep-nhan", available: true },
        { label: "Xử lý phản ánh", key: "xu-ly-phan-anh", available: true },
        { label: "Báo cáo tiến độ", key: "bao-cao-tien-do", available: true },
        { label: "Đề xuất Kế hoạch vốn", key: "de-xuat-von", available: true },
        { label: "Lịch sử xử lý", key: "lich-su", available: true }
      ]
    },
    {
      label: "Giao diện Quản trị & Lên kế hoạch",
      key: "system-admin",
      desc: "Quản trị dữ liệu nền, định tuyến, phân quyền, SLA và gom dự án Kế hoạch vốn.",
      available: true,
      color: "#2F6FED",
      icon: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21h-4v-.2a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1-2.8-2.8.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3v-4h.2a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1 2.8-2.8.1.1a1.7 1.7 0 0 0 1.8.3 1.7 1.7 0 0 0 1-1.5V3h4v.2a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1 2.8 2.8-.1.1a1.7 1.7 0 0 0-.3 1.8 1.7 1.7 0 0 0 1.5 1h.2v4h-.2a1.7 1.7 0 0 0-1.4 1z"/>',
      groups: [
        { label: "Dashboard", key: "dashboard", available: true },
        { label: "Lập kế hoạch đầu tư công", key: "ke-hoach-von", available: true },
        { label: "System Admin Console", key: "console", available: true },
        { label: "Giám sát toàn tuyến", key: "quan-ly-phan-anh", available: true },
        { label: "Danh mục phản ánh", key: "quan-ly-danh-muc", available: true },
        { label: "Cơ quan / Đơn vị", key: "quan-ly-don-vi", available: true },
        { label: "Quy tắc định tuyến", key: "routing-rule", available: true },
        { label: "Người dùng & Phân quyền", key: "identity-access", items: [
          { label: "Người dùng", key: "quan-ly-nguoi-dung", available: true },
          { label: "Cán bộ", key: "quan-ly-can-bo", available: true },
          { label: "Vai trò", key: "quan-ly-vai-tro", available: true },
          { label: "Ma trận quyền", key: "quan-ly-quyen", available: true }
        ] },
        { label: "AI Monitoring", key: "ai-monitoring", available: true },
        { label: "Cấu hình AI", key: "cau-hinh-ai", available: true },
        { label: "SLA & Escalation", key: "sla-escalation", available: true },
        { label: "Thông báo", key: "thong-bao", available: true },
        { label: "Báo cáo & Thống kê", key: "bao-cao-thong-ke", available: true },
        { label: "Nhật ký hệ thống", key: "audit-log", available: true },
        { label: "Cấu hình hệ thống", key: "cau-hinh-he-thong", available: true },
        { label: "Workflow", key: "workflow", available: true }
      ]
    }
  ]
};
