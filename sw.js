const V='reelsaver-1',F=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(F)))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('reelsaver-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(registration.scope))return;
 if(e.request.mode==='navigate')return e.respondWith(fetch(e.request).catch(()=>caches.match('./')));
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
