'use strict';
const Heroes=(()=>{
 const roster=[{id:'male',name:'Thợ săn số 12',desc:'Áo thể thao đỏ đen · Nam'},{id:'female',name:'Nữ thợ săn',desc:'Trang phục kem · Nữ'}];
 const src=(id,i)=>`assets/heroes/${id}_${i}.webp`;
 const frames=Object.fromEntries(roster.map(h=>[h.id,Array.from({length:8},(_,i)=>{const img=new Image();img.src=src(h.id,i);return img;})]));
 const winch=new Image();winch.src='assets/heroes/winch.webp';
 const winchFrame=new Image();winchFrame.src='assets/heroes/winch_frame.webp';
 const winchDrum=new Image();winchDrum.src='assets/heroes/winch_drum.webp';
 const selected=()=>roster.some(h=>h.id===save.hero)?save.hero:'male';
 function sync(){const h=roster.find(h=>h.id===selected());$('heroAvatar').src=src(h.id,0);$('heroSelectBtn').title='Nhân vật đang dùng: '+h.name;}
 function select(id){if(!roster.some(h=>h.id===id))return false;save.hero=id;persist();sync();return true;}
 function open(){if(scene!=='home')return;modal(`<div class="hero-heading"><div><small>GOLD HUNTER / HERO SELECTION</small><h2>Chọn nhân vật</h2><p>Chọn người đồng hành trực tiếp kéo vàng. Cả hai đều miễn phí.</p></div><button id="heroClose" aria-label="Đóng">×</button></div><div class="hero-grid">${roster.map(h=>`<article class="hero-card ${selected()===h.id?'is-selected':''}"><div class="hero-art"><img id="heroPreview-${h.id}" src="${src(h.id,0)}" alt="${h.name}"><span class="hero-state">${selected()===h.id?'ĐANG SỬ DỤNG':'MIỄN PHÍ'}</span></div><h3>${h.name}</h3><p>${h.desc}</p><button class="hero-preview" data-preview="${h.id}">Xem hoạt ảnh</button><button class="hero-choose" data-hero="${h.id}" ${selected()===h.id?'disabled':''}>${selected()===h.id?'Đã chọn':'Chọn nhân vật'}</button></article>`).join('')}</div><p class="hero-note">Chỉ thay đổi ngoại hình · Tốc độ và chỉ số giống nhau · Tự động lưu lựa chọn</p><button id="heroBack" class="hero-back">← Quay lại menu</button>`);
 $('modalBody').querySelector('.actions').remove();$('modal').querySelector('.panel').classList.add('hero-panel');$('heroClose').onclick=closeModal;$('heroBack').onclick=closeModal;modalDismiss=closeModal;
 for(const b of $('modalBody').querySelectorAll('[data-hero]'))b.onclick=()=>{select(b.dataset.hero);open();};
 for(const b of $('modalBody').querySelectorAll('[data-preview]'))b.onclick=()=>{const id=b.dataset.preview,img=$('heroPreview-'+id),playing=b.dataset.playing==='yes';b.dataset.playing=playing?'no':'yes';img.src=playing?src(id,0):`assets/heroes/${id}_preview.webp`;b.textContent=playing?'Xem hoạt ảnh':'Dừng xem';};
 }
 function pose(s,now=performance.now()){
 const t=s.animTime||0;
 if(s.phase==='extend')return t<.12?1:t<.35?2:3;
 if(s.phase==='return')return (s.caught?.type==='rock'?[4,5,4,5]:[3,4,5,4])[Math.floor((s.returnTime||0)*9)%4];
 if(s.phase==='wrongReview')return 7;
 if(s.phase==='feedback')return s.celebrate?6:7;
 if(s.phase==='aim'&&now<(s.heroReactUntil||0))return 6;
 return 0;
 }
 // Visual rig only: original physics origin P and rope speeds stay unchanged.
 // Hand landmarks measured in the 221x221 preview of each square sprite.
 const hand={male:{1:[137,115],2:[181,80],3:[168,100],4:[143,98],5:[140,112]},female:{1:[154,120],2:[187,80],3:[155,103],4:[157,102],5:[161,101]}};
 const ready=im=>im.complete&&im.naturalWidth>0;
 // Visual scale anchored at the original rope origin, never changes collision geometry.
 const MACHINE_SCALE=.85, DRUM_RADIUS=32, GEAR_REDUCTION=2;
 function rotation(len){const drum=(Math.max(20,Number.isFinite(len)?len:20)-20)/DRUM_RADIUS;return {drum,gear:drum/GEAR_REDUCTION};}
 function rig(s,now=performance.now()){
   const id=frames[s.hero]?s.hero:selected(),i=pose(s,now),active=s.phase==='extend'||s.phase==='return';
   const size=142, ground=P.y-1, scale=MACHINE_SCALE,{drum,gear:cycle}=rotation(s.len);
   const hub={x:P.x-125*scale,y:ground-71*scale};
   const handPoint=hand[id][i], gripping=active&&i>=3&&i<=5;
   let x=P.x-260+125*(1-scale),y=ground-size;
   let grip={x:hub.x-29*scale,y:hub.y+10*scale};
   if(gripping&&handPoint){
      // A small rocking movement follows the crank without lifting the feet.
      grip.x=hub.x-29*scale+Math.sin(cycle)*2.5;
      x=grip.x-handPoint[0]*size/221;
      grip.y=y+handPoint[1]*size/221;
   }else if(active&&i===2&&handPoint){
      x=hub.x-29*scale-handPoint[0]*size/221;
   }
   return {id,i,x,y,size,ground,hub,grip,cycle,drum,scale,gripping,active};
 }
 function line(c,x1,y1,x2,y2,color,width){c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.stroke();}
 function disc(c,x,y,r,fill,stroke,width=1.5){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}}
 function draw(c,s){
   const r=rig(s),{cycle,drum,scale,ground,size,x,y}=r,sprite=frames[r.id][r.i];
   // Convert the world hand contact into machine-local coordinates before scaling.
   const hub={x:P.x-125,y:ground-71},grip={x:P.x+(r.grip.x-P.x)/scale,y:ground+(r.grip.y-ground)/scale};
   c.save();
   // Grounding shadows for the character and the machine.
   c.fillStyle='#34211045';c.beginPath();c.ellipse(P.x-101*scale,ground+1,102*scale,5,0,0,Math.PI*2);c.fill();
   c.beginPath();c.ellipse(x+size*.53,ground,36,4,0,0,Math.PI*2);c.fill();
   c.save();c.translate(P.x,ground);c.scale(scale,scale);c.translate(-P.x,-ground);
   if(ready(winchFrame)&&ready(winchDrum)){
      // The three components are independent; the outer body stays still.
      c.drawImage(winchFrame,P.x-166,ground-122,193,122);
      c.drawImage(winchDrum,P.x-145,ground-102,143,87);
      // Rope moving across the drum, clipped inside the visible spool.
      c.save();c.beginPath();c.roundRect(P.x-102,ground-88,58,61,8);c.clip();
      for(let k=0;k<7;k++){const off=((drum*2.2+k*11)%77+77)%77;line(c,P.x-105+off,ground-87,P.x-115+off,ground-29,'#ffe3a230',1.5);}c.restore();
      // Lead rope from drum through the guide, joining the original physics pivot.
      c.beginPath();c.moveTo(P.x-39,ground-63);c.quadraticCurveTo(P.x-9,ground-36,P.x,ground+(P.y-ground)/scale);c.lineWidth=6;c.strokeStyle='#54331c';c.stroke();c.lineWidth=3.8;c.strokeStyle='#edc58a';c.stroke();
      // Brass rotating gear (independent from the hand crank).
      c.save();c.translate(hub.x,hub.y);c.rotate(cycle);c.beginPath();for(let k=0;k<48;k++){const a=k*Math.PI/24,rad=(k%4===1||k%4===2)?26:22;const xx=Math.cos(a)*rad,yy=Math.sin(a)*rad;if(k===0)c.moveTo(xx,yy);else c.lineTo(xx,yy);}c.closePath();
      const brass=c.createLinearGradient(-23,-25,23,25);brass.addColorStop(0,'#ffdf76');brass.addColorStop(.46,'#dc931f');brass.addColorStop(1,'#975319');c.fillStyle=brass;c.fill();c.strokeStyle='#543016';c.lineWidth=2.2;c.stroke();disc(c,0,0,17,'#75431e','#f4b94c',2);for(let k=0;k<6;k++){const a=k*Math.PI/3;disc(c,Math.cos(a)*13,Math.sin(a)*13,3.3,'#e1a444',null);}c.restore();
      // Crank handle is anchored exactly to the active sprite hand landmark.
      line(c,hub.x,hub.y,grip.x,grip.y,'#57331a',10);line(c,hub.x,hub.y,grip.x,grip.y,'#e9af37',7);disc(c,hub.x,hub.y,8,'#f8d46e','#79491b',2);disc(c,hub.x,hub.y,3,'#d0d4d4','#84623b',1);
      line(c,grip.x-9,grip.y,grip.x+3,grip.y,'#51311e',11);line(c,grip.x-8,grip.y,grip.x+2,grip.y,'#a76436',7);disc(c,grip.x-8,grip.y,5,'#e4b353','#67401e');
   }else if(ready(winch)){
      // Existing art remains a fallback if any new asset is missing.
      c.drawImage(winch,P.x-166,ground-122,193,122);
   }
   c.restore();
   if(ready(sprite)){c.drawImage(sprite,x,y,size,size);}
   // Small dust particles only on a heavy return, no extra collisions.
   if(s.phase==='return'&&s.caught?.type==='rock'){for(let k=0;k<4;k++){const f=((s.returnTime||0)*2+k*.23)%1;c.globalAlpha=(1-f)*.27;disc(c,x+size*.54+(k-1.5)*10-f*11,ground-2-f*13,1.5+f*3,'#bda57c',null);}c.globalAlpha=1;}
   c.restore();
 }
 return {selected,select,sync,open,pose,draw,rig,rotation};
})();
// Hero event binding is initialized in boot.js.
