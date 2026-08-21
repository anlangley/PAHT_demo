(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const normalize = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().trim();
  const storeKey = `admin-console:${new URLSearchParams(location.search).get('view') || 'dashboard'}`;
  const state = { tables: new Map(), opener: null };

  function announce(message) {
    const toast = $('#adminToast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-show');
    clearTimeout(announce.timer);
    announce.timer = setTimeout(() => toast.classList.remove('is-show'), 2400);
  }

  function persist() {
    const data = {};
    state.tables.forEach((model, id) => { data[id] = { pageSize: model.pageSize, sortIndex: model.sortIndex, direction: model.direction }; });
    localStorage.setItem(storeKey, JSON.stringify(data));
  }

  function restored() {
    try { return JSON.parse(localStorage.getItem(storeKey) || '{}'); } catch { return {}; }
  }

  function download(filename, content, type = 'text/csv;charset=utf-8') {
    const blob = new Blob(['\ufeff', content], { type });
    const url = URL.createObjectURL(blob);
    const link = Object.assign(document.createElement('a'), { href: url, download: filename });
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 0);
  }

  function exportTable(button) {
    const wrap = button.closest('.ac-table-wrap,.ac-card') || $('#admin-content');
    const table = $('table', wrap) || $('table', $('#admin-content'));
    if (!table) return announce('Không có dữ liệu để xuất');
    const csv = $$('tr', table).filter(row => !row.hidden).map(row => $$('th,td', row)
      .map(cell => `"${cell.innerText.replace(/"/g, '""').trim()}"`).join(',')).join('\r\n');
    download(`du-lieu-${new Date().toISOString().slice(0, 10)}.csv`, csv);
    announce('Đã xuất dữ liệu CSV tương thích Excel');
  }

  function field(label, name, value = '', type = 'text', required = true) {
    if (type === 'select') return `<label class="ac-dialog-field"><span>${label}${required ? ' *' : ''}</span><select class="ac-control" name="${name}" ${required ? 'required' : ''}><option>Hoạt động</option><option>Tạm khóa</option><option>Chờ xử lý</option><option>Hoàn thành</option></select></label>`;
    if (type === 'textarea') return `<label class="ac-dialog-field ac-dialog-wide"><span>${label}${required ? ' *' : ''}</span><textarea class="ac-control" name="${name}" rows="4" ${required ? 'required' : ''}>${value}</textarea></label>`;
    return `<label class="ac-dialog-field"><span>${label}${required ? ' *' : ''}</span><input class="ac-control" name="${name}" type="${type}" value="${value}" ${required ? 'required' : ''}></label>`;
  }

  function modalConfig(action) {
    const key = normalize(action);
    if (/khoang thoi gian/.test(key)) return { title: 'Chọn khoảng thời gian', fields: field('Từ ngày','from','2026-08-14','date') + field('Đến ngày','to','2026-08-20','date') };
    if (/nguoi dung|loi moi/.test(key)) return { title: /loi moi/.test(key) ? 'Gửi lời mời' : 'Thêm người dùng', fields: field('Họ và tên','name') + field('Email','email','', 'email') + field('Vai trò','role','Cán bộ xử lý') + field('Đơn vị','unit') };
    if (/don vi/.test(key)) return { title: key.includes('chuyen') ? 'Chuyển đơn vị xử lý' : 'Thêm cơ quan / đơn vị', fields: field('Tên đơn vị','name') + field('Loại đơn vị','type') + field('Người phụ trách','manager') + field('Email','email','', 'email') };
    if (/danh muc/.test(key)) return { title: key.includes('con') ? 'Thêm danh mục con' : 'Thêm danh mục', fields: field('Tên danh mục','name') + field('Mã danh mục','code') + field('SLA (giờ)','sla','48','number') + field('Mô tả','description','', 'textarea', false) };
    if (/quy tac/.test(key)) return { title: 'Thêm quy tắc định tuyến', fields: field('Tên quy tắc','name') + field('Độ ưu tiên','priority','10','number') + field('Điều kiện','condition') + field('Đơn vị xử lý','unit') };
    if (/phan anh/.test(key)) return { title: 'Tạo phản ánh', fields: field('Tiêu đề','title') + field('Danh mục','category') + field('Địa điểm','location') + field('Nội dung','description','', 'textarea') };
    if (/vai tro/.test(key)) return { title: 'Cấu hình vai trò', fields: field('Tên vai trò','name') + field('Mã vai trò','code') + field('Mô tả','description','', 'textarea', false) };
    if (/trang thai/.test(key)) return { title: 'Đổi trạng thái', fields: field('Trạng thái mới','status','', 'select') + field('Ghi chú','note','', 'textarea', false) };
    if (/mau|template/.test(key)) return { title: 'Chỉnh sửa mẫu thông báo', fields: field('Tên mẫu','name') + field('Tiêu đề','subject') + field('Nội dung','content','', 'textarea') };
    return { title: action || 'Cập nhật thông tin', fields: field('Tên / tiêu đề','name') + field('Mô tả / ghi chú','description','', 'textarea', false) };
  }

  function closeDialog() {
    const layer = $('.ac-dialog-layer');
    if (!layer) return;
    layer.remove();
    document.body.classList.remove('ac-dialog-open');
    state.opener?.focus();
  }

  function surfaceField(label, control, wide = false) { return `<label class="ac-dialog-field ${wide?'ac-dialog-wide':''}"><span>${label}</span>${control}</label>`; }
  function selectControl(name, options) { return `<select class="ac-control" name="${name}">${options.map(x=>`<option>${x}</option>`).join('')}</select>`; }
  function inputControl(name, placeholder='', type='text') { return `<input class="ac-control" name="${name}" type="${type}" placeholder="${placeholder}">`; }
  function surfaceBody(kind, context='') {
    const k=normalize(kind), view=new URLSearchParams(location.search).get('view')||'dashboard';
    if(k.includes('khoang thoi gian')) return `<div class="ac-date-presets"><label><input type="radio" name="period"> Hôm nay</label><label><input type="radio" name="period" checked> 7 ngày qua</label><label><input type="radio" name="period"> 30 ngày qua</label><label><input type="radio" name="period"> Tùy chọn</label></div><div class="ac-dialog-grid">${surfaceField('Từ ngày',inputControl('from','', 'date'))}${surfaceField('Đến ngày',inputControl('to','', 'date'))}</div>`;
    if(k.includes('tao phan anh')) return `<div class="ac-dialog-grid">${surfaceField('Tiêu đề *',inputControl('title','Nhập tiêu đề'),true)}${surfaceField('Mô tả *','<textarea class="ac-control" name="description" rows="4" placeholder="Nhập mô tả chi tiết"></textarea>',true)}${surfaceField('Danh mục *',selectControl('category',['Chọn danh mục','Hạ tầng đô thị','Môi trường','Giao thông']))}${surfaceField('Địa chỉ *',inputControl('address','Nhập địa chỉ cụ thể'))}${surfaceField('Tọa độ',inputControl('coordinate','10.7769, 106.7009'))}${surfaceField('Ảnh hiện trường','<div class="ac-upload">⇧<b>Kéo thả hoặc chọn ảnh</b><small>Tối đa 6 ảnh</small></div>',true)}</div>`;
    if(k.includes('them nguoi dung')) return `<div class="ac-dialog-grid">${surfaceField('Họ và tên *',inputControl('name','Nhập họ và tên'),true)}${surfaceField('Email *',inputControl('email','Nhập email','email'),true)}${surfaceField('Số điện thoại',inputControl('phone','Nhập số điện thoại'))}${surfaceField('Đơn vị *',selectControl('unit',['Chọn đơn vị','Sở Giao thông Vận tải','Sở Xây dựng']))}${surfaceField('Vai trò *',selectControl('role',['Chọn vai trò','Agency Admin','Cán bộ xử lý']))}${surfaceField('Trạng thái',selectControl('status',['Hoạt động','Tạm khóa']))}${surfaceField('Mật khẩu tạm *',inputControl('password','Tối thiểu 8 ký tự','password'),true)}</div>`;
    if(k.includes('gui loi moi')) return `<div class="ac-dialog-grid">${surfaceField('Email *',inputControl('email','Nhập email người nhận','email'),true)}${surfaceField('Vai trò *',selectControl('role',['Chọn vai trò','Agency Admin','Cán bộ xử lý']))}${surfaceField('Đơn vị *',selectControl('unit',['Chọn đơn vị','Sở GTVT','Sở Xây dựng']))}${surfaceField('Nội dung lời mời','<textarea class="ac-control" rows="5">Kính mời bạn tham gia hệ thống Quản trị hệ thống.</textarea>',true)}</div>`;
    if(k.includes('nhap tu excel')) return `<ol class="ac-steps"><li><b>Tải file mẫu</b><p><button class="ac-btn" type="button" data-download-template>↓ Tải file mẫu Excel</button></p></li><li><b>Tải file dữ liệu</b><div class="ac-upload">⇧<b>Kéo thả file vào đây hoặc chọn file</b><small>.xlsx, .xls, .csv · tối đa 10MB</small><input type="file" accept=".xlsx,.xls,.csv"></div></li><li><b>Ánh xạ cột dữ liệu</b><div class="ac-mapping">Họ tên → Họ và tên<br>Email → Email<br>Đơn vị → Đơn vị<br>Vai trò → Vai trò</div></li></ol>`;
    if(k.includes('thay doi logo')) return `<div class="ac-upload">⇧<b>Kéo và thả file vào đây</b><small>PNG, JPG · tối đa 2MB</small><input type="file" accept="image/png,image/jpeg"></div><h3>Xem trước</h3><div class="ac-logo-preview"><span class="ac-brand-mark">⌂</span><b>PHẢN ÁNH HIỆN TRƯỜNG</b></div>`;
    if(k.includes('danh sach qua han')) return `<div class="ac-table-wrap"><table class="ac-table"><thead><tr><th>Mã phản ánh</th><th>Tiêu đề</th><th>Đơn vị</th><th>Quá hạn</th></tr></thead><tbody><tr><td>PAH-2026-001234</td><td>Hạ tầng đô thị</td><td>UBND Quận 1</td><td class="ac-cross">1 ngày</td></tr><tr><td>PAH-2026-001198</td><td>Vỉa hè hư hỏng</td><td>UBND Bình Thạnh</td><td class="ac-cross">2 ngày</td></tr><tr><td>PAH-2026-001167</td><td>Rác thải chưa thu gom</td><td>Sở TN&MT</td><td class="ac-cross">3 ngày</td></tr></tbody></table></div><p><b>Tổng số: 37 phản ánh quá hạn</b></p>`;
    if(k.includes('xuat pdf')||k.includes('xuat excel')||k.includes('xuat du lieu')) return `<div class="ac-dialog-grid">${surfaceField('Khoảng thời gian',inputControl('range','20/08/2026 - 20/08/2026'))}${surfaceField('So sánh với',selectControl('compare',['Tuần trước','Tháng trước','Không so sánh']))}<fieldset class="ac-check-list ac-dialog-wide"><legend>Phạm vi và nội dung</legend>${['Chỉ số tổng quan','Biểu đồ xu hướng','Bảng xếp hạng đơn vị','Bản đồ phân bố','Kết quả & SLA','Chi tiết lỗi'].map(x=>`<label><input type="checkbox" checked> ${x}</label>`).join('')}</fieldset></div>`;
    if(k.includes('them don vi')) return `<div class="ac-dialog-grid">${surfaceField('Tên đơn vị *',inputControl('name','Nhập tên đơn vị'),true)}${surfaceField('Mã đơn vị *',inputControl('code','Nhập mã đơn vị'))}${surfaceField('Loại đơn vị *',selectControl('type',['Chọn loại đơn vị','Sở ngành','UBND Quận/Huyện','Phòng ban']))}${surfaceField('Khu vực phụ trách *',selectControl('area',['Toàn thành phố','Quận 1','Bình Thạnh']))}${surfaceField('Người phụ trách *',inputControl('manager','Nhập họ tên'))}${surfaceField('Email *',inputControl('email','email@donvi.gov.vn','email'))}${surfaceField('Điện thoại',inputControl('phone','0901 234 567'))}${surfaceField('SLA mặc định (%)',inputControl('sla','95','number'))}${surfaceField('Địa chỉ',inputControl('address','Nhập địa chỉ'),true)}</div>`;
    if(k.includes('them danh muc')) return `<div class="ac-dialog-grid">${surfaceField('Tên danh mục *',inputControl('name','Nhập tên danh mục'),true)}${surfaceField('Mã *',inputControl('code','NHAP_MA'))}${surfaceField('Mô tả','<textarea class="ac-control" rows="4"></textarea>',true)}${surfaceField('Từ khóa AI',inputControl('keywords','Nhập từ khóa'))}${surfaceField('SLA mặc định *',selectControl('sla',['24 giờ','48 giờ','72 giờ']))}${surfaceField('Đơn vị xử lý mặc định *',selectControl('unit',['Sở Xây dựng','Sở GTVT','UBND Quận']))}${surfaceField('Màu nhãn',inputControl('color','#2F6FED','color'))}</div>`;
    if(k.includes('them quy tac')||k.includes('chinh sua quy tac')) return `<div class="ac-stack">${surfaceField('Tên quy tắc *',inputControl('name','Nhập tên quy tắc'),true)}<h3>IF <small>(Điều kiện)</small></h3><div class="ac-builder-line">⋮⋮ ${selectControl('field',['Danh mục','Quận/Huyện','AI confidence'])}${selectControl('operator',['=','≠','chứa'])}${selectControl('value',['Ổ gà','Quận 1','< 70%'])}</div><button class="ac-btn" type="button" data-add-builder="condition">＋ Thêm điều kiện</button><h3>THEN <small>(Hành động)</small></h3><div class="ac-builder-line">⋮⋮ ${selectControl('action',['Đơn vị xử lý','Gán ưu tiên','Gán SLA'])}${selectControl('target',['Sở GTVT','Cao','24 giờ'])}</div><button class="ac-btn" type="button" data-add-builder="action">＋ Thêm hành động</button></div>`;
    if(k.includes('quy tac sla')) return `<div class="ac-dialog-grid">${surfaceField('Danh mục *',selectControl('category',['Chọn danh mục','Hạ tầng đô thị','Môi trường']))}${surfaceField('Mức ưu tiên *',selectControl('priority',['Cao','Trung bình','Thấp']))}${surfaceField('Thời gian tiếp nhận *',inputControl('accept','15 phút'))}${surfaceField('Thời gian xử lý *',inputControl('resolve','24 giờ'))}${surfaceField('Cảnh báo trước hạn *',inputControl('warning','2 giờ'))}</div>`;
    if(k.includes('mau thong bao')) return `<div class="ac-dialog-grid">${surfaceField('Tên mẫu',inputControl('name','Tiếp nhận phản ánh'))}${surfaceField('Kênh',selectControl('channel',['Email','SMS','Push']))}${surfaceField('Tiêu đề',inputControl('subject','Phản ánh đã được tiếp nhận'),true)}${surfaceField('Nội dung','<textarea class="ac-control ac-editor" rows="10">Xin chào {{ten_nguoi_gui}},\n\nPhản ánh của bạn với mã {{ma_phan_anh}} đã được tiếp nhận.</textarea>',true)}</div>`;
    if(k.includes('chi tiet')||k.includes('nhat ky')||k.includes('du doan')||k.includes('don vi')) return detailTemplate(view,context);
    return modalConfig(kind).fields;
  }

  function detailTemplate(view, context) {
    if(view==='ai') return `<div class="ac-detail-grid"><b>ID phản ánh</b><span>PA-20260820-001234</span><b>Thời gian</b><span>20/08/2026 10:24</span><b>Dự đoán Text</b><span class="ac-badge ac-badge-green">Giao thông · 0.94</span><b>Dự đoán Image</b><span>Giao thông · 0.93</span><b>Kết quả Fusion</b><span>Giao thông · 0.96</span><b>Đơn vị đề xuất</b><span>Sở Giao thông Vận tải</span></div><hr><h3>Admin override</h3>${selectControl('label',['Giữ nguyên nhãn','Hạ tầng đô thị','Môi trường'])}<textarea class="ac-control" placeholder="Nhập ghi chú"></textarea>`;
    if(view==='settings'||view==='dashboard') return `<div class="ac-detail-grid"><b>Thời gian</b><span>20/08/2026 10:24:31</span><b>Người thực hiện</b><span>admin (ID: 001)</span><b>Hành động</b><span>Tạo mới</span><b>Đối tượng</b><span>${context||'Danh mục phản ánh'}</span><b>Địa chỉ IP</b><span>10.0.2.15</span><b>Thiết bị</b><span>Windows 11 · Edge</span></div><hr><h3>Dữ liệu thay đổi</h3><div class="ac-mapping">Tên: — → Chiếu sáng đô thị<br>Trạng thái: — → Hoạt động</div>`;
    if(view==='organizations') return `<div class="ac-detail-grid"><b>Tên đơn vị</b><span>UBND Quận 1</span><b>Mã đơn vị</b><span>UBND-Q1</span><b>Khu vực</b><span>Quận 1, TP. Hồ Chí Minh</span><b>Người phụ trách</b><span>Nguyễn Văn Minh</span><b>Email</b><span>minh.nv@quan1.gov.vn</span><b>SLA</b><span>95.2%</span></div><hr><h3>Thống kê nhanh</h3><div class="ac-grid ac-grid-3"><div class="ac-mini-stat"><b>1,203</b><span>Tổng phản ánh</span></div><div class="ac-mini-stat"><b>96.2%</b><span>Đúng hạn</span></div><div class="ac-mini-stat"><b>46</b><span>Quá hạn</span></div></div>`;
    return `<div class="ac-detail-grid"><b>Mã phản ánh</b><span>PAH-2026-001234</span><b>Danh mục</b><span>Hạ tầng đô thị</span><b>Trạng thái</b><span class="ac-badge ac-badge-green">Đang xử lý</span><b>Đơn vị</b><span>UBND Quận Thanh Xuân</span><b>Địa chỉ</b><span>233 Nguyễn Trãi</span></div><div class="ac-upload ac-photo">Ảnh hiện trường · 3 tệp</div><h3>Lịch sử xử lý</h3><div class="ac-timeline"><div class="ac-timeline-item">10:24 · Đã tiếp nhận</div><div class="ac-timeline-item">10:28 · AI phân loại 92%</div><div class="ac-timeline-item">10:31 · Đơn vị đang xử lý</div></div>`;
  }

  function openSurface({title,kind=title,type='modal',context='',confirm=false,submit='Lưu'}) {
    closeDialog(); state.opener=document.activeElement;
    const layer=document.createElement('div'); layer.className=`ac-dialog-layer ac-surface-${type}`;
    layer.innerHTML=`<button class="ac-dialog-overlay" type="button" aria-label="Đóng"></button><section class="ac-dialog ${confirm?'ac-confirm':''}" role="dialog" aria-modal="true" aria-labelledby="acDialogTitle"><header><div><h2 id="acDialogTitle">${title}</h2><p>${confirm?'Vui lòng xác nhận trước khi tiếp tục.':'Thông tin và thao tác chi tiết'}</p></div><button class="ac-icon-btn" type="button" data-dialog-close aria-label="Đóng">×</button></header><form><div class="ac-surface-body">${confirm?`<div class="ac-confirm-icon">!</div><p class="ac-confirm-message">Bạn có chắc chắn muốn thực hiện thao tác này? Dữ liệu liên quan sẽ được giữ nguyên theo chính sách hệ thống.</p>`:surfaceBody(kind,context)}</div><footer><button class="ac-btn" type="button" data-dialog-close>Hủy</button><button class="ac-btn ${confirm?'ac-btn-warning':'ac-btn-primary'}" type="submit">${submit}</button></footer></form></section>`;
    document.body.append(layer); document.body.classList.add('ac-dialog-open');
    const dialog=$('.ac-dialog',layer); $('[data-dialog-close]',layer).focus();
    layer.addEventListener('click',e=>{if(e.target.matches('[data-dialog-close],.ac-dialog-overlay'))closeDialog();if(e.target.matches('[data-add-builder]')){const line=e.target.previousElementSibling;e.target.before(line.cloneNode(true));announce('Đã thêm một dòng cấu hình');}if(e.target.matches('[data-download-template]'))download('mau-import.csv','Họ tên,Email,Số điện thoại,Đơn vị,Vai trò,Trạng thái\n');});
    layer.addEventListener('keydown',e=>{if(e.key==='Escape')closeDialog();if(e.key==='Tab'){const f=$$('button,input,select,textarea,[href]',dialog).filter(x=>!x.disabled);if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f.at(-1).focus();}else if(!e.shiftKey&&document.activeElement===f.at(-1)){e.preventDefault();f[0].focus();}}});
    $('form',layer).addEventListener('submit',e=>{e.preventDefault();closeDialog();announce(`${title}: thành công`);});
  }

  function openDialog(action, button, initial = {}) {
    closeDialog();
    state.opener = button || document.activeElement;
    const config = modalConfig(action);
    const layer = document.createElement('div');
    layer.className = 'ac-dialog-layer';
    layer.innerHTML = `<button class="ac-dialog-overlay" type="button" aria-label="Đóng hộp thoại"></button><section class="ac-dialog" role="dialog" aria-modal="true" aria-labelledby="acDialogTitle" aria-describedby="acDialogDesc"><header><div><h2 id="acDialogTitle">${config.title}</h2><p id="acDialogDesc">Nhập đầy đủ các trường bắt buộc trước khi lưu.</p></div><button class="ac-icon-btn" type="button" data-dialog-close aria-label="Đóng">×</button></header><form><div class="ac-dialog-grid">${config.fields}</div><footer><button class="ac-btn" type="button" data-dialog-close>Hủy</button><button class="ac-btn ac-btn-primary" type="submit">Lưu thay đổi</button></footer></form></section>`;
    document.body.append(layer);
    document.body.classList.add('ac-dialog-open');
    state.editRow = initial.__row || null;
    Object.entries(initial).forEach(([name, value]) => { const input = layer.querySelector(`[name="${name}"]`); if (input) input.value = value; });
    const dialog = $('.ac-dialog', layer);
    $('[data-dialog-close]', layer).focus();
    layer.addEventListener('click', event => { if (event.target.matches('[data-dialog-close],.ac-dialog-overlay')) closeDialog(); });
    layer.addEventListener('keydown', event => {
      if (event.key === 'Escape') return closeDialog();
      if (event.key !== 'Tab') return;
      const focusable = $$('button,input,select,textarea,[href],[tabindex]:not([tabindex="-1"])', dialog).filter(el => !el.disabled);
      if (!focusable.length) return;
      const first = focusable[0], last = focusable.at(-1);
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    });
    $('form', layer).addEventListener('submit', event => {
      event.preventDefault();
      const data = Object.fromEntries(new FormData(event.currentTarget));
      const audit = JSON.parse(localStorage.getItem('admin-console:audit') || '[]');
      audit.unshift({ at: new Date().toISOString(), action: config.title, object: data.name || data.title || data.status || 'Bản ghi' });
      localStorage.setItem('admin-console:audit', JSON.stringify(audit.slice(0, 100)));
      applyMutation(data);
      closeDialog();
      announce(`${config.title} thành công`);
    });
  }

  function applyMutation(data) {
    const values = Object.values(data).filter(Boolean);
    if (!values.length) return;
    if (state.editRow) {
      const cells = $$('td', state.editRow).filter(cell => !$('input,button', cell));
      values.forEach((value, i) => { if (cells[i]) cells[i].textContent = value; });
      state.editRow = null;
      return;
    }
    const model = [...state.tables.values()].find(item => item.pageSize < 10000) || [...state.tables.values()][0];
    const source = model?.rows[0]; if (!source) return;
    const row = source.cloneNode(true); row.classList.remove('is-selected'); row.removeAttribute('data-report-row');
    $$('input[type="checkbox"]', row).forEach(input => { input.checked=false; });
    const cells = $$('td', row).filter(cell => !$('input', cell));
    values.forEach((value, i) => { if (cells[i]) cells[i].textContent = value; });
    $('tbody', model.table).prepend(row); model.rows.unshift(row); model.page=1; renderTable(model);
  }

  function importData(button) {
    const input = Object.assign(document.createElement('input'), { type: 'file', accept: '.csv,.xlsx,.xls' });
    input.addEventListener('change', () => {
      const file = input.files?.[0]; if (!file) return;
      if (!file.name.toLowerCase().endsWith('.csv')) return announce(`Đã kiểm tra ${file.name}; tệp Excel sẽ được gửi qua adapter import API`);
      const reader = new FileReader();
      reader.onload = () => {
        const lines = String(reader.result).split(/\r?\n/).filter(Boolean).slice(1);
        lines.forEach(line => applyMutation({ name: line.split(',')[0]?.replace(/^"|"$/g,'') || 'Bản ghi nhập' }));
        announce(`Đã nhập ${lines.length} bản ghi từ CSV`);
      };
      reader.readAsText(file, 'utf-8');
    });
    input.click();
  }

  function setupTable(table, index) {
    if (!$('tbody', table) || !$$('tbody tr', table).length) return;
    const id = table.id || `acTable${index + 1}`;
    table.id = id;
    const saved = restored()[id] || {};
    const wrap = table.closest('.ac-table-wrap,.ac-card') || table.parentElement;
    const footer = $('.ac-table-footer', wrap);
    const model = { table, rows: $$('tbody tr', table), page: 1, pageSize: footer ? (saved.pageSize || 8) : 10000, sortIndex: saved.sortIndex ?? -1, direction: saved.direction || 1, query: '', filters: [] };
    state.tables.set(id, model);
    table.dataset.enhanced = 'true';
    $$('thead th', table).forEach((th, column) => {
      if (!th.textContent.trim() || $('input', th)) return;
      th.classList.add('ac-sortable'); th.tabIndex = 0; th.setAttribute('role','columnheader'); th.setAttribute('aria-sort','none');
      const sort = () => { model.direction = model.sortIndex === column ? model.direction * -1 : 1; model.sortIndex = column; model.page = 1; renderTable(model); persist(); };
      th.addEventListener('click', sort); th.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sort(); } });
    });
    if (footer) footer.innerHTML = `<span class="ac-result-count"></span><label class="ac-page-size">Số dòng <select class="ac-control" aria-label="Số dòng mỗi trang"><option>5</option><option selected>8</option><option>10</option><option>20</option></select></label><div class="ac-pagination" aria-label="Phân trang"></div>`;
    const pageSize = $('.ac-page-size select', wrap);
    if (pageSize) { pageSize.value = String(model.pageSize); pageSize.addEventListener('change', () => { model.pageSize = Number(pageSize.value); model.page = 1; renderTable(model); persist(); }); }
    renderTable(model);
  }

  function valueAt(row, index) { return row.cells[index]?.innerText.trim() || ''; }
  function renderTable(model) {
    let rows = model.rows.filter(row => {
      const haystack = normalize(row.innerText);
      return (!model.query || haystack.includes(model.query)) && model.filters.every(value => !value || haystack.includes(value));
    });
    if (model.sortIndex >= 0) rows.sort((a, b) => valueAt(a, model.sortIndex).localeCompare(valueAt(b, model.sortIndex), 'vi', { numeric: true }) * model.direction);
    const pages = Math.max(1, Math.ceil(rows.length / model.pageSize));
    model.page = Math.min(model.page, pages);
    model.rows.forEach(row => { row.hidden = true; });
    rows.slice((model.page - 1) * model.pageSize, model.page * model.pageSize).forEach(row => { row.hidden = false; $('tbody', model.table).append(row); });
    $$('thead th', model.table).forEach((th, i) => th.setAttribute('aria-sort', i === model.sortIndex ? (model.direction === 1 ? 'ascending' : 'descending') : 'none'));
    const wrap = model.table.closest('.ac-table-wrap,.ac-card') || model.table.parentElement;
    const count = $('.ac-result-count', wrap); if (count) count.textContent = `Hiển thị ${rows.length ? (model.page - 1) * model.pageSize + 1 : 0}–${Math.min(model.page * model.pageSize, rows.length)} / ${rows.length} kết quả`;
    const pager = $('.ac-pagination', wrap);
    if (pager) {
      const visible = [...new Set([1, model.page - 1, model.page, model.page + 1, pages])].filter(p => p > 0 && p <= pages).sort((a,b)=>a-b);
      pager.innerHTML = `<button class="ac-page-btn" data-page="${model.page - 1}" ${model.page === 1 ? 'disabled' : ''} aria-label="Trang trước">‹</button>${visible.map((p,i) => `${i && p-visible[i-1]>1?'<span>…</span>':''}<button class="ac-page-btn ${p===model.page?'is-active':''}" data-page="${p}" aria-current="${p===model.page?'page':'false'}">${p}</button>`).join('')}<button class="ac-page-btn" data-page="${model.page + 1}" ${model.page === pages ? 'disabled' : ''} aria-label="Trang sau">›</button>`;
      $$('[data-page]', pager).forEach(button => button.addEventListener('click', () => { model.page = Number(button.dataset.page); renderTable(model); }));
    }
  }

  function setupFilters() {
    const optionSets = {
      'trang thai': ['Hoạt động','Đang xử lý','Chờ tiếp nhận','Tạm khóa','Hoàn thành','Quá hạn'],
      'danh muc': ['Hạ tầng đô thị','Môi trường','Giao thông','Trật tự đô thị','Khác'],
      'quan/huyen': ['Quận 1','Bình Thạnh','Thủ Đức','Đống Đa','Thanh Xuân'],
      'muc uu tien': ['Cao','Trung bình','Thấp'],
      'vai tro': ['Super Admin','Agency Admin','Cán bộ xử lý','Giám sát viên'],
      'don vi': ['Sở Giao thông Vận tải','Sở Xây dựng','UBND Quận 1'],
      'loai don vi': ['UBND Quận/Huyện','Sở ngành','Phòng ban'],
      'khu vuc': ['Toàn TP. Hồ Chí Minh','Quận 1, TP. Hồ Chí Minh']
    };
    $$('.ac-toolbar').forEach(toolbar => {
      const tables = $$('table', toolbar.parentElement);
      const table = tables[0]; if (!table) return;
      const model = state.tables.get(table.id); if (!model) return;
      const search = $('input[type="search"],input.ac-search', toolbar);
      if (search) search.addEventListener('input', () => { model.query = normalize(search.value); model.page = 1; renderTable(model); });
      $$('select', toolbar).forEach((select, i) => {
        const label = normalize(select.options[0]?.textContent).split(':')[0];
        if (select.options.length === 1 && optionSets[label]) optionSets[label].forEach(value => select.add(new Option(value, value)));
        select.addEventListener('change', () => { model.filters[i] = /tat ca|all/.test(normalize(select.value)) ? '' : normalize(select.value.replace(/^.*?:\s*/,'')); model.page = 1; renderTable(model); });
      });
      $$('button', toolbar).filter(button => /dat lai|lam moi/.test(normalize(button.innerText))).forEach(button => button.addEventListener('click', () => { $$('input', toolbar).forEach(x => x.value=''); $$('select', toolbar).forEach(x => x.selectedIndex=0); model.query=''; model.filters=[]; model.page=1; renderTable(model); announce('Đã đặt lại bộ lọc'); }));
    });
    $$('.ac-search').forEach(search => {
      if (search.closest('.ac-toolbar')) return;
      const scope = search.closest('.ac-page') || $('#admin-content');
      search.addEventListener('input', () => { const query=normalize(search.value); $$('.ac-tree-item,.ac-rule-card',scope).forEach(item => item.hidden = !normalize(item.innerText).includes(query)); });
    });
  }

  function setupTabs() {
    $$('.ac-tabs[role="tablist"],.ac-tabs').forEach((list, listIndex) => {
      list.setAttribute('role','tablist');
      const tabs = $$('.ac-tab,[role="tab"]', list);
      tabs.forEach((tab, index) => {
        tab.setAttribute('role','tab'); tab.tabIndex = tab.getAttribute('aria-selected') === 'true' ? 0 : -1;
        tab.addEventListener('keydown', event => {
          let next = index;
          if (event.key === 'ArrowRight') next=(index+1)%tabs.length; else if(event.key==='ArrowLeft') next=(index-1+tabs.length)%tabs.length; else if(event.key==='Home') next=0; else if(event.key==='End') next=tabs.length-1; else return;
          event.preventDefault(); tabs[next].click(); tabs[next].focus();
        });
        tab.addEventListener('click', () => { tabs.forEach(x=>{x.setAttribute('aria-selected','false');x.tabIndex=-1;}); tab.setAttribute('aria-selected','true');tab.tabIndex=0; announce(`Đã mở ${tab.textContent.trim()}`); });
      });
    });
  }

  function closeMenu() { $('.ac-action-menu')?.remove(); }
  function openActionMenu(button) {
    closeMenu(); const view=new URLSearchParams(location.search).get('view')||'dashboard';
    const sets={ reports:['Xem chi tiết','Chỉnh sửa','Chuyển đơn vị','Đổi trạng thái','Gán ưu tiên','Đánh dấu trùng','Xóa mềm'], categories:['Chỉnh sửa','Xóa'], organizations:['Xem chi tiết','Chỉnh sửa','Phân quyền admin đơn vị','Tạm khóa đơn vị','Xóa đơn vị'], routing:['Chỉnh sửa quy tắc','Sao chép','Tắt hoạt động','Xóa'], users:['Xem chi tiết','Reset mật khẩu','Đổi vai trò','Vô hiệu hóa','Xóa người dùng'] };
    const menu=document.createElement('div');menu.className='ac-action-menu';menu.setAttribute('role','menu');
    menu.innerHTML=(sets[view]||['Xem chi tiết','Chỉnh sửa','Xóa']).map((x,i)=>`<button type="button" role="menuitem" class="${/xoa|khoa|vo hieu/i.test(normalize(x))?'is-danger':''}">${x}</button>`).join('');
    document.body.append(menu);const rect=button.getBoundingClientRect();menu.style.left=`${Math.min(rect.left,innerWidth-210)}px`;menu.style.top=`${Math.min(rect.bottom+5,innerHeight-menu.offsetHeight-12)}px`;
    $$('button',menu).forEach(item=>item.addEventListener('click',()=>{const action=item.textContent;closeMenu();dispatchSpecific(action,button.closest('tr')?.innerText||'');}));
    menu.querySelector('button')?.focus();menu.addEventListener('keydown',e=>{const items=$$('button',menu),i=items.indexOf(document.activeElement);if(e.key==='ArrowDown'){e.preventDefault();items[(i+1)%items.length].focus();}if(e.key==='ArrowUp'){e.preventDefault();items[(i-1+items.length)%items.length].focus();}if(e.key==='Escape'){closeMenu();button.focus();}});
  }

  function dispatchSpecific(action, context='') {
    const key=normalize(action), view=new URLSearchParams(location.search).get('view')||'dashboard';
    if(/dong chi tiet/.test(key)) return false;
    if(/reset mat khau|tam khoa|vo hieu|xoa|danh dau qua han|sao luu ngay|luu cau hinh/.test(key)||(view==='settings'&&/luu thay doi|luu/.test(key))){openSurface({title:action,confirm:true,submit:/reset/.test(key)?'Reset mật khẩu':'Xác nhận'});return true;}
    if(view==='settings'&&/thay doi/.test(key)){openSurface({title:'Thay đổi logo hệ thống',kind:'Thay đổi logo'});return true;}
    if(/mo thao tac|^thao tac$/.test(key)) return false;
    if(/xuat pdf/.test(key)){openSurface({title:'Xuất báo cáo PDF',kind:'Xuất PDF',submit:'Xuất PDF'});return true;}
    if(/xuat excel|xuat du lieu/.test(key)){openSurface({title:view==='analytics'?'Xuất dữ liệu Excel':'Xuất dữ liệu',kind:'Xuất Excel',submit:'Xuất'});return true;}
    if(/nhap.*excel/.test(key)){openSurface({title:'Nhập người dùng từ Excel',kind:'Nhập từ Excel',submit:'Nhập dữ liệu'});return true;}
    if(/tao phan anh/.test(key)){openSurface({title:'Tạo phản ánh mới',kind:'Tạo phản ánh',type:'drawer',submit:'Tạo mới'});return true;}
    if(/them nguoi dung/.test(key)){openSurface({title:'Thêm người dùng mới',kind:'Thêm người dùng',type:'drawer'});return true;}
    if(/gui loi moi/.test(key)){openSurface({title:'Gửi lời mời tham gia hệ thống',kind:'Gửi lời mời',submit:'Gửi lời mời'});return true;}
    if(/them don vi/.test(key)){openSurface({title:'Thêm đơn vị mới',kind:'Thêm đơn vị',type:'drawer'});return true;}
    if(/them danh muc con/.test(key)){openSurface({title:'Thêm danh mục con',kind:'Thêm danh mục'});return true;}
    if(/them danh muc/.test(key)){openSurface({title:'Thêm danh mục mới',kind:'Thêm danh mục',type:'drawer'});return true;}
    if(/them quy tac/.test(key)){openSurface({title:view==='sla'?'Thêm quy tắc SLA mới':'Tạo quy tắc định tuyến mới',kind:view==='sla'?'Quy tắc SLA':'Thêm quy tắc',type:view==='routing'?'drawer':'modal'});return true;}
    if(/chinh sua quy tac/.test(key)){openSurface({title:'Chỉnh sửa quy tắc',kind:'Chỉnh sửa quy tắc',type:'drawer'});return true;}
    if(/doi vai tro|phan quyen admin/.test(key)){openSurface({title:action,kind:'Cấu hình vai trò'});return true;}
    if(/chuyen don vi|doi trang thai|gan uu tien|chinh sua/.test(key)){openSurface({title:action,kind:action});return true;}
    if(/xem mau|mau thong bao/.test(key)){openSurface({title:'Chỉnh sửa mẫu thông báo',kind:'Mẫu thông báo'});return true;}
    if(/lich su huan luyen/.test(key)){openSurface({title:'Lịch sử huấn luyện mô hình',kind:'Chi tiết dự đoán'});return true;}
    if(/gan nhan|danh dau du lieu/.test(key)){openSurface({title:'Gán nhãn dữ liệu',kind:'Chi tiết dự đoán'});return true;}
    if(/chi tiet du doan/.test(key)){openSurface({title:'Chi tiết dự đoán',kind:'Chi tiết dự đoán',type:'drawer',context});return true;}
    if(/xem danh sach qua han/.test(key)){openSurface({title:'Danh sách phản ánh quá hạn',kind:'Danh sách quá hạn',context,submit:'Đóng'});return true;}
    if(/xem chi tiet|chi tiet|nhat ky/.test(key)){openSurface({title:view==='settings'||view==='dashboard'?'Chi tiết nhật ký hệ thống':view==='organizations'?'Chi tiết đơn vị':'Chi tiết phản ánh',kind:'Chi tiết',type:'drawer',context});return true;}
    if(/khoang thoi gian|ngay qua|\d{2}\/\d{2}\/\d{4}/.test(key)){openSurface({title:'Chọn khoảng thời gian',kind:'Khoảng thời gian',submit:'Áp dụng'});return true;}
    if(/kiem tra ket noi/.test(key)){openSurface({title:'Kết quả kiểm tra kết nối',kind:'Chi tiết',submit:'Đóng'});return true;}
    return false;
  }

  function setupClickTargets() {
    const view=new URLSearchParams(location.search).get('view')||'dashboard';
    if(view==='dashboard') {
      $$('.ac-kpi').forEach(card=>{card.tabIndex=0;card.setAttribute('role','button');card.addEventListener('click',()=>{const label=normalize($('.ac-kpi-label',card)?.textContent);if(label.includes('qua han'))location.href=`${location.pathname}?view=reports&status=overdue`;else location.href=`${location.pathname}?view=reports`;});});
      $$('.ac-chart,.ac-donut').forEach(chart=>{chart.tabIndex=0;chart.setAttribute('role','button');chart.addEventListener('click',()=>location.href=`${location.pathname}?view=reports`);});
      $$('.ac-grid-3 .ac-stack .ac-cluster').forEach(item=>{item.tabIndex=0;item.setAttribute('role','button');item.addEventListener('click',()=>openSurface({title:'Chi tiết nhật ký hệ thống',kind:'Nhật ký',type:'drawer',context:item.innerText}));});
    }
    if(view==='reports') $$('[data-report-row]').forEach(row=>row.addEventListener('click',e=>{if(!e.target.closest('button,input'))openSurface({title:`Chi tiết phản ánh — ${row.dataset.reportRow}`,kind:'Chi tiết',type:'drawer',context:row.innerText});}));
    if(view==='organizations') $$('tbody tr').forEach(row=>row.addEventListener('click',e=>{if(!e.target.closest('button,input'))openSurface({title:'Chi tiết đơn vị',kind:'Chi tiết đơn vị',type:'drawer',context:row.innerText});}));
    if(view==='categories'||view==='organizations'||view==='settings') $$('.ac-switch').forEach(toggle=>toggle.addEventListener('click',()=>openSurface({title:toggle.getAttribute('aria-pressed')==='true'?'Xác nhận kích hoạt':'Xác nhận tạm ngưng',confirm:true,submit:'Xác nhận'})));
    if(view==='ai') $$('tbody tr').forEach(row=>{row.style.cursor='pointer';row.addEventListener('click',e=>{if(!e.target.closest('button,input'))openSurface({title:'Chi tiết dự đoán',kind:'Chi tiết dự đoán',type:'drawer',context:row.innerText});});});
    if(view==='sla') { $$('.ac-escalation-step').forEach((step,i)=>{step.tabIndex=0;step.setAttribute('role','button');step.addEventListener('click',()=>openSurface({title:`Chỉnh sửa bước Escalation — Bước ${i+1}`,kind:'Quy tắc SLA'}));}); $$('tbody tr').forEach(row=>row.addEventListener('click',e=>{if(e.target.closest('.ac-btn,.ac-link'))openSurface({title:'Chi tiết phản ánh quá hạn',kind:'Chi tiết',type:'drawer',context:row.innerText});})); }
    if(view==='settings') $$('tbody tr').forEach(row=>row.addEventListener('click',()=>openSurface({title:'Chi tiết nhật ký',kind:'Nhật ký',type:'drawer',context:row.innerText})));
    if(view==='analytics') { $$('.ac-donut,.ac-bar-row').forEach(item=>{item.tabIndex=0;item.setAttribute('role','button');item.addEventListener('click',()=>location.href=`${location.pathname}?view=reports`);}); $$('tbody a,.ac-permission a').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();openSurface({title:'Chi tiết hiệu quả xử lý',kind:'Chi tiết đơn vị',type:'drawer',context:a.innerText});})); $$('tbody tr').forEach(row=>row.addEventListener('click',()=>openSurface({title:'Chi tiết hiệu quả xử lý',kind:'Chi tiết đơn vị',type:'drawer',context:row.innerText}))); }
    $$('.ac-tree-item').forEach(item=>item.addEventListener('click',()=>{$$('.ac-tree-item').forEach(x=>x.classList.remove('is-active'));item.classList.add('is-active');}));
  }

  function setupActions() {
    $('#admin-content').addEventListener('click', event => {
      const button = event.target.closest('button,a.ac-btn'); if (!button || button.matches('.ac-page-btn,[data-dialog-close],.ac-switch,.ac-tab')) return;
      const text = button.innerText.trim() || button.getAttribute('aria-label') || '';
      const key = normalize(text);
      if (/mo thao tac|^thao tac$/.test(key)) { event.preventDefault(); event.stopPropagation(); openActionMenu(button); return; }
      if (dispatchSpecific(text, button.closest('tr')?.innerText || '')) { event.preventDefault(); return; }
      if (/nhap.*excel|import/.test(key)) { event.preventDefault(); return importData(button); }
      if (/ngay qua|\d{2}\/\d{2}\/\d{4}\s*-/.test(key)) { event.preventDefault(); return openDialog('Chọn khoảng thời gian', button); }
      if (/dong chi tiet/.test(key)) { event.preventDefault(); const panel=button.closest('.ac-detail-panel'); if(panel){panel.hidden=true;announce('Đã đóng chi tiết');} return; }
      if (/mo thao tac|^thao tac$/.test(key)) { event.preventDefault(); return openDialog('Cập nhật bản ghi', button, { name: button.closest('tr')?.innerText.split('\n')[0] || '' }); }
      if (/xuat|excel|pdf|tai du lieu/.test(key)) { event.preventDefault(); return exportTable(button); }
      if (/them|tao phan anh|gui loi moi|chuyen don vi|doi trang thai|chinh sua vai tro|sao chep vai tro|xem mau|them quy tac/.test(key)) { event.preventDefault(); return openDialog(text, button); }
      if (/luu|kich hoat|kiem tra ket noi|sao luu ngay|chay kiem tra|lam moi/.test(key)) { event.preventDefault(); return announce(`${text} thành công`); }
      if (/xoa|danh dau qua han/.test(key)) { event.preventDefault(); if (confirm(`Xác nhận ${text.toLowerCase()}?`)) { button.closest('tr,.ac-rule-card')?.remove(); announce(`${text} thành công`); } return; }
      if (/^huy$/.test(key)) { event.preventDefault(); return announce('Đã hủy các thay đổi chưa lưu'); }
      if (/xem|chi tiet|lich su|quan ly/.test(key)) { event.preventDefault(); return openDialog(text, button); }
    });
    $$('.ac-switch').forEach(toggle => toggle.addEventListener('click', () => { setTimeout(() => announce(toggle.getAttribute('aria-pressed') === 'true' ? 'Đã bật cấu hình' : 'Đã tắt cấu hình'), 0); }));
    $$('tbody tr').forEach(row => row.addEventListener('dblclick', () => openDialog('Cập nhật bản ghi', row, { name: row.cells[1]?.innerText.trim() || row.cells[0]?.innerText.trim(), __row: row })));
  }

  function setupSelection() {
    $$('table').forEach(table => {
      const checks = $$('tbody input[type="checkbox"]', table); if (!checks.length) return;
      const all = $('thead input[type="checkbox"]', table);
      if (all) all.addEventListener('change', () => checks.filter(x=>!x.closest('tr').hidden).forEach(x=>x.checked=all.checked));
      checks.forEach(check => check.addEventListener('change', () => { check.closest('tr')?.classList.toggle('is-selected', check.checked); }));
    });
  }

  function setupChrome() {
    const collapse = $('.ac-collapse');
    if (collapse) { collapse.tabIndex = 0; collapse.setAttribute('role','button'); collapse.setAttribute('aria-pressed','false'); collapse.addEventListener('click', () => { const compact=document.body.classList.toggle('ac-sidebar-compact'); collapse.setAttribute('aria-pressed',String(compact)); announce(compact?'Đã thu gọn điều hướng':'Đã mở rộng điều hướng'); }); collapse.addEventListener('keydown', e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();collapse.click();}}); }
    const notice = $('.ac-notification');
    if (notice) notice.addEventListener('click', () => openDialog('Thông báo hệ thống', notice));
    const profile = $('.ac-profile');
    if (profile) profile.addEventListener('click', () => openDialog('Cập nhật hồ sơ', profile, { name: $('.ac-profile strong')?.textContent || 'admin' }));
    const help = $$('.ac-top-actions .ac-icon-btn').find(button => normalize(button.getAttribute('aria-label')).includes('tro giup'));
    if (help) help.addEventListener('click', () => openDialog('Trợ giúp quản trị', help));
  }

  function boot() {
    const content = $('#admin-content'); if (!content || content.dataset.functional === 'true') return;
    content.dataset.functional = 'true';
    $$('table', content).forEach(setupTable);
    setupFilters(); setupTabs(); setupActions(); setupSelection();
    setupChrome();
    setupClickTargets();
    document.addEventListener('click', event => { if (!event.target.closest('.ac-action-menu,.ac-icon-btn')) closeMenu(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeDialog(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else queueMicrotask(boot);
})();
