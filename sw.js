const C='us-app-1',F=['./','index.html','manifest.json','icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
async function media(q){const r=await caches.match(q.url,{cacheName:'us-media'});if(!r)return new Response('',{status:404});const g=q.headers.get('range');if(!g)return r;
 const b=await r.blob(),m=/bytes=(\d+)-(\d*)/.exec(g),a=+m[1],z=m[2]?+m[2]:b.size-1;
 return new Response(b.slice(a,z+1),{status:206,headers:{'Content-Type':b.type,'Content-Range':'bytes '+a+'-'+z+'/'+b.size,'Content-Length':z-a+1}})}
async function app(q){const hit=await caches.match(q,{ignoreSearch:true});const net=fetch(q).then(async r=>{if(r.ok||r.type=='opaque')(await caches.open(C)).put(q,r.clone());return r});if(hit){net.catch(()=>{});return hit}return net}
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET')return;e.respondWith(q.url.includes('/_blob/')?media(q):app(q))});
