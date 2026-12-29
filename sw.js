/* शुगर किंग : पान इंटरनेटवरून ताजे घ्या ; इंटरनेट नसेल तर शेवटचे जतन केलेले दाखवा */
const C="sugar-king-5",F=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","icon-app.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith("sugar-king-")).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);
 /* अक्षरांचे फॉन्ट एकदा जतन : ॲप लवकर उघडते व इंटरनेटशिवायही तीच अक्षरे */
 if(e.request.method==="GET"&&/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return e.respondWith(caches.open("sk-fonts-1").then(c=>c.match(e.request).then(m=>m||fetch(e.request).then(r=>{if(r.ok||r.type==="opaque")c.put(e.request,r.clone());return r}))));
 if(e.request.method!=="GET"||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok&&!u.search){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==="navigate"?caches.match("index.html"):Response.error()))))});
