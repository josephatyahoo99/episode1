// Newest version when online, saved copy when offline.
const C='ebt-app-v1',F=["./", "manifest.webmanifest", "icon-192.png", "../img/banana.webp", "../img/broccoli-crown.webp", "../img/canned-lima-beans.webp", "../img/canned-tomatoes.webp", "../img/chicken-breast.webp", "../img/clementine.webp", "../img/colby-jack-cheese.webp", "../img/cooked-white-rice.webp", "../img/egg.webp", "../img/ground-beef.webp", "../img/ham-slices.webp", "../img/linguine.webp", "../img/potato.webp", "../img/shokupan.webp", "../img/strawberry.webp", "../img/whole-milk.webp"];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('ebt-app-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const x=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,x)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())));
});
