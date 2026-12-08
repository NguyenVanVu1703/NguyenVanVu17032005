/* Node 18+: run from any folder; no dependencies. Tests pure state, local save and export wiring with mock DOM. */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),read=n=>fs.readFileSync(path.join(root,n),'utf8');
const backing=new Map();let denied=false;
function setup(){const elements=new Map(),downloads=[];const el=id=>{if(!elements.has(id))elements.set(id,{classList:{toggle(){}},setAttribute(){},click(){if(this.onclick)this.onclick()},append(){},remove(){},getContext(){return{};}});return elements.get(id);};
 const window={GH_FIREBASE_CONFIG:{},addEventListener(){}};const context=vm.createContext({window,console,Date,JSON,Map,Set,Blob,TextEncoder,URL:{createObjectURL(blob){downloads.push(blob);return 'blob:test'},revokeObjectURL(){}},setTimeout:()=>0,clearTimeout(){},localStorage:{getItem:k=>backing.get(k)||null,setItem(k,v){if(denied)throw Error('quota');backing.set(k,v)}},document:{hidden:false,getElementById:el,addEventListener(){},body:{append(){}},createElement(){return {click(){},remove(){}}}},confirm:()=>true,alert:m=>{throw Error(m)}});
 const run=s=>vm.runInContext(s,context);
 run(read('data.js'));run(read('game.js').split('const shuffle=')[0]);run(`const levelKey=(w,i)=>WORLDS[w].key+'-'+i;let state=null;function modal(){}function closeModal(){}function home(){}`);run(read('progress23.js'));
 return {run,el,downloads};}
(async()=>{
 let t=setup();assert.equal(t.run('totalPlayableWords'),2000);t.run(`save.gold=1500;save.correct[1]=3;save.mistakes[2]=2;save.passed['w1-0']=true;save.stars['w1-0']=3;save.profile.name='Test V23';save.flashcards['w1-0']={known:[String(WORLDS[0].levels[0].words[0].id)],queue:[]};save.hero='female';save.adventure={inventory:{magnet:2},pets:{fox:{xp:5}},pet:'fox',rounds:1};persist()`);
 let old=JSON.parse(backing.get('goldHunter_v5'));assert.equal(old.gold,1500);assert.equal(old.passed['w1-0'],true);assert.equal(old.hero,'female');
 t=setup();assert.equal(t.run('save.gold'),1500);assert.equal(t.run('save.adventure.pets.fox.xp'),5);assert.equal(t.run('GH23.summary(save).correct'),3);assert.equal(t.run('GH23.summary(save).wrong'),2);assert.equal(t.run('GH23.summary(save).flash'),1);assert.equal(t.run('save.profile.name'),'Test V23');
 t.run('GH23.profile()');t.el('gh23Backup').onclick();const backup=JSON.parse(await t.downloads.at(-1).text());assert.equal(backup.data.gold,1500);assert.equal(backup.version,23);
 t.el('gh23Report').onclick();assert.match(await t.downloads.at(-1).text(),/Test V23/);t.el('gh23Words').onclick();assert.equal((await t.downloads.at(-1).text()).split('\r\n').length,2001);
 t.run('save=defaultSave();persist();GH23.profile()');assert.equal(t.run('save.gold'),0);await t.el('gh23File').onchange({target:{files:[{size:100,text:async()=>JSON.stringify(backup)}]}});assert.equal(t.run('save.gold'),1500);assert.equal(t.run('save.passed["w1-0"]'),true);
 denied=true;t.run('save.gold=1600;persist()');assert.match(t.el('gh23Status').textContent,/Không lưu được/);denied=false;t.run('persist()');assert.equal(JSON.parse(backing.get('goldHunter_v5')).gold,1600);
 assert.equal(t.run('GH23.clean({gold:-1,stars:{"w1-0":99},correct:{fake:3},hero:"<script>"}).gold'),0);assert.equal(t.run('GH23.clean({stars:{"w1-0":99}}).stars["w1-0"]'),3);
 console.log('PASS: legacy save, reload, full snapshot, CSV (2000 words), JSON roundtrip, blocked storage, validation');
})().catch(e=>{console.error(e);process.exitCode=1});
