const CACHE_PREFIX='zand-ps4-shell-v13';
const FILES=[
 './','./index.html','./setup.html','./style.css','./app.js','./manifest.webmanifest','./launcher.appcache',
 './hosts/fw-900/index.html','./hosts/fw-900/host.css','./hosts/fw-900/host.js','./hosts/fw-900/cache.manifest',
 './hosts/fw-1000-1100/index.html','./hosts/fw-1000-1100/host.css','./hosts/fw-1000-1100/host.js','./hosts/fw-1000-1100/cache.manifest',
 './hosts/fw-1252-1300/index.html','./hosts/fw-1252-1300/host.css','./hosts/fw-1252-1300/host.js','./hosts/fw-1252-1300/cache.manifest',
 './hosts/fw-1360-1402/index.html','./hosts/fw-1360-1402/host.css','./hosts/fw-1360-1402/host.js','./hosts/fw-1360-1402/cache.manifest',
 './hosts/fw-1404/engine/index.html','./hosts/fw-1404/engine/slopkit.manifest',
 './hosts/fw-unified-500-1402/index.html','./hosts/fw-unified-500-1402/host.css','./hosts/fw-unified-500-1402/host.js','./hosts/fw-unified-500-1402/cache.manifest'
];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE_PREFIX).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const keys=await caches.keys();
 await Promise.all(keys.filter(k=>k.startsWith('zand-ps4-shell-')&&k!==CACHE_PREFIX).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(url.origin!==self.location.origin||event.request.method!=='GET')return;
 // The PS4 exploit engine uses its own firmware-specific AppCache manifests.
 if(url.pathname.includes('/engine/'))return;
 event.respondWith(fetch(event.request).then(response=>{
  if(response.ok){const copy=response.clone();caches.open(CACHE_PREFIX).then(cache=>cache.put(event.request,copy));}
  return response;
 }).catch(()=>caches.match(event.request).then(hit=>hit||caches.match('./index.html'))));
});
