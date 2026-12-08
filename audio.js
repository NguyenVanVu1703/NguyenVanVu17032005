'use strict';
// Separate audio configuration: replace tracks here to extend World 3/4 later.
const AudioGame=(()=>{
 const tracks=['music/word0.mp3','music/word1.mp3','music/word2.mp3'];
 const worldTracks=[1,2,0,0];
 const settings={music:true,musicVolume:25,effects:true,effectVolume:65,voice:true};
 try{const v=JSON.parse(localStorage.getItem('goldHunter_audio_v5')||'null');if(v)for(const k of Object.keys(settings)){if(typeof v[k]===typeof settings[k])settings[k]=typeof v[k]==='number'?Math.max(0,Math.min(100,v[k])):v[k];}}catch{}
 const player=new Audio();player.loop=true;player.preload='auto';let track=-1,world=-1,unlocked=false,duck=false,voiceToken=0,voiceTimer=null,playToken=0;
 const status=msg=>{const el=document.getElementById('musicStatus');if(el)el.textContent=msg;};
 const volume=()=>{player.volume=(settings.musicVolume/100)*(duck?.23:1);};
 function play(){volume();if(!settings.music||!unlocked||document.hidden){player.pause();status(!settings.music?'Nhạc đang tắt':'Bấm để bật nhạc');return;}const token=++playToken;try{const p=player.play();if(p&&p.then)p.then(()=>{if(token===playToken)status('♫ Nhạc đang phát');}).catch(()=>{if(token===playToken)status('Bấm để bật nhạc');});}catch{status('Không phát được nhạc');}}
 function setScene(w){world=w;const next=w<0?0:(worldTracks[w]??0);if(next!==track){track=next;player.src=tracks[next];}play();}
 function activate(){if(!unlocked){unlocked=true;play();}else if(settings.music&&player.paused&&!document.hidden)play();}
 document.addEventListener('pointerdown',activate,true);document.addEventListener('keydown',activate,true);document.addEventListener('click',activate,true);
 document.addEventListener('visibilitychange',()=>{if(document.hidden){++playToken;player.pause();stopVoice();}else play();});
 function stopVoice(){++voiceToken;clearTimeout(voiceTimer);duck=false;volume();try{window.speechSynthesis?.cancel();}catch{}}
 function speak(han,onError){stopVoice();if(!settings.voice||!('speechSynthesis' in window))return;try{const token=voiceToken,u=new SpeechSynthesisUtterance(han);u.lang='zh-CN';u.rate=.86;const voices=speechSynthesis.getVoices();const zh=voices.find(v=>/^zh[-_]CN$/i.test(v.lang))||voices.find(v=>/^zh/i.test(v.lang));if(zh)u.voice=zh;duck=true;volume();const end=()=>{if(token===voiceToken){clearTimeout(voiceTimer);duck=false;volume();}};u.onend=end;u.onerror=()=>{end();if(token===voiceToken&&onError)onError();};voiceTimer=setTimeout(end,10000);speechSynthesis.speak(u);}catch{duck=false;volume();if(onError)onError();}}
 function change(k,value){settings[k]=value;try{localStorage.setItem('goldHunter_audio_v5',JSON.stringify(settings));}catch{}if(k==='voice'&&!value)stopVoice();if(k==='music'){unlocked=true;++playToken;play();}else volume();}
 function trackLabel(){return world<0?'Menu · Word 0':`HSK ${world+1} · Word ${track}`;}
 player.addEventListener('error',()=>status('Không đọc được file nhạc'));
 function voiceReady(){return settings.voice&&typeof window.speechSynthesis!=='undefined';}
 return {settings,setScene,change,speak,stopVoice,trackLabel,voiceReady};
})();
