const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const scope = JSON.parse(fs.readFileSync(path.join(root, 'scripts/prototype-full-scope.json'), 'utf8'));
const pageDesigns = JSON.parse(fs.readFileSync(path.join(root, 'scripts/prototype-page-designs.json'), 'utf8')).pages;

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function slug(item) {
  return `${item.module}/${item.feature}`;
}

function prefixFor(target) {
  return Array(target.split('/').length - 1).fill('..').join('/');
}

function moduleLabel(moduleKey) {
  if (moduleKey === 'citizen-portal') return 'Người dân';
  if (moduleKey === 'officer-portal') return 'Cán bộ xử lý';
  return 'Quản trị hệ thống';
}

function designFor(item) {
  const design = pageDesigns[slug(item)];
  if (!design) throw new Error(`Missing page design for ${slug(item)}`);
  return {
    fields: [],
    filters: [],
    columns: [],
    cards: [],
    steps: [],
    actions: [],
    ...design,
    moduleLabel: moduleLabel(item.module),
    slug: slug(item)
  };
}

function html(item) {
  const prefix = prefixFor(item.target);
  const design = designFor(item);
  return `<!doctype html>
<html lang="vi">
<head>
  <!--
  DECISION RECORD
  - Source spec: ${item.spec || 'scripts/prototype-page-designs.json'}
  - Model source: ${item.model || 'Không có model cũ; dùng nghiệp vụ module mới'}
  - UI layout: ${design.layout}
  - Field gaps: không bịa field thiếu; các field mock lấy từ PAGE_DESIGN.
  - External dependency: none.
  -->
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${design.title}</title>
  <link rel="stylesheet" href="${prefix}/shared/style.css">
  <link rel="stylesheet" href="${prefix}/shared/prototype-layout.css">
</head>
<body>
  <div class="app-shell">
    <aside class="sidebar" id="sidebar"></aside>
    <main class="content" data-page-layout="${design.layout}">
      <div id="modernHero"></div>
      ${layoutMarkup(design)}
    </main>
  </div>
  <script>window.ACTIVE_MODULE='${item.module}';window.ACTIVE_ITEM_KEY='${item.feature}';</script>
  <script src="${prefix}/shared/menu-config.js"></script>
  <script src="${prefix}/shared/menu.js"></script>
  <script src="${prefix}/shared/report-domain.js"></script>
  <script src="${prefix}/shared/prototype-widgets.js"></script>
  <script src="mock-data.js"></script>
  <script src="script.js"></script>
  <script>renderSidebar();</script>
</body>
</html>
`;
}

function layoutMarkup(design) {
  if (design.layout.startsWith('auth') || design.layout === 'officer-login') {
    return authMarkup();
  }
  if (design.layout === 'citizen-landing') return landingMarkup();
  if (design.layout === 'citizen-wizard') return wizardMarkup();
  if (design.layout === 'citizen-location') return locationMarkup();
  if (design.layout === 'citizen-transparency') return transparencyMarkup();
  if (design.layout === 'citizen-receipt') return receiptMarkup();
  if (design.layout === 'citizen-list') return listMarkup();
  if (design.layout === 'citizen-lookup') return lookupMarkup();
  if (design.layout === 'citizen-detail') return detailMarkup();
  if (design.layout === 'profile-form') return profileMarkup();
  if (design.layout.startsWith('officer-')) return officerMarkup(design.layout);
  if (design.layout === 'admin-console') return adminConsoleMarkup();
  if (design.layout === 'admin-permissions') return permissionsMarkup();
  if (design.layout.startsWith('admin-')) return adminMarkup(design.layout);
  return genericMarkup();
}

function authMarkup() {
  return `
      <section class="modern-split">
        <div class="modern-panel">
          <h3>Thông tin đăng nhập / xác thực</h3>
          <div id="formHost" class="modern-form-grid"></div>
          <div id="actionBar" class="modern-action-row"></div>
        </div>
        <div>
          <div id="featureCards" class="modern-card-grid"></div>
          <div id="modernStepper"></div>
        </div>
      </section>
      <div id="emptyState" class="modern-empty"></div>`;
}

function landingMarkup() {
  return `
      <div id="featureCards" class="modern-card-grid"></div>
      <div id="modernStepper"></div>
      <section class="ops-grid">
        <div class="cluster-card"><h3>Thống kê công khai</h3><div id="kpiHost"></div></div>
        <div class="cluster-card"><h3>Phản ánh gần đây</h3><div id="tableHost"></div></div>
      </section>
      <div id="emptyState" class="modern-empty"></div>`;
}

function wizardMarkup() {
  return `
      <div id="modernStepper"></div>
      <section class="modern-layout-grid">
        <div class="modern-panel"><h3>Thông tin phản ánh</h3><div id="formHost" class="modern-form-grid"></div><div id="actionBar" class="modern-action-row"></div></div>
        <div class="modern-panel"><h3>Kiểm tra trước khi gửi</h3><div id="caseHeader"></div><div id="featureCards" class="modern-list"></div></div>
      </section>
      <div id="emptyState" class="modern-empty"></div>`;
}

function locationMarkup() {
  return `
      <section class="modern-layout-grid">
        <div class="modern-panel"><h3>Địa chỉ phản ánh</h3><div id="formHost" class="modern-form-grid"></div><div id="actionBar" class="modern-action-row"></div></div>
        <div class="modern-panel"><h3>Bản đồ mock</h3><div class="modern-map" id="mapHost">Bản đồ vị trí phản ánh</div></div>
      </section>
      <div id="featureCards" class="modern-card-grid"></div>
      <div id="emptyState" class="modern-empty"></div>`;
}

function transparencyMarkup() {
  return `
      <div id="featureCards" class="modern-card-grid"></div>
      <section class="ops-grid">
        <div class="cluster-card"><h3>Tín hiệu AI</h3><div id="metricBars"></div></div>
        <div class="cluster-card"><h3>Kết quả phân tích</h3><div id="tableHost"></div></div>
      </section>
      <div id="emptyState" class="modern-empty"></div>`;
}

function receiptMarkup() {
  return `
      <section class="modern-layout-grid">
        <div class="modern-panel"><h3>Mã phản ánh</h3><div class="modern-receipt-code" id="receiptCode"></div><div id="actionBar" class="modern-action-row"></div></div>
        <div class="modern-panel"><h3>Tiến trình tiếp theo</h3><div id="modernStepper"></div></div>
      </section>
      <div id="featureCards" class="modern-card-grid"></div>
      <div id="emptyState" class="modern-empty"></div>`;
}

function listMarkup() {
  return `
      <section class="modern-panel"><h3>Bộ lọc phản ánh</h3><div id="filterHost" class="modern-form-grid"></div><div id="actionBar" class="modern-action-row"></div></section>
      <section class="modern-layout-grid">
        <div class="modern-panel"><h3>Danh sách phản ánh</h3><div id="tableHost"></div></div>
        <div class="modern-panel"><h3>Chi tiết nhanh</h3><div id="caseHeader"></div><div id="timelineHost"></div></div>
      </section>
      <div id="emptyState" class="modern-empty"></div>`;
}

function lookupMarkup() {
  return `
      <section class="modern-layout-grid">
        <div class="modern-panel"><h3>Tra cứu</h3><div id="formHost" class="modern-form-grid"></div><div id="actionBar" class="modern-action-row"></div></div>
        <div class="modern-panel"><h3>Kết quả công khai</h3><div id="tableHost"></div></div>
      </section>
      <div id="emptyState" class="modern-empty"></div>`;
}

function detailMarkup() {
  return `
      <div id="caseHeader"></div>
      <div id="modernStepper"></div>
      <section class="ops-grid">
        <div class="cluster-card"><h3>Thông tin hồ sơ</h3><div id="detailGrid"></div></div>
        <div class="cluster-card"><h3>Timeline xử lý</h3><div id="timelineHost"></div></div>
      </section>
      <div id="featureCards" class="modern-card-grid"></div>
      <div id="emptyState" class="modern-empty"></div>`;
}

function profileMarkup() {
  return `
      <section class="modern-layout-grid">
        <div class="modern-panel"><h3>Thông tin cá nhân</h3><div id="formHost" class="modern-form-grid"></div><div id="actionBar" class="modern-action-row"></div></div>
        <div class="modern-panel"><h3>Riêng tư và audit</h3><div id="featureCards" class="modern-list"></div><div id="detailGrid"></div></div>
      </section>
      <div id="emptyState" class="modern-empty"></div>`;
}

function officerMarkup(layout) {
  if (layout === 'officer-taskboard') {
    return `
      <section class="modern-panel"><h3>Bộ lọc công việc</h3><div id="filterHost" class="modern-form-grid"></div><div id="actionBar" class="modern-action-row"></div></section>
      <section class="workbench-shell">
        <div class="modern-board" id="boardHost"></div>
        <div class="workbench-detail"><h3>Chi tiết xử lý</h3><div id="caseHeader"></div><div id="timelineHost"></div></div>
      </section>
      <div id="emptyState" class="modern-empty"></div>`;
  }
  return `
      <section class="modern-panel"><h3>Bộ lọc / nhập liệu nghiệp vụ</h3><div id="filterHost" class="modern-form-grid"></div><div id="formHost" class="modern-form-grid"></div><div id="actionBar" class="modern-action-row"></div></section>
      <section class="workbench-shell">
        <div class="modern-panel"><h3>Queue hồ sơ</h3><div id="tableHost"></div></div>
        <div class="workbench-detail"><h3>Detail drawer</h3><div id="caseHeader"></div><div id="featureCards" class="modern-list"></div><div id="timelineHost"></div></div>
      </section>
      <div id="emptyState" class="modern-empty"></div>`;
}

function adminConsoleMarkup() {
  return `
      <section class="modern-command"><h3>Command center</h3><div id="featureCards" class="modern-card-grid"></div><div id="actionBar" class="modern-action-row"></div></section>
      <section class="ops-grid">
        <div class="cluster-card"><h3>KPI vận hành</h3><div id="kpiHost"></div></div>
        <div class="cluster-card"><h3>Audit gần đây</h3><div id="timelineHost"></div></div>
      </section>
      <div id="emptyState" class="modern-empty"></div>`;
}

function permissionsMarkup() {
  return `
      <section class="modern-panel"><h3>Chọn vai trò</h3><div id="formHost" class="modern-form-grid"></div><div id="actionBar" class="modern-action-row"></div></section>
      <section class="modern-command"><h3>Ma trận quyền</h3><div id="permissionHost" class="modern-permission-grid"></div></section>
      <div id="emptyState" class="modern-empty"></div>`;
}

function adminMarkup(layout) {
  const title = layout === 'admin-routing' ? 'Rule builder' : layout === 'admin-workflow' ? 'Workflow editor' : 'Không gian quản trị';
  return `
      <section class="modern-command"><h3>${title}</h3><div id="filterHost" class="modern-form-grid"></div><div id="formHost" class="modern-form-grid"></div><div id="actionBar" class="modern-action-row"></div></section>
      <section class="ops-grid">
        <div class="cluster-card"><h3>Dữ liệu nghiệp vụ</h3><div id="tableHost"></div></div>
        <div class="cluster-card"><h3>Giám sát / preview</h3><div id="metricBars"></div><div id="featureCards" class="modern-list"></div><div id="detailGrid"></div></div>
      </section>
      <div id="emptyState" class="modern-empty"></div>`;
}

function genericMarkup() {
  return `
      <div id="featureCards" class="modern-card-grid"></div>
      <section class="modern-panel"><div id="formHost" class="modern-form-grid"></div><div id="actionBar" class="modern-action-row"></div></section>
      <div id="tableHost"></div>
      <div id="emptyState" class="modern-empty"></div>`;
}

function mockData(item) {
  const design = designFor(item);
  return `window.PAGE_CONFIG=${JSON.stringify({ module: item.module, feature: item.feature, title: design.title }, null, 2)};
window.PAGE_DESIGN=${JSON.stringify(design, null, 2)};
window.PAGE_ROWS=[
  { code:'PA-2026-0001', name:'Đèn chiếu sáng hư hỏng', status:'Mới tiếp nhận', sla:'22 giờ', owner:'Đội hạ tầng', trend:'+8%' },
  { code:'PA-2026-0002', name:'Nắp cống mất an toàn', status:'Đang xử lý', sla:'6 giờ', owner:'Phường trung tâm', trend:'-3%' },
  { code:'PA-2026-0003', name:'Rác thải tồn đọng', status:'Hoàn tất', sla:'Đúng hạn', owner:'Môi trường đô thị', trend:'+2%' }
];`;
}

function script() {
  return `(function(){
  var design = window.PAGE_DESIGN || {};
  var rows = window.PAGE_ROWS || [];
  var domain = window.REPORT_DOMAIN || {};
  function esc(value){return String(value == null ? '' : value).replace(/[&<>"']/g,function(ch){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch];});}
  function qs(id){return document.getElementById(id);}
  function renderHero(){
    var host=qs('modernHero'); if(!host) return;
    var actions=(design.actions||[]).slice(0,2).map(function(action){return '<button class="btn primary" data-action="'+esc(action)+'">'+esc(action)+'</button>';}).join('');
    host.innerHTML='<section class="modern-hero"><div><p>'+esc(design.moduleLabel||'Prototype')+'</p><h2>'+esc(design.title||'Prototype')+'</h2><p>'+esc(design.summary||'')+'</p></div><div class="modern-hero-actions">'+actions+'</div></section>';
  }
  function renderCards(){
    var host=qs('featureCards'); if(!host) return;
    var cards=design.cards && design.cards.length ? design.cards : [{title:'Nghiệp vụ chính',text:design.summary||'Prototype nghiệp vụ'}];
    host.innerHTML=cards.map(function(card){return '<article class="modern-card"><h3>'+esc(card.title)+'</h3><p>'+esc(card.text)+'</p></article>';}).join('');
  }
  function renderStepper(){
    var host=qs('modernStepper'); if(!host || !design.steps || !design.steps.length) return;
    host.innerHTML='<div class="modern-stepper">'+design.steps.map(function(step,index){return '<div class="modern-step '+(index===0?'is-active':'')+'"><strong>0'+(index+1)+'</strong><p>'+esc(step)+'</p></div>';}).join('')+'</div>';
  }
  function fieldHtml(label, index){
    var wide = /mô tả|ghi chú|kết quả|địa chỉ|điều kiện|fallback/i.test(label) ? ' is-wide' : '';
    var tag = /mô tả|ghi chú|kết quả|điều kiện|fallback/i.test(label) ? 'textarea' : 'input';
    var input = tag === 'textarea' ? '<textarea data-required="true" placeholder="'+esc(label)+'"></textarea>' : '<input data-required="true" placeholder="'+esc(label)+'">';
    return '<div class="modern-field'+wide+'"><label>'+esc(label)+'</label>'+input+'</div>';
  }
  function renderForm(id, fields){
    var host=qs(id); if(!host || !fields || !fields.length) return;
    host.innerHTML=fields.map(fieldHtml).join('');
  }
  function renderActions(){
    var host=qs('actionBar'); if(!host) return;
    host.innerHTML=(design.actions||['Lưu']).map(function(action,index){return '<button class="btn '+(index===0?'primary':'')+'" data-action="'+esc(action)+'">'+esc(action)+'</button>';}).join('');
  }
  function renderTable(){
    var host=qs('tableHost'); if(!host) return;
    var cols=design.columns && design.columns.length ? design.columns : ['Mã','Tên','Trạng thái','SLA'];
    var body=rows.map(function(row){return '<tr>'+cols.map(function(col,index){var values=[row.code,row.name,row.status,row.sla,row.owner,row.trend];return '<td>'+esc(values[index]||row.status||'—')+'</td>';}).join('')+'</tr>';}).join('');
    host.innerHTML='<div class="table-wrap"><table><thead><tr>'+cols.map(function(col){return '<th>'+esc(col)+'</th>';}).join('')+'</tr></thead><tbody>'+body+'</tbody></table></div>';
  }
  function renderCase(){
    var host=qs('caseHeader'); if(!host) return;
    var current=rows[0]||{};
    host.innerHTML='<div class="case-header"><div><p>Hồ sơ đang chọn</p><h2>'+esc(current.code||'PA-2026-0001')+'</h2><p>'+esc(current.name||design.summary||'')+'</p></div><div class="case-status"><strong>'+esc(current.status||'Đang xử lý')+'</strong><span>SLA: '+esc(current.sla||'22 giờ')+'</span></div></div>';
  }
  function renderTimeline(){
    var host=qs('timelineHost'); if(!host) return;
    var timeline=(domain.timeline||[{time:'08:00',title:'Tiếp nhận',note:'Ghi nhận hồ sơ'},{time:'09:30',title:'Phân loại',note:'Gán đơn vị xử lý'}]);
    host.innerHTML='<ol class="case-timeline">'+timeline.map(function(item){return '<li><strong>'+esc(item.time)+'</strong><span>'+esc(item.title||item.note)+'<br>'+esc(item.note||'')+'</span></li>';}).join('')+'</ol>';
  }
  function renderKpis(){
    var host=qs('kpiHost'); if(!host) return;
    host.innerHTML='<div class="modern-badge-row"><span class="modern-badge">39 chức năng</span><span class="modern-badge">SLA đúng hạn 92%</span><span class="modern-badge">AI confidence 87%</span></div>';
  }
  function renderBars(){
    var host=qs('metricBars'); if(!host) return;
    host.innerHTML='<div class="metric-bars"><div class="metric-row"><span>SLA</span><div class="metric-track"><i style="width:92%"></i></div><strong>92%</strong></div><div class="metric-row"><span>AI</span><div class="metric-track"><i style="width:87%"></i></div><strong>87%</strong></div><div class="metric-row"><span>Backlog</span><div class="metric-track"><i style="width:34%"></i></div><strong>34%</strong></div></div>';
  }
  function renderBoard(){
    var host=qs('boardHost'); if(!host) return;
    host.innerHTML=['Chờ xử lý','Đang xử lý','Hoàn tất'].map(function(column){return '<div class="modern-board-column"><h4>'+column+'</h4><div class="modern-list">'+rows.map(function(row){return '<div class="modern-list-item"><strong>'+esc(row.code)+'</strong><span>'+esc(row.name)+' · '+esc(row.sla)+'</span></div>';}).join('')+'</div></div>';}).join('');
  }
  function renderDetailGrid(){
    var host=qs('detailGrid'); if(!host) return;
    var items=['Trạng thái: '+(rows[0]&&rows[0].status||'Đang xử lý'),'Đơn vị: '+(rows[0]&&rows[0].owner||'Đơn vị xử lý'),'Audit: ghi nhận thao tác mock'];
    host.innerHTML='<div class="modern-list">'+items.map(function(item){return '<div class="modern-list-item"><strong>'+esc(item)+'</strong><span>Dữ liệu prototype không ghi DB.</span></div>';}).join('')+'</div>';
  }
  function renderPermissions(){
    var host=qs('permissionHost'); if(!host) return;
    host.innerHTML=['Citizen Portal','Officer Portal','System Admin','Audit','AI','SLA','Workflow','Notification'].map(function(item,index){return '<div class="modern-permission-cell"><strong>'+esc(item)+'</strong><br><label><input type="checkbox" '+(index<4?'checked':'')+'> Cho phép</label></div>';}).join('');
  }
  function renderReceipt(){
    var host=qs('receiptCode'); if(host) host.textContent='PA-2026-0001';
  }
  function renderEmpty(){
    var host=qs('emptyState'); if(host) host.textContent=design.emptyState||'Không có dữ liệu phù hợp.';
  }
  function bindActions(){
    document.addEventListener('click',function(event){
      var button=event.target.closest('[data-action]'); if(!button) return;
      var missing=Array.prototype.filter.call(document.querySelectorAll('[data-required="true"]'),function(input){return !input.value && /gửi|lưu|đăng|đổi|xác nhận|phân công|chuyển|preview/i.test(button.dataset.action||'');});
      if(missing.length){missing[0].focus(); alert('Prototype: cần nhập đủ thông tin bắt buộc trước khi '+button.dataset.action+'.'); return;}
      alert('Prototype: '+button.dataset.action+' thành công.');
    });
  }
  renderHero();
  renderCards();
  renderStepper();
  renderForm('formHost', design.fields);
  renderForm('filterHost', design.filters);
  renderActions();
  renderTable();
  renderCase();
  renderTimeline();
  renderKpis();
  renderBars();
  renderBoard();
  renderDetailGrid();
  renderPermissions();
  renderReceipt();
  renderEmpty();
  bindActions();
})();`;
}

function writeFeature(item) {
  const dir = path.join(root, item.target);
  ensureDir(dir);
  fs.writeFileSync(path.join(dir, 'index.html'), html(item), 'utf8');
  fs.writeFileSync(path.join(dir, 'mock-data.js'), mockData(item), 'utf8');
  fs.writeFileSync(path.join(dir, 'script.js'), script(), 'utf8');
}

const only = process.argv[2];
for (const item of scope.features) {
  if (only && slug(item) !== only && item.target !== only) continue;
  writeFeature(item);
}

console.log(`Generated ${only ? 1 : scope.features.length} page-specific prototypes`);
