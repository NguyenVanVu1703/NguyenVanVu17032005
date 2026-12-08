// Initialize after all classic scripts are loaded (works over file:// and HTTPS).
'use strict';
(function boot(){
 try {
  if(typeof WORLDS==='undefined'||typeof AudioGame==='undefined'||typeof Heroes==='undefined'||typeof Adventure==='undefined'||typeof Builder==='undefined'||typeof Flashcards==='undefined') throw new Error('Thiếu tệp hoặc lỗi tải JavaScript.');
  $('adventureBtn').onclick=Adventure.nav;
  $('petSkill').onclick=()=>Adventure.petSkill();
  $('inventory').onclick=Adventure.inventory;
  $('listenAgain').onclick=listenWord;
  $('heroSelectBtn').onclick=Heroes.open;
  home();
 } catch(error){
  console.error('Gold Hunter startup:',error);
  const notice=document.createElement('div');
  notice.style.cssText='position:fixed;inset:0;z-index:99999;display:grid;place-content:center;background:#261c13;color:#ffe1a0;padding:24px;font:16px/1.6 Arial,sans-serif;text-align:center';
  notice.textContent='Không thể khởi động Gold Hunter. Hãy giải nén toàn bộ ZIP, sau đó mở index.html. Chi tiết: '+error.message;
  document.body.append(notice);
 }
})();
