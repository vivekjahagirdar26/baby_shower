const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const EVENT=new Date('2026-12-30T10:30:00+05:30');
const ADDR='Sri SatyaNarayana Temple, Opp to 2nd Raghavendra Mutt, 2nd Cross Rd, Seethapathi Agrahara, Chamrajpet, Bengaluru, Karnataka 560002';
const COPY_ADDR='XH6C+J22, 2nd Cross Rd, Chamrajpet, Bengaluru, Karnataka 560002';
const MSG='ಸೀಮಂತ ಸಂಭ್ರಮ | Baby Shower of Ankeeta Vineet Jahagirdar\nWednesday, 30 December 2026, 10:30 AM onwards\n'+ADDR+'\n';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('show'),2200)}
function petals(n=34){if(reduce)return;const c=['#f59e0b','#fff7e0','#ec6f9b','#ffd24a'];
  for(let i=0;i<n;i++){const p=document.createElement('i'),sp=i%4===3;p.className=sp?'petal sparkle':'petal';
  const sz=sp?4+Math.random()*4:8+Math.random()*8;
  p.style.cssText=`left:${Math.random()*100}vw;background:${c[i%4]};--d:${3.6+Math.random()*4}s;--x:${Math.random()*140-70}px;animation-delay:${Math.random()*1.1}s;width:${sz}px;height:${sp?sz:10+Math.random()*8}px`;
  document.body.append(p);setTimeout(()=>p.remove(),10000)}}
if(!$('#gate'))petals(26);

function tick(){const d=EVENT-Date.now();
  if(d<=0){$('#count').hidden=true;$('#done').hidden=false;return}
  const v=[Math.floor(d/864e5),Math.floor(d/36e5)%24,Math.floor(d/6e4)%60,Math.floor(d/1e3)%60];
  $$('#count b').forEach((e,i)=>e.textContent=String(v[i]).padStart(2,'0'))}
tick();setInterval(tick,1000);

$('#ics').onclick=()=>{const e=s=>s.replace(/[,;]/g,'\\$&');
  const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Seemantha Invite//EN','BEGIN:VEVENT','UID:seemantha-20261230@invite','DTSTAMP:20261001T000000Z',
  'DTSTART:20261230T050000Z','DTEND:20261230T080000Z','SUMMARY:'+e('Seemantha (Baby Shower) of Ankeeta Vineet Jahagirdar'),
  'LOCATION:'+e(ADDR),'DESCRIPTION:'+e('10:30 AM onwards'),'END:VEVENT','END:VCALENDAR'].join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));a.download='seemantha-invitation.ics';a.click();toast('Calendar file downloaded')};
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(COPY_ADDR)}catch{const t=document.createElement('textarea');t.value=COPY_ADDR;document.body.append(t);t.select();document.execCommand('copy');t.remove()}toast('Address copied')};
$('#share').onclick=async()=>{if(navigator.share){try{await navigator.share({title:document.title,text:MSG,url:location.href})}catch{}}
  else window.open('https://wa.me/?text='+encodeURIComponent(MSG+location.href))};

const bgm=$('#bgm'),bgmBtn=$('#bgm-btn'),gate=$('#gate'),openBtn=$('#open-invite');
let userPaused=false;
const unlockEvents=['pointerdown','touchstart','touchend','click','keydown'];
const syncBgm=()=>{
  if(!bgm||!bgmBtn)return;
  const on=!userPaused&&(!bgm.paused||!bgmBtn.dataset.interacted);
  bgmBtn.classList.toggle('playing',on);
  bgmBtn.setAttribute('aria-pressed',String(on));
  bgmBtn.setAttribute('aria-label',on?'Pause background music':'Play background music');
};
const detachUnlock=()=>unlockEvents.forEach(ev=>document.removeEventListener(ev,onUnlock,true));
const attachUnlock=()=>unlockEvents.forEach(ev=>document.addEventListener(ev,onUnlock,{capture:true,passive:true}));
const isInviteOpen=()=>!gate||gate.classList.contains('hide');
async function startBgm(){
  if(!bgm||userPaused||document.hidden)return;
  bgm.muted=false;
  try{
    await bgm.play();
    if(!bgm.paused&&!bgm.muted){if(bgmBtn)bgmBtn.dataset.interacted='1';detachUnlock()}
  }catch{attachUnlock()}
  syncBgm();
}
function pauseForInactive(){
  if(bgm&&!bgm.paused)bgm.pause();
}
function resumeIfActive(){
  if(!document.hidden&&!userPaused&&isInviteOpen())startBgm();
}
function onUnlock(e){
  if(e.target&&e.target.closest&&e.target.closest('#bgm-btn'))return;
  if(!userPaused&&(bgm.paused||bgm.muted))startBgm();
}
if(bgm&&bgmBtn){
  attachUnlock();
  bgm.addEventListener('play',syncBgm);
  bgm.addEventListener('pause',syncBgm);
  document.addEventListener('visibilitychange',()=>document.hidden?pauseForInactive():resumeIfActive());
  window.addEventListener('blur',pauseForInactive);
  window.addEventListener('focus',resumeIfActive);
  window.addEventListener('pagehide',pauseForInactive);
  bgmBtn.onclick=()=>{
    bgmBtn.dataset.interacted='1';
    if(bgm.paused||bgm.muted){userPaused=false;startBgm()}
    else{userPaused=true;bgm.pause();syncBgm()}
  };
}
if(gate){
  const openInvite=()=>{
    if(gate.classList.contains('hide'))return;
    userPaused=false;
    startBgm();
    document.body.classList.remove('locked');
    document.body.classList.add('opened');
    gate.classList.add('hide');
    petals(36);
    setTimeout(()=>petals(22),500);
    setTimeout(()=>{gate.hidden=true},reduce?0:650);
  };
  if(openBtn)openBtn.onclick=openInvite;
  gate.onclick=openInvite;
}else{
  startBgm();
}
