const C='class6-v5';
const FILES=['./','index.html','manifest.json','icon2-192.png','icon2-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// অনলাইনে থাকলে নতুন সংস্করণ, না থাকলে সেভ করা কপি
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy))}return r})
 .catch(()=>caches.match(e.request)))});
