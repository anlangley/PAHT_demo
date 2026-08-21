const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const scope = JSON.parse(fs.readFileSync(path.join(root, 'scripts/prototype-full-scope.json'), 'utf8'));
const designs = JSON.parse(fs.readFileSync(path.join(root, 'scripts/prototype-page-designs.json'), 'utf8')).pages;

const outPath = path.join(root, 'docs/00-kien-truc/PrototypeFeatureFileGuide.md');

function slug(item) {
  return `${item.module}/${item.feature}`;
}

function moduleName(moduleKey) {
  if (moduleKey === 'citizen-portal') return 'Citizen Portal — Người dân';
  if (moduleKey === 'officer-portal') return 'Officer Portal — Cán bộ xử lý';
  return 'System Admin — Quản trị hệ thống';
}

function list(values) {
  if (!values || values.length === 0) return 'Không áp dụng ở trang này.';
  return values.join(', ');
}

function layoutMeaning(layout) {
  const map = {
    'citizen-landing': 'Landing page điều hướng dịch vụ công, hiển thị CTA, hướng dẫn, KPI và phản ánh gần đây.',
    'auth-login': 'Màn hình đăng nhập có form xác thực, card hướng dẫn và validate mock.',
    'auth-register': 'Màn hình đăng ký dạng wizard, tách thông tin liên hệ và OTP mock.',
    'auth-recovery': 'Màn hình khôi phục mật khẩu dạng nhiều bước contact, OTP và mật khẩu mới.',
    'citizen-wizard': 'Wizard gửi phản ánh, gom field bắt buộc, bước xử lý và khối kiểm tra trước khi gửi.',
    'citizen-location': 'Split layout gồm form địa chỉ và bản đồ mock để xác nhận tọa độ phản ánh.',
    'citizen-transparency': 'Trang minh bạch AI, nhấn mạnh gợi ý phân tích không thay quyết định cán bộ.',
    'citizen-receipt': 'Biên nhận sau khi gửi, hiển thị mã phản ánh và timeline bước tiếp theo.',
    'citizen-list': 'Danh sách phản ánh cá nhân có filter, bảng kết quả, detail nhanh và timeline.',
    'citizen-lookup': 'Tra cứu công khai bằng mã phản ánh và thông tin xác minh tối thiểu.',
    'citizen-detail': 'Trang chi tiết phản ánh với header hồ sơ, timeline và thông tin read-only.',
    'profile-form': 'Form hồ sơ cá nhân, kênh thông báo, consent và audit mock.',
    'officer-login': 'Đăng nhập cán bộ theo tài khoản, đơn vị, vai trò và kiểm tra quyền mock.',
    'officer-dashboard': 'Workbench tổng quan cho cán bộ, gồm queue, SLA, detail drawer và thao tác nhanh.',
    'officer-queue': 'Queue tiếp nhận phản ánh mới, phục vụ tiếp nhận, từ chối hoặc yêu cầu bổ sung.',
    'officer-ai-review': 'Workspace xác nhận phân loại AI, cho phép xác nhận hoặc override có lý do.',
    'officer-assignment': 'Màn phân công đơn vị/cán bộ xử lý, kèm SLA và audit thao tác.',
    'officer-taskboard': 'Task board cá nhân theo cột trạng thái xử lý.',
    'officer-processing': 'Workspace xử lý phản ánh, ghi chú, lưu nháp, hoàn tất và công khai kết quả.',
    'officer-transfer': 'Flow chuyển đơn vị xử lý, bắt buộc lý do và giữ lịch sử SLA.',
    'officer-search': 'Tra cứu hồ sơ nội bộ nâng cao, có timeline và audit read-only.',
    'admin-console': 'Command center gom nhóm vận hành, cấu hình, bảo mật và audit.',
    'admin-dashboard': 'Dashboard quản trị KPI, SLA, AI, bottleneck và cảnh báo vận hành.',
    'admin-supervision': 'Giám sát phản ánh toàn hệ thống, xem và điều phối nhưng không sửa ngầm nội dung.',
    'admin-ai-monitoring': 'Theo dõi sức khỏe AI, confidence, fallback và queue low-confidence.',
    'admin-sla': 'Cấu hình SLA/escalation, preview rule và phản ánh bị ảnh hưởng.',
    'admin-notification': 'Quản lý template thông báo, kênh gửi, preview và gửi thử mock.',
    'admin-report': 'Báo cáo thống kê theo kỳ, đơn vị, loại phản ánh và drilldown mock.',
    'admin-audit': 'Nhật ký bất biến theo actor, action, object và thời gian.',
    'admin-workflow': 'Workflow/state editor mock cho trạng thái và transition phản ánh.',
    'admin-crud': 'CRUD quản trị dữ liệu nền, có form nhập, bảng dữ liệu và audit preview.',
    'admin-routing': 'Rule builder điều kiện định tuyến, đơn vị nhận và SLA.',
    'admin-users': 'Quản lý tài khoản người dùng, khóa/mở khóa/reset mock.',
    'admin-officers': 'Quản lý hồ sơ cán bộ, đơn vị, vai trò và trạng thái.',
    'admin-roles': 'Quản lý vai trò và nhóm quyền.',
    'admin-permissions': 'Ma trận quyền theo vai trò/module, cho phép bật tắt quyền mock.',
    'admin-ai-config': 'Cấu hình model AI, confidence threshold và fallback.',
    'admin-system-config': 'Cấu hình tham số hệ thống kèm audit thay đổi.'
  };
  return map[layout] || 'Layout nghiệp vụ prototype theo PAGE_DESIGN.';
}

function pageSection(item) {
  const key = slug(item);
  const design = designs[key];
  if (!design) throw new Error(`Missing design for ${key}`);

  return [
    `### ${design.title} — \`${key}\``,
    '',
    '**Tác dụng**',
    `- ${design.summary}`,
    `- Layout \`${design.layout}\`: ${layoutMeaning(design.layout)}`,
    '',
    '**Dùng để làm gì**',
    '- Cho BA/PO kiểm tra đúng luồng nghiệp vụ, hành động chính và thông tin cần hiển thị trước khi chuyển sang thiết kế/implementation thật.',
    '- Cho nhóm UI/UX đối chiếu cấu trúc màn hình: hero, form/filter, bảng/list, detail drawer, timeline, audit hoặc trạng thái rỗng.',
    '- Cho developer biết dữ liệu mock nào điều khiển giao diện mà không cần đọc từng file HTML đã generate.',
    '',
    '**Hoạt động nghiệp vụ trên giao diện**',
    `- Bước/flow: ${list(design.steps)}`,
    `- Field nhập liệu: ${list(design.fields)}`,
    `- Bộ lọc: ${list(design.filters)}`,
    `- Cột dữ liệu: ${list(design.columns)}`,
    `- Hành động: ${list(design.actions)}`,
    `- Trạng thái rỗng: ${design.emptyState || 'Không có dữ liệu phù hợp.'}`,
    '',
    '**Các file chức năng**',
    `- \`${item.target}/index.html\`: file shell tĩnh của trang. File này khai báo \`DECISION RECORD\`, nạp \`style.css\`, \`prototype-layout.css\`, shared menu, \`report-domain.js\`, \`prototype-widgets.js\`, \`mock-data.js\`, \`script.js\`; đồng thời đặt \`ACTIVE_MODULE\`, \`ACTIVE_ITEM_KEY\` và \`data-page-layout="${design.layout}"\` để menu/trình render biết trang đang mở.`,
    `- \`${item.target}/mock-data.js\`: file dữ liệu mock của trang. File này khai báo \`PAGE_CONFIG\`, \`PAGE_DESIGN\` và \`PAGE_ROWS\`; trong đó \`PAGE_DESIGN\` là nguồn điều khiển title, summary, layout, field, filter, column, card, step, action và empty state.`,
    `- \`${item.target}/script.js\`: file render giao diện. File này đọc \`PAGE_DESIGN\` và \`PAGE_ROWS\`, render hero, card, stepper, form/filter, table/list, case header, timeline, KPI, metric bar, board hoặc permission matrix tùy layout; đồng thời bind action button và validate các input có \`data-required="true"\` bằng alert prototype.`,
    '',
    '**Ghi chú giới hạn prototype**',
    '- Không ghi DB, không gọi API, không gửi OTP/thông báo thật, không upload file thật.',
    '- Hành động chỉ mô phỏng thành công/lỗi validate ở trình duyệt để phục vụ review nghiệp vụ.',
    ''
  ].join('\n');
}

const byModule = scope.features.reduce((acc, item) => {
  acc[item.module] = acc[item.module] || [];
  acc[item.module].push(item);
  return acc;
}, {});

const lines = [];
lines.push('# Prototype feature file guide');
lines.push('');
lines.push('Ngày: 2026-08-21');
lines.push('');
lines.push('Tài liệu này mô tả từng file chức năng trong prototype `modules`: nó hoạt động như thế nào, tác dụng gì và dùng để làm gì.');
lines.push('');
lines.push('## Quy ước chung');
lines.push('');
lines.push('- Một chức năng nằm trong `modules/<module>/<feature>/` và gồm `index.html`, `mock-data.js`, `script.js`.');
lines.push('- `index.html` chỉ giữ shell HTML, layout host và nạp shared assets; không inline menu config, không gọi mạng.');
lines.push('- `mock-data.js` là nguồn dữ liệu mock theo trang; muốn đổi nội dung UI cụ thể thì sửa `scripts/prototype-page-designs.json` rồi chạy lại generator.');
lines.push('- `script.js` là renderer chung được generate cho từng trang; logic render dựa vào `PAGE_DESIGN.layout` và các mảng `fields`, `filters`, `columns`, `cards`, `steps`, `actions`.');
lines.push('- `modules/shared/menu-config.js` và `modules/shared/menu.js` điều khiển menu; feature page chỉ set `ACTIVE_MODULE` và `ACTIVE_ITEM_KEY`.');
lines.push('- `modules/shared/report-domain.js` cung cấp domain mock dùng chung cho timeline/KPI/audit; `modules/shared/prototype-widgets.js` và `modules/shared/prototype-layout.css` cung cấp helper/lớp UI dùng chung.');
lines.push('');

for (const moduleKey of ['citizen-portal', 'officer-portal', 'system-admin']) {
  lines.push(`## ${moduleName(moduleKey)}`);
  lines.push('');
  for (const item of byModule[moduleKey] || []) {
    lines.push(pageSection(item));
  }
}

lines.push('## Cách cập nhật đúng');
lines.push('');
lines.push('1. Sửa metadata nghiệp vụ ở `scripts/prototype-page-designs.json`.');
lines.push('2. Chạy `node scripts/generate-module-prototype.js` để regenerate 39 feature.');
lines.push('3. Chạy `node scripts/verify-prototype-mvp.js` để kiểm tra layout marker, shared asset, menu, guard nội dung ngoại lai/network và số lượng feature.');
lines.push('4. Nếu thêm feature mới, cập nhật `scripts/prototype-full-scope.json`, `scripts/prototype-page-designs.json` và `modules/shared/menu-config.js` cùng lúc.');
lines.push('');

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, lines.join('\n'), 'utf8');
console.log(`Wrote ${path.relative(root, outPath)} for ${scope.features.length} features`);
