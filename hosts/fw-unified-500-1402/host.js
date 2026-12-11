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
  localStorage.setItem('autoJb',hasGoldhen?'true':'false');
  localStorage.setItem('autoJbTimer','0');
  if($('meter'))$('meter').style.width='100%';
  if(hasGoldhen){
   status('فایل رسمی GoldHEN v2.4b18 موجود است؛ انتخاب HEN سازگار با فریمور در موتور انجام می‌شود.');
   log('[GOLDHEN] official v2.4b18 payload present; firmware compatibility gate applies');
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