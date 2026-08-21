document.addEventListener('DOMContentLoaded',()=>{
 const code=TDAIP.q('code')||TDAIP.g('lastCode');
 TDAIP.toast('Phân tích AI chỉ hiển thị trong khu vực cán bộ.');
 setTimeout(()=>{location.replace(TDAIP.url('citizen-portal/gui-thanh-cong/index.html')+(code?'?code='+encodeURIComponent(code):''))},300);
});
