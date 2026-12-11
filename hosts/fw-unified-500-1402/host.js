(()=>{'use strict';
const $=id=>document.getElementById(id);
const route='fw-unified-500-1402';
const cacheName='zand-'+route+'-offline-v2';
const files=['./','./index.html','./host.css','./host.js','./cache.manifest'];
const setStatus=t=>{if($('status'))$('status').textContent=t;};
const log=t=>{if($('debug'))$('debug').textContent+='\n'+t;};
async function installCache(){
 const b=$('cacheBtn'); if(b)b.disabled=true;
 try{
  if(!('caches'in window))throw Error('Cache API در این مرورگر پشتیبانی نمی‌شود');
  const c=await caches.open(cacheName);let n=0;
  for(const f of files){
   let response;
   try{response=await fetch(f,{cache:'no-cache'});}catch(e){response=await c.match(f);}
   if(!response||(!response.ok&&response.type!=='opaque'))throw Error('فایل محلی در دسترس نیست: '+f);
   await c.put(f,response.clone());n++;
   if($('meter'))$('meter').style.width=(n/files.length*100)+'%';
  }
  setStatus('کش رابط محلی این مسیر آماده شد ('+n+'/'+files.length+' فایل). اکنون بررسی فایل‌های اجرای Exploit انجام می‌شود.');
  log('[CACHE] shell cached: '+n+'/'+files.length);
  return true;
 }catch(e){setStatus('نصب خودکار کش کامل نشد: '+e.message);log('[CACHE ERROR] '+e.message);return false;}
 finally{if(b)b.disabled=false;}
}
async function launchLocal(){
 const s=$('launchStatus');
 if(s)s.textContent='در حال بررسی فایل‌های محلی Exploit و GoldHEN…';
 try{
  const [manifest,launcher]=await Promise.all([
   fetch('./payload/host-config.json',{cache:'no-store'}),
   fetch('./payload/launch.js',{cache:'no-store'})
  ]);
  if(!manifest.ok||!launcher.ok)throw Error('بسته محلی Exploit/GoldHEN هنوز در این شاخه نصب نشده است.');
  const config=await manifest.json();
  if(config.firmwareRoute!==route)throw Error('بسته payload با شاخه فریمور این صفحه تطابق ندارد.');
  const script=document.createElement('script');
  script.src='./payload/launch.js';script.onload=()=>{
   if(typeof window.ZAND_HOST_START==='function')window.ZAND_HOST_START({route});
   else if(s)s.textContent='فایل اجرا بارگذاری شد اما نقطه شروع ZAND_HOST_START تعریف نشده است.';
  };
  script.onerror=()=>{if(s)s.textContent='بارگذاری لانچر محلی ناموفق بود.';};
  document.head.appendChild(script);
 }catch(e){if(s)s.textContent=e.message;log('[EXPLOIT NOT STARTED] '+e.message);}
}
let started=false;
async function begin(){
 if(started)return;started=true;
 const counter=$('countdown');let left=3;
 if(counter)counter.textContent=String(left);
 const timer=setInterval(async()=>{
  left--;
  if(counter)counter.textContent=left>0?String(left):'شروع';
  if(left<=0){clearInterval(timer);setStatus('شمارش تمام شد؛ نصب خودکار کش آفلاین شروع شد.');await installCache();await launchLocal();}
 },1000);
}
$('cacheBtn')?.addEventListener('click',async()=>{await installCache();await launchLocal();});
$('launchBtn')?.addEventListener('click',launchLocal);
$('debugBtn')?.addEventListener('click',()=>{
 log('[DEBUG] route: '+route);
 log('[DEBUG] origin: '+location.origin);
 log('[DEBUG] Cache API: '+('caches'in window?'available':'unavailable'));
 log('[DEBUG] external runtime hosts: disabled');
 log('[DEBUG] local exploit package: checked on launch');
});
window.addEventListener('load',()=>setTimeout(begin,250));
})();