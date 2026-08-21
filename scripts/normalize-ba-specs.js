const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const baseScope = JSON.parse(fs.readFileSync(path.join(root, 'scripts/prototype-full-scope.json'), 'utf8')).features;
const pages = JSON.parse(fs.readFileSync(path.join(root, 'scripts/prototype-page-designs.json'), 'utf8')).pages;

const extraPages = {
  'citizen-portal/tin-tuc': { title: 'Tin tức đô thị', layout: 'citizen-list', summary: 'Công bố tin tức, thông báo và thông tin hữu ích về đời sống đô thị.', filters: ['Chuyên mục', 'Từ khóa'], columns: ['Tiêu đề', 'Chuyên mục', 'Ngày đăng', 'Lượt xem'], actions: ['Đọc tin', 'Theo dõi'] },
  'citizen-portal/huong-dan': { title: 'Hướng dẫn sử dụng', layout: 'citizen-detail', summary: 'Hướng dẫn gửi phản ánh, theo dõi tiến độ, quy định nội dung và câu hỏi thường gặp.', filters: ['Từ khóa'], columns: ['Chủ đề', 'Nội dung hướng dẫn'], actions: ['Mở hướng dẫn', 'Gửi phản ánh'] },
  'citizen-portal/ban-do': { title: 'Bản đồ phản ánh', layout: 'citizen-list', summary: 'Theo dõi vị trí và trạng thái phản ánh công khai trên bản đồ.', filters: ['Danh mục', 'Trạng thái', 'Địa điểm hoặc nội dung'], columns: ['Mã phản ánh', 'Vị trí', 'Danh mục', 'Trạng thái'], actions: ['Xem chi tiết', 'Xuất dữ liệu'] },
  'officer-portal/phan-anh-cua-don-vi': { title: 'Phản ánh của đơn vị', layout: 'officer-search', summary: 'Theo dõi toàn bộ phản ánh thuộc phạm vi đơn vị và khối lượng theo cán bộ.', filters: ['Từ khóa', 'Quận/Huyện', 'Danh mục', 'Tổ xử lý', 'Trạng thái', 'Thời gian tạo'], columns: ['Mã', 'Tiêu đề', 'Người phụ trách', 'Danh mục', 'Khu vực', 'Trạng thái', 'SLA'], actions: ['Xem', 'Xuất Excel', 'Tạo báo cáo nhanh'] },
  'officer-portal/yeu-cau-bo-sung': { title: 'Yêu cầu bổ sung', layout: 'officer-processing', summary: 'Soạn, gửi, nhắc và theo dõi phản hồi bổ sung từ người dân.', fields: ['Nội dung cần bổ sung', 'Nội dung tin nhắn', 'Mẫu tin nhắn', 'Thời hạn phản hồi', 'Cài đặt nhắc nhở'], columns: ['Mã hồ sơ', 'Tiêu đề', 'Nội dung cần bổ sung', 'Người gửi', 'Thời hạn phản hồi', 'Trạng thái'], actions: ['Gửi yêu cầu', 'Lưu mẫu', 'Đánh dấu đã nhận'] },
  'officer-portal/da-hoan-thanh': { title: 'Đã hoàn thành', layout: 'officer-search', summary: 'Tra cứu hồ sơ hoàn thành, bằng chứng trước/sau xử lý và đánh giá của người dân.', filters: ['Từ khóa', 'Khoảng ngày', 'Có đánh giá 5 sao'], columns: ['Mã hồ sơ', 'Tiêu đề', 'Danh mục', 'Khu vực', 'Ngày hoàn thành', 'Kết quả', 'Đúng hạn', 'Đánh giá'], actions: ['Xem hồ sơ', 'In biên bản', 'Gửi lại phản hồi'] },
  'officer-portal/bao-cao-cong-viec': { title: 'Báo cáo công việc', layout: 'admin-report', summary: 'Thống kê khối lượng, hiệu suất, SLA và mức độ hài lòng của cán bộ.', filters: ['Từ ngày', 'Đến ngày', 'Danh mục'], columns: ['Chỉ tiêu', 'Kỳ hiện tại', 'Kỳ so sánh', 'Chênh lệch'], actions: ['Xuất PDF', 'Xuất Excel'] },
  'officer-portal/thong-bao': { title: 'Thông báo cán bộ', layout: 'citizen-list', summary: 'Nhận thông báo công việc, phối hợp, cảnh báo SLA và cấu hình kênh nhận.', filters: ['Từ khóa', 'Loại thông báo', 'Trạng thái đọc'], columns: ['Tiêu đề', 'Loại', 'Thời gian', 'Trạng thái'], actions: ['Đánh dấu đã đọc', 'Đánh dấu tất cả đã đọc', 'Cài đặt thông báo'] }
};

const extraScope = Object.keys(extraPages).map(key => {
  const [module, ...featureParts] = key.split('/');
  const feature = featureParts.join('/');
  return { module, feature, target: `modules/${key}` };
});
const scope = [...baseScope, ...extraScope];
Object.assign(pages, extraPages);

const moduleLabels = {
  'citizen-portal': 'Cổng người dân',
  'officer-portal': 'Cổng cán bộ',
  'system-admin': 'Quản trị hệ thống'
};

const actorLabels = {
  'citizen-portal': 'Người dân',
  'officer-portal': 'Cán bộ xử lý',
  'system-admin': 'Quản trị viên'
};

const indexNames = {
  'trang-chu': 'TrangChu.md', 'dang-ky': 'DangKy.md', 'dang-nhap': 'DangNhap.md',
  'quen-mat-khau': 'QuenMatKhau.md', 'gui-phan-anh': 'GuiPhanAnh.md', 'chon-vi-tri': 'ChonViTri.md',
  'ai-phan-tich': 'AIPhanTich.md', 'gui-thanh-cong': 'GuiThanhCong.md',
  'phan-anh-cua-toi': 'PhanAnhCuaToi.md', 'tra-cuu-phan-anh': 'TraCuuPhanAnh.md',
  'chi-tiet-phan-anh': 'ChiTietPhanAnh.md', 'ho-so-ca-nhan': 'HoSoCaNhan.md',
  'dashboard': null, 'tiep-nhan-phan-anh': 'TiepNhanPhanAnh.md',
  'xac-nhan-phan-loai': 'XacNhanPhanLoai.md', 'phan-cong-xu-ly': 'PhanCongXuLy.md',
  'cong-viec-cua-toi': 'CongViecCuaToi.md', 'xu-ly-phan-anh': 'XuLyPhanAnh.md',
  'chuyen-don-vi': 'ChuyenDonVi.md', 'tra-cuu-ho-so': 'TraCuuHoSo.md',
  'quan-ly-phan-anh': 'QuanLyPhanAnh.md', 'quan-ly-danh-muc': 'QuanLyDanhMuc.md',
  'quan-ly-don-vi': 'QuanLyDonVi.md', 'routing-rule': 'RoutingRule.md',
  'quan-ly-nguoi-dung': 'QuanLyNguoiDung.md', 'quan-ly-can-bo': 'QuanLyCanBo.md',
  'quan-ly-vai-tro': 'QuanLyVaiTro.md', 'quan-ly-quyen': 'QuanLyQuyen.md',
  'ai-monitoring': 'AIMonitoring.md', 'cau-hinh-ai': 'CauHinhAi.md',
  'sla-escalation': 'SlaEscalation.md', 'thong-bao': 'ThongBao.md',
  'bao-cao-thong-ke': 'BaoCaoThongKe.md', 'audit-log': 'AuditLog.md',
  'cau-hinh-he-thong': 'CauHinhHeThong.md', 'workflow': 'Workflow.md', 'console': 'SystemAdminConsole.md',
  'tin-tuc': 'TinTuc.md', 'huong-dan': 'HuongDan.md', 'ban-do': 'BanDo.md',
  'phan-anh-cua-don-vi': 'PhanAnhCuaDonVi.md', 'yeu-cau-bo-sung': 'YeuCauBoSung.md',
  'da-hoan-thanh': 'DaHoanThanh.md', 'bao-cao-cong-viec': 'BaoCaoCongViec.md'
};

const crudLayouts = new Set(['admin-crud', 'admin-routing', 'admin-users', 'admin-officers', 'admin-roles', 'admin-notification', 'admin-workflow']);
const updateOnlyLayouts = new Set(['profile-form', 'admin-permissions', 'admin-ai-config', 'admin-sla', 'admin-system-config', 'officer-ai-review', 'officer-assignment', 'officer-processing', 'officer-transfer']);
const detailLayouts = new Set(['citizen-list', 'citizen-lookup', 'citizen-detail', 'officer-dashboard', 'officer-queue', 'officer-ai-review', 'officer-assignment', 'officer-taskboard', 'officer-processing', 'officer-transfer', 'officer-search', 'admin-supervision', 'admin-ai-monitoring', 'admin-report', 'admin-audit']);

const objectByLayout = {
  'admin-crud': 'bản ghi', 'admin-routing': 'quy tắc định tuyến', 'admin-users': 'người dùng',
  'admin-officers': 'cán bộ', 'admin-roles': 'vai trò', 'admin-notification': 'mẫu thông báo',
  'admin-workflow': 'workflow', 'profile-form': 'hồ sơ cá nhân', 'admin-permissions': 'ma trận quyền',
  'admin-ai-config': 'cấu hình AI', 'admin-sla': 'quy tắc SLA', 'admin-system-config': 'cấu hình hệ thống',
  'officer-ai-review': 'kết quả phân loại', 'officer-assignment': 'phân công',
  'officer-processing': 'kết quả xử lý', 'officer-transfer': 'yêu cầu chuyển đơn vị'
};

function slug(item) { return `${item.module}/${item.feature}`; }
function leaf(item) { return item.feature.split('/').pop(); }
function titleCaseSlug(value) { return value.split('-').map(x => x.charAt(0).toUpperCase() + x.slice(1)).join(''); }
function indexName(item) {
  if (leaf(item) === 'dashboard') return item.module === 'officer-portal' ? 'DashboardCanBo.md' : 'Dashboard.md';
  return indexNames[leaf(item)] || `${titleCaseSlug(leaf(item))}.md`;
}
function screenLink(label) { return `[[${label}]]`; }
function list(v) { return Array.isArray(v) ? v : []; }
function safe(v) { return String(v || '').replace(/\|/g, '\\|').replace(/\n/g, ' '); }
function fieldType(name) {
  const n = name.toLowerCase();
  if (/mô tả|nội dung|ghi chú|lý do/.test(n)) return 'TextArea';
  if (/ngày|thời gian|hạn/.test(n)) return 'DateTimePicker';
  if (/ảnh|video|tệp|logo/.test(n)) return 'FileUpload';
  if (/trạng thái|danh mục|đơn vị|vai trò|nhóm|mức ưu tiên|khu vực|model|kênh/.test(n)) return 'Select';
  if (/ngưỡng|confidence|tỷ lệ|số lượng|thứ tự|sla/.test(n)) return 'Number';
  if (/bật|kích hoạt|ghi nhớ|đồng ý/.test(n)) return 'Checkbox';
  return 'TextInput';
}
function lengthFor(type) {
  if (type === 'TextArea') return 'chưa xác định';
  if (type === 'TextInput') return 'chưa xác định';
  if (type === 'Number') return 'chưa xác định';
  return '—';
}
function dbGap(name) { return `[CẦN BỔ SUNG DB: xác định nguồn lưu/nguồn đọc cho ${name}]`; }
function fieldRows(names, required = true) {
  const values = list(names);
  if (!values.length) return '| Không có trường nhập | Text |  | Màn hình chỉ hiển thị dữ liệu hoặc điều hướng. | — | — |';
  return values.map((name, i) => {
    const type = fieldType(name);
    const req = required && i < Math.min(2, values.length) ? 'x' : '';
    const placeholder = type === 'TextInput' || type === 'TextArea' ? `; placeholder **Nhập ${name.toLowerCase()}**` : '';
    const select = type === 'Select' ? '; danh sách giá trị lấy theo phạm vi quyền và trạng thái đang hoạt động, chưa có nguồn danh mục trong repo' : '';
    const mapping = required ? dbGap(name) : '—';
    return `| ${safe(name)} | ${type} | ${req} | ${safe(name)}${placeholder}${select}. | ${mapping} | ${lengthFor(type)} |`;
  }).join('\n');
}
function displayRows(names) {
  const values = list(names);
  if (!values.length) return '| Thông báo | Text |  | Hiển thị nội dung theo trạng thái hiện tại. | — | — |';
  return values.map(name => `| ${safe(name)} | Text |  | Dữ liệu chỉ đọc; định dạng theo locale vi-VN; ẩn nếu người dùng không có quyền xem. | ${dbGap(name)} | chưa xác định |`).join('\n');
}
function buttonRows(actions) {
  const values = list(actions);
  if (!values.length) return '| Làm mới | Button |  | Tải lại dữ liệu theo điều kiện hiện tại; không thay đổi dữ liệu. | — | — |';
  return values.map(name => `| ${safe(name)} | Button |  | Chỉ khả dụng khi người dùng có quyền và bản ghi thỏa điều kiện nghiệp vụ; hệ thống validate trước khi thực hiện và hiển thị kết quả. | — | — |`).join('\n');
}
function tableHeader() { return '| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |\n|---|---|---|---|---|---|'; }

function statusFlow(layout) {
  if (/citizen|officer|admin-supervision/.test(layout)) return [
    '| Mới gửi | Tiếp nhận hợp lệ | Đã tiếp nhận | Cán bộ tiếp nhận | Hồ sơ đủ thông tin tối thiểu |',
    '| Đã tiếp nhận | Xác nhận phân loại | Đã xác minh | Cán bộ xử lý | Có nhãn cuối cùng và lý do override nếu thay AI |',
    '| Đã xác minh | Định tuyến/phân công | Đang xử lý | Cán bộ/Quản trị viên | Có đơn vị, cán bộ và SLA hợp lệ |',
    '| Đang xử lý | Yêu cầu bổ sung | Chờ bổ sung | Cán bộ xử lý | Nêu rõ nội dung và hạn phản hồi |',
    '| Chờ bổ sung | Nhận đủ thông tin | Đang xử lý | Cán bộ xử lý | Dữ liệu bổ sung hợp lệ |',
    '| Đang xử lý | Hoàn tất | Đã hoàn thành | Cán bộ xử lý | Có kết quả và bằng chứng xử lý |',
    '| Đã hoàn thành | Đóng hồ sơ | Đã đóng | Hệ thống/Người có quyền | Hết thời gian phản hồi hoặc đã xác nhận |'
  ].join('\n');
  return [
    '| Nháp | Lưu và kích hoạt | Hoạt động | Người có quyền cập nhật | Dữ liệu hợp lệ |',
    '| Hoạt động | Tạm ngưng | Tạm ngưng | Người có quyền cập nhật | Xác nhận ảnh hưởng |',
    '| Tạm ngưng | Kích hoạt lại | Hoạt động | Người có quyền cập nhật | Không xung đột cấu hình |'
  ].join('\n');
}

function indexDoc(item, design, modes) {
  const actor = actorLabels[item.module];
  const links = ['[[Màn hình chính]]'];
  if (modes.create) links.push(`[[Thêm mới ${modes.object}]]`);
  if (modes.update) links.push(`[[Cập nhật ${modes.object}]]`);
  if (modes.detail) links.push(`[[Xem chi tiết ${modes.object}]]`);
  const transactions = [
    `| 1 | ${actor} mở chức năng; Hệ thống kiểm tra phiên đăng nhập, quyền truy cập và hiển thị màn hình mặc định. | [[Màn hình chính]] |`,
    `| 2 | ${actor} nhập điều kiện tìm kiếm/lọc; Hệ thống validate, áp dụng đồng thời các điều kiện và trả danh sách từ trang đầu. | [[Màn hình chính#2. Thông tin tìm kiếm]] |`,
    `| 3 | ${actor} đổi sắp xếp hoặc phân trang; Hệ thống giữ nguyên bộ lọc và tải đúng trang dữ liệu. | [[Màn hình chính#5. Phân trang và sắp xếp]] |`
  ];
  if (modes.create) transactions.push(`| 4 | ${actor} chọn thêm mới, nhập dữ liệu và lưu; Hệ thống validate, ghi nhận audit và trả kết quả. | [[Thêm mới ${modes.object}]] |`);
  if (modes.update) transactions.push(`| 5 | ${actor} chọn cập nhật; Hệ thống nạp dữ liệu hiện tại, kiểm tra xung đột và lưu thay đổi có audit. | [[Cập nhật ${modes.object}]] |`);
  if (modes.detail) transactions.push(`| 6 | ${actor} chọn mã/dòng dữ liệu; Hệ thống mở chi tiết chỉ đọc đúng phạm vi quyền. | [[Xem chi tiết ${modes.object}]] |`);
  return `# 1. Thông tin chung\n\n| Tiêu đề | Nội dung |\n|---|---|\n| Module | ${moduleLabels[item.module]} (\`${item.module}\`) |\n| Chức năng | ${design.title} |\n| Đường dẫn prototype | \`${item.target}/index.html\` |\n| Actor chính | ${actor} |\n| Mục tiêu | ${design.summary} |\n| Phạm vi | ${design.layout}; dữ liệu hiển thị và thao tác phải giới hạn theo vai trò, đơn vị và quyền dữ liệu. |\n| Ngoài phạm vi | Không mô tả API, hạ tầng triển khai hoặc thuật toán AI chi tiết. |\n\n# 2. Usecase\n\n## 2.1. Danh sách usecase\n\n| TT | Tên usecase | Actor | Tiền điều kiện | Kết quả |\n|---|---|---|---|---|\n| 1 | Truy cập ${design.title} | ${actor} | Có phiên hợp lệ và quyền xem | Hiển thị dữ liệu trong phạm vi quyền |\n| 2 | Tìm kiếm, lọc, sắp xếp và phân trang | ${actor} | Đã mở chức năng | Danh sách phản ánh đúng điều kiện |\n${modes.create ? `| 3 | Thêm mới ${modes.object} | ${actor} | Có quyền tạo | Bản ghi được tạo và ghi audit |\n` : ''}${modes.update ? `| 4 | Cập nhật ${modes.object} | ${actor} | Có quyền sửa và bản ghi hợp lệ | Thay đổi được lưu và ghi audit |\n` : ''}${modes.detail ? `| 5 | Xem chi tiết ${modes.object} | ${actor} | Có quyền xem bản ghi | Chi tiết được hiển thị chỉ đọc |\n` : ''}\n## 2.2. Transaction\n\n| TT | Mô tả | Map |\n|---|---|---|\n${transactions.join('\n')}\n\n# 3. Màn hình chính\n\nThông tin do ${screenLink('Màn hình chính')} quản lý.\n\n# 4. Thêm mới\n\n${modes.create ? `Thông tin do [[Thêm mới ${modes.object}]] quản lý.` : 'Không áp dụng: chức năng không phát sinh một đối tượng mới độc lập.'}\n\n# 5. Cập nhật\n\n${modes.update ? `Thông tin do [[Cập nhật ${modes.object}]] quản lý.` : 'Không áp dụng: chức năng chỉ đọc/điều hướng hoặc cập nhật được thực hiện tại nghiệp vụ sở hữu dữ liệu.'}\n\n# 6. Xem chi tiết\n\n${modes.detail ? `Thông tin do [[Xem chi tiết ${modes.object}]] quản lý.` : 'Không có màn hình chi tiết độc lập; dữ liệu được hiển thị trực tiếp tại màn hình chính.'}\n\n# 7. Luồng trạng thái\n\n| Trạng thái nguồn | Hành động | Trạng thái đích | Actor | Điều kiện |\n|---|---|---|---|---|\n${statusFlow(design.layout)}\n\n# 8. Phân quyền và audit\n\n- Quyền xem, tạo, sửa, xuất dữ liệu và thao tác trạng thái phải tách riêng; tên mã quyền chưa được cung cấp trong repo.\n- Mọi thao tác thay đổi dữ liệu phải lưu actor, thời gian, giá trị trước/sau, lý do (nếu có), IP/request-id khi backend hỗ trợ.\n- Không cho phép thao tác ngoài phạm vi đơn vị/dữ liệu; hệ thống trả thông báo không đủ quyền và không tiết lộ dữ liệu.\n\n# 9. Câu hỏi mở / gap\n\n- [ ] Chưa có DDL/use-case nguồn để xác nhận bảng, cột, độ dài, unique và quan hệ dữ liệu.\n- [ ] Chưa có danh mục mã quyền chính thức cho chức năng.\n- [ ] Cần BA xác nhận SLA, trạng thái kết thúc và chính sách lưu trữ/audit.\n- [ ] Cần xác nhận API, quy tắc đồng thời và thông báo lỗi chuẩn.\n\n# 10. Mục lục màn hình\n\n${links.map(x => `- ${x}`).join('\n')}\n`;
}

function mainDoc(item, design, modes) {
  const filters = list(design.filters);
  const columns = list(design.columns);
  const fields = list(design.fields);
  const display = (columns.length ? columns : (fields.length ? fields : ['Tên chức năng', 'Trạng thái', 'Cập nhật']))
    .filter(name => !/^trạng thái$/i.test(name));
  return `# 1. Tiêu đề màn hình\n\n| Tiêu đề | Nội dung |\n|---|---|\n| Tiêu đề trang | ${design.title} |\n| Mô tả | ${design.summary} |\n| Trạng thái mặc định | Tải dữ liệu trang 1 trong phạm vi quyền; chưa áp dụng điều kiện tìm kiếm. |\n\n# 2. Thông tin tìm kiếm\n\n${tableHeader()}\n${fieldRows(filters.length ? filters : ['Từ khóa'], false)}\n| Tìm kiếm | Button |  | Validate điều kiện, đưa phân trang về trang 1 và tải dữ liệu; hỗ trợ Enter tại ô từ khóa. | — | — |\n| Đặt lại | Button |  | Xóa điều kiện, khôi phục mặc định và tải trang 1. | — | — |\n\n## 2.1. Quy tắc tìm kiếm\n\n- Các điều kiện có giá trị được kết hợp theo AND; trường trống không tham gia truy vấn.\n- Từ khóa được trim; tìm kiếm không phân biệt hoa thường; ký tự đặc biệt phải được escape phía máy chủ.\n- Nếu khoảng ngày có Từ ngày lớn hơn Đến ngày, không gọi tìm kiếm và hiển thị lỗi tại trường.\n- Khi không có kết quả, hiển thị thông báo **Không có dữ liệu phù hợp** và giữ nguyên bộ lọc.\n\n# 3. Màn hình Danh sách\n\n${tableHeader()}\n| Chọn bản ghi | Checkbox |  | Chọn một/nhiều dòng; chỉ hiện khi có thao tác hàng loạt hợp lệ. | — | — |\n| STT | Number |  | Tính theo trang: \`(trang - 1) × số dòng/trang + vị trí dòng\`. | — | — |\n| Mã | Text |  | Link mở ${modes.detail ? `[[Xem chi tiết ${modes.object}]]` : 'màn hình sở hữu dữ liệu'}; không hiển thị link khi thiếu quyền xem. | ${dbGap('mã bản ghi')} | chưa xác định |\n${displayRows(display)}\n| Trạng thái | Text |  | Badge theo trạng thái; tooltip giải thích khi bị khóa/không thể thao tác. | ${dbGap('trạng thái')} | chưa xác định |\n| Người tạo | Text |  | Audit field chỉ đọc. | ${dbGap('người tạo')} | chưa xác định |\n| Ngày tạo | DateTimePicker |  | Chỉ đọc, định dạng dd/MM/yyyy HH:mm. | ${dbGap('ngày tạo')} | — |\n| Người cập nhật | Text |  | Audit field chỉ đọc. | ${dbGap('người cập nhật')} | chưa xác định |\n| Ngày cập nhật | DateTimePicker |  | Chỉ đọc, định dạng dd/MM/yyyy HH:mm. | ${dbGap('ngày cập nhật')} | — |\n| Thao tác | Button |  | Mở menu hành động theo quyền và trạng thái dòng; không làm thay đổi dữ liệu khi chỉ mở menu. | — | — |\n\n## 3.1. Sắp xếp\n\n- Mặc định: Ngày cập nhật giảm dần; nếu trùng thì Mã giảm dần để thứ tự ổn định.\n- Chỉ một cột sắp xếp chính tại một thời điểm; chọn lần lượt tăng dần, giảm dần, bỏ sắp xếp.\n- Đổi sắp xếp giữ nguyên bộ lọc và đưa về trang 1.\n\n# 4. Button\n\n${tableHeader()}\n${buttonRows(design.actions)}\n${modes.create ? `| Thêm mới ${modes.object} | Button |  | Mở [[Thêm mới ${modes.object}]]; chỉ hiện khi có quyền tạo. | — | — |\n` : ''}| Làm mới | Button |  | Tải lại dữ liệu, giữ nguyên bộ lọc/sắp xếp/trang hiện tại nếu trang còn hợp lệ. | — | — |\n\n## 4.1. Row actions\n\n- **Xem chi tiết**: hiện khi có quyền xem.\n- **Cập nhật**: hiện khi có quyền sửa và bản ghi ở trạng thái cho phép; điều hướng tới ${modes.update ? `[[Cập nhật ${modes.object}]]` : 'nghiệp vụ sở hữu thao tác'}.\n- **Thay đổi trạng thái/Xóa**: phải mở confirm, nêu rõ ảnh hưởng; ưu tiên soft-delete, không xóa nếu đang được tham chiếu.\n- Thành công: đóng popup nếu có, tải lại dòng/trang, hiển thị thông báo và ghi audit.\n- Thất bại: giữ dữ liệu nhập, hiển thị lỗi có thể hành động; không cập nhật giao diện như đã thành công.\n\n# 5. Phân trang và sắp xếp\n\n| Tên | Loại dữ liệu | Bắt buộc | Mô tả | Mô tả Database | Độ dài |\n|---|---|---|---|---|---|\n| Tổng số bản ghi | Text |  | Hiển thị tổng theo bộ lọc hiện tại. | [Computed: COUNT kết quả theo bộ lọc] | — |\n| Số dòng mỗi trang | Select |  | Giá trị 10, 20, 50; mặc định 10. Đổi giá trị đưa về trang 1. | — | — |\n| Trang hiện tại | Number |  | Từ 1 đến tổng số trang; nút First/Previous/Next/Last disable tại biên. | — | — |\n\n# 6. Trạng thái giao diện\n\n- Loading: khóa thao tác gây gửi lặp và hiển thị skeleton/spinner.\n- Empty: hiển thị **Không có dữ liệu phù hợp**; cho phép Đặt lại bộ lọc.\n- Error: hiển thị nguyên nhân tổng quát, mã đối soát và nút Thử lại; không lộ stack trace.\n- Không có quyền: hiển thị trang 403 hoặc ẩn thao tác theo thiết kế phân quyền.\n`;
}

function formDoc(kind, item, design, object) {
  const isCreate = kind === 'Thêm mới';
  const fields = list(design.fields).length ? design.fields : ['Mã', 'Tên', 'Mô tả', 'Trạng thái'];
  return `# 1. Thông tin màn hình\n\n| Tiêu đề | Nội dung |\n|---|---|\n| Tiêu đề | ${kind} ${object} |\n| Trigger | Từ [[Màn hình chính]] qua nút hoặc row action tương ứng. |\n| Kiểu hiển thị | Drawer/modal/trang riêng theo prototype; phải giữ focus và hỗ trợ Escape nếu không có dữ liệu chưa lưu. |\n| Cách đóng | Nút Đóng/Hủy; nếu có thay đổi chưa lưu phải xác nhận trước khi rời. |\n\n# 2. Thông tin nhập liệu\n\n${tableHeader()}\n${fieldRows(fields, true)}\n\n# 3. Button\n\n${tableHeader()}\n| Hủy | Button |  | Đóng màn hình; nếu đã sửa dữ liệu thì hỏi xác nhận bỏ thay đổi. | — | — |\n| ${isCreate ? 'Lưu' : 'Lưu thay đổi'} | Button |  | Validate client và server; chống gửi lặp; khi thành công ghi audit, đóng màn hình và làm mới dữ liệu. | — | — |\n${isCreate ? '| Lưu và thêm mới | Button |  | Lưu bản ghi hiện tại; nếu thành công reset form về mặc định và giữ màn hình mở. | — | — |\n' : ''}\n# 4. Validation và quy tắc nghiệp vụ\n\n- Trường bắt buộc validate khi blur và khi lưu; lỗi đặt ngay dưới trường, focus vào lỗi đầu tiên.\n- Chuỗi được trim; không chấp nhận nội dung chỉ gồm khoảng trắng; độ dài theo DDL sau khi được cung cấp.\n- Select chỉ nhận giá trị còn hoạt động trong phạm vi quyền tại thời điểm lưu.\n- ${isCreate ? 'Hệ thống kiểm tra trùng theo khóa nghiệp vụ sau khi BA/DBA xác nhận; không dựa riêng vào kiểm tra phía trình duyệt.' : 'Hệ thống kiểm tra phiên bản/updated_at để tránh ghi đè thay đổi đồng thời; nếu xung đột phải yêu cầu tải lại.'}\n- Mọi thay đổi trạng thái, phân quyền, định tuyến, SLA hoặc AI phải có lý do khi ảnh hưởng hồ sơ đang hoạt động.\n- Không hiển thị thành công trước khi backend xác nhận transaction hoàn tất.\n\n# 5. Kết quả và lỗi\n\n| Tình huống | Phản hồi hệ thống |\n|---|---|\n| Hợp lệ | Lưu dữ liệu, ghi audit, thông báo thành công và cập nhật danh sách. |\n| Sai validation | Không lưu; giữ dữ liệu; hiển thị lỗi tại trường. |\n| Không đủ quyền | Không lưu; trả thông báo không đủ quyền và ghi security audit nếu phù hợp. |\n| Xung đột đồng thời | Không ghi đè; yêu cầu tải dữ liệu mới và thực hiện lại. |\n| Lỗi hệ thống | Rollback transaction; hiển thị mã đối soát và cho phép thử lại an toàn. |\n\n# 6. Câu hỏi mở\n\n- Chưa có DDL để xác nhận mapping, độ dài, unique, default và ràng buộc tham chiếu.\n- Cần xác nhận popup hay trang riêng là chuẩn cuối cùng nếu prototype và spec cũ khác nhau.\n`;
}

function detailDoc(item, design, object) {
  const values = [...list(design.columns), ...list(design.fields)].filter((x, i, a) => a.indexOf(x) === i);
  return `# 1. Thông tin màn hình\n\n| Tiêu đề | Nội dung |\n|---|---|\n| Tiêu đề | Xem chi tiết ${object} |\n| Trigger | Chọn mã, dòng hoặc icon xem tại [[Màn hình chính]]. |\n| Kiểu hiển thị | Drawer/modal/trang riêng theo prototype; dữ liệu mặc định chỉ đọc. |\n| Phạm vi | Chỉ tải dữ liệu khi actor có quyền trên đúng bản ghi/đơn vị. |\n\n# 2. Thông tin chung\n\n${tableHeader()}\n| Mã | Text |  | Khóa nghiệp vụ chỉ đọc. | ${dbGap('mã bản ghi')} | chưa xác định |\n${displayRows(values.length ? values : ['Trạng thái', 'Nội dung', 'Cập nhật'])}\n| Người tạo | Text |  | Audit field chỉ đọc. | ${dbGap('người tạo')} | chưa xác định |\n| Ngày tạo | DateTimePicker |  | Chỉ đọc, dd/MM/yyyy HH:mm. | ${dbGap('ngày tạo')} | — |\n| Người cập nhật | Text |  | Audit field chỉ đọc. | ${dbGap('người cập nhật')} | chưa xác định |\n| Ngày cập nhật | DateTimePicker |  | Chỉ đọc, dd/MM/yyyy HH:mm. | ${dbGap('ngày cập nhật')} | — |\n\n# 3. Lịch sử và tệp đính kèm\n\n${tableHeader()}\n| Lịch sử xử lý | ListForm |  | Sắp xếp mới nhất trước; mỗi dòng có thời gian, actor, hành động, trạng thái nguồn/đích và lý do. | ${dbGap('lịch sử xử lý/audit')} | — |\n| Tệp đính kèm | FileUpload |  | Chỉ đọc/tải xuống khi có quyền; hiển thị tên, loại, dung lượng, người tải và thời gian. | DOCUMENT_LINK(OBJECT_TYPE='${leaf(item).toUpperCase().replace(/-/g, '_')}', LINK_ROLE='ATTACHMENT') | — |\n\n# 4. Button và điều kiện\n\n${tableHeader()}\n| Đóng/Quay lại | Button |  | Trở về đúng danh sách, giữ bộ lọc, sắp xếp và trang trước đó. | — | — |\n| Cập nhật | Button |  | Mở màn hình cập nhật khi có quyền và trạng thái cho phép. | — | — |\n| Tải xuống/In | Button |  | Chỉ hiện khi nghiệp vụ hỗ trợ; dữ liệu xuất phải đúng phạm vi quyền và ghi audit tải dữ liệu. | — | — |\n\n# 5. Quy tắc hiển thị\n\n- Field nhạy cảm được mask/ẩn theo quyền; tuyệt đối không render rồi chỉ che bằng CSS.\n- Dữ liệu không tồn tại hiển thị “—”, không tự suy diễn.\n- Timeline phản ánh phải nhất quán với trạng thái hiện tại; nếu lệch, hiển thị cảnh báo đối soát.\n- AI confidence, nhãn gợi ý và nhãn cuối cùng phải tách biệt; quyết định cán bộ và lý do override không bị ghi đè.\n- Đóng màn hình phải khôi phục đúng ngữ cảnh danh sách trước đó.\n`;
}

function modesFor(design, item) {
  const objectByFeature = {
    'tin-tuc': 'tin tức', 'huong-dan': 'nội dung hướng dẫn', 'ban-do': 'phản ánh',
    'phan-anh-cua-don-vi': 'phản ánh', 'yeu-cau-bo-sung': 'yêu cầu bổ sung',
    'da-hoan-thanh': 'hồ sơ hoàn thành', 'bao-cao-cong-viec': 'báo cáo', 'thong-bao': 'thông báo'
  };
  const object = objectByFeature[leaf(item)] || objectByLayout[design.layout] || (design.layout.includes('report') || design.layout.includes('citizen') || design.layout.includes('officer') ? 'phản ánh' : 'bản ghi');
  return {
    object,
    create: crudLayouts.has(design.layout),
    update: crudLayouts.has(design.layout) || updateOnlyLayouts.has(design.layout),
    detail: detailLayouts.has(design.layout) || crudLayouts.has(design.layout)
  };
}

const report = [];
for (const item of scope) {
  const design = pages[slug(item)];
  if (!design) throw new Error(`Missing design ${slug(item)}`);
  const dir = path.join(root, 'docs', item.module, item.feature);
  fs.mkdirSync(dir, { recursive: true });
  const modes = modesFor(design, item);
  const files = new Map();
  files.set(indexName(item), indexDoc(item, design, modes));
  files.set('Màn hình chính.md', mainDoc(item, design, modes));
  if (modes.create) files.set(`Thêm mới ${modes.object}.md`, formDoc('Thêm mới', item, design, modes.object));
  if (modes.update) files.set(`Cập nhật ${modes.object}.md`, formDoc('Cập nhật', item, design, modes.object));
  if (modes.detail) files.set(`Xem chi tiết ${modes.object}.md`, detailDoc(item, design, modes.object));
  for (const [name, content] of files) fs.writeFileSync(path.join(dir, name), content, 'utf8');
  report.push({ feature: slug(item), files: [...files.keys()] });
}

const reportPath = path.join(root, 'plans', 'reports', '2026-08-21-ba-spec-normalization.md');
fs.mkdirSync(path.dirname(reportPath), { recursive: true });
fs.writeFileSync(reportPath, `# Báo cáo chuẩn hóa spec BA\n\nNgày: 2026-08-21\n\n- Phạm vi: ${report.length} chức năng.\n- Nguồn nghiệp vụ: spec cũ và \`scripts/prototype-page-designs.json\`.\n- Kết quả: tách ownership theo màn hình; bảng field sáu cột; transaction có Map; bổ sung tìm kiếm, sắp xếp, phân trang, trạng thái, quyền, audit, lỗi và câu hỏi mở.\n- DDL/use-case: chưa có trong repo, vì vậy mapping chưa xác minh được đánh dấu \`[CẦN BỔ SUNG DB]\`.\n\n## File theo chức năng\n\n${report.map(x => `- \`${x.feature}\`: ${x.files.map(f => `\`${f}\``).join(', ')}`).join('\n')}\n`, 'utf8');

console.log(`Normalized ${report.length} feature specs; wrote ${report.reduce((n, x) => n + x.files.length, 0)} files.`);
