const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const registry = JSON.parse(fs.readFileSync(path.join(root, 'config/feature-registry.json'), 'utf8')).features;

const states = [
  'DRAFT',
  'SUBMITTED',
  'RECEIVED',
  'AI_ANALYZED',
  'PENDING_VERIFICATION',
  'VERIFIED',
  'ROUTED',
  'ASSIGNED',
  'IN_PROGRESS',
  'WAITING_FOR_CITIZEN',
  'TRANSFER_PENDING',
  'RESOLVED',
  'CLOSED',
  'REJECTED',
  'CANCELLED'
];

function actor(feature) {
  if (feature.portal === 'citizen') return 'Citizen';
  if (feature.portal === 'officer') return 'OFFICER, AGENCY_MANAGER hoặc SUPERVISOR theo permission';
  return 'SYSTEM_ADMIN hoặc vai trò được cấp quyền quản trị tương ứng';
}

function permission(feature) {
  if (feature.portal === 'citizen') return 'Người dân chỉ xem dữ liệu công khai hoặc dữ liệu của chính mình; không xem AI, routing, SLA nội bộ hoặc audit.';
  if (feature.id === 'officer.assignment') return 'AGENCY_MANAGER hoặc SUPERVISOR có quyền phân công trong phạm vi tổ chức/dữ liệu.';
  if (feature.portal === 'officer') return 'Permission dựa trên Role + Organization + Data scope + Report state; cán bộ thường chỉ thao tác hồ sơ được giao.';
  if (feature.id === 'admin.identityAccess') return 'SYSTEM_ADMIN quản lý người dùng, vai trò, quyền và phạm vi dữ liệu.';
  return 'SYSTEM_ADMIN hoặc quyền quản trị được ủy quyền theo module.';
}

function dataRows(feature) {
  if (feature.id === 'citizen.submitReport') {
    return [
      ['Category', 'Select', 'x', 'Danh mục phản ánh do người dân chọn', 'REPORT.CATEGORY_ID', '50'],
      ['Title', 'TextInput', 'x', 'Tiêu đề ngắn của phản ánh', 'REPORT.TITLE', '200'],
      ['Description', 'TextArea', 'x', 'Mô tả vấn đề tại hiện trường', 'REPORT.DESCRIPTION', '2000'],
      ['Attachments', 'FileUpload', '', 'Ảnh/video bằng chứng', "DOCUMENT_LINK(OBJECT_TYPE='REPORT', LINK_ROLE='ATTACHMENT')", '—'],
      ['Location', 'TextInput', 'x', 'Địa chỉ hoặc tọa độ phản ánh', 'REPORT.LOCATION_TEXT', '500']
    ];
  }
  if (feature.portal === 'citizen') {
    return [
      ['Report code', 'Text', '', 'Mã phản ánh công khai', '[Projection: REPORT.CODE]', '30'],
      ['Public status', 'Text', '', 'Trạng thái đã map từ state nội bộ bằng getPublicReportStatus', '—', '50'],
      ['Public update', 'Text', '', 'Thông tin được phép công khai cho người dân', '[Projection: PUBLIC_UPDATE.MESSAGE]', '1000']
    ];
  }
  if (feature.portal === 'officer') {
    return [
      ['Report code', 'Text', '', 'Mã hồ sơ thống nhất', '[Projection: REPORT.CODE]', '30'],
      ['Internal state', 'Select', 'x', 'State nội bộ dùng từ report-states.js', 'REPORT.STATE', '30'],
      ['AI inference', 'Text', '', 'Gợi ý AI nội bộ nếu được cấp quyền', '[Projection: AI_INFERENCE.FUSION_PREDICTION]', '100'],
      ['Assignment', 'Select', '', 'Cán bộ/đơn vị xử lý theo scope', 'ASSIGNMENT.OFFICER_ID', '50']
    ];
  }
  return [
    ['Code', 'TextInput', 'x', 'Mã cấu hình hoặc mã bản ghi', '[CẦN BỔ SUNG DB: bảng cấu hình theo module]', '50'],
    ['Name', 'TextInput', 'x', 'Tên hiển thị nghiệp vụ', '[CẦN BỔ SUNG DB: bảng cấu hình theo module]', '200'],
    ['Status', 'Select', 'x', 'Trạng thái cấu hình, không phải report state nếu là master data', '[CẦN BỔ SUNG DB: bảng cấu hình theo module]', '30'],
    ['Audit summary', 'Text', '', 'Thông tin audit read-only', '[Projection: AUDIT_EVENT]', '—']
  ];
}

function flow(feature) {
  if (feature.id === 'citizen.submitReport') {
    return [
      'Người dân chọn danh mục.',
      'Người dân nhập tiêu đề, mô tả và đính kèm ảnh/video.',
      'Người dân chọn vị trí.',
      'Hệ thống cho xác nhận dữ liệu.',
      'Người dân gửi; hệ thống tạo Report, sinh mã PAH-2026-001234 và đặt state = SUBMITTED.'
    ];
  }
  if (feature.id === 'officer.caseWorkspace') {
    return [
      'Cán bộ mở hồ sơ từ queue.',
      'Hệ thống hiển thị tab Tổng quan, AI, Xử lý, Phối hợp, Tài liệu, Lịch sử.',
      'Action panel được tính từ report state và permission.',
      'Mọi thao tác nghiệp vụ ghi timeline; thay đổi bảo mật ghi audit riêng.'
    ];
  }
  if (feature.id === 'admin.aiManagement') {
    return [
      'Quản trị viên xem tổng quan accuracy, F1-score, routing accuracy.',
      'Quản trị viên kiểm tra prediction và officer override.',
      'Quản trị viên cấu hình confidence threshold, model version, fallback rule.',
      'Hệ thống ghi audit khi thay đổi cấu hình AI.'
    ];
  }
  return [
    'Người dùng mở chức năng từ menu hoặc route registry.',
    'Hệ thống kiểm tra quyền theo role, organization, data scope và state nếu có.',
    'Hệ thống hiển thị dữ liệu đúng phạm vi và trạng thái rỗng/loading.',
    'Người dùng thao tác qua modal, drawer, full page hoặc confirm dialog theo interaction standard.'
  ];
}

function transitions(feature) {
  if (feature.portal === 'citizen') return '| SUBMITTED | Hiển thị cho người dân | Đã gửi | Citizen | Chỉ public status, không lộ workflow nội bộ |';
  if (feature.portal === 'officer') {
    return [
      '| SUBMITTED | Tiếp nhận | RECEIVED | OFFICER | Hồ sơ đủ thông tin tối thiểu |',
      '| RECEIVED | AI phân tích nội bộ | AI_ANALYZED | System | Có text/image/fusion prediction |',
      '| AI_ANALYZED | Chuyển xác nhận | PENDING_VERIFICATION | System | AI output sẵn sàng |',
      '| PENDING_VERIFICATION | Xác nhận phân loại | VERIFIED | OFFICER | Có nhãn cuối cùng và lý do override nếu có |',
      '| VERIFIED | Định tuyến | ROUTED | AGENCY_MANAGER/System | Rule hợp lệ hoặc manual routing |',
      '| ROUTED | Phân công | ASSIGNED | AGENCY_MANAGER | Có officer và SLA hợp lệ |',
      '| ASSIGNED | Nhận xử lý | IN_PROGRESS | OFFICER | Cán bộ trong phạm vi được giao |',
      '| IN_PROGRESS | Hoàn thành | RESOLVED | OFFICER | Có kết quả xử lý công khai |'
    ].join('\n');
  }
  return '| Any | Cấu hình nghiệp vụ | Any | SYSTEM_ADMIN | Thay đổi cấu hình phải ghi audit và không tự ý sửa nội dung phản ánh |';
}

function markdownTable(rows) {
  return ['| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |', '|---|---|---|---|---|---|']
    .concat(rows.map((row) => `| ${row.join(' | ')} |`))
    .join('\n');
}

function spec(feature) {
  return `# ${feature.title}

## 1. Mục tiêu

${feature.deprecated ? `Feature này là compatibility layer. Nghiệp vụ chính đã chuyển sang \`${feature.replacement}\`; không xuất hiện trong menu chính.` : `Đặc tả nghiệp vụ cho \`${feature.id}\` trong workflow end-to-end tiếp nhận, phân loại, định tuyến và xử lý phản ánh.`}

## 2. Actor & Permission

- Actor: ${actor(feature)}
- Permission: ${permission(feature)}
- Route registry: \`${feature.route}\`
- Prototype: \`${feature.prototype}/index.html\`

## 3. Preconditions

- Feature tồn tại trong \`config/feature-registry.json\`.
- Menu chỉ hiển thị khi \`menu = true\` và feature không deprecated.
- State phản ánh chỉ dùng từ \`modules/shared/report-states.js\`.
- Dữ liệu mock đọc từ \`modules/shared/report-domain.js\`.

## 4. Data displayed / captured

${markdownTable(dataRows(feature))}

## 5. User actions

${flow(feature).map((item) => `- ${item}`).join('\n')}

## 6. State transition

| From | Action | To | Actor | Điều kiện |
|---|---|---|---|---|
${transitions(feature)}

## 7. Validation / error cases

- Không được tạo state đồng nghĩa ngoài: ${states.join(', ')}.
- Citizen không được thấy AI confidence, routing rule, SLA nội bộ, department scoring hoặc audit log.
- Officer/Admin table phải có search, filter, sort, pagination, column visibility, row selection, bulk action, empty/loading state.
- Thao tác đổi trạng thái, phân công, chuyển đơn vị, yêu cầu bổ sung, export hoặc khóa phải dùng modal/drawer/confirm/toast; không dùng browser alert API.

## 8. Acceptance criteria

- Spec, route, prototype và menu đồng bộ với feature registry.
- UI dùng shared branding, state, role/permission và domain store.
- Timeline nghiệp vụ tách khỏi audit security/compliance.
- Feature deprecated không xuất hiện trong menu và có replacement rõ ràng.
`;
}

for (const feature of registry) {
  const output = path.join(root, feature.spec);
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, spec(feature), 'utf8');
}

console.log(`Generated ${registry.length} e2e specs`);
