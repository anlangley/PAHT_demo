(function () {
  document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="../fidelity.css"><link rel="stylesheet" href="../government-theme.css">');
  const page = document.body.dataset.page || 'home';
  if (page === 'news') document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="../news-fidelity.css">');
  document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="../../shared/platform-theme.css"><link rel="stylesheet" href="../../shared/overlay.css">');
  const sc = document.createElement('script'); sc.src = '../../shared/overlay-manager.js'; sc.async = false; document.head.appendChild(sc);
  const base = page.startsWith('auth') ? '../' : './';
  const root = page.startsWith('auth') ? '../' : '../';

  // 2 Main Branches & Categories Metadata
  const BRANCHES = {
    CIVIL: {
      key: 'CIVIL',
      code: 'PA',
      name: 'Phản ánh Dân sinh & Hiện trường',
      icon: '🛣️',
      badge: 'cp-branch-civil',
      desc: 'Đường sá, rác thải, ngập nước, cây xanh, chiếu sáng công cộng, trật tự vỉa hè, trật tự xây dựng',
      isPublic: true,
      categories: [
        { id: 'duong-sa', name: 'Đường sá & Cầu cống', icon: '▰' },
        { id: 'rac-thai', name: 'Rác thải & Vệ sinh môi trường', icon: '▣' },
        { id: 'den-duong', name: 'Chiếu sáng công cộng', icon: '♟' },
        { id: 'cay-xanh', name: 'Cây xanh & Cảnh quan', icon: '♣' },
        { id: 'giao-thong', name: 'Trật tự Giao thông & Vỉa hè', icon: '▱' },
        { id: 'xay-dung', name: 'Trật tự Xây dựng & Hạ tầng', icon: '⌂' },
        { id: 'khac-dansinh', name: 'Hạ tầng dân sinh khác', icon: '◆' }
      ]
    },
    PROTECTED: {
      key: 'PROTECTED',
      code: 'AT',
      name: 'An toàn, Bảo vệ & Tố giác Nhạy cảm',
      icon: '🛡️',
      badge: 'cp-branch-protected',
      desc: 'Bạo lực học đường, xâm hại/bạo hành trẻ em, đe dọa an toàn tính mạng, tố giác tội phạm (Bảo mật tuyệt đối, không hiện vị trí công khai)',
      isPublic: false,
      categories: [
        { id: 'bao-luc-hoc-duong', name: 'Bạo lực học đường / Môi trường giáo dục', icon: '🎒' },
        { id: 'xam-hai-tre-em', name: 'Bạo hành / Xâm hại trẻ em', icon: '🧒' },
        { id: 'de-doa-tinh-mang', name: 'Đe dọa tính mạng / Hành hung', icon: '⚠️' },
        { id: 'to-giac-toi-pham', name: 'Tố giác / Tin báo có dấu hiệu tội phạm', icon: '🚓' },
        { id: 'xam-hai-tinh-duc', name: 'Xâm hại / Cưỡng ép tình dục', icon: '🔒' }
      ]
    }
  };

  let selectedBranchKey = (new URLSearchParams(window.location.search).get('branch')) || 'CIVIL';
  let selectedCategory = 'duong-sa';

  const reports = [
    ['PA-20260824-00101', 'Ổ gà lớn trên đường Nguyễn Trãi gây nguy hiểm cho người đi đường', 'Phường Thượng Đình, TP. Hà Nội', 'Đang xử lý', 'orange', 'pothole.png', 'CIVIL', 'Đường sá', true],
    ['PA-20260824-00088', 'Rác thải không được thu gom tràn ra vỉa hè ngõ 23 Hoàng Cầu', 'Phường Ô Chợ Dừa, TP. Hà Nội', 'Đã xử lý', 'green', 'garbage.png', 'CIVIL', 'Rác thải', true],
    ['PA-20260824-00076', 'Đèn đường không sáng đoạn trước số 15 phố Láng', 'Phường Láng Thượng, TP. Hà Nội', 'Đang tiếp nhận', '', 'streetlight.png', 'CIVIL', 'Đèn đường', true],
    ['PA-20260824-00065', 'Cây xanh gãy đổ sau mưa lớn chắn lối đi tại Công viên Nghĩa Đô', 'Phường Dịch Vọng, TP. Hà Nội', 'Đã xử lý', 'green', 'fallen-tree.png', 'CIVIL', 'Cây xanh', true],
    ['PA-20260824-00054', 'Công trình xây dựng xả khói bụi và nứt tường nhà dân lân cận', 'Phường Mỹ Đình 1, TP. Hà Nội', 'Đang xử lý', 'orange', 'hero-hanoi.png', 'CIVIL', 'Xây dựng', true],
    ['PA-20260824-00042', 'Biển báo giao thông bị cây rậm che khuất tầm nhìn góc ngã tư', 'Phường Quan Hoa, TP. Hà Nội', 'Đang xử lý', 'orange', 'fallen-tree.png', 'CIVIL', 'Giao thông', true],
    ['AT-20260824-00021', 'Bảo mật: Phản ánh vụ việc bạo lực học đường tại trường THCS', 'Phường Trung Hòa, TP. Hà Nội', 'Đã thụ lý bảo mật', 'green', 'hero-hanoi.png', 'PROTECTED', 'Bạo lực học đường', false],
    ['AT-20260824-00015', 'Bảo mật: Tin báo có dấu hiệu rải đinh bẫy xe máy trên đường vành đai', 'Phường Cầu Diễn, TP. Hà Nội', 'Đang xác minh', 'orange', 'hero-hanoi.png', 'PROTECTED', 'Tin báo tội phạm', false]
  ];

  const PAGE_SIZE = 6;
  let cpCurrentPage = 1;
  const href = (slug) => `${root}${slug}/index.html`;

  function header(active) {
    return `<header class="cp-header">
      <div class="cp-header-inner">
        <a class="cp-brand" href="${href('trang-chu')}">
          <span class="cp-logo"><svg viewBox="0 0 52 52" aria-hidden="true"><path d="M5 23 26 6l21 17M9 21v25h34V21M18 43V29h16v14"/><circle cx="22" cy="25" r="3"/><circle cx="30" cy="25" r="3"/></svg></span>
          <span>CỔNG TIẾP NHẬN PHẢN ÁNH</span>
        </a>
        <nav class="cp-nav">
          <a class="${active === 'home' ? 'active' : ''}" href="${href('trang-chu')}">Trang chủ</a>
          <a class="${active === 'news' ? 'active' : ''}" href="${href('tin-tuc')}">Tin tức & Hướng dẫn</a>
          <a class="${active === 'reports' ? 'active' : ''}" href="${href('tra-cuu-phan-anh')}">Tra cứu hồ sơ</a>
          <a class="${active === 'map' ? 'active' : ''}" href="${href('ban-do')}">Bản đồ số</a>
          <a class="${active === 'mine' ? 'active' : ''}" href="${href('phan-anh-cua-toi')}">Phản ánh của tôi</a>
        </nav>
        <div class="cp-actions">
          <a class="cp-btn cp-btn-sos" href="${href('gui-phan-anh')}?branch=PROTECTED#danger-check" title="Kênh hỗ trợ khẩn cấp / Gọi 111, 113, 114, 115">🚨 Hotline SOS</a>
          <a class="cp-btn cp-btn-primary" href="${href('gui-phan-anh')}">＋ <span>Gửi phản ánh</span></a>
          <a class="cp-avatar" href="${href('phan-anh-cua-toi')}" aria-label="Tài khoản cá nhân">A</a>
        </div>
      </div>
    </header>`;
  }

  const photoFiles = ['pothole.png', 'garbage.png', 'streetlight.png', 'fallen-tree.png'];
  let photoIndex = 0;
  const photo = (name, alt = 'Ảnh minh họa hiện trường') => `<img class="cp-photo" src="../assets/${name || photoFiles[photoIndex++ % photoFiles.length]}" alt="${alt}">`;

  function pager(totalItems, currentPage, pagerId) {
    const pages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
    const p = Math.min(currentPage, pages);
    let btns = [];
    btns.push(`<button class="cp-page" data-page-action="prev" data-pager="${pagerId}" ${p <= 1 ? 'disabled' : ''}>‹</button>`);
    const visible = [...new Set([1, p - 1, p, p + 1, pages])].filter(x => x > 0 && x <= pages).sort((a, b) => a - b);
    visible.forEach((pg, i) => {
      if (i > 0 && pg - visible[i - 1] > 1) btns.push(`<button class="cp-page" disabled>…</button>`);
      btns.push(`<button class="cp-page ${pg === p ? 'active' : ''}" data-page-num="${pg}" data-pager="${pagerId}">${pg}</button>`);
    });
    btns.push(`<button class="cp-page" data-page-action="next" data-pager="${pagerId}" ${p >= pages ? 'disabled' : ''}>›</button>`);
    return `<div class="cp-pagination" data-pager-container="${pagerId}"><span class="cp-meta" style="margin-right:auto">Trang ${p}/${pages} · ${totalItems} kết quả</span>${btns.join('')}</div>`;
  }

  function dangerBanner() {
    return `<div class="cp-safety-banner" id="danger-check">
      <div class="cp-safety-icon">🚨</div>
      <div class="cp-safety-body">
        <b>BẠN HOẶC NGƯỜI THÂN CÓ ĐANG GẶP NGUY HIỂM TÍNH MẠNG TRỰC TIẾP?</b>
        <p>Nếu sự việc đang diễn ra cần ứng cứu khẩn cấp, xin vui lòng gọi ngay đường dây nóng chuyên trách trước khi nhập form:</p>
        <div class="cp-safety-hotlines">
          <a href="tel:111">🧒 Bảo vệ trẻ em: 111</a>
          <a href="tel:113">🚓 Cảnh sát / Trật tự: 113</a>
          <a href="tel:114">🔥 Cứu hỏa / Cứu nạn: 114</a>
          <a href="tel:115">🚑 Cấp cứu Y tế: 115</a>
        </div>
      </div>
    </div>`;
  }

  function home() {
    const publicReports = reports.filter(r => r[8]);
    return `${header('home')}<main class="cp-main">
      <div class="cp-grid cp-hero-grid">
        <section class="cp-card cp-hero">
          <h1>Một Cửa Tiếp Nhận Phản Ánh Của Người Dân Toàn Quốc</h1>
          <p>Hệ thống tự động phân loại bằng AI và định tuyến theo địa bàn 02 cấp (Tỉnh ↔ Xã) cùng cơ quan quản lý chuyên trách. Người dân không cần tự tìm cơ quan thụ lý.</p>
          <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:16px">
            <a class="cp-btn cp-btn-primary" href="${href('gui-phan-anh')}?branch=CIVIL">🛣️ Gửi Phản ánh Dân sinh</a>
            <a class="cp-btn cp-btn-sos" href="${href('gui-phan-anh')}?branch=PROTECTED">🛡️ Báo An toàn & Bảo vệ (Bảo mật)</a>
          </div>
        </section>
        <aside class="cp-card cp-news">
          <div class="cp-section-head"><h2>Hai Nhánh Tiếp Nhận Chính</h2></div>
          <div style="display:flex;flex-direction:column;gap:12px">
            <div class="cp-branch-preview-card" style="border:1px solid #93C5FD;background:#EFF6FF;padding:14px;border-radius:8px">
              <div style="display:flex;align-items:center;gap:8px">
                <span style="font-size:24px">🛣️</span>
                <div><b>Phản ánh Dân sinh & Hiện trường</b><div class="cp-meta">Công khai có kiểm duyệt trên bản đồ đô thị</div></div>
              </div>
              <p style="font-size:12px;margin:8px 0 0;color:var(--cp-muted)">Đường sá, rác thải, ngập nước, cây xanh, chiếu sáng, trật tự xây dựng...</p>
            </div>
            <div class="cp-branch-preview-card" style="border:1px solid #FCA5A5;background:#FFF5F5;padding:14px;border-radius:8px">
              <div style="display:flex;align-items:center;gap:8px">
                <span style="font-size:24px">🛡️</span>
                <div><b>An toàn, Bảo vệ & Tố giác Nhạy cảm</b><div class="cp-meta" style="color:#DC2626">Bảo mật tuyệt đối danh tính · Không hiện pin bản đồ</div></div>
              </div>
              <p style="font-size:12px;margin:8px 0 0;color:var(--cp-muted)">Bạo lực học đường, bạo hành/xâm hại trẻ em, đe dọa an toàn, tin báo tội phạm...</p>
            </div>
          </div>
        </aside>
      </div>

      <section class="cp-card cp-categories" style="margin-top:20px">
        ${BRANCHES.CIVIL.categories.map((c) => `
          <div class="cp-category" style="cursor:pointer" onclick="location.href='${href('gui-phan-anh')}?branch=CIVIL&cat=${c.id}'">
            <i>${c.icon}</i>
            <b>${c.name}</b>
          </div>
        `).join('')}
      </section>

      <div class="cp-section-head" style="margin-top:28px">
        <h2>Phản ánh dân sinh mới nhất trên địa bàn</h2>
        <a class="cp-link" href="${href('tra-cuu-phan-anh')}">Xem tất cả kết quả →</a>
      </div>
      <section class="cp-grid cp-grid-3">
        ${publicReports.slice(0, 3).map(r => `
          <article class="cp-card cp-report" style="cursor:pointer" onclick="location.href='${href('chi-tiet-phan-anh')}?id=${r[0]}'">
            ${photo(r[5], r[1])}
            <div class="cp-report-body">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
                <span class="cp-badge">${r[7]}</span>
                <span class="cp-badge ${r[4]}">${r[3]}</span>
              </div>
              <h3 style="font-size:15px;margin:0 0 8px">${r[1]}</h3>
              <div class="cp-meta">⌖ ${r[2]} · Mã: ${r[0]}</div>
            </div>
          </article>
        `).join('')}
      </section>
    </main>`;
  }

  function stepper(n) {
    return `<div class="cp-stepper">
      ${['Chọn nhánh & Danh mục', 'Mô tả & Chứng cứ', 'Vị trí hiện trường', 'Xác nhận & Gửi'].map((x, i) => `
        <div class="cp-step ${i + 1 < n ? 'done' : ''} ${i + 1 === n ? 'active' : ''}">
          <i>${i + 1 < n ? '✓' : i + 1}</i>
          <span>${x}</span>
        </div>
      `).join('')}
    </div>`;
  }

  function submit() {
    const currentParam = (new URLSearchParams(window.location.search).get('branch')) || selectedBranchKey;
    selectedBranchKey = currentParam;

    return `${header('reports')}<main class="cp-main">
      <section class="cp-card cp-form">
        ${stepper(1)}
        <h1 class="cp-title">Bước 1: Chọn đúng nhánh nghiệp vụ phản ánh</h1>
        <p class="cp-subtitle">Hệ thống phân định 02 nhánh tiếp nhận rõ ràng để bảo vệ quyền riêng tư và chuyển đúng thẩm quyền cơ quan xử lý.</p>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:20px 0">
          <div class="cp-flow-card ${selectedBranchKey === 'CIVIL' ? 'selected' : ''}" data-branch-select="CIVIL" style="cursor:pointer">
            <div class="cp-flow-card-head">
              <div class="cp-flow-card-icon" style="background:#EFF6FF;color:#1E40AF">🛣️</div>
              <div>
                <span class="cp-badge" style="background:#EFF6FF;color:#1D4ED8">Nhánh Dân sinh</span>
                <h3 style="margin:4px 0">Phản ánh Dân sinh & Đô thị</h3>
              </div>
            </div>
            <p style="font-size:13px;color:var(--cp-muted);line-height:1.5">${BRANCHES.CIVIL.desc}</p>
            <div style="font-size:12px;color:#15803D;font-weight:600;margin-top:8px">✓ Được phép công khai có kiểm duyệt trên bản đồ cộng đồng</div>
          </div>

          <div class="cp-flow-card ${selectedBranchKey === 'PROTECTED' ? 'selected' : ''}" data-branch-select="PROTECTED" style="cursor:pointer;border-color:${selectedBranchKey === 'PROTECTED' ? '#DC2626' : 'var(--cp-border)'}">
            <div class="cp-flow-card-head">
              <div class="cp-flow-card-icon" style="background:#FEF2F2;color:#DC2626">🛡️</div>
              <div>
                <span class="cp-badge" style="background:#FEF2F2;color:#DC2626">Nhánh Bảo vệ & Bảo mật</span>
                <h3 style="margin:4px 0">An toàn, Trẻ em & Tố giác</h3>
              </div>
            </div>
            <p style="font-size:13px;color:var(--cp-muted);line-height:1.5">${BRANCHES.PROTECTED.desc}</p>
            <div style="font-size:12px;color:#DC2626;font-weight:600;margin-top:8px">🔒 Bảo mật tuyệt đối · Không ghim vị trí công khai · Chuyển tuyến đặc thù</div>
          </div>
        </div>

        ${selectedBranchKey === 'PROTECTED' ? dangerBanner() : ''}

        <div class="cp-field" style="margin-top:20px">
          <label>Chọn danh mục chi tiết sự việc *</label>
          <div style="display:grid;grid-template-columns:repeat(auto-fill, minmax(220px, 1fr));gap:10px">
            ${BRANCHES[selectedBranchKey].categories.map((c, i) => `
              <label style="display:flex;align-items:center;gap:10px;padding:12px;border:1px solid var(--cp-border);border-radius:8px;cursor:pointer;background:#fff">
                <input type="radio" name="catRadio" value="${c.id}" ${i === 0 ? 'checked' : ''}>
                <span>${c.icon} <b>${c.name}</b></span>
              </label>
            `).join('')}
          </div>
        </div>

        <div class="cp-form-actions">
          <button class="cp-btn cp-btn-primary" data-next="description">Tiếp tục Bước 2: Mô tả thông tin →</button>
        </div>
      </section>
    </main>`;
  }

  function description() {
    const isProtected = selectedBranchKey === 'PROTECTED';
    return `${header('reports')}<main class="cp-main">
      <section class="cp-card cp-form">
        ${stepper(2)}
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">
          <h1 class="cp-title" style="margin:0">${isProtected ? '🛡️' : '🛣️'} Bước 2: Mô tả chi tiết & Cung cấp bằng chứng</h1>
          <button class="cp-btn" data-next="submit">Đổi nhánh khác</button>
        </div>

        ${isProtected ? `
          <div class="cp-card" style="padding:16px;background:#FFF5F5;border:1px dashed #DC2626;margin-bottom:20px">
            <b style="color:#DC2626">🔒 Chế độ Bảo vệ & Tối thiểu hóa dữ liệu nhận diện</b>
            <p style="font-size:13px;margin:6px 0;color:var(--cp-text)">Thông tin này được lưu trữ trong kho dữ liệu bảo vệ riêng biệt. AI chỉ hỗ trợ nhận diện mức độ khẩn cấp, không tự ý đưa ra kết luận pháp lý.</p>
          </div>
          <div class="cp-field" style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
            <div>
              <label>Đối tượng cần được bảo vệ *</label>
              <select class="cp-control" style="width:100%">
                <option>Trẻ em / Học sinh</option>
                <option>Bản thân tôi</option>
                <option>Người thân / Nạn nhân khác</option>
                <option>Cộng đồng dân cư</option>
              </select>
            </div>
            <div>
              <label>Mức độ nguy cơ hiện tại *</label>
              <select class="cp-control" style="width:100%">
                <option>Đang xảy ra nguy cơ trực tiếp</option>
                <option>Có nguy cơ tái diễn / Bị đe dọa tiếp tục</option>
                <option>Sự việc đã xảy ra trong quá khứ</option>
              </select>
            </div>
          </div>
          <div class="cp-field" style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
            <div>
              <label>Phương thức liên hệ an toàn với bạn *</label>
              <select class="cp-control" style="width:100%">
                <option>Chỉ nhắn tin SMS / Không gọi điện thoại</option>
                <option>Có thể gọi điện thoại trong khung giờ an toàn</option>
                <option>Chỉ trao đổi qua hòm thư điện tử bảo mật</option>
              </select>
            </div>
            <div>
              <label>Khung giờ liên hệ an toàn nhất</label>
              <input class="cp-input" placeholder="VD: Sau 18h00 hoặc Thứ 7, CN..." value="Từ 18:00 - 20:00 hàng ngày">
            </div>
          </div>
        ` : ''}

        <div id="safetyWarningAlert" style="display:none" class="cp-safety-banner">
          <div class="cp-safety-icon">⚠️</div>
          <div class="cp-safety-body">
            <b>Phát hiện dấu hiệu khẩn cấp trong nội dung bạn đang nhập!</b>
            <p>Nếu có nguy hiểm đe dọa trực tiếp tính mạng, xin hãy bấm gọi đường dây nóng ngay lập tức.</p>
            <div class="cp-safety-hotlines">
              <a href="tel:113">🚓 Gọi 113</a>
              <a href="tel:111">🧒 Gọi 111</a>
              <a href="tel:114">🔥 Gọi 114</a>
            </div>
          </div>
        </div>

        <div class="cp-field">
          <label>Tiêu đề phản ánh *</label>
          <input class="cp-input" id="cpTitleInput" value="${isProtected ? 'Bảo mật: Phản ánh hành vi bạo lực học đường và đe dọa sau giờ học' : 'Ổ gà lớn trên đường Nguyễn Trãi gây nguy hiểm cho người đi đường'}" maxlength="150">
        </div>

        <div class="cp-field">
          <label>Nội dung mô tả chi tiết sự việc *</label>
          <textarea class="cp-textarea" id="cpDescInput">${isProtected ? 'Tại khu vực cổng phụ trường THCS có nhóm đối tượng thường xuyên chặn đầu xe, đe dọa và đánh hội đồng học sinh sau giờ tan học. Đề nghị cơ quan chức năng và nhà trường có biện pháp can thiệp khẩn trương bảo vệ an toàn cho các em.' : 'Khu vực trước số nhà 120 Nguyễn Trãi có hố sâu đọng nước trơn trượt tiềm ẩn nguy cơ tai nạn giao thông cho người đi xe máy.'}</textarea>
        </div>

        <div class="cp-field" style="margin-top:16px">
          <label>Hình ảnh, video, tài liệu minh chứng (nếu có)</label>
          <div class="cp-upload-grid">
            ${[1, 2].map(() => photo()).join('')}
            <button class="cp-upload" data-upload>＋<br>Tải ảnh/video lên</button>
          </div>
          <div class="cp-meta">Định dạng JPG, PNG, MP4, PDF · Tối đa 25MB · Dữ liệu được rà soát mã độc và mã hóa an toàn.</div>
        </div>

        <div class="cp-card" style="padding:14px;background:#F0FDF4;border:1px solid #BBF7D0;margin-top:16px">
          <div style="display:flex;align-items:center;gap:8px">
            <span style="font-size:18px">🤖</span>
            <b style="color:#166534">AI Triage Preview:</b>
            <span class="cp-badge" style="background:#DCFCE7;color:#15803D">${isProtected ? 'Nhận diện: An toàn học đường (Urgent: Cao)' : 'Nhận diện: Hạ tầng giao thông (Confidence: 94%)'}</span>
          </div>
        </div>

        <div class="cp-form-actions">
          <button class="cp-btn" data-next="submit">← Quay lại</button>
          <a class="cp-btn cp-btn-primary" href="${href('chon-vi-tri')}">Tiếp tục Bước 3: Vị trí hiện trường →</a>
        </div>
      </section>
    </main>`;
  }

  function location() {
    const isProtected = selectedBranchKey === 'PROTECTED';
    return `${header('reports')}<main class="cp-main">
      <section class="cp-card cp-form">
        ${stepper(3)}
        <h1 class="cp-title">Bước 3: Xác định vị trí xảy ra sự việc (Địa bàn 02 cấp)</h1>
        <p class="cp-subtitle">Hệ thống định tuyến theo <b>nơi xảy ra sự việc</b> và <b>đơn vị quản lý tài sản</b>, không định tuyến theo nơi cư trú của người gửi.</p>

        <div class="cp-card" style="padding:14px;background:#EFF6FF;border:1px solid #BFDBFE;margin:16px 0">
          <b>⌖ Phân định địa bàn hành chính 02 cấp (Luật 72/2025/QH15):</b>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:8px">
            <div>
              <label style="font-size:12px;font-weight:600">Tỉnh / Thành phố trực thuộc TW *</label>
              <select class="cp-control" style="width:100%"><option selected>Thành phố Hà Nội</option><option>Thành phố Hồ Chí Minh</option><option>Thành phố Đà Nẵng</option><option>Tỉnh Quảng Ninh</option></select>
            </div>
            <div>
              <label style="font-size:12px;font-weight:600">Xã / Phường / Đơn vị trực thuộc *</label>
              <select class="cp-control" style="width:100%"><option selected>Phường Thượng Đình</option><option>Phường Ô Chợ Dừa</option><option>Phường Dịch Vọng</option><option>Phường Trung Hòa</option></select>
            </div>
          </div>
        </div>

        <div class="cp-field">
          <label>Phương thức chọn vị trí</label>
          <div style="display:flex;gap:20px;margin-bottom:8px">
            <label><input type="radio" name="locType" checked> Sử dụng vị trí GPS hiện tại</label>
            <label><input type="radio" name="locType"> Chọn điểm chính xác trên bản đồ</label>
          </div>
        </div>

        <div class="cp-map" style="height:280px">
          <span class="cp-map-pin">●</span>
          ${isProtected ? '<div style="position:absolute;bottom:12px;left:12px;background:rgba(220,38,38,0.9);color:#fff;padding:6px 12px;border-radius:6px;font-size:12px">🔒 Vị trí này sẽ được bảo mật, KHÔNG hiển thị trên bản đồ công khai</div>' : ''}
        </div>
        <p class="cp-meta" style="margin-top:8px">⌖ Tuyến đường Nguyễn Trãi, Phường Thượng Đình, TP. Hà Nội (Tọa độ: 20.9984, 105.8152)</p>

        <div class="cp-form-actions">
          <button class="cp-btn" data-next="description">← Quay lại</button>
          <button class="cp-btn cp-btn-primary" data-next="confirm">Tiếp tục Bước 4: Xác nhận gửi →</button>
        </div>
      </section>
    </main>`;
  }

  function confirm() {
    const isProtected = selectedBranchKey === 'PROTECTED';
    const codePrefix = isProtected ? 'AT-20260824' : 'PA-20260824';

    return `${header('reports')}<main class="cp-main">
      <section class="cp-card cp-form">
        ${stepper(4)}
        <h1 class="cp-title">Bước 4: Kiểm tra và Xác nhận gửi hồ sơ</h1>
        
        <div class="cp-card" style="padding:16px;background:var(--cp-soft);margin:16px 0">
          <b>ℹ️ Nguyên tắc định tuyến một cửa toàn quốc:</b>
          <p class="cp-subtitle" style="font-size:13px">Hệ thống sẽ tự động chuyển tiếp hồ sơ đến đúng cơ quan có thẩm quyền tại địa phương/bộ ngành. Bạn sẽ được cấp mã định danh duy nhất để theo dõi tiến độ giải quyết xuyên suốt.</p>
        </div>

        <div style="border-top:1px solid var(--cp-border)">
          ${[
            ['Nhánh tiếp nhận', isProtected ? '<span class="cp-badge" style="background:#FEE2E2;color:#DC2626">🛡️ An toàn & Bảo vệ (Bảo mật)</span>' : '<span class="cp-badge" style="background:#DBEAFE;color:#1E40AF">🛣️ Phản ánh Dân sinh (Công khai có kiểm duyệt)</span>'],
            ['Mã dự kiến', `<b>${codePrefix}-XXXXXX</b>`],
            ['Tiêu đề', isProtected ? 'Bảo mật: Phản ánh hành vi bạo lực học đường và đe dọa sau giờ học' : 'Ổ gà lớn trên đường Nguyễn Trãi gây nguy hiểm cho người đi đường'],
            ['Địa bàn xảy ra', 'Phường Thượng Đình, TP. Hà Nội'],
            ['Chế độ hiển thị', isProtected ? '🔒 <b>Strict Private</b> (Không ghim pin trên bản đồ cộng đồng, ẩn danh tính người báo)' : '🌐 <b>Công khai có kiểm duyệt</b> (Hiển thị tiến độ và kết quả trên cổng đô thị)']
          ].map(x => `<div style="display:grid;grid-template-columns:200px 1fr;gap:16px;padding:14px 0;border-bottom:1px solid var(--cp-border)"><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}
        </div>

        <div class="cp-field" style="margin-top:20px">
          <label><input type="checkbox" checked> Tôi cam đoan các thông tin và hình ảnh phản ánh trên là đúng sự thật và hoàn toàn chịu trách nhiệm trước pháp luật.</label>
        </div>

        <div class="cp-form-actions">
          <a class="cp-btn" href="${href('chon-vi-tri')}">← Quay lại vị trí</a>
          <a class="cp-btn cp-btn-primary" href="${href('gui-thanh-cong')}?branch=${selectedBranchKey}">🚀 Xác nhận Gửi phản ánh</a>
        </div>
      </section>
    </main>`;
  }

  function success() {
    const isProtected = selectedBranchKey === 'PROTECTED';
    const code = isProtected ? 'AT-20260825-000321' : 'PA-20260825-001245';

    return `${header('')}<main class="cp-main">
      <section class="cp-card cp-success" style="max-width:760px;margin:auto">
        <div class="cp-success-icon">✓</div>
        <h1 class="cp-title" style="color:var(--cp-success)">Gửi hồ sơ phản ánh thành công!</h1>
        <p class="cp-subtitle">Hệ thống một cửa quốc gia đã tiếp nhận và đang thực hiện phân tích, định tuyến theo thẩm quyền.</p>

        <div class="cp-code">
          <small style="display:block;font-size:13px;color:var(--cp-muted);font-weight:600">MÃ HỒ SƠ TRA CỨU CỦA BẠN</small>
          ${code}
        </div>

        <!-- Live Status Tracker khi vừa gửi (Mục 1.1 & 5.1 phantich.md) -->
        <div class="cp-card" style="padding:20px;text-align:left;background:#FAF5FF;border:1px solid #E9D5FF;margin:24px 0">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
            <b style="color:#6B21A8;font-size:15px">⚡ TIẾN TRÌNH XỬ LÝ TỨC THÌ (LIVE STATUS TRACKER)</b>
            <span class="cp-badge" style="background:#F3E8FF;color:#7E22CE">Thời gian thực</span>
          </div>

          <div style="display:flex;flex-direction:column;gap:14px">
            <div style="display:flex;align-items:flex-start;gap:12px">
              <span style="background:#15803D;color:#fff;width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;flex-shrink:0">✓</span>
              <div>
                <b>1. Người dân gửi thông tin & ảnh hiện trường</b>
                <div style="font-size:12px;color:var(--cp-muted)">Đã lưu trữ dữ liệu an toàn vào hệ thống lúc 10:15:30.</div>
              </div>
            </div>

            <div style="display:flex;align-items:flex-start;gap:12px">
              <span style="background:#9333EA;color:#fff;width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;flex-shrink:0">🤖</span>
              <div>
                <b style="color:#7E22CE">2. AI + Algorithm + Flow Engine phân tích (Đã xong)</b>
                <div style="font-size:12px;color:#4B5563;margin-top:2px">
                  • <b>Phân loại luồng:</b> <span class="cp-badge" style="background:#EFF6FF;color:#1D4ED8">${isProtected ? 'Luồng F - Khẩn cấp / Bảo vệ đặc biệt' : 'Luồng A - Phản ánh Hiện trường Dân sinh'}</span><br>
                  • <b>Đơn vị đề xuất:</b> ${isProtected ? 'Lực lượng chuyên trách 111 / Công an' : 'Công ty Môi trường Đô thị (URENCO) & UBND Phường Thượng Đình'}<br>
                  • <b>SLA cam kết:</b> ${isProtected ? '15 phút (P0)' : '24 giờ (P2)'}
                </div>
              </div>
            </div>

            <div style="display:flex;align-items:flex-start;gap:12px">
              <span style="background:#F59E0B;color:#fff;width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;flex-shrink:0">⏳</span>
              <div>
                <b style="color:#B45309">3. Chuyển Cổng Trung Gian (Cán bộ điều phối đang duyệt)</b>
                <div style="font-size:12px;color:var(--cp-muted)">Đang chờ Cán bộ Trung tâm 1-Click Duyệt chuyển sang Đơn vị thực thi.</div>
              </div>
            </div>
          </div>
        </div>

        <div class="cp-form-actions" style="justify-content:center;gap:16px">
          <a class="cp-btn cp-btn-primary" href="${href('chi-tiet-phan-anh')}?id=${code}">🔍 Theo dõi tiến độ chi tiết hồ sơ này</a>
          <a class="cp-btn" href="${href('phan-anh-cua-toi')}">Phản ánh của tôi</a>
          <a class="cp-btn" href="${href('trang-chu')}">⌂ Về trang chủ</a>
        </div>
      </section>
    </main>`;
  }

  function list() {
    cpCurrentPage = 1;
    const publicReports = reports.filter(r => r[8]);
    return `${header('reports')}<main class="cp-main">
      <h1 class="cp-title">Tra cứu hồ sơ & Phản ánh cộng đồng</h1>
      <p class="cp-subtitle">Theo dõi tình trạng xử lý các phản ánh dân sinh công khai và tra cứu an toàn các hồ sơ bảo mật.</p>

      <div class="cp-toolbar">
        <div class="cp-tabs" id="reportTabs">
          <button class="active" data-tab-branch="CIVIL">🛣️ Phản ánh Dân sinh công khai</button>
          <button data-tab-branch="PROTECTED" style="color:#DC2626">🔒 Tra cứu An toàn & Bảo vệ</button>
        </div>
        <div>
          <select class="cp-control" id="reportArea">
            <option value="">Tất cả địa bàn</option>
            <option>Phường Thượng Đình</option>
            <option>Phường Ô Chợ Dừa</option>
            <option>Phường Dịch Vọng</option>
            <option>Phường Mỹ Đình 1</option>
          </select>
        </div>
      </div>

      <div id="secureLookupBox" style="display:none" class="cp-card" style="padding:24px;margin-bottom:20px;border:2px dashed #DC2626;background:#FFF5F5">
        <div class="cp-privacy-box">
          <span style="font-size:24px">🔒</span>
          <div>
            <b style="color:#DC2626">Khu vực Tra cứu An toàn & Bảo mật cao (Mã AT-xxxx)</b>
            <p style="font-size:13px;margin:4px 0">Để bảo vệ thông tin nạn nhân và bí mật nghiệp vụ, vui lòng nhập chính xác <b>Mã hồ sơ</b> cùng <b>Số điện thoại / Mã OTP</b> đã đăng ký.</p>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr auto;gap:12px;margin-top:14px">
          <input class="cp-input" placeholder="Nhập Mã hồ sơ (VD: AT-20260824-000321)...">
          <input class="cp-input" placeholder="Số điện thoại hoặc Mã OTP xác thực...">
          <button class="cp-btn cp-btn-primary" data-toast="Đang xác thực quyền truy cập bảo mật...">Tra cứu an toàn</button>
        </div>
      </div>

      <section class="cp-grid cp-grid-3 cp-report-grid" id="reportGrid">
        ${publicReports.map((r, i) => `
          <a class="cp-card cp-report" href="${href('chi-tiet-phan-anh')}?id=${r[0]}" data-branch="${r[6]}" data-status="${r[3]}" data-area="${r[2]}" data-page-item="reports" style="color:inherit;text-decoration:none;${i >= PAGE_SIZE ? 'display:none' : ''}">
            ${photo(r[5], r[1])}
            <div class="cp-report-body">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
                <span class="cp-badge">${r[7]}</span>
                <span class="cp-badge ${r[4]}">${r[3]}</span>
              </div>
              <h3 style="font-size:15px;margin:0 0 8px">${r[1]}</h3>
              <div class="cp-meta">⌖ ${r[2]}<br>Mã: ${r[0]} · ◷ Hôm nay</div>
            </div>
          </a>
        `).join('')}
      </section>
      ${pager(publicReports.length, 1, 'reports')}
    </main>`;
  }

  function map() {
    return `${header('map')}<main class="cp-main">
      <div class="cp-toolbar">
        <div>
          <h1 class="cp-title">Bản đồ số phản ánh hiện trường</h1>
          <p class="cp-subtitle">Hiển thị trực quan các phản ánh dân sinh công khai trên toàn quốc (Tuyệt đối không hiển thị hồ sơ nhạy cảm).</p>
        </div>
        <div>
          <select class="cp-control">
            <option>Tất cả lĩnh vực dân sinh</option>
            <option>Đường sá & Cầu cống</option>
            <option>Rác thải & Môi trường</option>
            <option>Chiếu sáng công cộng</option>
            <option>Cây xanh đô thị</option>
          </select>
        </div>
      </div>
      <div class="cp-grid cp-map-layout">
        <aside class="cp-card cp-map-panel">
          <h2>Tình trạng xử lý</h2>
          ${[['Đang tiếp nhận', '128'], ['Đang xử lý', '76'], ['Đã hoàn thành', '215']].map(x => `<p>● ${x[0]} <b style="float:right">${x[1]}</b></p>`).join('')}
          <hr>
          <div style="padding:10px;background:#EFF6FF;border-radius:6px;font-size:12px;color:#1E40AF">
            🛡️ <b>Chính sách bảo mật:</b><br>Hồ sơ An toàn & Bảo vệ được ẩn hoàn toàn khỏi bản đồ công khai.
          </div>
        </aside>
        <section>
          <div class="cp-map"><span class="cp-map-pin">●</span></div>
          <div class="cp-card cp-map-stats">
            <div><span class="cp-meta">Tổng phản ánh công khai</span><h2>419</h2></div>
            <div><span class="cp-meta">Đang tiếp nhận</span><h2>128</h2></div>
            <div><span class="cp-meta">Đang xử lý</span><h2>76</h2></div>
            <div><span class="cp-meta">Đã hoàn tất</span><h2>215</h2></div>
          </div>
        </section>
      </div>
    </main>`;
  }

  let isAppealedState = false;

  function detail() {
    const reportId = (new URLSearchParams(window.location.search).get('id')) || 'PA-20260824-00101';
    const isProtected = reportId.startsWith('AT');

    return `${header('reports')}<main class="cp-main">
      <a class="cp-link" href="${href('tra-cuu-phan-anh')}">← Quay lại danh sách hồ sơ</a>
      <div class="cp-grid cp-detail" style="margin-top:16px">
        <article class="cp-card cp-detail-main">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
            <span class="cp-badge" style="${isProtected ? 'background:#FEE2E2;color:#DC2626' : 'background:#DBEAFE;color:#1E40AF'}">${isProtected ? '🛡️ Luồng F - An toàn & Bảo vệ' : '🛣️ Luồng A - Hiện trường Dân sinh'}</span>
            <span class="cp-badge ${isAppealedState ? 'orange' : 'green'}" id="detailStatusBadge">${isAppealedState ? '⚠️ Đang thụ lý khiếu nại kết quả (Mở lại hồ sơ)' : 'Đã xử lý - Chờ nghiệm thu'}</span>
          </div>
          <h1 class="cp-title">${isProtected ? 'Hồ sơ xác minh và bảo vệ an toàn học đường' : 'Ổ gà lớn trên đường Nguyễn Trãi gây nguy hiểm cho người đi đường'}</h1>
          <p class="cp-meta">Mã hồ sơ: <b>${reportId}</b> · Tiếp nhận: 24/08/2026 08:30 · Địa bàn: Phường Thượng Đình, TP. Hà Nội</p>
          
          ${photo('pothole.png')}
          
          <h2 style="margin-top:20px">Mô tả sự việc</h2>
          <p>${isProtected ? 'Nội dung phản ánh được bảo mật theo quy định bảo vệ trẻ em và an toàn học đường.' : 'Mặt đường Nguyễn Trãi xuất hiện ổ gà sâu đọng nước trơn trượt, tiềm ẩn nguy cơ tai nạn giao thông nghiêm trọng cho người đi xe máy.'}</p>
          
          <h2 style="margin-top:20px">Kết quả xử lý & Bằng chứng nghiệm thu (Proof of Work)</h2>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:12px 0">
            <div><span class="cp-meta">Ảnh trước khi xử lý (Before):</span>${photo('pothole.png')}</div>
            <div><span class="cp-meta">Ảnh sau khi hoàn thành (After):</span>${photo('pothole.png')}</div>
          </div>
          
          <div class="cp-card" style="padding:16px;background:${isAppealedState ? '#FEF2F2;border-color:#FCA5A5' : '#F0FDF4;border-color:#86EFAC'}">
            ${isAppealedState ? `
              <b style="color:#DC2626">⚠️ Bạn đã gửi Khiếu nại kết quả xử lý (Hồ sơ đã được Re-open).</b>
              <p style="font-size:13px;margin:6px 0;color:#7F1D1D">Cổng Trung Gian đã nhận được cảnh báo và đang chỉ đạo Thanh tra / Cơ quan chủ trì kiểm tra thực địa lại.</p>
            ` : `
              <b style="color:#166534">✓ Đơn vị thực thi (Bên thứ 3: URENCO / Đơn vị duy tu) đã báo cáo hoàn thành hiện trường.</b>
              <div style="margin-top:12px">
                <span class="cp-meta">Vui lòng đánh giá mức độ hài lòng hoặc khiếu nại nếu kết quả chưa đạt:</span>
                <div style="display:flex;align-items:center;justify-content:space-between;margin-top:8px;flex-wrap:wrap;gap:10px">
                  <div style="font-size:22px;color:#F59E0B;cursor:pointer" id="starRating">★★★★★ <small style="color:var(--cp-text);font-size:12px">(Bấm sao để đánh giá)</small></div>
                  <button class="cp-btn cp-btn-sos" style="background:#EF4444;font-size:12px" id="btnOpenAppeal">⚠️ Khiếu nại kết quả / Chưa hoàn thành</button>
                </div>
              </div>
            `}
          </div>
        </article>

        <aside class="cp-detail-side">
          <section class="cp-card">
            <h2>Tiến trình vòng đời 6 bước (Milestone Timeline)</h2>
            <div class="cp-timeline">
              <div class="cp-timeline-item" style="border-left:2px solid #15803D">
                <b>1. Người dân gửi phản ánh</b>
                <div class="cp-meta">24/08 08:30 · Đầy đủ ảnh & tọa độ GPS</div>
              </div>
              <div class="cp-timeline-item" style="border-left:2px solid #15803D">
                <b>2. AI Triage phân loại & Đề xuất</b>
                <div class="cp-meta">24/08 08:31 · Luồng A · Khuyến nghị URENCO</div>
              </div>
              <div class="cp-timeline-item" style="border-left:2px solid #15803D">
                <b>3. Cổng trung gian 1-Click Duyệt</b>
                <div class="cp-meta">24/08 08:45 · Cán bộ điều phối đã phê duyệt</div>
              </div>
              <div class="cp-timeline-item" style="border-left:2px solid #15803D">
                <b>4. Bên thứ 3 tiếp nhận & Thực thi</b>
                <div class="cp-meta">24/08 09:00 · Đội hiện trường thi công</div>
              </div>
              <div class="cp-timeline-item" style="border-left:2px solid ${isAppealedState ? '#EF4444' : '#15803D'}">
                <b>5. Báo cáo nghiệm thu & Nộp ảnh After</b>
                <div class="cp-meta">24/08 14:20 · Hoàn tất dặm vá mặt đường</div>
              </div>
              <div class="cp-timeline-item" style="border-left:2px solid ${isAppealedState ? '#EF4444' : '#94A3B8'}">
                <b style="color:${isAppealedState ? '#DC2626' : '#64748B'}">${isAppealedState ? '⚠️ 6. Khiếu nại kết quả (Mở lại hồ sơ)' : '6. Đánh giá & Đóng hồ sơ'}</b>
                <div class="cp-meta">${isAppealedState ? 'Đang chuyển Cổng trung gian thanh tra' : 'Chờ người dân xác nhận'}</div>
              </div>
            </div>
          </section>
          
          <section class="cp-card" style="margin-top:16px">
            <h2>Đơn vị thực thi chịu trách nhiệm</h2>
            <b>Công ty CP Quản lý & Duy tu Đường bộ (Bên thứ 3)</b>
            <p class="cp-meta">Đơn vị tiếp nhận từ Cổng Trung Gian theo phân cấp quản lý tài sản hạ tầng.<br>☎ 024 3858 1234</p>
          </section>
        </aside>
      </div>

      <!-- Appeal Modal -->
      <div id="appealModalBackdrop" style="display:none;position:fixed;inset:0;background:rgba(15,23,42,0.6);z-index:999;align-items:center;justify-content:center">
        <div class="cp-card" style="background:#fff;width:90%;max-width:480px;padding:24px;border-radius:10px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
            <h3 style="color:#DC2626;margin:0">⚠️ Khiếu nại Kết quả Xử lý (Re-open)</h3>
            <button id="closeAppealModal" style="background:none;border:none;font-size:20px;cursor:pointer">&times;</button>
          </div>
          <p style="font-size:13px;color:var(--cp-muted)">Nếu đơn vị thực thi xử lý chưa dứt điểm, làm dối hoặc tái phát, bạn hãy gửi phản hồi kèm hình ảnh thực tế để Cổng Trung Gian thanh tra lại.</p>
          
          <div class="cp-field" style="margin-top:14px">
            <label>Lý do khiếu nại kết quả *</label>
            <select class="cp-control" style="width:100%" id="appealReasonSelect">
              <option>Chưa xử lý dứt điểm / Hiện trường vẫn còn ngổn ngang</option>
              <option>Đơn vị làm ẩu, chất lượng không đạt yêu cầu</option>
              <option>Hình ảnh sau xử lý không khớp thực tế hiện trường</option>
              <option>Sự cố tái phát ngay sau khi cán bộ rời đi</option>
            </select>
          </div>

          <div class="cp-field">
            <label>Mô tả thực trạng hiện tại *</label>
            <textarea class="cp-textarea" id="appealDescText" placeholder="Mô tả cụ thể vị trí và tình trạng chưa đạt..."></textarea>
          </div>

          <div class="cp-field">
            <label>Tải ảnh minh chứng hiện trạng thực tế (After-Appeal Photo)</label>
            <button class="cp-upload" style="width:100%;padding:12px" data-upload>＋ Chọn ảnh chụp thực tế</button>
          </div>

          <div class="cp-form-actions" style="margin-top:20px;justify-content:flex-end">
            <button class="cp-btn" id="cancelAppealBtn">Hủy bỏ</button>
            <button class="cp-btn cp-btn-sos" style="background:#DC2626" id="submitAppealBtn">🚀 Gửi Khiếu Nại Kết Quả</button>
          </div>
        </div>
      </div>
    </main>`;
  }

  function mine() {
    cpCurrentPage = 1;
    return `${header('')}<main class="cp-main">
      <div class="cp-grid cp-profile">
        <aside class="cp-card cp-profile-side">
          <div class="cp-avatar" style="width:88px;height:88px;margin:auto;font-size:28px">A</div>
          <h2>Nguyễn Văn A</h2>
          <p class="cp-meta">0987***321</p>
          <nav class="cp-profile-menu">
            <a class="active" data-profile-tab="mine">▣ Phản ánh của tôi</a>
            <a data-profile-tab="watch">♧ Đang theo dõi</a>
            <a data-profile-tab="notify">♢ Thông báo</a>
            <a data-profile-tab="info">◎ Thông tin tài khoản</a>
          </nav>
        </aside>
        
        <section class="cp-card cp-form" id="profileContent">
          <h1 class="cp-title">Danh sách phản ánh của tôi</h1>
          <div class="cp-tabs" id="mineTabs">
            <button class="active" data-mine-tab="">Tất cả</button>
            <button data-mine-tab="Đang xử lý">Đang xử lý</button>
            <button data-mine-tab="Đã xử lý">Đã xử lý</button>
            <button data-mine-tab="Khiếu nại">⚠️ Đang khiếu nại</button>
          </div>
          ${reports.slice(0, 4).map((r, i) => `
            <a class="cp-my-item" href="${href('chi-tiet-phan-anh')}?id=${r[0]}" data-status="${r[3]}" data-page-item="mine" style="color:inherit;text-decoration:none">
              ${photo(r[5], r[1])}
              <div>
                <span class="cp-badge">${r[6] === 'PROTECTED' ? '🛡️ Bảo vệ' : '🛣️ Dân sinh'}</span>
                <b style="display:block;margin:4px 0">${r[1]}</b>
                <div class="cp-meta">Mã: ${r[0]} · Địa bàn: ${r[2]}</div>
              </div>
              <span class="cp-badge ${r[4]}">${r[3]}</span>
            </a>
          `).join('')}
        </section>
      </div>
    </main>`;
  }

  function news() {
    const articles = [
      ['Kế hoạch nâng cấp và sửa chữa hệ thống thoát nước mùa mưa bão', 'Hạ tầng', 'hero-hanoi.png', '24/08/2026'],
      ['Hướng dẫn gửi phản ánh hiện trường và quy trình định tuyến 02 cấp', 'Hướng dẫn', 'garbage.png', '23/08/2026'],
      ['Triển khai đường dây nóng 111 bảo vệ trẻ em và phòng chống bạo lực', 'An toàn', 'hero-hanoi.png', '22/08/2026']
    ];
    return `${header('news')}<main class="cp-main cp-news-page">
      <div class="cp-news-title"><h1 class="cp-title">Tin tức & Hướng dẫn Tiếp nhận Phản ánh Toàn quốc</h1></div>
      <div class="cp-grid cp-grid-3" style="margin-top:20px">
        ${articles.map(a => `
          <article class="cp-card" style="overflow:hidden">
            ${photo(a[2], a[0])}
            <div style="padding:16px">
              <span class="cp-badge">${a[1]}</span>
              <h3 style="margin:8px 0">${a[0]}</h3>
              <div class="cp-meta">▣ ${a[3]}</div>
            </div>
          </article>
        `).join('')}
      </div>
    </main>`;
  }

  const render = { home, list, submit, location, detail, success, mine, map, news, guide: news }[page] || home;
  document.getElementById('app').innerHTML = render();

  const activeMenu = { home: 'home', news: 'news', map: 'map', guide: 'news', list: 'reports', submit: 'reports', description: 'reports', location: 'reports', confirm: 'reports', detail: 'reports', success: 'reports', mine: 'mine' }[page];
  document.querySelectorAll('.cp-nav a').forEach(link => {
    const isActive = activeMenu && link.classList.contains('active') || activeMenu === 'home' && link.href.includes('/trang-chu/') || activeMenu === 'news' && link.href.includes('/tin-tuc/') || activeMenu === 'reports' && link.href.includes('/tra-cuu-phan-anh/') || activeMenu === 'map' && link.href.includes('/ban-do/') || activeMenu === 'mine' && link.href.includes('/phan-anh-cua-toi/');
    link.classList.toggle('active', Boolean(isActive));
  });

  document.body.insertAdjacentHTML('beforeend', '<div class="cp-toast" id="cpToast"></div>');

  // Realtime Safety Check Trigger
  function checkSafetyKeywords(text) {
    const keywords = ['cháy', 'nổ', 'sập', 'đâm', 'chém', 'bạo lực', 'bạo hành', 'xâm hại', 'bắt cóc', 'điện giật', 'cứu với', 'tự tử', 'nguy kịch'];
    const lower = text.toLowerCase();
    return keywords.some(kw => lower.includes(kw));
  }

  document.addEventListener('input', e => {
    if (e.target.id === 'cpTitleInput' || e.target.id === 'cpDescInput') {
      const isDanger = checkSafetyKeywords(e.target.value);
      const alertEl = document.getElementById('safetyWarningAlert');
      if (alertEl) {
        alertEl.style.display = isDanger ? 'flex' : 'none';
      }
    }
  });

  document.addEventListener('click', e => {
    /* Branch selector click */
    const branchCard = e.target.closest('[data-branch-select]');
    if (branchCard) {
      document.querySelectorAll('[data-branch-select]').forEach(c => c.classList.remove('selected'));
      branchCard.classList.add('selected');
      selectedBranchKey = branchCard.dataset.branchSelect;
      document.getElementById('app').innerHTML = submit();
      return;
    }

    /* Tab Filter Branch on list page */
    const tabBranch = e.target.closest('[data-tab-branch]');
    if (tabBranch) {
      tabBranch.closest('#reportTabs').querySelectorAll('button').forEach(b => b.classList.remove('active'));
      tabBranch.classList.add('active');
      const branch = tabBranch.dataset.tabBranch;
      const secureBox = document.getElementById('secureLookupBox');
      const grid = document.getElementById('reportGrid');

      if (branch === 'PROTECTED') {
        if (secureBox) secureBox.style.display = 'block';
        if (grid) grid.style.display = 'none';
      } else {
        if (secureBox) secureBox.style.display = 'none';
        if (grid) grid.style.display = 'grid';
      }
      return;
    }

    /* Stepper navigation */
    const n = e.target.closest('[data-next]');
    if (n) {
      if (n.dataset.next === 'description') document.getElementById('app').innerHTML = description();
      if (n.dataset.next === 'submit') document.getElementById('app').innerHTML = submit();
      if (n.dataset.next === 'confirm') document.getElementById('app').innerHTML = confirm();
      window.scrollTo(0, 0);
      return;
    }

    /* Toast trigger */
    const t = e.target.closest('[data-toast]');
    if (t) {
      const el = document.getElementById('cpToast');
      el.textContent = t.dataset.toast;
      el.classList.add('show');
      setTimeout(() => el.classList.remove('show'), 3000);
    }

    /* Upload button */
    const uploadBtn = e.target.closest('[data-upload]');
    if (uploadBtn) {
      const input = Object.assign(document.createElement('input'), { type: 'file', multiple: true });
      input.addEventListener('change', () => {
        const el = document.getElementById('cpToast');
        el.textContent = `Đã chọn ${input.files.length} tệp đính kèm`;
        el.classList.add('show');
        setTimeout(() => el.classList.remove('show'), 3000);
      });
      input.click();
      return;
    }

    /* Rating stars click */
    const starBox = e.target.closest('#starRating');
    if (starBox) {
      const el = document.getElementById('cpToast');
      el.textContent = '🌟 Cảm ơn bạn đã đánh giá 5 sao! Hệ thống đã tự động ĐÓNG HỒ SƠ thành công.';
      el.classList.add('show');
      setTimeout(() => el.classList.remove('show'), 4000);
    }

    /* Open Appeal Modal */
    if (e.target.id === 'btnOpenAppeal') {
      const modal = document.getElementById('appealModalBackdrop');
      if (modal) modal.style.display = 'flex';
      return;
    }

    /* Close Appeal Modal */
    if (e.target.id === 'closeAppealModal' || e.target.id === 'cancelAppealBtn') {
      const modal = document.getElementById('appealModalBackdrop');
      if (modal) modal.style.display = 'none';
      return;
    }

    /* Submit Appeal */
    if (e.target.id === 'submitAppealBtn') {
      isAppealedState = true;
      const modal = document.getElementById('appealModalBackdrop');
      if (modal) modal.style.display = 'none';
      document.getElementById('app').innerHTML = detail();
      const el = document.getElementById('cpToast');
      el.textContent = '⚠️ Đã gửi khiếu nại kết quả thành công! Hồ sơ đã được MỞ LẠI và chuyển Cổng Trung Gian thanh tra.';
      el.classList.add('show');
      setTimeout(() => el.classList.remove('show'), 4000);
      return;
    }
  });
})();

