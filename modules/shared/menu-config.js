/*
 * Generated from config/feature-registry.json.
 * Prototype dùng window.MENU_CONFIG qua modules/shared/menu.js.
 * Không inline menu trong HTML feature.
 */
window.MENU_CONFIG = {
  logo: {
    title: window.SYSTEM_CONFIG ? window.SYSTEM_CONFIG.SYSTEM_SHORT_NAME : "Phản ánh hiện trường",
    subtitle: "Tiếp nhận · Phân loại · Định tuyến",
    emblem: "logo.png",
    systemTitle: window.SYSTEM_CONFIG ? window.SYSTEM_CONFIG.SYSTEM_NAME : "Hệ thống hỗ trợ tiếp nhận, phân loại và định tuyến phản ánh của người dân"
  },
  modules: [
  {
    "label": "Cổng người dân",
    "key": "citizen-portal",
    "desc": "Website tin tức đô thị và cổng phản ánh cộng đồng.",
    "available": true,
    "landing": true,
    "color": "#105E96",
    "icon": "<path d=\"M3 11 12 4l9 7\"/><path d=\"M5 10v10h14V10\"/><path d=\"M9 20v-6h6v6\"/>",
    "groups": [
      {
        "label": "Trang chủ",
        "key": "trang-chu",
        "available": true
      },
      {
        "label": "Tin tức",
        "key": "tin-tuc",
        "available": true
      },
      {
        "label": "Phản ánh",
        "key": "phan-anh-cong-dong",
        "available": true
      },
      {
        "label": "Bản đồ",
        "key": "ban-do",
        "available": true
      },
      {
        "label": "Hướng dẫn",
        "key": "huong-dan",
        "available": true
      },
      {
        "label": "ACTION",
        "key": "action",
        "items": [
          {
            "label": "Gửi phản ánh",
            "key": "gui-phan-anh",
            "available": true
          }
        ]
      },
      {
        "label": "ACCOUNT",
        "key": "account",
        "items": [
          {
            "label": "Thông báo",
            "key": "thong-bao",
            "available": true
          },
          {
            "label": "Tài khoản",
            "key": "ho-so-ca-nhan",
            "available": true
          }
        ]
      }
    ]
  },
  {
    "label": "Cổng cán bộ",
    "key": "officer-portal",
    "desc": "Case workspace xử lý phản ánh theo state và permission.",
    "available": true,
    "landing": true,
    "color": "#105E96",
    "icon": "<path d=\"M9 11l3 3L22 4\"/><path d=\"M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11\"/>",
    "groups": [
      {
        "label": "TỔNG QUAN",
        "key": "tổng-quan",
        "items": [
          {
            "label": "Tổng quan",
            "key": "dashboard",
            "available": true
          }
        ]
      },
      {
        "label": "CÔNG VIỆC",
        "key": "công-việc",
        "items": [
          {
            "label": "Công việc của tôi",
            "key": "cong-viec-cua-toi",
            "available": true
          },
          {
            "label": "Phản ánh của đơn vị",
            "key": "phan-anh-cua-don-vi",
            "available": true
          },
          {
            "label": "Phân công xử lý",
            "key": "phan-cong-xu-ly",
            "available": true,
            "requiredRoles": [
              "AGENCY_MANAGER",
              "SUPERVISOR"
            ]
          },
          {
            "label": "Phối hợp / Chuyển xử lý",
            "key": "chuyen-don-vi",
            "available": true
          },
          {
            "label": "Chờ người dân bổ sung",
            "key": "yeu-cau-bo-sung",
            "available": true
          },
          {
            "label": "Đã hoàn thành",
            "key": "da-hoan-thanh",
            "available": true
          }
        ]
      },
      {
        "label": "THEO DÕI",
        "key": "theo-dõi",
        "items": [
          {
            "label": "Báo cáo công việc",
            "key": "bao-cao-cong-viec",
            "available": true
          },
          {
            "label": "Thông báo",
            "key": "thong-bao",
            "available": true
          }
        ]
      }
    ]
  },
  {
    "label": "Quản trị hệ thống",
    "key": "system-admin",
    "desc": "Quản trị nghiệp vụ, routing, SLA, RBAC, AI và vận hành.",
    "available": true,
    "landing": true,
    "color": "#105E96",
    "icon": "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21h-4v-.2a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1-2.8-2.8.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3v-4h.2a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1 2.8-2.8.1.1a1.7 1.7 0 0 0 1.8.3 1.7 1.7 0 0 0 1-1.5V3h4v.2a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1 2.8 2.8-.1.1a1.7 1.7 0 0 0-.3 1.8 1.7 1.7 0 0 0 1.5 1h.2v4h-.2a1.7 1.7 0 0 0-1.4 1z\"/>",
    "groups": [
      {
        "label": "TỔNG QUAN",
        "key": "tổng-quan",
        "items": [
          {
            "label": "Dashboard",
            "key": "dashboard",
            "available": true
          },
          {
            "label": "Quản lý phản ánh",
            "key": "quan-ly-phan-anh",
            "available": true
          }
        ]
      },
      {
        "label": "QUẢN TRỊ NGHIỆP VỤ",
        "key": "quản-trị-nghiệp-vụ",
        "items": [
          {
            "label": "Danh mục phản ánh",
            "key": "quan-ly-danh-muc",
            "available": true
          },
          {
            "label": "Cơ quan / Đơn vị",
            "key": "quan-ly-don-vi",
            "available": true
          },
          {
            "label": "Quy tắc định tuyến",
            "key": "routing-rule",
            "available": true
          },
          {
            "label": "SLA & Escalation",
            "key": "sla-escalation",
            "available": true
          }
        ]
      },
      {
        "label": "NGƯỜI DÙNG",
        "key": "người-dùng",
        "items": [
          {
            "label": "Người dùng & Phân quyền",
            "key": "identity-access",
            "available": true
          }
        ]
      },
      {
        "label": "AI",
        "key": "ai",
        "items": [
          {
            "label": "AI Management",
            "key": "ai-management",
            "available": true
          }
        ]
      },
      {
        "label": "VẬN HÀNH",
        "key": "vận-hành",
        "items": [
          {
            "label": "Thông báo",
            "key": "thong-bao",
            "available": true
          },
          {
            "label": "Báo cáo & Thống kê",
            "key": "bao-cao-thong-ke",
            "available": true
          },
          {
            "label": "Nhật ký hệ thống",
            "key": "audit-log",
            "available": true
          },
          {
            "label": "Cấu hình hệ thống",
            "key": "cau-hinh-he-thong",
            "available": true
          }
        ]
      }
    ]
  }
]
};
