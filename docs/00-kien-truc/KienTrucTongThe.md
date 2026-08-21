# Kiến trúc tổng thể

```text
PHẢN ÁNH HIỆN TRƯỜNG PLATFORM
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

`Người dân gửi phản ánh → Cán bộ tiếp nhận → AI Classification nội bộ → Cán bộ xác nhận → Routing Engine → Đơn vị → Phân công → Xử lý → Người dân theo dõi`

## Status nội bộ

`NEW → AI_ANALYZED → PENDING_VERIFICATION → VERIFIED → ROUTED → ASSIGNED → IN_PROGRESS → NEED_MORE_INFORMATION / COMPLETED → CLOSED`

Citizen Portal chỉ hiển thị nhãn đã mapping.
