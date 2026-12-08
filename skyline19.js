"use strict";
(function(){
  function stats(){
    const stages=WORLDS.reduce((n,w,wi)=>n+w.levels.filter((_,i)=>save.passed[levelKey(wi,i)]).length,0);
    const stars=Object.values(save.stars||{}).reduce((n,v)=>n+Math.min(3,Math.max(0,Number(v)||0)),0);
    return {stages,stars};
  }
  function rank(){
    const {stages,stars}=stats();
    const rows=WORLDS.map((w,i)=>`<div class="v15-rank-row"><b>${i+1}. ${w.title}</b><span>${w.levels.filter((_,j)=>save.passed[levelKey(i,j)]).length}/10 màn · ${worldProgress(i)}/${w.targetCount} từ</span></div>`).join('');
    modal(`<h2>🏆 Xếp hạng cá nhân</h2><p>Thống kê trên thiết bị này.</p><div class="v15-stats"><article><strong>${stages}/40</strong>Màn hoàn thành</article><article><strong>${stars}</strong>Sao</article><article><strong>${progressCount()}/${totalPlayableWords}</strong>Từ đã học</article><article><strong>${fmt(save.gold)}</strong>Vàng</article></div><h3>Tiến độ theo thế giới</h3>${rows}`,[['Hồ sơ / Xếp hạng online',()=>GH23.profile()],['Đóng',closeModal]]);
  }
  function settings(){
    const disabled=document.documentElement.classList.contains('v14-motion-off');
    modal('<h2>⚙ Cài đặt</h2><p>Điều chỉnh âm thanh, hiệu ứng và dữ liệu trên thiết bị này.</p>',[['Âm thanh',openAudio],[disabled?'Bật hiệu ứng':'Tắt hiệu ứng',()=>{const btn=$(scene==='map'?'motionMap':'motionHome');if(btn)btn.click();settings();}],['Hồ sơ / Sao lưu',()=>GH23.profile()],['Đặt lại tiến độ',()=>$('resetBtn').click()],['Đóng',closeModal]]);
  }
  function flashMenu(){
    modal(`<h2>Flashcard · HSK 1</h2><p>Chọn màn để luyện flashcard.</p><div class="v15-flash-grid">${WORLDS[0].levels.slice(0,9).map((l,i)=>`<button data-fl="${i}">Màn ${i+1} · ${l.name}<small>${save.flashcards?.[levelKey(0,i)]?.known?.length||0}/${l.words.length} đã thuộc</small></button>`).join('')}</div>`,[['Sổ tay từ vựng',()=>lexicon()],['Đóng',closeModal]]);
    for(const b of $('modalBody').querySelectorAll('[data-fl]')) b.onclick=()=>Flashcards.open(0,Number(b.dataset.fl),true);
  }
  const byId=(id,fn)=>{const el=$(id); if(el) el.onclick=fn;};
  byId('shopBtn',()=>Adventure.shop());
  byId('petBtn',()=>Adventure.stable());
  byId('flashBtn',flashMenu);
  byId('missionBtn',()=>Adventure.missions());
  byId('rankBtn',rank);
  byId('settingsBtn',settings);
})();
