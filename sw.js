// 심쿵회화: 화면은 새 것을 먼저, 인터넷이 없으면 저장해 둔 화면으로 연다.
const CACHE = "simkung-talk-a7bf37b1";
const SHELL = ["./", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("simkung-talk-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  const keep = r => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(CACHE).then(x => x.put(e.request, c))); } return r; };
  if (u.pathname.includes("/v-") || u.pathname.includes("/s/")) return;   // 문장·음원 묶음은 화면(index.html)이 직접 저장한다
  e.respondWith(fetch(e.request).then(keep).catch(() => caches.match(e.request, {ignoreSearch:true}).then(r => r || caches.match("./"))));
});
