document.addEventListener('DOMContentLoaded', () => {
  const draft = TDAIP.g('draft') || {};
  address.value = draft.address || LOCATION_MOCK.address;
  lat.value = draft.lat || LOCATION_MOCK.lat;
  lng.value = draft.lng || LOCATION_MOCK.lng;

  geoBtn.onclick = () => {
    address.value = LOCATION_MOCK.address;
    lat.value = LOCATION_MOCK.lat;
    lng.value = LOCATION_MOCK.lng;
    TDAIP.toast('Đã lấy vị trí hiện tại (mô phỏng)');
  };

  locationForm.onsubmit = event => {
    event.preventDefault();
    if (!address.value.trim()) {
      address.focus();
      return TDAIP.toast('Vui lòng nhập địa chỉ');
    }
    if (!confirmLocation.checked) {
      confirmLocation.focus();
      return TDAIP.toast('Vui lòng xác nhận vị trí');
    }

    const completedDraft = {...draft, address: address.value.trim(), lat: lat.value, lng: lng.value};
    const db = TDAIP.db();
    const code = TDAIP.nextCode();
    const time = TDAIP.now();
    const session = TDAIP.session() || {id: 'CIT001', name: 'Nguyễn Văn Minh'};

    db.reports.unshift({
      code,
      citizenId: session.id,
      title: (completedDraft.description || 'Phản ánh mới').slice(0, 58),
      description: completedDraft.description,
      address: completedDraft.address,
      imageName: completedDraft.imageName,
      category: null,
      issue: null,
      categoryCode: null,
      issueCode: null,
      department: null,
      orgId: null,
      confidence: null,
      status: 'NEW',
      aiCorrect: null,
      createdAt: time,
      updatedAt: time,
      assignedTo: null,
      assignedName: null,
      dueAt: null,
      publicResult: '',
      timeline: [['Đã gửi phản ánh', time]]
    });
    db.audit.unshift({time, actor: session.name, action: 'REPORT_CREATED', object: code, detail: 'Citizen Portal'});
    TDAIP.save(db);
    TDAIP.s('lastCode', code);
    localStorage.removeItem(TDAIP.NS + 'draft');
    location.href = TDAIP.url('citizen-portal/gui-thanh-cong/index.html') + '?code=' + encodeURIComponent(code);
  };
});
