/*
 * Logic Tác Nghiệp Single Unified Dashboard (3 Cột) - Cổng Bên Thứ 3
 * Thực thi 6 kịch bản theo tài liệu phantich.md
 */

(function () {
  const data = window.AGENCY_MOCK_DATA;
  let currentCaseId = data.cases[0].id;
  let activeFilter = 'all';
  let uploadedAfterPhoto = null;

  function formatSla(minutes) {
    if (minutes <= 0) return 'Đã hết hạn SLA';
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    if (h > 0) return `${h}h ${m > 0 ? m + 'm' : ''}`;
    return `${m} phút`;
  }

  function renderInbox() {
    const listEl = document.getElementById('caseList');
    if (!listEl) return;

    let filtered = data.cases;
    if (activeFilter === 'urgent') filtered = data.cases.filter(c => c.priority === 'P0' || c.priority === 'P1');
    if (activeFilter === 'resolved') filtered = data.cases.filter(c => c.status === 'RESOLVED');
    if (activeFilter === 'pending') filtered = data.cases.filter(c => c.status === 'IN_PROGRESS');

    document.getElementById('inboxCount').textContent = `${filtered.length} hồ sơ`;

    listEl.innerHTML = filtered.map(c => {
      const isUrgent = c.priority === 'P0';
      const pClass = c.priority.toLowerCase();
      const isActive = c.id === currentCaseId;

      return `
        <div class="ag-case-card ${isActive ? 'active' : ''}" data-case-id="${c.id}">
          <div class="ag-card-top">
            <span class="ag-p-badge ${pClass}">
              ${isUrgent ? '🔴' : c.priority === 'P1' ? '🟡' : '🟢'} ${c.priorityLabel}
            </span>
            <span class="ag-sla-timer ${isUrgent ? 'urgent' : ''}">
              ⏱️ ${c.status === 'RESOLVED' ? 'Đã xong' : formatSla(c.slaMinutesLeft)}
            </span>
          </div>
          <div class="ag-card-title">${c.title}</div>
          <div class="ag-card-meta">
            <span>🏷️ ${c.flow}</span>
            <span>#${c.id}</span>
          </div>
        </div>
      `;
    }).join('');

    // Attach click events
    listEl.querySelectorAll('.ag-case-card').forEach(card => {
      card.addEventListener('click', () => {
        currentCaseId = card.dataset.caseId;
        uploadedAfterPhoto = null;
        renderInbox();
        renderDetail();
        renderActions();
      });
    });
  }

  function renderDetail() {
    const detailEl = document.getElementById('colDetail');
    if (!detailEl) return;

    const c = data.cases.find(x => x.id === currentCaseId) || data.cases[0];

    detailEl.innerHTML = `
      <div class="ag-detail-header">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span class="ag-p-badge ${c.priority.toLowerCase()}">${c.flow} · ${c.flowName}</span>
          <span style="font-size:12px;color:var(--ag-muted);font-weight:600">Tiếp nhận: ${c.createdAt}</span>
        </div>
        <h2 class="ag-detail-title">${c.title}</h2>
        <div style="font-size:12px;color:var(--ag-muted)">Mã hồ sơ: <b>${c.id}</b> · Phân loại: <b>${c.category}</b></div>

        <div class="ag-meta-grid">
          <div class="ag-meta-item">
            <small>📍 ĐỊA CHỈ GIS HIỆN TRƯỜNG</small>
            <b>${c.address}</b>
            <div style="font-size:11px;color:var(--ag-muted);margin-top:2px">Tọa độ: ${c.gisCoord}</div>
          </div>
          <div class="ag-meta-item">
            <small>👤 THÔNG TIN NGƯỜI GỬI</small>
            <b>${c.citizenName}</b>
            <div style="font-size:11px;color:var(--ag-muted);margin-top:2px">SĐT: ${c.citizenPhone}</div>
          </div>
        </div>
      </div>

      <div>
        <div class="ag-section-title">📝 Mô tả chi tiết của công dân:</div>
        <div class="ag-desc-box">"${c.citizenDesc}"</div>
      </div>

      <div>
        <div class="ag-section-title">🖼️ Bằng chứng hiện trường ban đầu (Before Photo):</div>
        <img class="ag-photo-preview" src="${c.beforePhoto}" alt="Ảnh hiện trường ban đầu">
      </div>

      ${c.notes ? `
        <div style="background:#FEF3C7;border:1px solid #FCD34D;padding:12px;border-radius:8px;font-size:12px;color:#92400E">
          <b>📌 Chỉ đạo từ Cổng Trung Gian:</b> ${c.notes}
        </div>
      ` : ''}
    `;
  }

  function renderActions() {
    const actionEl = document.getElementById('colActions');
    if (!actionEl) return;

    const c = data.cases.find(x => x.id === currentCaseId) || data.cases[0];
    const isResolved = c.status === 'RESOLVED';

    actionEl.innerHTML = `
      <div class="ag-action-card">
        <div class="ag-section-title">🔀 CHUYỂN LUỒNG XỬ LÝ (Kịch bản 2, 3, 4)</div>
        <p style="font-size:11px;color:var(--ag-muted)">Sử dụng khi sự việc ngoài thẩm quyền, cần phối hợp hoặc thuộc dự án dài hạn.</p>
        <div class="ag-reroute-grid">
          <button class="ag-btn-reroute danger" id="btnReject" ${isResolved ? 'disabled' : ''}>
            <span>❌</span>
            <div><b>Từ chối / Sai địa bàn (Luồng 2)</b><div style="font-size:10px;font-weight:400">Trả về Trung gian phân lại</div></div>
          </button>
          <button class="ag-btn-reroute coord" id="btnCoord" ${isResolved ? 'disabled' : ''}>
            <span>🤝</span>
            <div><b>Yêu cầu Phối hợp Liên ngành (Luồng 3)</b><div style="font-size:10px;font-weight:400">Cây xanh + Điện lực + Cấp thoát nước</div></div>
          </button>
          <button class="ag-btn-reroute plan" id="btnBudget" ${isResolved ? 'disabled' : ''}>
            <span>📅</span>
            <div><b>Đưa vào Kế hoạch Vốn (Luồng 4)</b><div style="font-size:10px;font-weight:400">Dự án đầu tư trung / dài hạn</div></div>
          </button>
        </div>
      </div>

      <div class="ag-action-card">
        <div class="ag-section-title">📤 BÁO CÁO KẾT QUẢ HIỆN TRƯỜNG</div>
        <p style="font-size:11px;color:var(--ag-muted)">Chụp ảnh sau khi xử lý xong (After Photo) để báo cáo nghiệm thu cho Người dân.</p>

        <div style="margin-top:10px">
          <label style="font-size:12px;font-weight:600">1. Tải ảnh Sau xử lý (After Photo) *</label>
          <div class="ag-upload-zone" id="uploadAfterZone">
            <span style="font-size:24px">📁</span>
            <div style="font-size:12px;font-weight:600;margin-top:4px">Chọn ảnh từ máy tính hoặc Paste từ Zalo</div>
            <small style="color:var(--ag-muted)">Hỗ trợ JPG, PNG, MP4</small>
          </div>
          <input type="file" id="afterFileInput" style="display:none" accept="image/*">
          <div id="afterPhotoPreviewContainer">
            ${c.afterPhoto || uploadedAfterPhoto ? `<img class="ag-after-img" src="${uploadedAfterPhoto || c.afterPhoto}" alt="Ảnh sau xử lý">` : ''}
          </div>
        </div>

        <div style="margin-top:12px">
          <label style="font-size:12px;font-weight:600">2. Nội dung phản hồi công dân & nghiệm thu *</label>
          <textarea class="ag-textarea" id="txtResolution" placeholder="Nhập kết quả xử lý thực tế tại hiện trường (VD: Đơn vị đã điều xe thu gom sạch sẽ bãi rác và phun xịt khử khuẩn...)" ${isResolved ? 'disabled' : ''}>${isResolved ? 'Đơn vị đã hoàn thành dặm vá thảm nhựa mặt đường đảm bảo êm thuận cho phương tiện.' : ''}</textarea>
        </div>

        <button class="ag-btn-submit" id="btnSubmitResolution" ${isResolved ? 'disabled style="background:#64748B"' : ''}>
          <span>🚀</span> ${isResolved ? 'HỒ SƠ ĐÃ HOÀN TẤT BÁO CÁO' : 'GỬI KẾT QUẢ & PHẢN HỒI DÂN'}
        </button>
      </div>
    `;

    // Bind action events
    document.getElementById('btnReject')?.addEventListener('click', () => showModal('reject'));
    document.getElementById('btnCoord')?.addEventListener('click', () => showModal('coord'));
    document.getElementById('btnBudget')?.addEventListener('click', () => showModal('budget'));

    const uploadZone = document.getElementById('uploadAfterZone');
    const fileInput = document.getElementById('afterFileInput');
    uploadZone?.addEventListener('click', () => fileInput?.click());
    fileInput?.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        uploadedAfterPhoto = '../assets/pothole.png'; // Mock preview
        renderActions();
        showToast('Đã nạp ảnh After từ máy tính thành công!');
      }
    });

    document.getElementById('btnSubmitResolution')?.addEventListener('click', () => {
      const resText = document.getElementById('txtResolution')?.value.trim();
      if (!uploadedAfterPhoto && !c.afterPhoto) {
        alert('Vui lòng tải lên Ảnh Sau Xử Lý (After Photo) để làm minh chứng nghiệm thu!');
        return;
      }
      c.status = 'RESOLVED';
      c.statusLabel = 'Đã hoàn thành';
      c.afterPhoto = uploadedAfterPhoto || '../assets/pothole.png';
      c.slaMinutesLeft = 0;
      renderInbox();
      renderDetail();
      renderActions();
      showToast('🚀 Đã gửi kết quả thành công! Thông báo tức thì đã được chuyển đến máy người dân.');
    });
  }

  function showModal(type) {
    const modalBackdrop = document.getElementById('agModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    const btnConfirm = document.getElementById('modalConfirmBtn');

    if (type === 'reject') {
      modalTitle.textContent = '❌ Từ chối & Đề xuất Chuyển Tuyến (Luồng 2)';
      modalBody.innerHTML = `
        <div class="ag-form-group">
          <label>Lý do từ chối / Không thuộc thẩm quyền *</label>
          <select class="ag-form-control" id="rejectReason">
            <option>Sai địa giới hành chính quản lý</option>
            <option>Tài sản thuộc quản lý của Chủ đầu tư / BQL Nội khu</option>
            <option>Cần phân loại lại sang Luồng C (Khiếu nại) hoặc Luồng D (Tố cáo)</option>
          </select>
        </div>
        <div class="ag-form-group">
          <label>Đề xuất Đơn vị thẩm quyền phù hợp *</label>
          <select class="ag-form-control" id="suggestAgency">
            ${data.availableAgencies.map(a => `<option value="${a.id}">${a.name} (${a.group})</option>`).join('')}
          </select>
        </div>
        <div class="ag-form-group">
          <label>Căn cứ pháp lý & Ghi chú thêm</label>
          <textarea class="ag-form-control" placeholder="Trích dẫn văn bản phân cấp quản lý hoặc mốc ranh giới..."></textarea>
        </div>
      `;
      btnConfirm.textContent = 'Gửi đề xuất chuyển tuyến';
      btnConfirm.onclick = () => {
        hideModal();
        showToast('Đã trả hồ sơ về Cổng Trung Gian để điều phối sang đơn vị đúng!');
      };
    } else if (type === 'coord') {
      modalTitle.textContent = '🤝 Tạo Yêu Cầu Phối Hợp Liên Ngành (Luồng 3)';
      modalBody.innerHTML = `
        <div class="ag-form-group">
          <label>Chọn các Đơn vị phối hợp cùng thực hiện *</label>
          <div style="display:flex;flex-direction:column;gap:6px;max-height:160px;overflow-y:auto;border:1px solid var(--ag-border);padding:8px;border-radius:6px">
            ${data.availableAgencies.filter(a => a.id !== data.currentAgency.id).map(a => `
              <label style="font-size:12px;display:flex;align-items:center;gap:6px">
                <input type="checkbox" checked> ${a.name}
              </label>
            `).join('')}
          </div>
        </div>
        <div class="ag-form-group">
          <label>Phân định trách nhiệm phối hợp *</label>
          <textarea class="ag-form-control" placeholder="Ví dụ: Đội Cây xanh cưa tỉa cành trước, sau đó Điện lực hạ bó cáp..."></textarea>
        </div>
      `;
      btnConfirm.textContent = 'Kích hoạt phối hợp liên ngành';
      btnConfirm.onclick = () => {
        hideModal();
        showToast('Đã khởi tạo yêu cầu phối hợp liên ngành!');
      };
    } else if (type === 'budget') {
      modalTitle.textContent = '📅 Đưa Vào Kế Hoạch Vốn / Dự Án Dài Hạn (Luồng 4)';
      modalBody.innerHTML = `
        <div class="ag-form-group">
          <label>Số Quyết định phê duyệt chủ trương / Dự án đầu tư *</label>
          <input class="ag-form-control" placeholder="VD: QĐ-1245/QĐ-UBND ngày 15/05/2026..." value="QĐ-4589/QĐ-SXD về Dự án Cải tạo Thoát nước">
        </div>
        <div class="ag-form-group">
          <label>Tiến độ dự kiến triển khai *</label>
          <select class="ag-form-control">
            <option>Quý IV/2026</option>
            <option>Quý I/2027</option>
            <option>Kế hoạch đầu tư công trung hạn 2026-2030</option>
          </select>
        </div>
        <div class="ag-form-group">
          <label>Thông báo phản hồi công dân</label>
          <textarea class="ag-form-control">Sự cố quy mô lớn đã được đưa vào Danh mục dự án đầu tư công theo QĐ số... Dự kiến khởi công Quý IV/2026.</textarea>
        </div>
      `;
      btnConfirm.textContent = 'Ghi nhận kế hoạch vốn';
      btnConfirm.onclick = () => {
        hideModal();
        showToast('Đã chuyển hồ sơ sang trạng thái [Đã ghi nhận kế hoạch vốn]!');
      };
    }

    modalBackdrop.classList.add('show');
  }

  function hideModal() {
    document.getElementById('agModal')?.classList.remove('show');
  }

  function showToast(msg) {
    let toast = document.getElementById('agToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'agToast';
      toast.style.cssText = 'position:fixed;bottom:24px;right:24px;background:#0F172A;color:#fff;padding:12px 20px;border-radius:8px;box-shadow:0 10px 15px rgba(0,0,0,0.2);z-index:1000;font-size:13px;transition:all 0.3s';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.style.opacity = '1';
    setTimeout(() => toast.style.opacity = '0', 3500);
  }

  // Filter click bindings
  document.querySelectorAll('[data-ag-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-ag-filter]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.agFilter;
      renderInbox();
    });
  });

  // Switch agency selector
  document.getElementById('switchAgencySelect')?.addEventListener('change', (e) => {
    const selected = data.availableAgencies.find(a => a.id === e.target.value);
    if (selected) {
      data.currentAgency = selected;
      document.getElementById('agencyTag').textContent = `${selected.name} (${selected.group})`;
      showToast(`Đã chuyển đổi sang phiên làm việc: ${selected.name}`);
    }
  });

  // Modal close events
  document.getElementById('modalCloseBtn')?.addEventListener('click', hideModal);
  document.getElementById('modalCancelBtn')?.addEventListener('click', hideModal);

  // Initial render
  renderInbox();
  renderDetail();
  renderActions();
})();
