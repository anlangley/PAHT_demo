window.APP_MOCK = {
  departments: [
    {id:'HTGT', name:'Bộ phận quản lý hạ tầng giao thông'},
    {id:'MT', name:'Bộ phận tài nguyên và môi trường'},
    {id:'TTDT', name:'Bộ phận trật tự đô thị'},
    {id:'ANTT', name:'Bộ phận an ninh, trật tự'},
    {id:'XD', name:'Bộ phận quản lý xây dựng'}
  ],
  categories: [
    {id:'HA_TANG', name:'Hạ tầng giao thông'},
    {id:'MOI_TRUONG', name:'Môi trường'},
    {id:'TRAT_TU', name:'Trật tự đô thị'},
    {id:'AN_NINH', name:'An ninh, trật tự'},
    {id:'XAY_DUNG', name:'Xây dựng'}
  ],
  reports: [
    {code:'PA-2026-00125', title:'Ổ gà lớn gây nguy hiểm', description:'Có một ổ gà lớn trước số 125 Nguyễn Trãi, gây nguy hiểm cho xe máy khi trời tối.', address:'125 Nguyễn Trãi, Thanh Xuân, Hà Nội', category:'Hạ tầng giao thông', issueType:'Mặt đường hư hỏng / ổ gà', department:'Bộ phận quản lý hạ tầng giao thông', confidence:0.87, status:'processing', createdAt:'19/08/2026 08:42', updatedAt:'19/08/2026 10:35'},
    {code:'PA-2026-00124', title:'Rác thải tồn đọng', description:'Điểm tập kết rác tự phát gây mùi khó chịu trong khu dân cư.', address:'Ngõ 82 Nguyễn Tuân, Thanh Xuân, Hà Nội', category:'Môi trường', issueType:'Rác thải sinh hoạt', department:'Bộ phận tài nguyên và môi trường', confidence:0.92, status:'received', createdAt:'19/08/2026 08:10', updatedAt:'19/08/2026 08:18'},
    {code:'PA-2026-00123', title:'Tiếng ồn sau 23 giờ', description:'Cơ sở kinh doanh mở nhạc lớn liên tục sau 23 giờ.', address:'Phố Vũ Trọng Phụng, Thanh Xuân, Hà Nội', category:'Trật tự đô thị', issueType:'Tiếng ồn', department:'Bộ phận trật tự đô thị', confidence:0.63, status:'review', createdAt:'18/08/2026 23:17', updatedAt:'19/08/2026 07:55'},
    {code:'PA-2026-00122', title:'Vật liệu xây dựng lấn chiếm vỉa hè', description:'Vật liệu xây dựng chiếm gần hết lối đi bộ.', address:'Đường Lê Văn Lương, Hà Nội', category:'Xây dựng', issueType:'Lấn chiếm vỉa hè', department:'Bộ phận quản lý xây dựng', confidence:0.78, status:'done', createdAt:'18/08/2026 16:20', updatedAt:'19/08/2026 09:30'}
  ]
};
window.getCurrentReport = function(){
  try { return JSON.parse(localStorage.getItem('tdai_current_report')) || null; } catch(e){ return null; }
};
window.setCurrentReport = function(r){ localStorage.setItem('tdai_current_report', JSON.stringify(r)); };
window.toast = function(msg){ const t=document.getElementById('toast'); if(!t)return; t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200); };

window.AI_RULES=[{keys:['ổ gà','mặt đường','đèn đường'],category:'Hạ tầng giao thông',issue:'Mặt đường hư hỏng / ổ gà',department:'Bộ phận quản lý hạ tầng giao thông',confidence:.87},{keys:['rác','mùi','nước thải'],category:'Môi trường',issue:'Rác thải / ô nhiễm môi trường',department:'Bộ phận tài nguyên và môi trường',confidence:.91},{keys:['tiếng ồn','karaoke','nhạc lớn'],category:'Trật tự đô thị',issue:'Tiếng ồn khu dân cư',department:'Bộ phận trật tự đô thị',confidence:.79},{keys:['xây dựng','lấn chiếm'],category:'Xây dựng',issue:'Vi phạm xây dựng / lấn chiếm',department:'Bộ phận quản lý xây dựng',confidence:.76}];
