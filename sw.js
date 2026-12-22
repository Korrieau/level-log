/* page: newest first, cached copy offline. data and images: cached per version. large art: browser cache only */
const V='ll-202612220830';
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(['./','manifest.webmanifest','icons/icon-192.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ll-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const put=(q,r)=>{if(r.ok&&r.status===200){const c=r.clone();caches.open(V).then(a=>a.put(q,c)).catch(()=>{})}return r};
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/art/hp/')||u.pathname.includes('/art/ak/'))return;
 if(e.request.mode==='navigate'){e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>put('./',r)).catch(()=>caches.open(V).then(c=>c.match('./'))));return}
 e.respondWith(caches.open(V).then(c=>c.match(e.request)).then(h=>h||fetch(new Request(e.request.url,{cache:'no-cache'})).then(r=>put(e.request,r))))});
