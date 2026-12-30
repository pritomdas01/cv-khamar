const V='cvk-1',FILES=["./", "manifest.webmanifest", "icon-192.png", "icon-512.png", "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js", "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js", "https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Noto+Sans+Bengali:wght@400;600;700&family=Noto+Serif:wght@400;700&family=EB+Garamond:wght@400;600;700&family=Noto+Serif+Bengali:wght@400;600;700&family=Arimo:wght@400;700&display=swap"];
self.oninstall=e=>e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>{})))).then(()=>skipWaiting()));
self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('cvk-')&&n!==V).map(n=>caches.delete(n)))).then(()=>clients.claim()));
self.onfetch=e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||!(u.origin===location.origin||/cdnjs|fonts\.g/.test(u.host)))return;
 const net=()=>fetch(r).then(x=>{if(x.ok||x.type==='opaque'){const y=x.clone();caches.open(V).then(c=>c.put(r,y))}return x});
 e.respondWith(u.origin===location.origin?net().catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./'))):caches.match(r).then(m=>m||net()))};
