(function(){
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
})();