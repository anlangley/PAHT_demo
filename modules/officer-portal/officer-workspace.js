(function(){
  document.head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="../officer-government.css"><link rel="stylesheet" href="../../shared/platform-theme.css"><link rel="stylesheet" href="../../shared/overlay.css">');
  const sc = document.createElement('script'); sc.src = '../../shared/overlay-manager.js'; sc.async = false; document.head.appendChild(sc);
  const page=document.body.dataset.page||'dashboard';
  
  const titles={
    dashboard:'Tổng quan điều hành tiếp nhận & định tuyến',
    'tiep-nhan-phan-anh':'Hàng đợi Tiếp nhận & Phân loại AI',
    'xu-ly-phan-anh':'Bàn làm việc Cơ quan Thụ lý',
    'cong-viec-cua-toi':'Công việc của tôi',
    'phan-anh-cua-don-vi':'Hồ sơ phối hợp liên ngành',
    'phan-cong-xu-ly':'Điều phối Thẩm quyền & Đa cơ quan',
    'chuyen-don-vi':'Chuyển thẩm quyền (Transfer with Reason)',
    'yeu-cau-bo-sung':'Yêu cầu bổ sung',
    'da-hoan-thanh':'Đã hoàn thành & Lưu trữ',
    'bao-cao-cong-viec':'Báo cáo & Giám sát SLA / Misroute',
    'thong-bao':'Thông báo hệ thống'
  };

  const navKeys=['dashboard','xu-ly-phan-anh','cong-viec-cua-toi','phan-anh-cua-don-vi','phan-cong-xu-ly','chuyen-don-vi','yeu-cau-bo-sung','da-hoan-thanh','bao-cao-cong-viec','thong-bao'];
  const iconMap={dashboard:'⌂','xu-ly-phan-anh':'🏢','cong-viec-cua-toi':'▣','phan-anh-cua-don-vi':'▥','phan-cong-xu-ly':'♙','chuyen-don-vi':'⇄','yeu-cau-bo-sung':'●','da-hoan-thanh':'✓','bao-cao-cong-viec':'▥','thong-bao':'♧'};
  const officerModule=(window.MENU_CONFIG.modules||[]).find(m=>m.key==='officer-portal');
  const configured=(officerModule&&officerModule.groups)||[];
  const nav=navKeys.map(key=>{const item=configured.find(x=>x.key===key);return item?[key,iconMap[key],item.label]:null}).filter(Boolean);

  // Business Rows in Officer Portal with 2-tier Local Government, AI signals and Transfer Tracking
  const rows=[
    ['PA-20260824-00101','Ổ gà sâu trên đường Nguyễn Trãi gây nguy hiểm xe máy','Công ty Duy tu Đường bộ','P. Thượng Đình, TP. Hà Nội','94%','Mới tiếp nhận','CIVIL','P1','Hạ tầng giao thông','RR-GT-001','Tuyến đường do Công ty Duy tu quản lý',0],
    ['AT-20260824-00088','Bảo mật: Phản ánh bạo lực học đường và đe dọa tại trường THCS','Phòng GD&ĐT / CA Phường','P. Trung Hòa, TP. Hà Nội','92%','Chờ thụ lý bảo mật','PROTECTED','P0','An toàn học đường','RR-EDU-003','Bảo vệ trẻ em, không hiện pin bản đồ',0],
    ['PA-20260824-00076','Rác thải sinh hoạt tồn đọng nhiều ngày ngõ 23 Hoàng Cầu','Công ty Môi trường Đô thị','P. Ô Chợ Dừa, TP. Hà Nội','91%','Đang xử lý','CIVIL','P2','Vệ sinh môi trường','RR-ENV-002','Hạ tầng thu gom rác cấp xã/phường',0],
    ['PA-20260824-00065','Cây xanh gãy đổ làm đứt dây điện và chắn ngang lòng đường','UBND Phường & Điện lực','P. Dịch Vọng, TP. Hà Nội','96%','Phối hợp liên ngành','CIVIL','P0','Sự cố đa ngành','RR-MULTI-005','Cần phối hợp Cây xanh + Điện lực + CSGT',1],
    ['AT-20260824-00054','Bảo mật: Tin báo nhóm đối tượng rải đinh bẫy xe máy trên đường vành đai','Công an Thành phố','P. Cầu Diễn, TP. Hà Nội','95%','Đang xác minh','PROTECTED','P1','Dấu hiệu tội phạm','RR-SEC-009','Chuyển tuyến điều tra bảo mật',0],
    ['PA-20260824-00042','Đèn chiếu sáng công cộng không hoạt động tuyến phố Láng','Đội Chiếu sáng Đô thị','P. Láng Thượng, TP. Hà Nội','88%','Chờ phê duyệt','CIVIL','P2','Chiếu sáng','RR-LGT-004','Đã sửa chữa xong, chờ duyệt nghiệm thu',0],
    ['PA-20260824-00031','Ô nhiễm kênh thoát nước trải dài qua nhiều xã phường','Sở Tài nguyên & Môi trường','Liên phường, TP. Hà Nội','89%','Chuyển cấp Tỉnh','CIVIL','P1','Môi trường liên địa bàn','RR-ENV-PROV','Vượt thẩm quyền cấp xã, nâng scope cấp Tỉnh',1]
  ];

  let selectedIndex = 0;
  const OW_PAGE_SIZE=5;
  let owCurrentPage=1;
  function href(key){return '../'+key+'/index.html'}
  
  function flowBadge(f){
    return f==='PROTECTED'?`<span class="ow-flow-tag" style="background:#FEE2E2;color:#DC2626">🛡️ Bảo vệ & Bảo mật</span>`:`<span class="ow-flow-tag" style="background:#DBEAFE;color:#1E40AF">🛣️ Dân sinh</span>`;
  }

  function priorityBadge(p){
    const map={P0:'ow-p0',P1:'ow-p1',P2:'ow-p2',P3:'ow-p3'};
    return `<span class="${map[p]||'ow-p2'}">${p}</span>`;
  }

  function tag(v){
    const c=v.includes('khẩn')||v.includes('P0')?'red':v.includes('xác minh')||v.includes('phối hợp')||v.includes('bảo mật')?'orange':v.includes('xử lý')||v.includes('Hoàn')||v.includes('phê duyệt')?'green':'';
    return `<span class="ow-tag ${c}">${v}</span>`;
  }

  function shell(){
    document.getElementById('app').innerHTML=`<div class="ow-shell">
      <aside class="ow-sidebar">
        <div class="ow-brand">
          <div class="ow-logo">🏛️</div>
          <div><strong>ĐIỀU HÀNH PAHT</strong><span>Tiếp nhận & Định tuyến 02 cấp</span></div>
        </div>
        <nav class="ow-nav">${nav.map(n=>`<a class="${n[0]===page?'active':''}" href="${href(n[0])}"><i>${n[1]}</i>${n[2]}</a>`).join('')}</nav>
        <div class="ow-collapse">‹ Thu gọn menu</div>
      </aside>
      <main class="ow-main">
        <header class="ow-topbar">
          <h1>☰　${titles[page]}</h1>
          <div class="ow-user">
            <span style="display:flex;align-items:center;gap:6px">
              <span class="ow-p0">P0: 2 khẩn cấp</span>
              🔔 <b>5</b>
            </span>
            <div class="ow-avatar">ĐP</div>
            <div><strong>canbo.dieutiet</strong><br><small>Điều phối viên tiếp nhận quốc gia</small></div>
          </div>
        </header>
        <div class="ow-content" id="content"></div>
      </main>
    </div>
    <div class="ow-toast" id="toast">Đã cập nhật dữ liệu</div>`;
  }

  const kpi=(name,value,icon,delta,badge)=>`<div class="ow-kpi">
    <div class="ow-kpi-icon">${icon}</div>
    <div>
      <span>${name} ${badge?`<small class="${badge}">${badge}</small>`:''}</span>
      <strong>${value}</strong>
      <small>↑ ${delta}</small>
    </div>
  </div>`;

  const filters=()=>`<div class="ow-card"><div class="ow-card-body ow-filters">
    <div class="ow-field"><label>Tìm kiếm hồ sơ</label><input id="search" placeholder="Mã hồ sơ (PA/AT), tiêu đề..."></div>
    <div class="ow-field"><label>Nhánh tiếp nhận</label><select id="filterFlow"><option value="">Tất cả nhánh</option><option value="CIVIL">🛣️ Phản ánh Dân sinh</option><option value="PROTECTED">🛡️ An toàn & Bảo vệ</option></select></div>
    <div class="ow-field"><label>Mức ưu tiên</label><select id="filterPriority"><option value="">Tất cả</option><option value="P0">P0 - Khẩn cấp</option><option value="P1">P1 - Cao</option><option value="P2">P2 - Tiêu chuẩn</option></select></div>
    <div class="ow-field"><label>Địa bàn hành chính 02 cấp</label><select><option>Tất cả địa bàn</option><option>P. Thượng Đình, TP. Hà Nội</option><option>P. Ô Chợ Dừa, TP. Hà Nội</option><option>P. Dịch Vọng, TP. Hà Nội</option><option>P. Trung Hòa, TP. Hà Nội</option></select></div>
  </div></div>`;

  function owPager(total,current){
    const pages=Math.max(1,Math.ceil(total/OW_PAGE_SIZE)),p=Math.min(current,pages);
    const visible=[...new Set([1,p-1,p,p+1,pages])].filter(x=>x>0&&x<=pages).sort((a,b)=>a-b);
    let html=`<button class="ow-page" data-ow-page="prev" ${p<=1?'disabled':''}>‹</button>`;
    visible.forEach((pg,i)=>{if(i>0&&pg-visible[i-1]>1) html+=`<button class="ow-page" disabled>…</button>`;html+=`<button class="ow-page ${pg===p?'active':''}" data-ow-page="${pg}">${pg}</button>`;});
    html+=`<button class="ow-page" data-ow-page="next" ${p>=pages?'disabled':''}>›</button>`;
    return `<div class="ow-footer" id="owFooter"><span>${(p-1)*OW_PAGE_SIZE+1}-${Math.min(p*OW_PAGE_SIZE,total)} trong ${total} bản ghi</span><div class="ow-pagination">${html}</div></div>`;
  }

  function table(title='Hàng đợi Tiếp nhận & Định tuyến Hồ sơ'){
    owCurrentPage=1;
    return `<section class="ow-card">
      <div class="ow-card-head">
        <h2>${title}</h2>
        <div style="display:flex;gap:8px">
          <button class="ow-btn" data-action="refresh">↻ Làm mới</button>
        </div>
      </div>
      <div class="ow-table-wrap">
        <table class="ow-table">
          <thead>
            <tr>
              <th>Nhánh</th>
              <th>Ưu tiên</th>
              <th>Mã hồ sơ</th>
              <th>Tiêu đề sự việc</th>
              <th>Cơ quan đề xuất</th>
              <th>Địa bàn 02 cấp</th>
              <th>AI Score</th>
              <th>Trạng thái</th>
              <th>Lần chuyển</th>
            </tr>
          </thead>
          <tbody id="rows">
            ${rows.map((r,i)=>`
              <tr data-index="${i}" data-ow-row data-flow="${r[6]}" data-priority="${r[7]}" class="${i===selectedIndex?'selected':''} ${i>=OW_PAGE_SIZE?'ow-hidden':''}">
                <td>${flowBadge(r[6])}</td>
                <td>${priorityBadge(r[7])}</td>
                <td><b>${r[0]}</b></td>
                <td>${r[6]==='PROTECTED'?'[BẢO MẬT] ':''}${r[1]}</td>
                <td>${r[2]}</td>
                <td>${r[3]}</td>
                <td><b>${r[4]}</b></td>
                <td>${tag(r[5])}</td>
                <td style="text-align:center">${r[11]>0?`<span style="color:#DC2626;font-weight:700">⟲ ${r[11]}</span>`:'0'}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
      ${owPager(rows.length,1)}
    </section>`;
  }

  function detail(){
    const r = rows[selectedIndex] || rows[0];
    const isProtected = r[6] === 'PROTECTED';

    return `<section class="ow-card">
      <div class="ow-card-head">
        <h3>Giải trình AI Triage & Khuyến nghị Định tuyến</h3>
        <div>${flowBadge(r[6])} ${priorityBadge(r[7])}</div>
      </div>
      <div class="ow-card-body">
        ${isProtected?`
          <div style="background:#FFF5F5;border:1px solid #FCA5A5;border-radius:6px;padding:10px;margin-bottom:12px;display:flex;gap:8px">
            <span style="font-size:20px">🔒</span>
            <div>
              <b style="color:#DC2626;font-size:12px">Hồ sơ An toàn & Bảo vệ (Tối thiểu hóa dữ liệu nhận diện)</b>
              <div style="font-size:11px;color:#991B1B">Thông tin liên hệ an toàn: "Chỉ nhắn tin SMS ngoài giờ hành chính". Không công khai tọa độ lên bản đồ cộng đồng.</div>
            </div>
          </div>
        `:''}

        <!-- AI Routing Recommendation Card -->
        <div class="ow-triage-box" style="border:1px solid #93C5FD;background:#EFF6FF;border-radius:8px;padding:12px;margin-bottom:14px">
          <div class="ow-triage-head" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
            <b style="color:#1E40AF;font-size:13px">🤖 AI & Jurisdiction Engine: Đề xuất Cơ quan Thụ lý (Độ tin cậy: ${r[4]})</b>
            <span class="ow-badge" style="background:#DBEAFE;color:#1E40AF">Rule ID: ${r[9]}</span>
          </div>
          <div class="ow-triage-grid" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:12px">
            <div class="ow-triage-item">
              <span style="color:var(--muted)">Lĩnh vực / Vấn đề:</span>
              <b>${r[8]}</b>
            </div>
            <div class="ow-triage-item">
              <span style="color:var(--muted)">Căn cứ quản lý tài sản:</span>
              <b>${r[10]}</b>
            </div>
            <div class="ow-triage-item">
              <span style="color:var(--muted)">Cơ quan Chủ trì (Primary):</span>
              <b style="color:#15803D">1. ${r[2]} (Top-1)</b>
            </div>
            <div class="ow-triage-item">
              <span style="color:var(--muted)">Cơ quan Đề xuất Phụ (Top-2):</span>
              <b>2. UBND Phường sở tại</b>
            </div>
          </div>
        </div>

        <h3 class="ow-detail-title" style="margin:8px 0">${r[1]}</h3>
        
        <div class="ow-meta" style="font-size:12px;color:var(--muted);display:grid;grid-template-columns:auto 1fr;gap:4px 12px;padding:8px 0;border-top:1px solid var(--border)">
          <span>Mã hồ sơ:</span><b>${r[0]}</b>
          <span>Địa bàn xảy ra:</span><b>${r[3]}</b>
          <span>Thời gian gửi:</span><b>24/08/2026 08:30 (Đúng hạn SLA: 48h)</b>
          <span>Trạng thái:</span><b>${tag(r[5])}</b>
          <span>Số lần chuyển đơn vị:</span><b>${r[11]} lần ${r[11]>0?'(Không reset SLA tổng)':''}</b>
        </div>

        <div style="margin:10px 0">
          <label style="font-size:12px;color:var(--muted);display:block;margin-bottom:4px">Nội dung chi tiết từ người dân:</label>
          <p style="margin:0;font-size:13px;line-height:1.5;background:#F8FAFC;padding:10px;border-radius:6px;border:1px solid var(--border)">
            ${r[1]}. Khu vực cần được xử lý khẩn trương để đảm bảo an toàn cho nhân dân và mỹ quan đô thị.
          </p>
        </div>

        <!-- Action buttons according to context of current page -->
        <div class="ow-action-box" style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border)">
          ${page === 'da-hoan-thanh' ? `
            <label style="font-size:11.5px;font-weight:700;color:var(--muted);display:block;margin-bottom:8px;text-transform:uppercase;letter-spacing:0.5px">📜 Nghiệp vụ Hồ sơ Đã Hoàn Thành</label>
            <div style="display:grid !important;grid-template-columns:1fr 1fr !important;gap:8px !important">
              <button class="ow-btn" onclick="alert('Đã xuất Biên bản nghiệm thu điện tử!')" style="width:100% !important;height:38px !important;display:flex !important;align-items:center !important;justify-content:center !important;font-size:12px !important">
                📄 Xuất Biên bản Nghiệm thu
              </button>
              <button class="ow-btn" onclick="alert('Đánh giá của dân: 5/5 sao - Rất hài lòng với tốc độ xử lý.')" style="width:100% !important;height:38px !important;display:flex !important;align-items:center !important;justify-content:center !important;font-size:12px !important">
                ⭐ Đánh giá của Dân (5★)
              </button>
              <button class="ow-btn success" onclick="alert('Hồ sơ đã được lưu trữ vào kho lưu trữ số quốc gia!')" style="grid-column:1 / -1 !important;width:100% !important;height:40px !important;display:flex !important;align-items:center !important;justify-content:center !important;font-size:13px !important;font-weight:700 !important">
                📦 Đóng & Lưu kho Hồ sơ số
              </button>
            </div>
          ` : page === 'cong-viec-cua-toi' ? `
            <label style="font-size:11.5px;font-weight:700;color:var(--muted);display:block;margin-bottom:8px;text-transform:uppercase;letter-spacing:0.5px">👤 Tác nghiệp Thẩm định Cá nhân</label>
            <div style="display:grid !important;grid-template-columns:1fr 1fr !important;gap:8px !important">
              <button class="ow-btn primary" onclick="alert('Đã mở kênh kết nối an toàn với người dân!')" style="width:100% !important;height:38px !important;display:flex !important;align-items:center !important;justify-content:center !important;font-size:12px !important">
                📞 Liên hệ Người dân
              </button>
              <button class="ow-btn" data-action="switchFlow" style="width:100% !important;height:38px !important;display:flex !important;align-items:center !important;justify-content:center !important;font-size:12px !important">
                📝 Sửa Ghi chú Thẩm định
              </button>
              <button class="ow-btn success" data-action="acceptRoute" style="grid-column:1 / -1 !important;width:100% !important;height:40px !important;display:flex !important;align-items:center !important;justify-content:center !important;font-size:13px !important;font-weight:700 !important">
                ✓ Hoàn thành Thẩm định & Chuyển bước
              </button>
            </div>
          ` : `
            <label style="font-size:11.5px;font-weight:700;color:var(--muted);display:block;margin-bottom:8px;text-transform:uppercase;letter-spacing:0.5px">⚡ Thao tác điều phối & Phê duyệt</label>
            <div style="display:grid !important;grid-template-columns:1fr 1fr !important;gap:8px !important;margin-top:8px !important">
              <!-- Hàng 1: 2 cột -->
              <button class="ow-btn primary" data-action="acceptRoute" style="width:100% !important;height:40px !important;display:flex !important;align-items:center !important;justify-content:center !important;font-size:12.5px !important;padding:0 8px !important;white-space:nowrap !important;box-shadow:0 2px 8px rgba(37,99,235,0.2) !important">
                ✅ 1-Click Duyệt chuyển Bên Xử Lý
              </button>
              <button class="ow-btn" data-action="switchFlow" style="width:100% !important;height:40px !important;display:flex !important;align-items:center !important;justify-content:center !important;font-size:12.5px !important;padding:0 8px !important;white-space:nowrap !important">
                🔀 Sửa Luồng (A-F) / Đổi Cơ quan
              </button>

              <!-- Hàng 2: 2 cột -->
              <button class="ow-btn danger" data-action="transferAgency" style="width:100% !important;height:40px !important;display:flex !important;align-items:center !important;justify-content:center !important;font-size:12.5px !important;padding:0 8px !important;white-space:nowrap !important">
                ⇄ Chuyển Thẩm quyền (Re-route)
              </button>
              <button class="ow-btn" data-action="assignMulti" style="width:100% !important;height:40px !important;display:flex !important;align-items:center !important;justify-content:center !important;font-size:12.5px !important;padding:0 8px !important;white-space:nowrap !important">
                🤝 Phối hợp Liên ngành
              </button>

              <!-- Hàng 3: Chiều rộng bằng 2 cột cộng lại -->
              <button class="ow-btn success" data-action="approveGate" style="grid-column:1 / -1 !important;width:100% !important;height:42px !important;display:flex !important;align-items:center !important;justify-content:center !important;font-size:13.5px !important;font-weight:700 !important;box-shadow:0 3px 10px rgba(16,185,129,0.25) !important">
                ✓ Phê duyệt Nghiệm thu
              </button>
            </div>
          `}
        </div>
      </div>
    </section>`;
  }

  function dashboard(){
    return `<div class="ow-kpis">
      ${kpi('Sự việc khẩn cấp (P0)','2','🚨','1 mới','ow-p0')}
      ${kpi('Hàng đợi cần điều phối','18','▣','Tiếp nhận')}
      ${kpi('Đang xử lý đúng hạn','96.2%','↻','SLA')}
      ${kpi('Tỷ lệ chuyển sai (Misroute)','2.4%','⇄','Mục tiêu < 5%')}
      ${kpi('Đã hoàn thành trong ngày','42','✓','18%')}
    </div>
    <div class="ow-grid equal">
      <section class="ow-card">
        <div class="ow-card-head"><h2>Cơ cấu Tiếp nhận theo Địa bàn 02 cấp</h2></div>
        <div class="ow-chart">
          ${[85,55,42,30,18].map((h,i)=>`<div class="ow-bar" style="height:${h}%;background:${i===0?'#1E40AF':'#3B82F6'}"><small>${['P.Thượng Đình','P.Ô Chợ Dừa','P.Dịch Vọng','P.Trung Hòa','Khác'][i]}</small></div>`).join('')}
        </div>
      </section>
      <section class="ow-card">
        <div class="ow-card-head"><h2>Hiệu năng Định tuyến AI & SLA Toàn trình</h2></div>
        <div class="ow-card-body">
          <div class="ow-list">
            <div class="ow-list-item"><span class="ow-tag green">AI Accuracy</span><div style="flex:1"><b>Tỷ lệ định tuyến đúng lần đầu</b><small>Top-1 cơ quan thẩm quyền</small></div><b style="color:var(--success)">93.8%</b></div>
            <div class="ow-list-item"><span class="ow-tag orange">Human Feedback</span><div style="flex:1"><b>Tỷ lệ cán bộ chỉnh sửa route</b><small>Dữ liệu feedback tinh chỉnh</small></div><b>6.2%</b></div>
            <div class="ow-list-item"><span class="ow-tag">SLA Intake</span><div style="flex:1"><b>Thời gian từ gửi đến tiếp nhận</b><small>Median thời gian thực</small></div><b style="color:var(--success)">14.5 phút</b></div>
          </div>
        </div>
      </section>
    </div>
    <div class="ow-grid" style="margin-top:12px">
      <div class="ow-stack">${table('Hàng đợi Hồ sơ Điều phối')}</div>
      <div class="ow-stack">${detail()}</div>
    </div>`;
  }

  function listPage(){
    return `${filters()}<div class="ow-grid" style="margin-top:12px"><div>${table()}</div><div>${detail()}</div></div>`;
  }

  function unit(){
    return `<div class="ow-actions"><button class="ow-btn success">⇩ Xuất báo cáo liên ngành</button></div>
    <div class="ow-kpis">
      ${kpi('Hồ sơ cần phối hợp','8','⌘','2 khẩn cấp')}
      ${kpi('Đã cập nhật kết quả','14','✓','Đúng hạn')}
    </div>
    ${filters()}
    <div class="ow-grid" style="margin-top:12px">
      <div>${table('Hồ sơ Phối hợp Đa Cơ quan (Coordinating Tasks)')}</div>
      <div class="ow-stack">
        <section class="ow-card">
          <div class="ow-card-head"><h2>Báo cáo Phần việc Cơ quan Phối hợp</h2></div>
          <div class="ow-card-body ow-stack">
            <h3>Hồ sơ: PA-20260824-00065</h3>
            <div class="ow-field"><label>Cơ quan Chủ trì (PRIMARY)</label><input value="Công ty Công viên Cây xanh Hà Nội" readonly></div>
            <div class="ow-field"><label>Nhiệm vụ phối hợp của bạn</label><input value="Công ty Điện lực: Khắc phục sự cố dây điện trước khi tỉa cây" readonly></div>
            <div class="ow-field"><label>Báo cáo tiến độ & Bằng chứng phối hợp</label><textarea placeholder="Nhập kết quả xử lý phần việc của đơn vị..."></textarea></div>
            <button class="ow-btn primary" data-action="sendFeedback">Gửi kết quả cho Đơn vị Chủ trì</button>
          </div>
        </section>
        ${detail()}
      </div>
    </div>`;
  }

  function assign(){
    return `<div class="ow-kpis">
      ${kpi('Chờ phân công','5','▣','Mới')}
      ${kpi('Cơ quan chủ trì','1 Primary','🏛️','Chịu trách nhiệm')}
      ${kpi('Cơ quan phối hợp','N Coordinating','⌘','Theo chuyên môn')}
    </div>
    <div class="ow-grid">
      <div>${table('Danh sách chờ phân công điều phối')}</div>
      <section class="ow-card">
        <div class="ow-card-head"><h2>Gán Thẩm quyền & Phối hợp Đa Cơ quan</h2></div>
        <div class="ow-card-body ow-stack">
          <div class="ow-field">
            <label>Cơ quan Chủ trì xử lý (PRIMARY - Chịu trách nhiệm kết quả chung) *</label>
            <select><option selected>Công ty CP Quản lý & Duy tu Đường bộ</option><option>UBND Phường Thượng Đình</option><option>Công ty Môi trường Đô thị Hà Nội</option><option>Sở Giao thông Vận tải</option></select>
          </div>
          <div style="margin:10px 0">
            <label style="font-size:12px;font-weight:700;color:var(--heading);display:block;margin-bottom:8px">Danh sách Cơ quan Phối hợp (COORDINATING)</label>
            <div style="display:flex;flex-direction:column;gap:6px">
              <label class="ow-check-item" style="display:flex !important;align-items:center !important;padding:8px 12px;border:1px solid #e2e8f0;border-radius:8px;background:#fff;cursor:pointer">
                <input type="checkbox" checked style="width:18px !important;height:18px !important;min-height:18px !important;margin:0 10px 0 0 !important;flex-shrink:0">
                <span style="font-size:13px;font-weight:600;color:#1e293b">Công ty Thoát nước Hà Nội</span>
              </label>
              <label class="ow-check-item" style="display:flex !important;align-items:center !important;padding:8px 12px;border:1px solid #e2e8f0;border-radius:8px;background:#fff;cursor:pointer">
                <input type="checkbox" checked style="width:18px !important;height:18px !important;min-height:18px !important;margin:0 10px 0 0 !important;flex-shrink:0">
                <span style="font-size:13px;font-weight:600;color:#1e293b">Đội Cảnh sát Giao thông trật tự</span>
              </label>
              <label class="ow-check-item" style="display:flex !important;align-items:center !important;padding:8px 12px;border:1px solid #e2e8f0;border-radius:8px;background:#fff;cursor:pointer">
                <input type="checkbox" style="width:18px !important;height:18px !important;min-height:18px !important;margin:0 10px 0 0 !important;flex-shrink:0">
                <span style="font-size:13px;font-weight:600;color:#1e293b">Điện lực sở tại</span>
              </label>
            </div>
          </div>
          <div class="ow-field">
            <label>Thời hạn giải quyết (Cam kết SLA tổng)</label>
            <select><option>Tiêu chuẩn 48 giờ (Dân sinh)</option><option>Khẩn cấp 12 giờ</option><option>Đặc thù liên ngành 72 giờ</option></select>
          </div>
          <button class="ow-btn primary" data-action="confirmAssign" style="height:42px;justify-content:center;font-weight:700;font-size:13.5px;margin-top:8px">♙ Xác nhận Điều phối Đa Cơ quan</button>
        </div>
      </section>
    </div>`;
  }

  function transfer(){
    return `<div class="ow-grid" style="grid-template-columns:minmax(0,1.4fr) minmax(360px,1fr)">
      <div class="ow-stack">${filters()}${table('Hồ sơ Chuyển Thẩm quyền (Transfer Queue)')}</div>
      <section class="ow-card">
        <div class="ow-card-head"><h2>Nghiệp vụ Chuyển Thẩm quyền (Transfer Action)</h2></div>
        <div class="ow-card-body ow-stack">
          <div class="ow-card" style="padding:10px;background:#FFFBEB;border:1px solid #FDE68A;font-size:12px;color:#92400E">
            ⚠️ <b>Quy tắc BR-04:</b> Cơ quan nhận sai không được tự ý "Đóng hồ sơ" để thoát việc. Bắt buộc phải chuyển thẩm quyền kèm lý do và đề xuất đơn vị mới.
          </div>
          <div class="ow-field"><label>Mã hồ sơ cần chuyển</label><input value="PA-20260824-00101" readonly></div>
          <div class="ow-field">
            <label>Lý do không thuộc thẩm quyền *</label>
            <select id="transferReasonSelect">
              <option>Không thuộc địa bàn quản lý của đơn vị</option>
              <option>Tài sản thuộc quyền quản lý của đơn vị chuyên môn khác</option>
              <option>Sự cố liên xã/phường, vượt thẩm quyền cấp cơ sở</option>
              <option>Có dấu hiệu nhạy cảm/hình sự, chuyển cơ quan chuyên trách</option>
            </select>
          </div>
          <div class="ow-field">
            <label>Cơ quan đề xuất chuyển tiếp *</label>
            <select>
              <option>Công ty CP Duy tu & Bảo trì Tuyến đường Trung ương</option>
              <option>Sở Giao thông Vận tải Hà Nội</option>
              <option>Công an Thành phố</option>
            </select>
          </div>
          <div class="ow-field">
            <label>Căn cứ pháp lý & Ghi chú giải trình *</label>
            <textarea placeholder="Nêu rõ tuyến đường do đơn vị nào quản lý theo quyết định phân cấp..."></textarea>
          </div>
          <button class="ow-btn danger" data-action="confirmTransfer">⇄ Xác nhận Chuyển Thẩm quyền</button>
        </div>
      </section>
    </div>`;
  }

  function supplement(){
    return `<div class="ow-grid">
      <div>${table('Danh sách yêu cầu bổ sung')}</div>
      <section class="ow-card">
        <div class="ow-card-head"><h2>Soạn yêu cầu bổ sung thông tin</h2></div>
        <div class="ow-card-body ow-stack">
          <h3>PA-20260824-00101</h3>
          <label style="display:flex;gap:8px"><input type="checkbox" checked> Cung cấp thêm ảnh chụp toàn cảnh góc rộng</label>
          <label style="display:flex;gap:8px"><input type="checkbox" checked> Xác nhận số nhà/mốc lộ giới chính xác</label>
          <div class="ow-field"><label>Nội dung gửi cho người dân</label><textarea>Kính đề nghị ông/bà bổ sung hình ảnh chụp vị trí cột mốc hoặc số nhà lân cận để tổ công tác hiện trường tiếp cận nhanh nhất.</textarea></div>
          <button class="ow-btn primary" data-action="sendFeedback">Gửi yêu cầu bổ sung</button>
        </div>
      </section>
    </div>`;
  }

  function done(){
    return `<div class="ow-kpis">
      ${kpi('Hoàn thành trong ngày','42','✓','20%')}
      ${kpi('Đúng hạn SLA','96.2%','▣','2%')}
      ${kpi('Mức độ hài lòng CSAT','4.9/5','★','0.1')}
    </div>
    <div class="ow-grid"><div>${table('Hồ sơ đã xử lý hoàn tất & Phê duyệt')}</div><div>${detail()}</div></div>`;
  }

  function report(){
    return `<div class="ow-actions"><button class="ow-btn danger" data-action="export">▣ Xuất PDF</button><button class="ow-btn success" data-action="export">▥ Xuất Excel</button></div>
    <div class="ow-kpis">
      ${kpi('Tổng phản ánh toàn quốc','2.150','▣','12%')}
      ${kpi('Tỷ lệ đúng hạn','96,2%','◉','2,1%')}
      ${kpi('Tỷ lệ Misrouting','2,4%','⇄','Giảm 1.2%')}
    </div>
    <div class="ow-grid equal">
      <section class="ow-card"><div class="ow-card-head"><h2>Cơ cấu phản ánh theo 02 nhánh</h2></div><div class="ow-chart">${[80,20].map((h,i)=>`<div class="ow-bar" style="height:${h}%"><small>${i===0?'Dân sinh (80%)':'Bảo vệ (20%)'}</small></div>`).join('')}</div></section>
      <section class="ow-card"><div class="ow-card-head"><h2>Tỷ lệ xử lý đúng thẩm quyền lần đầu</h2></div><div class="ow-card-body"><div class="ow-donut"></div></div></section>
    </div>`;
  }

  function notifications(){
    return `<div class="ow-kpis">
      ${kpi('Cảnh báo khẩn cấp P0','2','🚨','Mới','ow-p0')}
      ${kpi('Thông báo điều phối','6','✉','Hôm nay')}
      ${kpi('Cảnh báo SLA','1','▲','Sắp hạn')}
    </div>
    <div class="ow-grid">
      <section class="ow-card">
        <div class="ow-card-head"><h2>Thông báo Điều phối Thẩm quyền</h2><button class="ow-btn" data-action="read">✓ Đọc tất cả</button></div>
        <div class="ow-list">
          <div class="ow-list-item selected"><span class="ow-p0">P0</span><div style="flex:1"><strong>Sự cố cây xanh gãy đổ đứt dây điện chắn đường</strong><small>Đã tạo task liên ngành Cây xanh + Điện lực.</small></div><small>08:45</small></div>
          <div class="ow-list-item"><span class="ow-flow-tag" style="background:#FEE2E2;color:#DC2626">Bảo mật</span><div style="flex:1"><strong>Hồ sơ An toàn & Bảo vệ mới tiếp nhận</strong><small>Đã định tuyến tới Cán bộ chuyên trách bảo vệ trẻ em.</small></div><small>08:30</small></div>
        </div>
      </section>
      <div class="ow-stack">${detail()}</div>
    </div>`;
  }

  function render(){
    shell();
    const host=document.getElementById('content');
    const views={dashboard,listPage,'cong-viec-cua-toi':listPage,'phan-anh-cua-don-vi':unit,'phan-cong-xu-ly':assign,'chuyen-don-vi':transfer,'yeu-cau-bo-sung':supplement,'da-hoan-thanh':done,'bao-cao-cong-viec':report,'thong-bao':notifications};
    host.innerHTML=(views[page]||dashboard)();
    bind();
  }

  function showToast(msg){
    const t=document.getElementById('toast');
    t.textContent=msg;
    t.classList.add('show');
    setTimeout(()=>t.classList.remove('show'),3000);
  }

  function bind(){
    /* Row selection click */
    document.querySelectorAll('#rows tr').forEach(tr=>{
      tr.addEventListener('click',()=>{
        document.querySelectorAll('#rows tr').forEach(x=>x.classList.remove('selected'));
        tr.classList.add('selected');
        selectedIndex = parseInt(tr.dataset.index) || 0;
        const stackDetail = document.querySelector('.ow-stack:last-child');
        if(stackDetail){
          stackDetail.innerHTML = detail();
          bindActions();
        }
      });
    });

    /* Search & Filter by Flow */
    const filterFlow = document.getElementById('filterFlow');
    const filterPriority = document.getElementById('filterPriority');
    const searchInput = document.getElementById('search');

    function applyFilter(){
      const fVal = filterFlow ? filterFlow.value : '';
      const pVal = filterPriority ? filterPriority.value : '';
      const qVal = searchInput ? searchInput.value.toLowerCase() : '';

      document.querySelectorAll('#rows tr').forEach(tr=>{
        const matchF = !fVal || tr.dataset.flow === fVal;
        const matchP = !pVal || tr.dataset.priority === pVal;
        const matchQ = !qVal || tr.textContent.toLowerCase().includes(qVal);
        tr.style.display = (matchF && matchP && matchQ) ? '' : 'none';
      });
    }

    if(filterFlow) filterFlow.addEventListener('change', applyFilter);
    if(filterPriority) filterPriority.addEventListener('change', applyFilter);
    if(searchInput) searchInput.addEventListener('input', applyFilter);

    bindActions();
  }

  function bindActions(){
    document.querySelectorAll('[data-action]').forEach(btn=>{
      btn.addEventListener('click',e=>{
        const a = btn.dataset.action;
        if(a === 'switchFlow'){
          OverlayManager.openModal({
            title: 'Chuyển luồng nghiệp vụ (BPMN Flow Transition)',
            body: `
              <div class="ow-stack">
                <p>Chuyển đổi luồng xử lý cho hồ sơ <b>${rows[selectedIndex][0]}</b> khi phát hiện bản chất pháp lý khác:</p>
                <div class="ow-field">
                  <label>Luồng đích cần chuyển sang *</label>
                  <select id="modalFlowTarget">
                    <option value="F">🚨 Luồng F: Khẩn cấp / Nguy cơ trực tiếp (Cháy nổ, bạo lực)</option>
                    <option value="C">⚖️ Luồng C: Khiếu nại (Quyết định/hành vi hành chính)</option>
                    <option value="D">🛡️ Luồng D: Tố cáo sai phạm (Bảo mật danh tính)</option>
                    <option value="E">🚓 Luồng E: Tố giác / Tin báo về tội phạm</option>
                    <option value="B">💡 Luồng B: Kiến nghị / Góp ý quản lý</option>
                    <option value="A">🛣️ Luồng A: Phản ánh hiện trường dân sinh</option>
                  </select>
                </div>
                <div class="ow-field">
                  <label>Lý do chuyển luồng (Bắt buộc ghi vào Audit Log) *</label>
                  <textarea id="modalFlowReason" placeholder="Nhập lý do chuyển luồng..."></textarea>
                </div>
              </div>
            `,
            footer: `
              <button class="ov-btn" onclick="OverlayManager.closeAll()">Hủy</button>
              <button class="ov-btn primary" onclick="OverlayManager.closeAll();alert('Đã chuyển luồng thành công và ghi nhận lịch sử xử lý!');location.reload();">Xác nhận Chuyển luồng</button>
            `
          });
        }

        if(a === 'emergencyDispatch'){
          OverlayManager.openModal({
            title: '🚨 KÍCH HOẠT ĐIỀU ĐỘNG CỨU NẠN KHẨN CẤP (P0)',
            warn: true,
            body: `
              <p>Đang kích hoạt quy trình fast-track cứu nạn tức thời. Thông báo sẽ được phát tới trực ban <b>114 PCCC & 113 Công an quận Cầu Giấy</b>.</p>
              <div class="ow-field"><label>Ghi chú lệnh điều động</label><textarea>Ưu tiên cứu hộ cứu nạn và khống chế nguy cơ cháy lan.</textarea></div>
            `,
            footer: `
              <button class="ov-btn" onclick="OverlayManager.closeAll()">Hủy</button>
              <button class="ov-btn danger" onclick="OverlayManager.closeAll();alert('ĐÃ PHÁT LỆNH ĐIỀU ĐỘNG KHẨN CẤP THÀNH CÔNG!');">Phát lệnh ngay</button>
            `
          });
        }

        if(a === 'acceptComplaint'){
          OverlayManager.openModal({
            title: 'Thụ lý giải quyết khiếu nại (Luật Khiếu nại)',
            body: '<p>Xác nhận hồ sơ đủ điều kiện thụ lý giải quyết khiếu nại lần 1. Thời hạn giải quyết chuẩn: 30 ngày.</p>',
            footer: '<button class="ov-btn" onclick="OverlayManager.closeAll()">Hủy</button><button class="ov-btn primary" onclick="OverlayManager.closeAll();alert(\'Đã ban hành thông báo thụ lý khiếu nại!\')">Xác nhận thụ lý</button>'
          });
        }

        if(a === 'scheduleHearing'){
          OverlayManager.openModal({
            title: 'Lên lịch Đối thoại trực tiếp với Người khiếu nại',
            body: `
              <div class="ow-field"><label>Thời gian đối thoại</label><input value="08:30 ngày 05/06/2026"></div>
              <div class="ow-field"><label>Địa điểm</label><input value="Phòng tiếp công dân - UBND quận Cầu Giấy"></div>
              <div class="ow-field"><label>Thành phần tham gia</label><input value="Chủ tịch UBND quận, Phòng Tư pháp, Người khiếu nại"></div>
            `,
            footer: '<button class="ov-btn" onclick="OverlayManager.closeAll()">Hủy</button><button class="ov-btn primary" onclick="OverlayManager.closeAll();alert(\'Đã phát hành giấy mời đối thoại!\')">Lưu lịch đối thoại</button>'
          });
        }

        if(a === 'resolveDecision'){
          OverlayManager.openModal({
            title: 'Ban hành Quyết định giải quyết khiếu nại',
            body: '<div class="ow-field"><label>Tải lên văn bản Quyết định (PDF có chữ ký số)</label><input type="file"></div><div class="ow-field"><label>Tóm tắt kết luận</label><textarea>Chấp nhận một phần khiếu nại của công dân và điều chỉnh phương án bồi thường.</textarea></div>',
            footer: '<button class="ov-btn" onclick="OverlayManager.closeAll()">Hủy</button><button class="ov-btn success" onclick="OverlayManager.closeAll();alert(\'Đã ban hành Quyết định giải quyết khiếu nại!\')">Ban hành Quyết định</button>'
          });
        }

        if(a === 'referCrime'){
          OverlayManager.openModal({
            title: 'Chuyển giao Cơ quan Cảnh sát Điều tra (Luồng E)',
            warn: true,
            body: '<p>Vụ việc phát hiện có dấu hiệu vi phạm hình sự. Hồ sơ sẽ được bàn giao sang <b>Cơ quan Cảnh sát Điều tra Công an quận</b> thụ lý theo đúng thẩm quyền.</p><div class="ow-field"><label>Số phiếu bàn giao</label><input value="BG-2026/089-CA"></div>',
            footer: '<button class="ov-btn" onclick="OverlayManager.closeAll()">Hủy</button><button class="ov-btn danger" onclick="OverlayManager.closeAll();alert(\'Đã bàn giao hồ sơ sang Cơ quan Điều tra thành công!\')">Bàn giao ngay</button>'
          });
        }

        if(a === 'completeField'){
          OverlayManager.openModal({
            title: 'Nghiệm thu hoàn tất hiện trường (Luồng A)',
            body: '<div class="ow-field"><label>Ảnh hiện trường sau khi đã xử lý xong</label><input type="file"></div><div class="ow-field"><label>Báo cáo kết quả khắc phục</label><textarea>Đã dặm vá xong toàn bộ các ổ gà, lu lèn phẳng mặt đường và đảm bảo an toàn giao thông thông suốt.</textarea></div>',
            footer: '<button class="ov-btn" onclick="OverlayManager.closeAll()">Hủy</button><button class="ov-btn success" onclick="OverlayManager.closeAll();alert(\'Đã hoàn thành xử lý hiện trường!\')">Nghiệm thu hoàn tất</button>'
          });
        }

        if(a === 'acceptRoute'){
          const curRow = rows[selectedIndex] || rows[0];
          showToast(`✅ Đã 1-Click phê duyệt đề xuất AI! Hồ sơ ${curRow[0]} đã được chuyển sang Bên Xử Lý (${curRow[2]}).`);
        }

        if(a === 'transferAgency'){
          const curRow = rows[selectedIndex] || rows[0];
          OverlayManager.openModal({
            title: '⇄ Chuyển Thẩm Quyền / Re-route Đơn Vị (Luồng 2)',
            body: `
              <div class="ow-stack">
                <p>Điều phối lại hồ sơ <b>${curRow[0]}</b> sang Đơn vị thực thi khác:</p>
                <div class="ow-field">
                  <label>Chọn Đơn vị Bên Xử Lý mới *</label>
                  <select id="modalNewAgency">
                    <option>Công ty Môi trường Đô thị (URENCO) - Nhóm 2</option>
                    <option>UBND Phường Thượng Đình - Nhóm 1</option>
                    <option>Điện lực Đống Đa (EVN) - Nhóm 2</option>
                    <option>Công ty Công viên Cây xanh Hà Nội - Nhóm 2</option>
                    <option>BQL Khu đô thị Royal City - Nhóm 4</option>
                  </select>
                </div>
                <div class="ow-field">
                  <label>Căn cứ pháp lý & Lý do điều phối lại *</label>
                  <textarea placeholder="Ghi rõ lý do chuyển đơn vị..."></textarea>
                </div>
              </div>
            `,
            footer: `
              <button class="ov-btn" onclick="OverlayManager.closeAll()">Hủy</button>
              <button class="ov-btn primary" onclick="OverlayManager.closeAll();alert('Đã chuyển tuyến hồ sơ sang Bên Xử Lý mới thành công!');">Xác nhận chuyển</button>
            `
          });
        }

        if(a === 'assignMulti'){
          showToast('Đã kích hoạt điều phối phối hợp liên ngành (Cây xanh + Điện lực + CSGT)!');
        }

        if(a === 'approveGate'){
          showToast('✓ Cán bộ đã duyệt nghiệm thu kết quả và gửi thông báo hoàn tất cho Người Dân!');
        }

        if(a === 'confirmAssign'){
          showToast('Đã phân công Cơ quan Chủ trì và các Cơ quan Phối hợp thành công!');
        }

        if(a === 'confirmSwitchFlow'){
          showToast('Đã chuyển luồng nghiệp vụ thành công!');
        }
      });
    });
  }

  render();
})();
