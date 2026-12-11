(()=>{'use strict';
const $=id=>document.getElementById(id);
const route='fw-unified-500-1402';
const engine='./engine/index.html';
const goldhen='./engine/includes/payloads/HEN/goldhen_v2.4b18.bin';
let started=false;
const status=t=>{if($('launchStatus'))$('launchStatus').textContent=t;if($('status'))$('status').textContent=t;};
const log=t=>{if($('debug'))$('debug').textContent+='\n'+t;};
async function openLocalHost(){
 if(started)return;started=true;
 try{
  status('در حال بررسی موتور محلی و فایل GoldHEN…');
  const e=await fetch(engine,{method:'HEAD',cache:'no-store'});
  if(!e.ok)throw Error('موتور محلی هنوز در انتشار سایت قرار نگرفته است.');
  let hasGoldhen=false;
  try{const g=await fetch(goldhen,{method:'HEAD',cache:'no-store'});hasGoldhen=g.ok;}catch(_){}
  let fwMatch=navigator.userAgent.match(/PlayStation 4\\/([0-9.]+)/);
  if(!fwMatch){
   const ua=navigator.userAgent,start=ua.indexOf('5.0 (')+19,end=ua.indexOf(') Apple');
   if(start>18&&end>start)fwMatch=[null,ua.substring(start,end).replace('layStation 4/','').trim()];
  }
  const detectedFw=fwMatch?parseFloat(fwMatch[1]):NaN;
  const supportedGoldhen=[5.05,6.71,6.72,9.00,9.60,10.00,10.01,10.50,10.70,10.71,11.00].some(v=>Math.abs(v-detectedFw)<0.001);
  const autoGoldhen=hasGoldhen&&supportedGoldhen;
  localStorage.setItem('autoJb',autoGoldhen?'true':'false');
  localStorage.setItem('autoJbTimer','0');
  if($('meter'))$('meter').style.width='100%';
  if(autoGoldhen){
   status('GoldHEN رسمی برای فریمور شناسایی‌شده سازگار است؛ اجرای خودکار فعال می‌شود.');
   log('[GOLDHEN] official v2.4b18 present and exact firmware supported: '+detectedFw);
  }else if(hasGoldhen){
   status('فایل GoldHEN موجود است، اما فریمور شناسایی‌شده در فهرست پشتیبانی آن نیست؛ اجرای خودکار خاموش شد.');
   log('[GOLDHEN] payload present but unsupported/unknown firmware: '+detectedFw);
  }else{
   status('فایل رسمی GoldHEN در مسیر محلی موجود نیست؛ اجرای خودکار متوقف شد.');
   log('[GOLDHEN] missing: engine/includes/payloads/HEN/goldhen_v2.4b18.bin');
  }
  log('[ROUTE] '+route+' / 5.00–14.02');
  log('[ORIGIN] '+location.origin);
  log('[RUNTIME] same-origin engine only');
  setTimeout(()=>{location.href=engine;},350);
 }catch(e){started=false;status(e.message);log('[START ERROR] '+e.message);}
}
async function begin(){
 let left=3;const counter=$('countdown');
 if(counter)counter.textContent='3';
 const timer=setInterval(()=>{
  left--;
  if(counter)counter.textContent=left>0?String(left):'شروع';
  if(left<=0){clearInterval(timer);openLocalHost();}
 },1000);
}
$('launchBtn')?.addEventListener('click',openLocalHost);
$('cacheBtn')?.addEventListener('click',openLocalHost);
$('debugBtn')?.addEventListener('click',async()=>{
 log('[DEBUG] route: '+route);
 try{
  const e=await fetch(engine,{method:'HEAD',cache:'no-store'});
  log('[DEBUG] local engine: '+(e.ok?'available':'missing'));
  const g=await fetch(goldhen,{method:'HEAD',cache:'no-store'});
  log('[DEBUG] GoldHEN: '+(g.ok?'available':'missing'));
 }catch(e){log('[DEBUG] '+e.message);}
});
window.addEventListener('load',()=>setTimeout(begin,200));
})();