document.addEventListener('DOMContentLoaded',()=>{
  const tbody=document.querySelector('#dataTable tbody');
  function render(){
    const keyword=q.value.toLocaleLowerCase('vi');
    const reports=TDAIP.db().reports.filter(report=>report.status==='NEW'&&(!keyword||(report.code+' '+report.title+' '+report.address).toLocaleLowerCase('vi').includes(keyword)));
    tbody.innerHTML=reports.map(report=>`<tr><td><a class="link" href="${TDAIP.url('officer-portal/xac-nhan-phan-loai/index.html')}?code=${encodeURIComponent(report.code)}&accept=1">${report.code}</a></td><td><b>${report.title}</b><div class="help">${report.address||'Chưa có địa chỉ'}</div></td><td><span class="badge badge-gray">Chưa phân tích</span></td><td><a class="btn btn-primary btn-sm" href="${TDAIP.url('officer-portal/xac-nhan-phan-loai/index.html')}?code=${encodeURIComponent(report.code)}&accept=1">Tiếp nhận & phân tích AI</a></td></tr>`).join('')||'<tr><td colspan="4" class="empty">Không có phản ánh mới chờ tiếp nhận.</td></tr>';
    const count=document.getElementById('tdResultCount');if(count)count.textContent=`${reports.length} kết quả`;
  }
  q.oninput=render;
  render();
});
