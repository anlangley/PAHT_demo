document.head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="../../assets/system-government.css">');
window.civic={
 toast:m=>{const e=document.getElementById('toast');if(!e){console.info(m);return}e.textContent=m;e.setAttribute('role','status');e.setAttribute('aria-live','polite');e.classList.add('show');setTimeout(()=>e.classList.remove('show'),2200)},
 filter:(id,t)=>{const i=document.getElementById(id),tb=document.getElementById(t);if(!i||!tb)return;i.setAttribute('aria-label','Tìm trong danh sách');i.oninput=()=>{const value=i.value.trim().toLocaleLowerCase('vi');let shown=0;tb.querySelectorAll('tbody tr').forEach(r=>{const visible=r.textContent.toLocaleLowerCase('vi').includes(value);r.hidden=!visible;if(visible)shown++});const count=document.getElementById('tdResultCount');if(count)count.textContent=`${shown} kết quả`}}
};
document.addEventListener('DOMContentLoaded',()=>{civic.filter('q','dataTable');const act=document.getElementById('act');if(act)act.addEventListener('click',()=>civic.toast('Prototype chỉ minh họa thao tác. Dữ liệu cấu hình chưa được thay đổi.'))});
