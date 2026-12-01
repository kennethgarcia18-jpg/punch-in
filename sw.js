// Network first so updates show right away; falls back to the saved copy when the gym has no signal.
const C='punchin-v3';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icon-192.png','icon-512.png','icon-180.png','favicon.png','supabase.js','exercises-lite.json'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{if((r.ok&&new URL(e.request.url).origin===location.origin)||e.request.url.startsWith('https://raw.githubusercontent.com/yuhonas/')){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match('index.html'))))});
