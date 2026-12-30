const V='cvk-5',FILES=["./", "manifest.webmanifest", "icon-192.png", "icon-512.png", "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js", "https://cdn.jsdelivr.net/npm/html-to-image@1.11.11/dist/html-to-image.js", "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js", "https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Noto+Sans+Bengali:wght@400;600;700&family=Noto+Serif:wght@400;700&family=EB+Garamond:wght@400;600;700&family=Noto+Serif+Bengali:wght@400;600;700&family=Arimo:wght@400;700&family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700&display=swap"];
/* font ফাইলগুলো আগেই নামিয়ে রাখো (শুধু বাংলা ও latin) */
async function fonts(c){
 const url=FILES.find(f=>f.includes('fonts.googleapis')),css=await (await fetch(url)).text();
 const list=(css.match(/@font-face\s*{[^}]*}/g)||[]).filter(b=>/U\+0000-00FF|U\+0980/i.test(b)).map(b=>b.match(/url\(([^)]+)\)/)[1]);
 await Promise.all([...new Set(list)].map(u=>c.add(u)));
}
self.oninstall=e=>e.waitUntil(caches.open(V).then(async c=>{await Promise.all(FILES.map(f=>c.add(f).catch(()=>{})));await fonts(c)}).then(()=>skipWaiting()));
self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('cvk-')&&n!==V).map(n=>caches.delete(n)))).then(()=>clients.claim()));
self.onfetch=e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||!(u.origin===location.origin||/cdnjs|jsdelivr|fonts\.g/.test(u.host)))return;
 const net=()=>fetch(r).then(x=>{if(x.ok||x.type==='opaque'){const y=x.clone();caches.open(V).then(c=>c.put(r,y))}return x});
 e.respondWith(u.origin===location.origin?net().catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./'))):caches.match(r,{ignoreVary:true}).then(m=>m||net()))};
