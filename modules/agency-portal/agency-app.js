(function () {
  const data = window.AGENCY_MOCK_DATA;
  let currentTab = new URLSearchParams(window.location.search).get('tab') || 'dashboard';
  let selectedTaskId = data.tasks[0]?.id || '';

  // Toast
  function showToast(msg) {
    const toast = document.getElementById('agToast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3200);
  }

  function setTab(tabName) {
    currentTab = tabName;
    const url = new URL(window.location);
    url.searchParams.set('tab', tabName);
    window.history.pushState({}, '', url);
    renderApp();
  }

  // Sidebar
  function renderSidebar() {
    const tabs = [
      { key: 'dashboard', label: 'Bảng điều khiển', icon: '📊', count: null },
      { key: 'tiep-nhan', label: 'Tiếp nhận công việc', icon: '📥', count: 1 },
      { key: 'xu-ly-phan-anh', label: 'Xử lý phản ánh', icon: '🛠️', count: 4 },
      { key: 'bao-cao-tien-do', label: 'Báo cáo tiến độ', icon: '📈', count: 2 },
      { key: 'de-xuat-von', label: 'Đề xuất Kế hoạch vốn', icon: '💰', count: 2 },
      { key: 'lich-su', label: 'Lịch sử xử lý', icon: '📜', count: 128 }
    ];

    return `
      <aside class="ag-sidebar">
        <div class="ag-sidebar-header">
          <div class="ag-sidebar-logo">🏢</div>
          <div class="ag-sidebar-title">
            <h2>BỘ PHẬN XỬ LÝ</h2>
            <span>Cổng Tác Nghiệp Đơn Vị</span>
          </div>
        </div>
        <nav class="ag-sidebar-nav">
          ${tabs.map(t => `
            <button class="ag-nav-item ${currentTab === t.key ? 'active' : ''}" onclick="window.agSetTab('${t.key}')">
              <span style="font-size:16px">${t.icon}</span>
              <span>${t.label}</span>
              ${t.count ? `<span class="ag-badge-count">${t.count}</span>` : ''}
            </button>
          `).join('')}
        </nav>
        <div class="ag-sidebar-footer">
          <div class="ag-user-avatar">VH</div>
          <div class="ag-user-info">
            <strong>${data.agencyInfo.officer}</strong>
            <span>${data.agencyInfo.role}</span>
          </div>
        </div>
      </aside>
    `;
  }

  // Topbar
  function renderTopbar() {
    const tabTitles = {
      'dashboard': 'Tổng quan chỉ số & Tình hình xử lý',
      'tiep-nhan': 'Hộp thư Tiếp nhận điều phối từ Cán bộ Trung gian',
      'xu-ly-phan-anh': 'Màn hình Tác nghiệp Hiện trường (Bố cục 3 Cột)',
      'bao-cao-tien-do': 'Báo cáo & Giám sát Tiến độ Thi công công trình',
      'de-xuat-von': 'Hồ sơ Tờ trình Đề xuất Kế hoạch Đầu tư công trung hạn',
      'lich-su': 'Kho lưu trữ Hồ sơ nghiệm thu & Đánh giá người dân',
      'auth/dang-nhap': 'Cổng Xác thực Tài khoản Đơn vị thực thi'
    };

    return `
      <header class="ag-topbar">
        <div class="ag-topbar-breadcrumb">
          <span>Giao diện Bộ phận xử lý</span>
          <span style="color:#cbd5e1">/</span>
          <strong>${tabTitles[currentTab] || currentTab}</strong>
        </div>
        <div class="ag-topbar-actions">
          <a href="../index.html" class="ag-btn">🏠 Về Cổng Điều Hướng Hub</a>
          <button class="ag-btn ag-btn-primary" onclick="window.agShowToast('Đã đồng bộ dữ liệu thời gian thực mới nhất!')">🔄 Đồng bộ Live</button>
        </div>
      </header>
    `;
  }

  // TAB 1: DASHBOARD
  function renderDashboard() {
    return `
      <div class="ag-page-header">
        <div>
          <h1>Bảng điều khiển Giám sát & Tác nghiệp</h1>
          <p>Đơn vị: <strong>${data.agencyInfo.name}</strong> · ${data.agencyInfo.unit}</p>
        </div>
        <div style="display:flex;gap:10px">
          <button class="ag-btn" onclick="window.agSetTab('tiep-nhan')">📥 Tiếp nhận ca mới (1)</button>
          <button class="ag-btn ag-btn-primary" onclick="window.agSetTab('xu-ly-phan-anh')">🛠️ Vào Màn Hình 3 Cột</button>
        </div>
      </div>

      <!-- 4 Thẻ KPI chính -->
      <div class="ag-kpi-grid">
        <div class="ag-kpi-card">
          <div class="ag-kpi-icon" style="background:#eff6ff;color:#2563eb">📥</div>
          <div class="ag-kpi-info">
            <span>Tổng được giao</span>
            <strong>${data.kpi.totalAssigned}</strong>
            <small>↑ +12% so với tuần trước</small>
          </div>
        </div>
        <div class="ag-kpi-card">
          <div class="ag-kpi-icon" style="background:#fefce8;color:#ca8a04">⏳</div>
          <div class="ag-kpi-info">
            <span>Đang thi công</span>
            <strong>${data.kpi.inProgress}</strong>
            <small style="color:#ea580c">8 ca sắp đến hạn SLA</small>
          </div>
        </div>
        <div class="ag-kpi-card">
          <div class="ag-kpi-icon" style="background:#f0fdf4;color:#16a34a">✅</div>
          <div class="ag-kpi-info">
            <span>Chờ nghiệm thu</span>
            <strong>${data.kpi.pendingAcceptance}</strong>
            <small>Đã nộp đủ ảnh After</small>
          </div>
        </div>
        <div class="ag-kpi-card">
          <div class="ag-kpi-icon" style="background:#fee2e2;color:#dc2626">🚨</div>
          <div class="ag-kpi-info">
            <span>Báo động P0 khẩn</span>
            <strong style="color:#dc2626">${data.kpi.emergencyP0}</strong>
            <small style="color:#dc2626">Đang triển khai tại chỗ</small>
          </div>
        </div>
      </div>

      <!-- Visual Charts: Phân bố 6 Luồng & Live Activities -->
      <div class="ag-dash-grid">
        <div class="ag-chart-card">
          <div class="ag-chart-head">
            <h3>📊 Tải lượng công việc theo 6 Luồng Nghiệp vụ (AI + Flow Engine)</h3>
            <span class="ag-badge" style="background:#f1f5f9;color:#475569">Tuần này</span>
          </div>
          <div class="ag-flow-bar-list">
            ${data.flowDistribution.map(f => `
              <div class="ag-flow-bar-item">
                <div class="ag-flow-bar-label">
                  <span><strong>Luồng ${f.flow}</strong>: ${f.name}</span>
                  <span>${f.count} ca (${f.percent}%)</span>
                </div>
                <div class="ag-flow-progress">
                  <div class="ag-flow-progress-val" style="width:${f.percent}%;background:${f.color}"></div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="ag-chart-card">
          <div class="ag-chart-head">
            <h3>⚡ Nhật ký hoạt động trực tiếp</h3>
            <span class="ag-badge ag-badge-p0">Live Feed</span>
          </div>
          <div class="ag-feed-list">
            ${data.liveActivities.map(act => `
              <div class="ag-feed-item">
                <div class="ag-feed-dot" style="background:${act.type==='urgent'?'#dc2626':(act.type==='success'?'#16a34a':'#3b82f6')}"></div>
                <div>
                  <div>${act.text}</div>
                  <div class="ag-feed-time">${act.time}</div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Bảng nhiệm vụ ưu tiên -->
      <div class="ag-table-card">
        <div class="ag-table-header">
          <strong>Nhiệm vụ ưu tiên cao cần xử lý ngay hôm nay</strong>
          <div class="ag-table-filter">
            <input class="ag-input" placeholder="Tìm theo mã, tuyến đường...">
            <select class="ag-select">
              <option>Mức ưu tiên: Tất cả</option>
              <option>P0 - Báo động khẩn</option>
              <option>P1 - Ưu tiên cao</option>
            </select>
          </div>
        </div>
        <table class="ag-table">
          <thead>
            <tr>
              <th>Mã PA</th>
              <th>Luồng</th>
              <th>Tiêu đề & Vị trí hiện trường</th>
              <th>Mức ưu tiên</th>
              <th>Thời gian SLA còn lại</th>
              <th>Đội phụ trách</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            ${data.tasks.map(t => `
              <tr>
                <td><strong>${t.id}</strong></td>
                <td><span class="ag-badge ag-badge-luong-${t.flow}">Luồng ${t.flow}</span></td>
                <td>
                  <strong>${t.title}</strong>
                  <div style="font-size:11.5px;color:var(--ag-text-muted)">📍 ${t.location}</div>
                </td>
                <td><span class="ag-badge ag-badge-${t.priority.toLowerCase()}">${t.priorityName}</span></td>
                <td><strong style="color:${t.priority==='P0'?'#dc2626':'#ea580c'}">⏳ ${t.slaRemaining}</strong></td>
                <td><small>${t.assignedTeam}</small></td>
                <td>
                  <button class="ag-btn ag-btn-primary" style="height:30px;padding:0 10px;font-size:12px" onclick="window.agSelectTaskAndGo('${t.id}')">
                    Xử lý ngay →
                  </button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  // TAB 2: TIẾP NHẬN CÔNG VIỆC
  function renderTiepNhan() {
    return `
      <div class="ag-page-header">
        <div>
          <h1>Hộp thư Tiếp nhận Công việc Điều phối</h1>
          <p>Các phản ánh đã được AI phân tích và Cán bộ Trung gian phê duyệt bàn giao cho đơn vị.</p>
        </div>
        <div style="display:flex;gap:10px">
          <button class="ag-btn ag-btn-primary" onclick="window.agShowToast('Đã tiếp nhận đồng loạt các ca việc!')">✓ Tiếp nhận tất cả</button>
        </div>
      </div>

      <div class="ag-table-card">
        <div class="ag-table-header">
          <div class="ag-table-filter">
            <input class="ag-input" style="width:260px" placeholder="Tìm theo mã hoặc từ khóa...">
            <select class="ag-select">
              <option>Địa bàn: Tất cả Quận/Huyện</option>
              <option>Quận Thanh Xuân</option>
              <option>Quận Cầu Giấy</option>
              <option>Quận Đống Đa</option>
            </select>
            <select class="ag-select">
              <option>Luồng nghiệp vụ: Tất cả</option>
              <option>Luồng A - Dân sinh & Hiện trường</option>
              <option>Luồng F - Khẩn cấp P0</option>
            </select>
          </div>
        </div>
        <table class="ag-table">
          <thead>
            <tr>
              <th>Mã PA</th>
              <th>Luồng</th>
              <th>Nội dung sự cố</th>
              <th>Vị trí & GPS</th>
              <th>Người dân gửi</th>
              <th>Khuyến nghị từ AI</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            ${data.tasks.map(t => `
              <tr>
                <td><strong>${t.id}</strong></td>
                <td><span class="ag-badge ag-badge-luong-${t.flow}">Luồng ${t.flow}</span></td>
                <td>
                  <strong>${t.title}</strong>
                  <div style="font-size:11px;color:#64748b;margin-top:2px">Thời gian gửi: ${t.reportedAt}</div>
                </td>
                <td>
                  <div>${t.location}</div>
                  <small style="color:#0284c7">🌐 ${t.gps}</small>
                </td>
                <td><strong>${t.citizen}</strong></td>
                <td><div class="ag-ai-box" style="padding:6px 10px;font-size:11.5px">${t.aiSummary}</div></td>
                <td>
                  <div style="display:flex;gap:6px">
                    <button class="ag-btn ag-btn-primary" style="height:32px;padding:0 10px" onclick="window.agShowToast('Đã tiếp nhận ca việc: ${t.id}')">✓ Nhận việc</button>
                    <button class="ag-btn ag-btn-danger" style="height:32px;padding:0 10px" onclick="window.agShowToast('Đã chuyển trả ca việc do sai địa bàn quản lý!')">Chuyển trả</button>
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  // TAB 3: XỬ LÝ PHẢN ÁNH 3 CỘT (ĐẶC TRƯNG)
  function renderXuLy3Cot() {
    const selectedTask = data.tasks.find(t => t.id === selectedTaskId) || data.tasks[0];

    return `
      <div class="ag-3col-layout">
        <!-- CỘT 1: DANH SÁCH VIỆC ĐANG CHẠY -->
        <div class="ag-col">
          <div class="ag-col-head">
            <h3>DANH SÁCH CA VIỆC (${data.tasks.length})</h3>
            <span class="ag-badge ag-badge-p1">SLA Live</span>
          </div>
          <div class="ag-col-body">
            <div class="ag-task-list">
              ${data.tasks.map(t => `
                <div class="ag-task-card ${t.id === selectedTask.id ? 'active' : ''}" onclick="window.agSelectTask('${t.id}')">
                  <div class="ag-task-card-head">
                    <span class="ag-task-code">${t.id}</span>
                    <span class="ag-badge ag-badge-${t.priority.toLowerCase()}">${t.priority}</span>
                  </div>
                  <div class="ag-task-title">${t.title}</div>
                  <div class="ag-task-meta">
                    <span style="color:${t.priority==='P0'?'#dc2626':'#ea580c'};font-weight:700">⏳ ${t.slaRemaining}</span>
                    <span class="ag-badge ag-badge-luong-${t.flow}">Luồng ${t.flow}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- CỘT 2: CHI TIẾT HIỆN TRƯỜNG, BẢN ĐỒ & ẢNH BEFORE -->
        <div class="ag-col">
          <div class="ag-col-head">
            <h3>HỒ SƠ HIỆN TRƯỜNG · ${selectedTask.id}</h3>
            <span class="ag-badge ag-badge-luong-${selectedTask.flow}">Luồng ${selectedTask.flow} · ${selectedTask.flowName}</span>
          </div>
          <div class="ag-col-body">
            <div class="ag-detail-section">
              <h4>1. Hình ảnh hiện trường (Before do Người dân chụp)</h4>
              <img class="ag-photo-preview" src="${selectedTask.photoBefore}" alt="Ảnh Before">
            </div>

            <div class="ag-detail-section">
              <h4>2. Vị trí Bản đồ GIS số hóa</h4>
              <div class="ag-mini-map">
                <div class="ag-map-pin">📍 ${selectedTask.location}</div>
              </div>
              <div style="font-size:11.5px;color:#64748b;margin-top:6px">Tọa độ GPS: <strong>${selectedTask.gps}</strong></div>
            </div>

            <div class="ag-detail-section">
              <h4>3. Phân tích AI & Quy chuẩn kỹ thuật</h4>
              <div class="ag-ai-box">
                🤖 <strong>AI Flow Engine:</strong> ${selectedTask.aiSummary}
              </div>
            </div>

            <div class="ag-detail-section">
              <h4>4. Nhật ký xử lý hiện trường</h4>
              <ul style="padding-left:18px;font-size:12.5px;line-height:1.8;color:var(--ag-text-muted)">
                ${selectedTask.workLog.map(log => `<li><strong>${log.time}:</strong> ${log.text}</li>`).join('')}
              </ul>
            </div>
          </div>
        </div>

        <!-- CỘT 3: TÁC NGHIỆP THỰC THI & NỘP ẢNH AFTER -->
        <div class="ag-col">
          <div class="ag-col-head">
            <h3>TÁC NGHIỆP & ĐIỀU ĐỘNG</h3>
            <span class="ag-badge" style="background:#e0f2fe;color:#0284c7">Cột 3</span>
          </div>
          <div class="ag-col-body">
            <!-- KHỐI 1: CHỌN ĐỘI THI CÔNG & PHÁT LỆNH ĐIỀU ĐỘNG -->
            <div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px;padding:12px;margin-bottom:16px">
              <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
                <label style="font-size:11.5px;font-weight:700;color:#166534;text-transform:uppercase;letter-spacing:0.5px">👷 Chọn Đội Thi Công Điều Phối</label>
                <span class="ag-badge" style="background:#dcfce7;color:#15803d">${selectedTask.teamLeader ? selectedTask.teamLeader.status || 'Sẵn sàng' : 'Sẵn sàng'}</span>
              </div>

              <!-- Dropdown Chọn Đội -->
              <div style="margin-bottom:8px">
                <select class="ag-select" style="width:100%;font-weight:600;color:#0f172a;background:#fff" onchange="window.agChangeTeam(this.value)">
                  ${(data.fieldTeams || []).map(team => `
                    <option value="${team.id}" ${(selectedTask.teamLeader && selectedTask.teamLeader.name === team.leader) ? 'selected' : ''}>
                      🚜 ${team.name} (${team.leader})
                    </option>
                  `).join('')}
                </select>
              </div>

              <div style="font-size:12px;color:#1e293b;line-height:1.5;background:#fff;padding:8px;border-radius:6px;border:1px solid #dcfce7">
                <div>👤 <strong>Đội trưởng:</strong> ${selectedTask.teamLeader ? selectedTask.teamLeader.name : 'KS. Trần Văn Toàn'} (Hotline: <strong style="color:#15803d">${selectedTask.teamLeader ? selectedTask.teamLeader.phone : '0983.567.890'}</strong>)</div>
                <div>🚜 <strong>Phương tiện:</strong> ${selectedTask.teamLeader ? selectedTask.teamLeader.vehicle : 'Xe lu tĩnh + Xe tải 29C-889.12'}</div>
              </div>
              
              <!-- Nút liên lạc/điều động -->
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:10px">
                <button class="ag-btn ag-btn-primary" style="height:34px;font-size:11.5px;justify-content:center" onclick="window.agDispatchToTeam('${selectedTask.teamLeader ? selectedTask.teamLeader.name : 'Đội trưởng'}', '${selectedTask.teamLeader ? selectedTask.teamLeader.phone : ''}')">
                  📢 Bắn lệnh SMS/GPS
                </button>
                <button class="ag-btn" style="height:34px;font-size:11.5px;justify-content:center;color:#0f172a" onclick="window.agCallLeader('${selectedTask.teamLeader ? selectedTask.teamLeader.name : ''}', '${selectedTask.teamLeader ? selectedTask.teamLeader.phone : '0983.567.890'}')">
                  📞 Gọi Đội trưởng
                </button>
              </div>
            </div>

            <div class="ag-action-group">
              <label>1. Trạng thái thi công</label>
              <select class="ag-select" style="width:100%" id="workStatus">
                <option value="IN_PROGRESS">Đang thi công ngoài hiện trường</option>
                <option value="DONE_PENDING">Đã hoàn thành - Chờ nghiệm thu</option>
                <option value="NEED_MORE_TIME">Xin gia hạn thời gian do thời tiết</option>
              </select>
            </div>

            <div class="ag-action-group">
              <label>2. Tải lên ảnh Sau xử lý (After)</label>
              <div class="ag-upload-box" onclick="window.agSimulateUpload()">
                <div style="font-size:26px">📷</div>
                <strong style="color:var(--ag-primary);font-size:13px">Bấm để chụp hoặc tải ảnh nghiệm thu</strong>
                <p style="font-size:11px;color:var(--ag-text-muted);margin-top:4px">Bắt buộc có ảnh After để đối chứng nghiệm thu 2 bên</p>
              </div>
              <img id="afterPreview" class="ag-photo-after-preview" src="${selectedTask.photoAfter || selectedTask.photoBefore}" alt="Ảnh After">
            </div>

            <div class="ag-action-group">
              <label>3. Bảng kê khai vật tư & thiết bị</label>
              <table class="ag-material-table">
                <thead>
                  <tr>
                    <th>Hạng mục vật tư</th>
                    <th>SL</th>
                    <th>Thành tiền</th>
                  </tr>
                </thead>
                <tbody>
                  ${(selectedTask.materials && selectedTask.materials.length > 0) ? selectedTask.materials.map(m => `
                    <tr>
                      <td>${m.name}</td>
                      <td>${m.qty}</td>
                      <td><strong>${m.total}</strong></td>
                    </tr>
                  `).join('') : `
                    <tr>
                      <td colspan="3" style="text-align:center;color:#94a3b8">Chưa phát sinh vật tư thay thế</td>
                    </tr>
                  `}
                </tbody>
              </table>
            </div>

            <div class="ag-action-group">
              <label>4. Ghi chú kết quả thực hiện</label>
              <textarea class="ag-input" style="width:100%;height:60px;padding:8px;resize:none" placeholder="Nhập tóm tắt công việc đã làm ngoài hiện trường..."></textarea>
            </div>

            <div style="display:flex;flex-direction:column;gap:8px;margin-top:14px">
              <button class="ag-btn ag-btn-primary" style="justify-content:center;height:42px;font-size:13.5px" onclick="window.agShowToast('✅ Đã nộp ảnh After & Gửi phê duyệt nghiệm thu thành công!')">
                ✅ Hoàn thành & Gửi Nghiệm Thu
              </button>
              <button class="ag-btn" style="justify-content:center;color:#b45309;border-color:#fde68a;background:#fffbeb;height:38px" onclick="window.agShowToast('💰 Đã tạo đề xuất Kế hoạch vốn gửi Cổng Quản trị!')">
                💰 Đề xuất Kế hoạch vốn (Vượt định mức)
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // TAB 4: BÁO CÁO TIẾN ĐỘ
  function renderBaoCaoTienDo() {
    return `
      <div class="ag-page-header">
        <div>
          <h1>Báo cáo & Giám sát Tiến độ Dự án Công trình Đô thị</h1>
          <p>Theo dõi tiến độ các ca xử lý kéo dài nhiều ngày (Nạo vét cống ngầm, thảm lại mặt đường, cải tạo vỉa hè).</p>
        </div>
        <button class="ag-btn ag-btn-primary" onclick="window.agShowToast('Đã mở form lập báo cáo nhật ký thi công mới')">＋ Tạo báo cáo nhật ký</button>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(400px, 1fr));gap:20px;margin-bottom:24px">
        ${data.progressReports.map(pr => `
          <div class="ag-chart-card">
            <div class="ag-chart-head">
              <div>
                <span class="ag-badge" style="background:#eff6ff;color:#2563eb">${pr.code}</span>
                <h3 style="margin-top:6px">${pr.project}</h3>
              </div>
              <strong style="font-size:20px;color:var(--ag-primary)">${pr.percent}%</strong>
            </div>

            <div class="ag-flow-progress" style="height:10px;margin-bottom:16px">
              <div class="ag-flow-progress-val" style="width:${pr.percent}%;background:linear-gradient(90deg,#22c55e,#15803d)"></div>
            </div>

            <div style="font-size:12.5px;color:var(--ag-text-muted);display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px">
              <div>👷 <strong>Đội thực hiện:</strong> ${pr.leadUnit}</div>
              <div>💰 <strong>Dự toán:</strong> ${pr.budget}</div>
              <div>👥 <strong>Nhân lực:</strong> ${pr.workers}</div>
              <div>🚜 <strong>Máy móc:</strong> ${pr.machinery}</div>
            </div>

            <div style="background:#f8fafc;border-radius:8px;padding:10px;font-size:12px;color:var(--ag-text-main);margin-bottom:12px">
              📝 <strong>Nhật ký công trường:</strong> ${pr.note}
            </div>

            <div style="display:flex;align-items:center;justify-content:space-between;font-size:11.5px;color:var(--ag-text-muted)">
              <span>Cập nhật: ${pr.lastUpdate}</span>
              <button class="ag-btn" style="height:28px;padding:0 8px;font-size:11.5px" onclick="window.agShowToast('Đã mở form cập nhật tiến độ cho ${pr.code}')">Cập nhật tiến độ</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  // TAB 5: ĐỀ XUẤT KẾ HOẠCH VỐN
  function renderDeXuatVon() {
    return `
      <div class="ag-page-header">
        <div>
          <h1>Đề xuất Kế hoạch Đầu tư công Trung hạn</h1>
          <p>Hồ sơ các công trình vượt quá hạn mức ngân sách thường xuyên, cần lập dự án xin vốn chuyển Cổng Quản trị hệ thống.</p>
        </div>
        <button class="ag-btn ag-btn-primary" onclick="window.agShowToast('Đã mở mẫu lập Tờ trình xin vốn mới')">＋ Lập Tờ trình xin vốn</button>
      </div>

      <div class="ag-table-card">
        <div class="ag-table-header">
          <strong>Danh sách Tờ trình Đề xuất vốn đang trình thẩm định</strong>
        </div>
        <table class="ag-table">
          <thead>
            <tr>
              <th>Mã Tờ trình</th>
              <th>Phản ánh nguồn</th>
              <th>Tên công trình dự án</th>
              <th>Địa bàn</th>
              <th>Dự toán kinh phí</th>
              <th>Niên độ vốn</th>
              <th>Tiến trình thẩm định</th>
              <th>Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            ${data.capitalProposals.map(cp => `
              <tr>
                <td><strong>${cp.id}</strong></td>
                <td><span class="ag-badge" style="background:#f1f5f9">${cp.sourceReport}</span></td>
                <td>
                  <strong>${cp.projectName}</strong>
                  <div style="font-size:11.5px;color:var(--ag-text-muted);margin-top:2px">${cp.breakdown}</div>
                </td>
                <td>${cp.location}</td>
                <td><strong style="color:#dc2626;font-size:14px">${cp.estimatedCost}</strong></td>
                <td>${cp.fiscalYear}</td>
                <td><small style="color:#0369a1;font-weight:600">🔹 ${cp.appraisalStep}</small></td>
                <td><span class="ag-badge ${cp.statusBadge}">${cp.status}</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  // TAB 6: LỊCH SỬ XỬ LÝ & BEFORE/AFTER
  function renderLichSu() {
    return `
      <div class="ag-page-header">
        <div>
          <h1>Kho lưu trữ Hồ sơ Hoàn thành & Đánh giá của Người dân</h1>
          <p>Tỷ lệ hài lòng của người dân trong tháng đạt: <strong style="color:#16a34a">${data.kpi.satisfactionRate}</strong> (${data.kpi.completedMonth} ca đã nghiệm thu)</p>
        </div>
        <button class="ag-btn" onclick="window.agShowToast('Đã xuất toàn bộ hồ sơ nghiệm thu ra file PDF/Excel')">📥 Xuất Báo cáo Nghiệm thu</button>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(420px, 1fr));gap:20px">
        ${data.historyRecords.map(rec => `
          <div class="ag-chart-card">
            <div class="ag-chart-head">
              <div>
                <span class="ag-badge" style="background:#f0fdf4;color:#16a34a;font-weight:700">✓ ĐÃ NGHIỆM THU</span>
                <strong style="margin-left:6px">${rec.id}</strong>
                <h3 style="margin-top:6px">${rec.title}</h3>
              </div>
            </div>

            <div style="font-size:12.5px;color:var(--ag-text-muted);margin-bottom:12px">
              📍 <strong>Địa bàn:</strong> ${rec.location} | ⏰ <strong>Xong lúc:</strong> ${rec.completedAt}
            </div>

            <!-- Side-by-side comparison -->
            <div class="ag-compare-grid">
              <div class="ag-compare-item">
                <img src="${rec.photoBefore}" alt="Trước xử lý">
                <span>🔴 TRƯỚC (BEFORE)</span>
              </div>
              <div class="ag-compare-item">
                <img src="${rec.photoAfter}" alt="Sau xử lý">
                <span style="color:#16a34a">🟢 SAU (AFTER)</span>
              </div>
            </div>

            <!-- Feedback -->
            <div style="background:#fefce8;border:1px solid #fef08a;border-radius:8px;padding:12px;margin-top:14px">
              <div style="display:flex;align-items:center;justify-content:space-between">
                <strong>👤 ${rec.citizenName}</strong>
                <span style="color:#eab308;font-size:14px">★★★★★ (5/5)</span>
              </div>
              <p style="font-size:12px;color:#713f12;margin-top:4px">"${rec.ratingText}"</p>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  // Switch Render
  function renderContent() {
    switch (currentTab) {
      case 'dashboard': return renderDashboard();
      case 'tiep-nhan': return renderTiepNhan();
      case 'xu-ly-phan-anh': return renderXuLy3Cot();
      case 'bao-cao-tien-do': return renderBaoCaoTienDo();
      case 'de-xuat-von': return renderDeXuatVon();
      case 'lich-su': return renderLichSu();
      default: return renderDashboard();
    }
  }

  function renderApp() {
    const app = document.getElementById('agencyApp');
    if (!app) return;
    app.innerHTML = `
      ${renderSidebar()}
      <div class="ag-shell">
        ${renderTopbar()}
        <main class="ag-content">
          ${renderContent()}
        </main>
      </div>
    `;
  }

  // Window API
  window.agSetTab = setTab;
  window.agShowToast = showToast;
  window.agSelectTask = function (id) {
    selectedTaskId = id;
    renderApp();
  };
  window.agSelectTaskAndGo = function (id) {
    selectedTaskId = id;
    setTab('xu-ly-phan-anh');
  };
  window.agSimulateUpload = function () {
    showToast('📷 Đã chụp và tải lên ảnh After nghiệm thu thành công!');
  };
  window.agChangeTeam = function (teamId) {
    const task = (data.tasks || []).find(t => t.id === selectedTaskId);
    const team = (data.fieldTeams || []).find(t => t.id === teamId);
    if (task && team) {
      task.teamLeader = { name: team.leader, phone: team.phone, vehicle: team.vehicle, status: team.status };
      task.assignedTeam = team.name;
      showToast(`🚜 Đã chọn điều phối: ${team.name} (${team.leader})`);
      renderApp();
    }
  };
  window.agDispatchToTeam = function (leader, phone) {
    showToast(`📢 ĐÃ BẮN LỆNH ZALO/SMS & ĐỊNH VỊ GPS thành công tới ${leader} (${phone})!`);
  };
  window.agCallLeader = function (leader, phone) {
    showToast(`📞 Đang quay số kết nối Hotline tới ${leader}: ${phone}...`);
  };

  document.addEventListener('DOMContentLoaded', renderApp);
})();
