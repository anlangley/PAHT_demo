(function () {
  'use strict';
  document.head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="assets/admin-government.css"><link rel="stylesheet" href="assets/admin-government-final.css">');
  document.head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="../shared/platform-theme.css">');

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const appUrl = view => `index.html?view=${encodeURIComponent(view)}`;
  const currentView = new URLSearchParams(location.search).get('view') || 'dashboard';
  const session = window.TDAIP?.session?.() || { name: 'admin', role: 'Super Admin' };

  const iconPaths = {
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    home: '<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10M9 20v-6h6v6"/>',
    report: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h5M8 16h4"/>',
    category: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 11h8M8 15h5"/>',
    building: '<path d="M4 21V8l8-4 8 4v13M9 21v-4h6v4M8 10h1M12 10h1M16 10h1M8 14h1M12 14h1M16 14h1"/>',
    route: '<circle cx="6" cy="6" r="2"/><circle cx="18" cy="18" r="2"/><path d="M8 6h5a3 3 0 0 1 3 3v0a3 3 0 0 1-3 3H9a3 3 0 0 0-3 3v1"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/>',
    ai: '<circle cx="12" cy="12" r="8"/><path d="M8.5 15 11 9l2.5 6M9.5 13h3M16 9v6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    log: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06-2.83 2.83-.06-.06A1.65 1.65 0 0 0 15 19.4a1.65 1.65 0 0 0-1 .6 1.65 1.65 0 0 0-.4 1.08V21h-4v-.08A1.65 1.65 0 0 0 8.6 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06-2.83-2.83.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-.6-1 1.65 1.65 0 0 0-1.08-.4H3v-4h.08A1.65 1.65 0 0 0 4.6 8.6a1.65 1.65 0 0 0-.33-1.82l-.06-.06 2.83-2.83.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-.6 1.65 1.65 0 0 0 .4-1.08V3h4v.08A1.65 1.65 0 0 0 15.4 4.6a1.65 1.65 0 0 0 1.82-.33l.06-.06 2.83 2.83-.06.06A1.65 1.65 0 0 0 19.4 9c.15.37.37.7.65.98.28.28.63.47 1.02.52H21v4h-.08A1.65 1.65 0 0 0 19.4 15Z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
    eye: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12"/><circle cx="12" cy="12" r="2.5"/>',
    edit: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.8 2.8 0 1 1 4.5 2.2c-1.2.8-2 1.2-2 2.8M12 18h.01"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    refresh: '<path d="M20 7h-5V2M4 17h5v5"/><path d="M5.5 8a8 8 0 0 1 13-2l1.5 1M18.5 16a8 8 0 0 1-13 2L4 17"/>',
    star: '<path d="m12 2 3 6 7 .9-5 4.8 1.3 6.8L12 17l-6.3 3.5L7 13.7 2 8.9 9 8Z"/>'
  };

  function icon(name, className = '') {
    return `<svg class="ac-icon ${className}" viewBox="0 0 24 24" aria-hidden="true">${iconPaths[name] || iconPaths.file}</svg>`;
  }

  const pages = {
    dashboard: 'Dashboard', 'ke-hoach-von': 'Lập kế hoạch đầu tư công', reports: 'Giám sát toàn tuyến', categories: 'Danh mục phản ánh',
    organizations: 'Cơ quan / Đơn vị', routing: 'Quy tắc định tuyến', users: 'Người dùng & Phân quyền',
    ai: 'AI Monitoring', sla: 'SLA & Escalation', notifications: 'Thông báo', analytics: 'Báo cáo & Thống kê',
    settings: 'Nhật ký hệ thống & Cấu hình'
  };

  const nav = [
    ['Tổng quan'], ['dashboard', 'home'], ['ke-hoach-von', 'calendar'], ['reports', 'report'],
    ['Quản trị hệ thống'], ['categories', 'category'], ['organizations', 'building'], ['routing', 'route'],
    ['users', 'users'], ['ai', 'ai'], ['sla', 'clock'], ['notifications', 'bell'], ['analytics', 'chart'], ['settings', 'log']
  ];

  const reports = [
    ['PAH-2026-001234','Ổ gà, mặt đường hư hỏng trên đường Nguyễn Trãi','Hạ tầng đô thị','Thanh Xuân','92%','UBND Quận Thanh Xuân','Đang xử lý','2 ngày còn lại'],
    ['PAH-2026-001233','Rác thải không được thu gom tại ngõ 12','Môi trường','Đống Đa','88%','Công ty Môi trường Đô thị','Chờ tiếp nhận','1 ngày còn lại'],
    ['PAH-2026-001232','Đèn đường không sáng đoạn gần cầu vượt','Chiếu sáng đô thị','Đống Đa','76%','Công ty CP Chiếu sáng','Chờ bổ sung','—'],
    ['PAH-2026-001231','Nước thải tràn ra đường khu vực chợ','Môi trường','Thanh Xuân','85%','Công ty Môi trường Đô thị','Đang xử lý','3 ngày còn lại'],
    ['PAH-2026-001230','Biển báo giao thông bị che khuất','Giao thông','Thanh Xuân','71%','Phòng QLĐT Quận','Chờ tiếp nhận','2 ngày còn lại'],
    ['PAH-2026-001229','Vỉa hè bị lấn chiếm trên đường Láng','Trật tự đô thị','Đống Đa','60%','Đội TTĐT Quận','Quá hạn','-1 ngày'],
    ['PAH-2026-001228','Cây xanh gãy đổ sau mưa lớn','Cây xanh','Hai Bà Trưng','89%','Công ty Công viên Cây xanh','Đang xử lý','4 ngày còn lại'],
    ['PAH-2026-001227','Hố ga mất nắp tại đường Kim Mã','Hạ tầng đô thị','Ba Đình','93%','UBND Quận Ba Đình','Hoàn thành','—']
  ];

  const users = [
    ['AD','admin','admin@phananh.vn','Super Admin','Sở Giao thông Vận tải','Hoạt động','20/08/2026 10:24'],
    ['NT','Nguyễn Văn Toàn','toan.nv@sgtvt.vn','Agency Admin','Sở Giao thông Vận tải','Hoạt động','20/08/2026 09:48'],
    ['LT','Lê Thị Mai','mai.lt@sgtvt.vn','Cán bộ xử lý','Phòng Quản lý Kết cấu hạ tầng','Hoạt động','20/08/2026 09:15'],
    ['PT','Phạm Minh Tuấn','tuan.pm@sgtvt.vn','Cán bộ xử lý','Phòng Quản lý Giao thông','Hoạt động','19/08/2026 16:32'],
    ['HD','Hoàng Đức Anh','anh.hd@sgtvt.vn','Giám sát viên','Thanh tra Sở','Hoạt động','19/08/2026 15:05'],
    ['VH','Vũ Hồng Phúc','phuc.vh@sgtvt.vn','Cán bộ xử lý','Trung tâm QLHTGT','Hoạt động','18/08/2026 11:21'],
    ['DQ','Đỗ Quốc Bảo','bao.dq@sgtvt.vn','Cán bộ xử lý','Phòng Quản lý Vận tải','Tạm khóa','12/08/2026 14:10']
  ];

  function badge(value) {
    const text = String(value);
    const cls = /hoạt động|hoàn thành|đang xử lý/i.test(text) ? 'green' : /quá hạn|khóa/i.test(text) ? 'red' : /chờ|bổ sung/i.test(text) ? 'amber' : /admin|hạ tầng/i.test(text) ? 'blue' : /trật tự/i.test(text) ? 'purple' : 'plain';
    return `<span class="ac-badge ac-badge-${cls} ${cls === 'plain' ? 'ac-badge-plain' : ''}">${text}</span>`;
  }

  function kpi(label, value, trend, color, iconName, down = false) {
    return `<article class="ac-kpi"><div class="ac-kpi-icon ac-kpi-${color}">${icon(iconName,'ac-icon-lg')}</div><div><div class="ac-kpi-label">${label}</div><div class="ac-kpi-value">${value}</div><div class="ac-trend ${down ? 'ac-trend-down' : ''}">↑ ${trend} <span style="color:var(--ac-muted)">so với tuần trước</span></div></div></article>`;
  }

  function pageHead(title, desc = '', actions = '') {
    return `<div class="ac-page-head"><div><h2 class="ac-page-title">${title}</h2>${desc ? `<p class="ac-page-desc">${desc}</p>` : ''}</div>${actions}</div>`;
  }

  function lineChart() {
    return `<div class="ac-chart" aria-label="Biểu đồ phản ánh theo thời gian">
      <svg viewBox="0 0 720 210" role="img" aria-labelledby="chartTitle"><title id="chartTitle">Tổng phản ánh trong bảy ngày</title>
        <defs><linearGradient id="lineArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a8ff2" stop-opacity=".28"/><stop offset="1" stop-color="#5a8ff2" stop-opacity="0"/></linearGradient></defs>
        ${[35,75,115,155].map(y=>`<line class="ac-chart-grid" x1="44" y1="${y}" x2="700" y2="${y}"/>`).join('')}
        <path class="ac-chart-area" d="M55 145 L155 118 L255 140 L355 86 L455 112 L555 80 L675 96 L675 170 L55 170Z"/>
        <path class="ac-chart-line" d="M55 145 L155 118 L255 140 L355 86 L455 112 L555 80 L675 96"/>
        ${[[55,145],[155,118],[255,140],[355,86],[455,112],[555,80],[675,96]].map((p,i)=>`<circle class="ac-chart-point" cx="${p[0]}" cy="${p[1]}" r="4"/><text class="ac-chart-label" x="${p[0]}" y="${p[1]-10}" text-anchor="middle">${['1.234','1.543','1.298','1.876','1.652','1.942','1.863'][i]}</text><text class="ac-chart-label" x="${p[0]}" y="190" text-anchor="middle">${14+i}/08</text>`).join('')}
      </svg></div>`;
  }

  function pagination(total = '12,482') {
    return `<div class="ac-table-footer"><span>Hiển thị 1–8 / ${total} kết quả</span><div class="ac-pagination"><button class="ac-page-btn" type="button">‹</button><button class="ac-page-btn is-active" type="button">1</button><button class="ac-page-btn" type="button">2</button><button class="ac-page-btn" type="button">3</button><button class="ac-page-btn" type="button">›</button></div></div>`;
  }

  function renderDashboard() {
    return `<section class="ac-page">
      ${pageHead('Dashboard','Tổng quan vận hành hệ thống phản ánh hiện trường.',`<button class="ac-btn">${icon('calendar','ac-icon-sm')}20/08/2026 - 20/08/2026</button>`)}
      <div class="ac-grid ac-grid-kpi">${kpi('Tổng số phản ánh','12,482','12.5%','blue','report')}${kpi('Mới tiếp nhận','243','8.3%','amber','clock')}${kpi('Đang xử lý','628','5.7%','green','refresh')}${kpi('Quá hạn','37','27.6%','red','clock',true)}${kpi('Đã hoàn thành','11,574','14.3%','purple','check')}</div>
      <div class="ac-grid ac-grid-main"><article class="ac-card"><h3 class="ac-card-title">Biểu đồ phản ánh theo thời gian <button class="ac-btn ac-btn-sm">7 ngày qua⌄</button></h3>${lineChart()}</article><article class="ac-card"><h3 class="ac-card-title">Phân bổ theo danh mục</h3><div class="ac-donut-row"><div class="ac-donut"></div><div class="ac-legend">${[['#2f6fed','Hạ tầng đô thị','35.2%'],['#1db26b','Môi trường','27.1%'],['#ffb000','Giao thông','18.4%'],['#7c3aed','Trật tự đô thị','11.3%'],['#ef4444','Khác','8.0%']].map(x=>`<div class="ac-legend-row"><i class="ac-swatch" style="background:${x[0]}"></i><span>${x[1]}</span><b>${x[2]}</b></div>`).join('')}</div></div></article></div>
      <div class="ac-grid ac-grid-3"><article class="ac-card"><h3 class="ac-card-title">Top đơn vị xử lý nhiều nhất</h3><div class="ac-bars">${[['UBND Quận 1',96,'1,203'],['UBND Quận Bình Thạnh',78,'923'],['Sở Giao thông Vận tải',68,'812'],['UBND TP. Thủ Đức',61,'735'],['Sở Xây dựng',55,'664']].map(x=>`<div class="ac-bar-row"><span>${x[0]}</span><i class="ac-bar-track"><span style="width:${x[1]}%"></span></i><b>${x[2]}</b></div>`).join('')}</div></article><article class="ac-card"><h3 class="ac-card-title">Phản ánh quá hạn theo đơn vị <a class="ac-link" href="${appUrl('reports')}">Xem tất cả</a></h3><table class="ac-permission"><tr><th>#</th><th>Đơn vị</th><th>Số quá hạn</th></tr>${[['1','UBND Quận Bình Thạnh','12'],['2','UBND Quận 1','9'],['3','Sở Giao thông Vận tải','6'],['4','UBND TP. Thủ Đức','5']].map(x=>`<tr><td>${x[0]}</td><td>${x[1]}</td><td>${badge(x[2])}</td></tr>`).join('')}</table></article><article class="ac-card"><h3 class="ac-card-title">Hoạt động hệ thống</h3><div class="ac-stack">${[['admin','Thêm mới danh mục “Chiếu sáng đô thị”','10:24'],['system','AI model đã phân loại 152 phản ánh','10:15'],['nguyenvana','Đơn vị tiếp nhận phản ánh #10234','10:02'],['system','Chuyển 18 phản ánh đến Sở GTVT','09:48']].map(x=>`<div class="ac-cluster"><span class="ac-avatar" style="width:28px;height:28px;font-size:10px">${x[0][0].toUpperCase()}</span><span style="flex:1"><b>${x[0]}</b><br><small style="color:var(--ac-muted)">${x[1]}</small></span><small>${x[2]}</small></div>`).join('')}</div></article></div>
      <div class="ac-alert"><span class="ac-alert-icon">!</span><span><b>Cảnh báo</b><br><small>Hiện có 37 phản ánh đang quá hạn xử lý. Vui lòng kiểm tra và xử lý kịp thời.</small></span><a class="ac-btn ac-btn-danger" href="${appUrl('reports')}">Xem danh sách quá hạn →</a></div>
    </section>`;
  }

  function reportRows() {
    return reports.map((r,i)=>`<tr class="${i===0?'is-selected':''}" data-report-row="${r[0]}"><td><input type="checkbox" aria-label="Chọn ${r[0]}" ${i===0?'checked':''}></td><td><a class="ac-link" href="#">${r[0]}</a></td><td><b>${r[1]}</b></td><td>${badge(r[2])}</td><td>${r[3]}</td><td>${badge(r[4])}</td><td>${r[5]}</td><td>${badge(r[6])}</td><td class="${r[7].startsWith('-')?'ac-cross':'ac-check'}">${r[7]}</td><td><button class="ac-icon-btn" aria-label="Mở thao tác">⋮</button></td></tr>`).join('');
  }

  function renderReports() {
    return `<section class="ac-page">
      ${pageHead('Giám sát toàn tuyến','Tra cứu, giám sát trạng thái và điều phối xử lý phản ánh.')}
      <div class="ac-toolbar"><input id="reportSearch" class="ac-control ac-search" placeholder="Nhập mã, tiêu đề, địa điểm..."><select class="ac-control"><option>Trạng thái: Tất cả</option></select><select class="ac-control"><option>Danh mục: Tất cả</option></select><select class="ac-control"><option>Quận/Huyện: Tất cả</option></select><select class="ac-control"><option>Mức ưu tiên: Tất cả</option></select><div class="ac-toolbar-end"><button class="ac-btn" data-toast="Đã đặt lại bộ lọc">${icon('refresh','ac-icon-sm')}Đặt lại</button><button class="ac-btn ac-btn-primary" data-toast="Đã mở biểu mẫu tạo phản ánh">${icon('plus','ac-icon-sm')}Tạo phản ánh</button></div></div>
      <div class="ac-grid ac-grid-aside"><div class="ac-table-wrap"><div class="ac-card-title" style="padding:13px 14px;margin:0">Tổng cộng <span style="color:var(--ac-blue-600)">12,482</span> phản ánh <button class="ac-btn ac-btn-sm" data-toast="Đã xuất Excel">${icon('download','ac-icon-sm')}Xuất Excel</button></div><table class="ac-table" id="reportsTable"><thead><tr><th></th><th>Mã</th><th>Tiêu đề</th><th>Danh mục</th><th>Khu vực</th><th>AI confidence</th><th>Đơn vị phụ trách</th><th>Trạng thái</th><th>SLA</th><th></th></tr></thead><tbody>${reportRows()}</tbody></table>${pagination()}</div>
      <aside class="ac-detail-panel"><div class="ac-detail-head"><b>PAH-2026-001234</b><button class="ac-icon-btn" aria-label="Đóng chi tiết">×</button></div><div class="ac-detail-body ac-stack"><div class="ac-field"><label>Hình ảnh hiện trường</label><div style="height:130px;border-radius:8px;background:linear-gradient(145deg,#abb7c5,#e0e5ea 46%,#8f9dab);display:grid;place-items:center;color:#fff">Ảnh hiện trường · 1/3</div></div><div><b>Mô tả ngắn</b><p style="font-size:11px;color:var(--ac-muted)">Ổ gà, mặt đường hư hỏng trên đường Nguyễn Trãi, đoạn gần số nhà 233, gây khó khăn cho người tham gia giao thông.</p></div><div><b>Tóm tắt xử lý</b></div><div class="ac-timeline"><div class="ac-timeline-item">20/08/2026 10:24<br>Phản ánh được gửi bởi người dân</div><div class="ac-timeline-item">10:28 · AI phân loại Hạ tầng đô thị (92%)</div><div class="ac-timeline-item">10:30 · Chuyển UBND Quận Thanh Xuân</div><div class="ac-timeline-item">10:31 · Đơn vị tiếp nhận</div></div><button class="ac-btn ac-btn-primary" data-toast="Đã mở chi tiết phản ánh">${icon('eye','ac-icon-sm')}Xem chi tiết</button><div class="ac-grid ac-grid-2"><button class="ac-btn" data-toast="Đã mở chuyển đơn vị">Chuyển đơn vị</button><button class="ac-btn" data-toast="Đã mở đổi trạng thái">Đổi trạng thái</button></div></div></aside></div>
    </section>`;
  }

  function renderCategories() {
    const cats = [['Hạ tầng đô thị','Các vấn đề về hạ tầng...','Sở Xây dựng','4,217'],['Môi trường','Các vấn đề về môi trường...','Sở TN&MT','3,251'],['Giao thông','Các vấn đề về giao thông...','Sở GTVT','2,312'],['Trật tự đô thị','Lấn chiếm, quảng cáo...','UBND Quận','1,448'],['Khác','Các vấn đề khác','UBND Quận','346']];
    return `<section class="ac-page">${pageHead('Danh mục phản ánh','Quản lý taxonomy, từ khóa AI, SLA và đơn vị xử lý mặc định.',`<button class="ac-btn ac-btn-primary" data-toast="Đã mở biểu mẫu thêm danh mục">${icon('plus','ac-icon-sm')}Thêm danh mục</button>`)}<div class="ac-toolbar"><button class="ac-btn">${icon('plus','ac-icon-sm')}Thêm danh mục con</button><input class="ac-control ac-search" placeholder="Tìm kiếm danh mục..."></div><div class="ac-grid" style="grid-template-columns:230px minmax(0,1fr) 330px"><aside class="ac-card ac-tree"><h3 class="ac-card-title">Danh mục phản ánh</h3>${['Hạ tầng đô thị','Chiếu sáng đô thị','Cây xanh - Công viên','Vỉa hè - Lòng đường','Môi trường','Vệ sinh môi trường','Thu gom rác thải','Giao thông','Trật tự đô thị','Khác'].map((x,i)=>`<div class="ac-tree-item ${i===0?'is-active':''} ${[1,2,3,5,6].includes(i)?'ac-tree-child':''}">${icon('category','ac-icon-sm')}<span style="flex:1">${x}</span><small>${i%4+1}</small></div>`).join('')}</aside><div class="ac-table-wrap"><table class="ac-table"><thead><tr><th>Tên danh mục</th><th>Mô tả</th><th>Từ khóa AI</th><th>Đơn vị mặc định</th><th>SLA</th><th>Trạng thái</th><th>Số phản ánh</th></tr></thead><tbody>${cats.map((x,i)=>`<tr class="${i===0?'is-selected':''}"><td><b>${x[0]}</b></td><td>${x[1]}</td><td>${x[0].toLowerCase()}</td><td>${x[2]}</td><td>${i===4?'72':'48'} giờ</td><td>${badge('Hoạt động')}</td><td>${x[3]}</td></tr>`).join('')}</tbody></table>${pagination('5')}</div><aside class="ac-card ac-stack"><h3 class="ac-card-title">Chỉnh sửa danh mục</h3><div class="ac-field"><label>Tên danh mục *</label><input class="ac-control" value="Hạ tầng đô thị"></div><div class="ac-field"><label>Mã *</label><input class="ac-control" value="HA_TANG_DO_THI"></div><div class="ac-field"><label>Mô tả</label><textarea class="ac-control" rows="4">Các vấn đề liên quan đến hạ tầng đô thị như chiếu sáng, cây xanh, vỉa hè, công viên...</textarea></div><div class="ac-field"><label>Từ khóa gợi ý cho AI *</label><input class="ac-control" value="hạ tầng, chiếu sáng, cây xanh, vỉa hè"></div><div class="ac-field"><label>SLA mặc định *</label><select class="ac-control"><option>48 giờ</option></select></div><div class="ac-field"><label>Đơn vị xử lý mặc định *</label><select class="ac-control"><option>Sở Xây dựng</option></select></div><div class="ac-cluster"><button class="ac-switch" aria-pressed="true" aria-label="Trạng thái hoạt động"></button><span>Hoạt động</span></div><button class="ac-btn ac-btn-primary" data-toast="Đã lưu thay đổi danh mục">Lưu thay đổi</button></aside></div></section>`;
  }

  function renderOrganizations() {
    const orgs = [['UBND Quận 1','UBND Quận/Huyện','Quận 1, TP. Hồ Chí Minh','Nguyễn Văn Minh','95.2%'],['Sở Giao thông Vận tải','Sở ngành','Toàn TP. Hồ Chí Minh','Trần Quốc Bảo','91.1%'],['Sở Xây dựng','Sở ngành','Toàn TP. Hồ Chí Minh','Lê Hoàng Nam','90.3%'],['Phòng TN&MT Quận 1','Phòng ban','Quận 1, TP. Hồ Chí Minh','Phạm Thị Lan','93.8%'],['Phòng Quản lý đô thị Quận 1','Phòng ban','Quận 1, TP. Hồ Chí Minh','Đặng Hoài Phong','88.7%']];
    return `<section class="ac-page">${pageHead('Cơ quan / Đơn vị','Quản lý đơn vị xử lý, phạm vi địa bàn và SLA phân bổ.')}
    <div class="ac-grid ac-grid-3">${kpi('Tổng số đơn vị','28','7.7%','blue','building')}${kpi('Đơn vị đang hoạt động','24','9.1%','green','building')}${kpi('SLA trung bình toàn hệ thống','92.4%','3.6%','purple','clock')}</div>
    <div class="ac-toolbar"><input class="ac-control ac-search" placeholder="Tìm kiếm đơn vị, người phụ trách, email..."><select class="ac-control"><option>Loại đơn vị: Tất cả</option></select><select class="ac-control"><option>Khu vực: Tất cả</option></select><div class="ac-toolbar-end"><button class="ac-btn">${icon('download','ac-icon-sm')}Xuất dữ liệu</button><button class="ac-btn ac-btn-primary" data-toast="Đã mở biểu mẫu thêm đơn vị">${icon('plus','ac-icon-sm')}Thêm đơn vị</button></div></div>
    <div class="ac-table-wrap"><table class="ac-table"><thead><tr><th>Tên đơn vị</th><th>Loại</th><th>Khu vực phụ trách</th><th>Danh mục phụ trách</th><th>Người phụ trách</th><th>Điện thoại</th><th>SLA</th><th>Trạng thái</th></tr></thead><tbody>${orgs.map((x,i)=>`<tr class="${i===0?'is-selected':''}"><td><a class="ac-link" href="#">${x[0]}</a></td><td>${x[1]}</td><td>${x[2]}</td><td>Hạ tầng đô thị, Môi trường</td><td>${x[3]}</td><td>090${i+1} 234 567</td><td><span>${x[4]}</span> <span class="ac-progress"><span style="width:${x[4]}"></span></span></td><td>${badge('Hoạt động')}</td></tr>`).join('')}</tbody></table>${pagination('28')}</div>
    <div class="ac-grid" style="grid-template-columns:280px minmax(0,1fr)"><article class="ac-card"><h3 class="ac-card-title">Thông tin đơn vị ${badge('Hoạt động')}</h3><div class="ac-cluster">${icon('building','ac-icon-xl')}<div><b>UBND Quận 1</b><br><small>UBND Quận/Huyện</small></div></div><p style="color:var(--ac-muted);font-size:11px">Ủy ban nhân dân Quận 1, chịu trách nhiệm quản lý và xử lý phản ánh trên địa bàn.</p><div class="ac-stack" style="font-size:11px"><span>Người phụ trách <b style="float:right">Nguyễn Văn Minh</b></span><span>Email <b style="float:right">minh.nv@quan1.gov.vn</b></span><span>SLA được phân bổ <b style="float:right">95.0%</b></span></div></article><article class="ac-card"><div class="ac-tabs" role="tablist" aria-label="Chi tiết đơn vị"><button class="ac-tab" role="tab" aria-selected="true">Tổng quan</button><button class="ac-tab" role="tab" aria-selected="false">Địa bàn phụ trách</button><button class="ac-tab" role="tab" aria-selected="false">Danh mục chịu trách nhiệm</button><button class="ac-tab" role="tab" aria-selected="false">Lịch sử hoạt động</button></div><div class="ac-grid ac-grid-4" style="padding-top:13px"><div class="ac-card"><b>Địa bàn phụ trách</b><p>Quận 1, TP. Hồ Chí Minh</p><div style="height:110px;background:#e6f0fd;border-radius:8px;display:grid;place-items:center;color:var(--ac-blue-600)">Bản đồ địa bàn</div></div><div class="ac-card"><b>Danh mục chịu trách nhiệm</b><div class="ac-stack" style="margin-top:10px">${['Hạ tầng đô thị · 432','Môi trường · 398','Trật tự đô thị · 276','Giao thông · 152'].map(x=>`<span>${x}</span>`).join('')}</div></div><div class="ac-card"><b>Liên hệ</b><p>45–47 Lê Duẩn, P. Bến Nghé, Quận 1</p><p>028 3821 1111</p></div><div class="ac-card"><b>Cán bộ phụ trách</b><p>Nguyễn Văn Minh<br><small>Chủ tịch UBND Quận 1</small></p><button class="ac-btn ac-btn-sm">Xem tất cả 18 cán bộ</button></div></div></article></div></section>`;
  }

  function renderRouting() {
    const rules=['Ổ gà → Sở GTVT','Vỉa hè bị lấn chiếm → UBND Quận','Rác thải không thu gom → Công ty môi trường','Cây xanh, gãy đổ → Công ty cây xanh','AI confidence thấp → Chuyển thủ công','Quy tắc dự phòng (Fallback)'];
    return `<section class="ac-page">${pageHead('Quy tắc định tuyến','Thiết lập quy tắc tự động định tuyến phản ánh đến đúng đơn vị xử lý.',`<button class="ac-btn ac-btn-primary" data-toast="Đã tạo quy tắc mới">${icon('plus','ac-icon-sm')}Thêm quy tắc</button>`)}<div class="ac-grid" style="grid-template-columns:380px minmax(0,1fr)"><aside class="ac-card"><h3 class="ac-card-title">Danh sách quy tắc</h3><input class="ac-control" style="width:100%;margin-bottom:10px" placeholder="Tìm kiếm quy tắc..."><div class="ac-rule-list">${rules.map((x,i)=>`<div class="ac-rule ${i===0?'is-active':''}"><span class="ac-rule-no">${i===5?'∞':String(i+1).padStart(2,'0')}</span><span><b>${x}</b><br><small style="color:var(--ac-muted)">${i===5?'Mặc định cho trường hợp không khớp':'Danh mục và điều kiện định tuyến'} · ${badge('Đang hoạt động')}</small></span><b>${i===5?100:(i+1)*10}</b></div>`).join('')}</div></aside><div class="ac-stack"><article class="ac-card"><h3 class="ac-card-title">Trình chỉnh sửa quy tắc <span>${badge('Đang hoạt động')}</span></h3><div class="ac-grid ac-grid-2"><div class="ac-field"><label>Tên quy tắc *</label><input class="ac-control" value="Ổ gà → Sở GTVT"></div><div class="ac-field"><label>Ưu tiên *</label><input class="ac-control" value="10"></div></div><div class="ac-condition-label">IF <small style="color:var(--ac-muted)">(Điều kiện)</small></div><div class="ac-builder-row"><span>⠿</span><select class="ac-control"><option>Danh mục</option></select><select class="ac-control"><option>=</option></select><select class="ac-control"><option>Ổ gà</option></select><button class="ac-icon-btn">×</button></div><div style="text-align:center;color:var(--ac-muted);padding:5px">AND ↓</div><div class="ac-builder-row"><span>⠿</span><select class="ac-control"><option>Quận / Huyện</option></select><select class="ac-control"><option>=</option></select><select class="ac-control"><option>Quận 1</option></select><button class="ac-icon-btn">×</button></div><button class="ac-btn ac-btn-sm" style="margin-top:9px">${icon('plus','ac-icon-sm')}Thêm điều kiện</button><div class="ac-condition-label">THEN <small style="color:var(--ac-muted)">(Hành động)</small></div><div class="ac-builder-row"><span>⠿</span><select class="ac-control"><option>Đơn vị xử lý</option></select><span>=</span><select class="ac-control"><option>Sở Giao thông vận tải</option></select><button class="ac-icon-btn">×</button></div><div class="ac-cluster" style="justify-content:flex-end;margin-top:14px"><button class="ac-btn">Lưu nháp</button><button class="ac-btn ac-btn-primary" data-toast="Đã lưu và kích hoạt quy tắc">Lưu & Kích hoạt</button></div></article><article class="ac-card"><h3 class="ac-card-title">Kiểm tra định tuyến</h3><div class="ac-grid ac-grid-2"><div class="ac-field"><label>Nội dung phản ánh</label><textarea class="ac-control" rows="5">Đường Nguyễn Trãi (quận 1) có nhiều ổ gà, xe máy đi qua rất nguy hiểm.</textarea></div><div class="ac-card" style="background:#effbf5!important;border-color:#b9e7ce!important"><b>Kết quả định tuyến (dự kiến)</b><h3>Sở Giao thông vận tải (Sở GTVT)</h3><p class="ac-check">Độ tin cậy 100%</p><span class="ac-progress" style="width:100%"><span style="width:100%"></span></span></div></div></article></div></div></section>`;
  }

  function renderUsers() {
    return `<section class="ac-page"><div class="ac-tabs" role="tablist" aria-label="Người dùng và phân quyền"><button class="ac-tab" role="tab" aria-selected="true">Người dùng</button><button class="ac-tab" role="tab" aria-selected="false">Vai trò</button><button class="ac-tab" role="tab" aria-selected="false">Ma trận quyền</button></div><div class="ac-toolbar"><input id="userSearch" class="ac-control ac-search" placeholder="Tìm kiếm theo họ tên, email, đơn vị..."><select class="ac-control"><option>Vai trò: Tất cả</option></select><select class="ac-control"><option>Đơn vị: Tất cả</option></select><select class="ac-control"><option>Trạng thái: Tất cả</option></select><div class="ac-toolbar-end"><button class="ac-btn" data-toast="Đã gửi lời mời">Gửi lời mời</button><button class="ac-btn">Nhập từ Excel</button><button class="ac-btn ac-btn-primary" data-toast="Đã mở biểu mẫu người dùng">${icon('plus','ac-icon-sm')}Thêm người dùng</button></div></div><div class="ac-grid ac-grid-aside"><div class="ac-table-wrap"><table class="ac-table" id="usersTable"><thead><tr><th>Họ tên</th><th>Email</th><th>Vai trò</th><th>Đơn vị</th><th>Trạng thái</th><th>Lần đăng nhập cuối</th><th>Thao tác</th></tr></thead><tbody>${users.map((x,i)=>`<tr><td><div class="ac-cluster"><span class="ac-avatar" style="width:28px;height:28px;background:${['#2f7ced','#19a66a','#7c3aed','#f4a100'][i%4]}">${x[0]}</span><b>${x[1]}</b></div></td><td>${x[2]}</td><td>${badge(x[3])}</td><td>${x[4]}</td><td>${badge(x[5])}</td><td>${x[6]}</td><td><button class="ac-icon-btn" aria-label="Xem ${x[1]}">${icon('eye','ac-icon-sm')}</button></td></tr>`).join('')}</tbody></table>${pagination('48 người dùng')}</div><aside class="ac-stack"><article class="ac-card"><h3 class="ac-card-title">Chi tiết vai trò</h3><div class="ac-cluster">${icon('shield','ac-icon-xl')}${badge('Agency Admin')}</div><p><b>Mô tả</b></p><p style="font-size:11px;color:var(--ac-muted)">Quản trị cấp cơ quan/đơn vị, quản lý người dùng và cấu hình trong phạm vi đơn vị.</p><div class="ac-grid ac-grid-2" style="font-size:11px"><span>Số người dùng<br><b>2</b></span><span>Ngày tạo<br><b>01/08/2026 09:00</b></span></div><div class="ac-grid ac-grid-2" style="margin-top:12px"><button class="ac-btn ac-btn-sm">${icon('edit','ac-icon-sm')}Chỉnh sửa vai trò</button><button class="ac-btn ac-btn-sm">Sao chép vai trò</button></div></article><article class="ac-card"><h3 class="ac-card-title">Ma trận quyền: <span style="color:var(--ac-blue-600)">Agency Admin</span></h3><table class="ac-permission"><tr><th>Module</th><th>Xem</th><th>Tạo</th><th>Sửa</th><th>Xóa</th></tr>${['Dashboard','Quản lý phản ánh','Danh mục phản ánh','Cơ quan / Đơn vị','Quy tắc định tuyến','Người dùng','Vai trò & Phân quyền','AI Monitoring','SLA & Escalation'].map((x,i)=>`<tr><td>${x}</td><td class="ac-check">✓</td><td class="${i<7?'ac-check':''}">${i<7?'✓':'–'}</td><td class="${i<7?'ac-check':''}">${i<7?'✓':'–'}</td><td class="${i<2?'ac-check':'ac-cross'}">${i<2?'✓':i<7?'×':'–'}</td></tr>`).join('')}</table></article></aside></div></section>`;
  }

  function renderAI() {
    return `<section class="ac-page">${pageHead('AI Monitoring','Giám sát chất lượng phân loại, định tuyến và dữ liệu huấn luyện.',`<button class="ac-btn">${icon('calendar','ac-icon-sm')}20/08/2026 - 20/08/2026</button>`)}<div class="ac-grid ac-grid-kpi">${kpi('Accuracy','92.4%','4.2%','blue','target')}${kpi('F1-score (macro)','0.912','0.036','green','star')}${kpi('Routing accuracy','93.7%','3.1%','purple','route')}${kpi('Tổng dự đoán','12,482','12.5%','amber','chart')}${kpi('Số lần admin sửa','708','8.6%','red','edit',true)}</div><div class="ac-grid ac-grid-main"><article class="ac-card"><h3 class="ac-card-title">Hiệu suất AI theo thời gian <button class="ac-btn ac-btn-sm">7 ngày qua⌄</button></h3>${lineChart()}</article><article class="ac-card"><h3 class="ac-card-title">Ma trận nhầm lẫn (Text model)</h3><table class="ac-permission"><tr><th>Thực tế \ Dự đoán</th><th>Hạ tầng</th><th>Môi trường</th><th>Giao thông</th><th>Khác</th></tr>${[['Hạ tầng','1,254','56','34','12'],['Môi trường','43','1,103','29','11'],['Giao thông','28','21','1,412','14'],['Khác','11','8','9','421']].map((x)=>`<tr>${x.map((v,i)=>`<td ${i===1?'style="background:#e8f8ef"':''}>${v}</td>`).join('')}</tr>`).join('')}</table></article></div><div class="ac-grid ac-grid-aside"><div class="ac-table-wrap"><div class="ac-card-title" style="padding:13px;margin:0">Dự đoán AI gần đây <button class="ac-btn ac-btn-sm">Xuất dữ liệu</button></div><table class="ac-table"><thead><tr><th>Mã phản ánh</th><th>Dự đoán text</th><th>Dự đoán image</th><th>Kết quả fusion</th><th>Confidence</th><th>Đơn vị đề xuất</th><th>Admin chỉnh sửa</th></tr></thead><tbody>${reports.slice(0,7).map((r,i)=>`<tr><td>${r[0]}</td><td>${badge(r[2])}</td><td>${badge(i%3?r[2]:'Giao thông')}</td><td>${badge(r[2])}</td><td>${r[4]} <span class="ac-progress"><span style="width:${r[4]}"></span></span></td><td>${r[5]}</td><td>${i%3===1?'<span class="ac-check">✓</span>':'—'}</td></tr>`).join('')}</tbody></table>${pagination()}</div><aside class="ac-stack"><article class="ac-card"><h3 class="ac-card-title">Phản hồi huấn luyện</h3><div class="ac-stack"><span>Tổng số phản hồi <b style="float:right">708</b></span><span>Đã dùng để huấn luyện <b style="float:right">512</b></span><span>Đang chờ rà soát <b style="float:right">120</b></span><span>Mới trong 7 ngày <b style="float:right">76</b></span></div></article><article class="ac-card"><h3 class="ac-card-title">Ứng viên huấn luyện</h3><div class="ac-kpi-value" style="color:var(--ac-blue-600)">196</div><small>phản ánh đủ điều kiện</small><button class="ac-btn ac-btn-sm" style="float:right">Xem chi tiết</button></article><article class="ac-card"><h3 class="ac-card-title">Lần huấn luyện gần nhất</h3><p style="font-size:11px">20/08/2026 02:15<br>2,348 phản ánh<br>Accuracy: 91.8% · F1: 0.903</p><button class="ac-btn" style="width:100%">Xem lịch sử huấn luyện</button></article></aside></div></section>`;
  }

  function renderSLA() {
    const cats=[['Hạ tầng đô thị','Cao','15 phút','24 giờ','2 giờ'],['Môi trường','Cao','15 phút','48 giờ','4 giờ'],['Giao thông','Trung bình','30 phút','72 giờ','6 giờ'],['Trật tự đô thị','Trung bình','30 phút','48 giờ','4 giờ'],['Khác','Thấp','60 phút','120 giờ','12 giờ']];
    return `<section class="ac-page"><div class="ac-tabs" role="tablist" aria-label="SLA và Escalation"><button class="ac-tab" role="tab" aria-selected="true">SLA</button><button class="ac-tab" role="tab" aria-selected="false">Escalation</button><button class="ac-tab" role="tab" aria-selected="false">Thông báo</button></div><div class="ac-grid ac-grid-2"><article class="ac-card"><h3 class="ac-card-title">Quy tắc SLA theo danh mục & mức ưu tiên <button class="ac-btn ac-btn-sm">${icon('plus','ac-icon-sm')}Thêm quy tắc</button></h3><table class="ac-table"><thead><tr><th>Danh mục</th><th>Mức ưu tiên</th><th>Tiếp nhận</th><th>Xử lý</th><th>Cảnh báo</th><th>Trạng thái</th></tr></thead><tbody>${cats.map(x=>`<tr><td><b>${x[0]}</b></td><td>${badge(x[1])}</td><td>${x[2]}</td><td>${x[3]}</td><td>${x[4]}</td><td><button class="ac-switch" aria-pressed="true" aria-label="Bật quy tắc"></button></td></tr>`).join('')}</tbody></table></article><article class="ac-card"><h3 class="ac-card-title">Luồng Escalation khi quá hạn</h3><p class="ac-card-subtitle">Áp dụng cho tất cả danh mục</p><div class="ac-escalation">${[['1','Cán bộ','Khi sắp quá hạn','#2f6fed'],['2','Nhắc việc','+0 giờ','#f3aa00'],['3','Escalate','+24 giờ','#7c3aed'],['4','Cao nhất','+72 giờ','#ef4444']].map(x=>`<div class="ac-escalation-step" data-step="${x[0]}" style="--step-color:${x[3]}"><b>${x[1]}</b><p>${x[2]}</p><small>Người phụ trách</small></div>`).join('')}</div></article></div><div class="ac-grid ac-grid-3"><article class="ac-card"><h3 class="ac-card-title">Danh sách phản ánh quá hạn</h3><table class="ac-permission"><tr><th>Mã</th><th>Danh mục</th><th>Quá hạn</th></tr>${reports.slice(0,5).map((r,i)=>`<tr><td><a class="ac-link">${r[0].slice(-6)}</a></td><td>${r[2]}</td><td class="ac-cross">+ ${i+1} giờ</td></tr>`).join('')}</table></article><article class="ac-card"><h3 class="ac-card-title">Cài đặt nhắc việc (Reminder)</h3><div class="ac-stack">${[['Nhắc trước hạn','2 giờ'],['Nhắc quá hạn lần 1','0 giờ'],['Nhắc quá hạn lần 2','24 giờ'],['Nhắc quá hạn lần 3','72 giờ']].map(x=>`<div class="ac-cluster">${icon('bell','ac-icon-sm')}<span style="flex:1"><b>${x[0]}</b><br><small>${x[1]}</small></span><button class="ac-switch" aria-pressed="true"></button></div>`).join('')}</div></article><article class="ac-card"><h3 class="ac-card-title">Mẫu thông báo</h3><div class="ac-tabs"><button class="ac-tab" aria-selected="true">Email</button><button class="ac-tab">SMS</button><button class="ac-tab">Push</button></div><div class="ac-stack" style="padding-top:10px">${['Tiếp nhận phản ánh','Sắp quá hạn','Đã hoàn thành'].map(x=>`<div class="ac-card ac-cluster">${icon('bell')}<span style="flex:1"><b>${x}</b><br><small>Gửi tự động theo trạng thái</small></span><button class="ac-switch" aria-pressed="true"></button></div>`).join('')}</div></article></div></section>`;
  }

  function renderAnalytics() {
    return `<section class="ac-page">${pageHead('Báo cáo & Thống kê','Phân tích xu hướng, hiệu quả đơn vị và chất lượng phục vụ.',`<div class="ac-cluster"><button class="ac-btn">${icon('calendar','ac-icon-sm')}20/08/2026 - 20/08/2026</button><button class="ac-btn" data-toast="Đã xuất PDF">Xuất PDF</button><button class="ac-btn" data-toast="Đã xuất Excel">Xuất Excel</button></div>`)}<div class="ac-grid ac-grid-4">${kpi('Tổng phản ánh','12,482','12.5%','blue','file')}${kpi('Tỷ lệ đúng hạn','92.7%','6.8%','green','check')}${kpi('Thời gian xử lý trung bình','2.6 ngày','0.4 ngày','amber','clock')}${kpi('Mức độ hài lòng','4.6 / 5','0.3 điểm','purple','star')}</div><div class="ac-grid ac-grid-3"><article class="ac-card"><h3 class="ac-card-title">Xu hướng phản ánh theo thời gian</h3>${lineChart()}</article><article class="ac-card"><h3 class="ac-card-title">Phản ánh theo quận/huyện (Top 10)</h3><div class="ac-bars">${[['Quận 1',95,'1,203'],['Bình Thạnh',86,'1,087'],['Thủ Đức',79,'1,024'],['Gò Vấp',68,'936'],['Tân Bình',61,'842'],['Tân Phú',52,'734'],['Phú Nhuận',43,'598']].map(x=>`<div class="ac-bar-row"><span>${x[0]}</span><i class="ac-bar-track"><span style="width:${x[1]}%"></span></i><b>${x[2]}</b></div>`).join('')}</div></article><article class="ac-card"><h3 class="ac-card-title">Phản ánh theo danh mục</h3><div class="ac-donut-row"><div class="ac-donut"></div><div class="ac-legend">${[['#2f6fed','Hạ tầng đô thị','35.2%'],['#1db26b','Môi trường','27.1%'],['#ffb000','Giao thông','18.4%'],['#7c3aed','Trật tự đô thị','11.3%']].map(x=>`<div class="ac-legend-row"><i class="ac-swatch" style="background:${x[0]}"></i><span>${x[1]}</span><b>${x[2]}</b></div>`).join('')}</div></div></article></div><div class="ac-grid ac-grid-3"><article class="ac-card"><h3 class="ac-card-title">Xếp hạng đơn vị xử lý</h3><table class="ac-permission"><tr><th>#</th><th>Đơn vị</th><th>Đúng hạn</th></tr>${['UBND Quận 1','UBND Quận Bình Thạnh','Sở GTVT','UBND TP. Thủ Đức','Sở Xây dựng'].map((x,i)=>`<tr><td>${i+1}</td><td>${x}</td><td class="ac-check">${96-i*1.8}%</td></tr>`).join('')}</table></article><article class="ac-card"><h3 class="ac-card-title">Phân bổ phản ánh theo khu vực</h3><div style="height:205px;background:linear-gradient(135deg,#edf5ff,#c9defb);border-radius:8px;display:grid;place-items:center;color:var(--ac-blue-600)">${icon('building','ac-icon-xl')}<br>Bản đồ dữ liệu khu vực</div></article><article class="ac-card"><h3 class="ac-card-title">Tỷ lệ đúng hạn theo danh mục</h3><div class="ac-bars">${[['Hạ tầng đô thị',94,'94.1%'],['Môi trường',92,'91.8%'],['Giao thông',90,'90.2%'],['Trật tự đô thị',89,'89.3%'],['Khác',88,'88.1%']].map(x=>`<div class="ac-bar-row"><span>${x[0]}</span><i class="ac-bar-track"><span style="width:${x[1]}%;background:var(--ac-green)"></span></i><b>${x[2]}</b></div>`).join('')}</div></article></div></section>`;
  }

  function renderSettings() {
    const logs=[['10:24:31','admin','Quản lý người dùng','Tạo mới','Người dùng: nguyen.vana','10.0.2.15'],['10:18:05','system','Phản ánh','Cập nhật trạng thái','Phản ánh #10234','10.0.2.1'],['10:15:42','admin','Cấu hình hệ thống','Cập nhật cấu hình','Email Server','10.0.2.15'],['10:12:17','le.minh','Phân quyền','Gán vai trò','Agency Admin','10.0.3.27'],['10:10:03','system','AI Processing','Phân tích AI','Phản ánh #10233','10.0.2.1']];
    return `<section class="ac-page"><div class="ac-tabs" role="tablist" aria-label="Nhật ký và cấu hình"><button class="ac-tab" role="tab" aria-selected="true">Nhật ký</button><button class="ac-tab" role="tab" aria-selected="false">Cấu hình chung</button><button class="ac-tab" role="tab" aria-selected="false">Tích hợp</button><button class="ac-tab" role="tab" aria-selected="false">Ngưỡng AI</button></div><div class="ac-grid ac-grid-aside"><div class="ac-table-wrap"><div class="ac-toolbar"><button class="ac-btn ac-btn-sm">${icon('calendar','ac-icon-sm')}20/08/2026</button><select class="ac-control"><option>Tất cả tác nhân</option></select><select class="ac-control"><option>Tất cả module</option></select><input class="ac-control ac-search" placeholder="Tìm kiếm đối tượng, IP..."></div><table class="ac-table"><thead><tr><th>Thời gian</th><th>Tác nhân</th><th>Module</th><th>Hành động</th><th>Đối tượng</th><th>Địa chỉ IP</th></tr></thead><tbody>${logs.map(x=>`<tr>${x.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table>${pagination('1,248 bản ghi')}</div><div class="ac-grid ac-grid-2"><article class="ac-card ac-stack"><h3 class="ac-card-title">Thông tin hệ thống</h3><div class="ac-field"><label>Tên hệ thống *</label><input class="ac-control" value="Phản ánh hiện trường"></div><div class="ac-field"><label>Múi giờ *</label><select class="ac-control"><option>(UTC+07:00) Bangkok, Hanoi, Jakarta</option></select></div><div class="ac-field"><label>Ngôn ngữ mặc định *</label><select class="ac-control"><option>Tiếng Việt</option></select></div></article><article class="ac-card ac-stack"><h3 class="ac-card-title">Logo & Thương hiệu</h3><div class="ac-brand-mark">${icon('home')}</div><button class="ac-btn ac-btn-sm">Thay đổi</button><div class="ac-field"><label>Màu chủ đạo</label><input class="ac-control" value="#2563EB"></div></article></div></div><div class="ac-grid ac-grid-4"><article class="ac-card ac-stack"><h3 class="ac-card-title">Lưu trữ tệp</h3><div class="ac-field"><label>Loại lưu trữ</label><select class="ac-control"><option>Lưu trữ cục bộ (Local)</option></select></div><input class="ac-control" value="/data/pahientruong/uploads"><span class="ac-progress" style="width:100%"><span style="width:24%"></span></span></article><article class="ac-card ac-stack"><h3 class="ac-card-title">Máy chủ email</h3><input class="ac-control" value="smtp.pahientruong.vn"><input class="ac-control" value="no-reply@pahientruong.vn"><span class="ac-check">● Kết nối thành công</span></article><article class="ac-card ac-stack"><h3 class="ac-card-title">Dịch vụ thông báo (Push)</h3><select class="ac-control"><option>Firebase Cloud Messaging</option></select><input class="ac-control" type="password" value="secret-api-key"><span class="ac-check">● Kết nối thành công</span></article><article class="ac-card ac-stack"><h3 class="ac-card-title">Tích hợp API</h3><input class="ac-control" value="https://api.pahientruong.vn/v1"><input class="ac-control" type="password" value="secret-api-key"><span class="ac-check">● Kết nối thành công</span></article></div><div class="ac-grid ac-grid-3"><article class="ac-card ac-stack"><h3 class="ac-card-title">Ngưỡng tin cậy AI</h3><div class="ac-field"><label>Ngưỡng tối thiểu (%)</label><input class="ac-control" type="number" value="70"></div><input type="range" value="70"></article><article class="ac-card"><h3 class="ac-card-title">Chế độ bảo trì <button class="ac-switch" aria-pressed="false"></button></h3><p style="font-size:11px;color:var(--ac-muted)">Khi bật, người dùng sẽ không thể tạo phản ánh mới.</p><textarea class="ac-control" style="width:100%" rows="3" placeholder="Thông báo bảo trì"></textarea></article><article class="ac-card ac-stack"><h3 class="ac-card-title">Sao lưu hệ thống</h3><div class="ac-grid ac-grid-2"><select class="ac-control"><option>Hàng ngày</option></select><input class="ac-control" value="02:00"></div><p style="font-size:11px">Sao lưu gần nhất: 20/08/2026 02:00:15<br><span class="ac-check">✓ Thành công</span></p><button class="ac-btn" data-toast="Đã bắt đầu sao lưu hệ thống">Sao lưu ngay</button></article></div></section>`;
  }

  function renderNotifications() {
    return `<section class="ac-page">${pageHead('Thông báo','Quản lý kênh gửi, mẫu và lịch sử thông báo.',`<button class="ac-btn ac-btn-primary" data-toast="Đã mở biểu mẫu thông báo">${icon('plus','ac-icon-sm')}Tạo thông báo</button>`)}<div class="ac-grid ac-grid-3">${kpi('Đã gửi hôm nay','1,248','8.2%','blue','bell')}${kpi('Tỷ lệ gửi thành công','98.7%','1.3%','green','check')}${kpi('Đang chờ gửi','36','2.1%','amber','clock')}</div><div class="ac-grid ac-grid-3">${['Email','SMS','Push notification'].map((x,i)=>`<article class="ac-card"><h3 class="ac-card-title">${x}<button class="ac-switch" aria-pressed="true"></button></h3><p class="ac-card-subtitle">Kênh thông báo ${x.toLowerCase()} đang hoạt động.</p><div class="ac-stack"><span>Tiếp nhận phản ánh ${badge('Hoạt động')}</span><span>Sắp quá hạn ${badge('Hoạt động')}</span><span>Hoàn thành ${badge('Hoạt động')}</span></div></article>`).join('')}</div></section>`;
  }

  function renderKeHoachVon() {
    const projects = [
      ['PAH-2026-001229', 'Đề xuất cải tạo rãnh thoát nước đường Lê Trọng Tấn', 'Quận Thanh Xuân', 'Sở Xây dựng', '2.5 Tỷ', 'Chờ tiếp nhận'],
      ['PAH-2026-001211', 'Lắp đặt đèn tín hiệu giao thông ngã tư X', 'Quận Cầu Giấy', 'Sở GTVT', '1.2 Tỷ', 'Hoàn thành'],
      ['PAH-2026-001190', 'Ngầm hóa cáp viễn thông ngõ 12', 'Quận Đống Đa', 'Sở TTTT', '5 Tỷ', 'Đang xử lý']
    ];
    return `<section class="ac-page">
      ${pageHead('Lập kế hoạch đầu tư công (Kế hoạch vốn)','Tổng hợp các phản ánh hiện trường đòi hỏi nguồn vốn lớn, không thể xử lý ngay bằng ngân sách thường xuyên.', `<button class="ac-btn ac-btn-primary" data-toast="Đã tạo dự án mới">${icon('plus','ac-icon-sm')}Tạo Dự Án / Kế Hoạch Mới</button>`)}
      
      <div class="ac-grid ac-grid-3">
        ${kpi('Hồ sơ chờ lập dự án', '42', '12%','blue', 'target')}
        ${kpi('Dự án đang xin vốn', '12', '4%','amber', 'chart')}
        ${kpi('Dự án đã triển khai', '5', '1.2%','green', 'check')}
      </div>
      
      <div class="ac-table-wrap" style="margin-top:20px">
        <div class="ac-toolbar">
          <input class="ac-control ac-search" placeholder="Tìm kiếm theo mã, nội dung...">
          <select class="ac-control"><option>Tất cả trạng thái</option><option>Chờ lập dự án</option><option>Đang lập dự án</option><option>Đã duyệt</option></select>
          <div class="ac-toolbar-end"><button class="ac-btn">${icon('download','ac-icon-sm')}Xuất Báo cáo</button></div>
        </div>
        <table class="ac-table">
          <thead>
            <tr>
              <th>Mã PAHT gốc</th>
              <th>Tên Dự án / Kế hoạch đề xuất</th>
              <th>Địa bàn</th>
              <th>Cơ quan chủ trì</th>
              <th>Dự toán sơ bộ</th>
              <th>Trạng thái Kế hoạch</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            ${projects.map((p,i)=>`<tr>
              <td><a class="ac-link">${p[0]}</a></td>
              <td><b>${p[1]}</b></td>
              <td>${p[2]}</td>
              <td>${p[3]}</td>
              <td>${p[4]}</td>
              <td>${badge(p[5])}</td>
              <td><button class="ac-icon-btn">${icon('eye','ac-icon-sm')}</button></td>
            </tr>`).join('')}
          </tbody>
        </table>
        ${pagination('42 hồ sơ')}
      </div>
    </section>`;
  }

  const renderers = { dashboard: renderDashboard, 'ke-hoach-von': renderKeHoachVon, reports: renderReports, categories: renderCategories, organizations: renderOrganizations, routing: renderRouting, users: renderUsers, ai: renderAI, sla: renderSLA, notifications: renderNotifications, analytics: renderAnalytics, settings: renderSettings };

  function renderSidebar() {
    $('#adminSidebar').innerHTML = `<div class="ac-brand"><span class="ac-brand-mark">${icon('home','ac-icon-lg')}</span><div class="ac-brand-copy"><strong>PHẢN ÁNH HIỆN TRƯỜNG</strong><span>Quản trị hệ thống</span></div></div><nav class="ac-nav">${nav.map(item => item.length === 1 ? `<div class="ac-nav-group">${item[0]}</div>` : `<a class="ac-nav-link" href="${appUrl(item[0])}" ${currentView===item[0]?'aria-current="page"':''}>${item[0]==='ai'?'<span class="ac-ai">AI</span>':icon(item[1])}<span>${pages[item[0]]}</span></a>`).join('')}</nav><div class="ac-collapse">‹ <span>Thu gọn</span></div>`;
  }

  function renderTopbar() {
    $('#adminTopbar').innerHTML = `<button id="acMenu" class="ac-menu-btn" type="button" aria-label="Mở menu" aria-expanded="false">${icon('menu')}</button><h1>${pages[currentView] || pages.dashboard}</h1><div class="ac-top-actions"><button class="ac-icon-btn ac-notification" aria-label="12 thông báo">${icon('bell')}<b>12</b></button><button class="ac-icon-btn" aria-label="Trợ giúp">${icon('help')}</button><button class="ac-profile" type="button"><span class="ac-avatar">${(session.name || 'A').charAt(0).toUpperCase()}</span><span class="ac-profile-copy"><strong>${session.name || 'admin'}</strong><span>${session.role || 'Super Admin'}</span></span><span>⌄</span></button></div>`;
  }

  function toast(message) {
    const el = $('#adminToast'); el.textContent = message; el.classList.add('is-show'); clearTimeout(toast.timer); toast.timer = setTimeout(() => el.classList.remove('is-show'), 2200);
  }

  function setupInteractions() {
    const menu = $('#acMenu'), backdrop = $('#adminBackdrop');
    const closeNav = () => { document.body.classList.remove('is-nav-open'); menu.setAttribute('aria-expanded','false'); backdrop.hidden = true; };
    menu.addEventListener('click', () => { const open = document.body.classList.toggle('is-nav-open'); menu.setAttribute('aria-expanded',String(open)); backdrop.hidden = !open; });
    backdrop.addEventListener('click', closeNav);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeNav(); });
    $$('[data-toast]').forEach(el => el.addEventListener('click', () => toast(el.dataset.toast)));
    $$('.ac-icon-btn:not([aria-label])').forEach(el => el.setAttribute('aria-label','Thao tác'));
    $$('.ac-switch:not([aria-label])').forEach(el => el.setAttribute('aria-label','Bật hoặc tắt tùy chọn'));
    $$('.ac-switch').forEach(el => el.addEventListener('click', () => el.setAttribute('aria-pressed',String(el.getAttribute('aria-pressed') !== 'true'))));
    $$('.ac-tabs').forEach(tablist => { const tabs = $$('[role="tab"],.ac-tab', tablist); tabs.forEach(tab => tab.addEventListener('click', () => { tabs.forEach(x=>x.setAttribute('aria-selected','false')); tab.setAttribute('aria-selected','true'); toast(`Đã chuyển sang tab ${tab.textContent.trim()}`); })); });
    const bindFilter = (inputId, tableId) => { const input=$(`#${inputId}`), table=$(`#${tableId}`); if(!input||!table)return; input.addEventListener('input',()=>{$$('tbody tr',table).forEach(row=>row.hidden=!row.textContent.toLocaleLowerCase('vi').includes(input.value.toLocaleLowerCase('vi')))}); };
    bindFilter('reportSearch','reportsTable'); bindFilter('userSearch','usersTable');
    $$('[data-report-row]').forEach(row => row.addEventListener('click', e => { if(e.target.closest('button,input,a'))return; $$('[data-report-row]').forEach(x=>x.classList.remove('is-selected')); row.classList.add('is-selected'); toast(`Đã chọn ${row.dataset.reportRow}`); }));
  }

  function boot() {
    document.body.classList.add(`ac-view-${currentView}`);
    renderSidebar(); renderTopbar();
    $('#admin-content').innerHTML = (renderers[currentView] || renderDashboard)();
    setupInteractions();
    document.title = `${pages[currentView] || pages.dashboard} — Quản trị hệ thống`;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
