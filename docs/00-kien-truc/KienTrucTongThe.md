# Kiến trúc tổng thể

```text
TRỐNG ĐỒNG AI PLATFORM
├── Citizen Portal
├── Officer Portal
├── System Administration
└── Platform Services
    ├── Authentication / RBAC
    ├── Organization / Domain
    ├── Workflow / Routing
    ├── AI Classification
    └── Audit / Notification / File
```

## Workflow phản ánh

`Người dân → AI Classification → Cán bộ xác nhận → Routing Engine → Đơn vị → Phân công → Xử lý → Theo dõi`

## Status nội bộ

`NEW → AI_ANALYZED → PENDING_VERIFICATION → VERIFIED → ROUTED → ASSIGNED → IN_PROGRESS → NEED_MORE_INFORMATION / COMPLETED → CLOSED`

Citizen Portal chỉ hiển thị nhãn đã mapping.
