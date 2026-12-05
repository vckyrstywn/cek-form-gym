// Simpan semua file aplikasi & model di HP supaya bisa jalan offline.
const V='formcheck-v1';
const CORE=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png',
 'mp/pose.js','mp/pose_solution_packed_assets_loader.js','mp/pose_solution_packed_assets.data',
 'mp/pose_solution_simd_wasm_bin.js','mp/pose_solution_simd_wasm_bin.wasm',
 'mp/pose_solution_wasm_bin.js','mp/pose_solution_wasm_bin.wasm','mp/pose_web.binarypb','mp/pose_landmark_full.tflite'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  // halaman: coba jaringan dulu (biar dapat versi terbaru), kalau offline pakai cache
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put('index.html',c));return res}).catch(()=>caches.match('index.html')));return}
  // model, ikon, font: cache dulu
  if(u.origin===location.origin||u.host.endsWith('gstatic.com')||u.host.endsWith('googleapis.com')){
    e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res})));
  }
});
