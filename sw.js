/* 노래첵! — 화면 파일을 저장해 두었다가 인터넷이 끊겨도 열리게 함.
   늘 새로 받아 보고(업데이트 바로 반영), 안 되면 저장해 둔 것으로 엶.
   같은 주소를 쓰는 다른 앱의 저장분은 건드리지 않음 (singcheck- 로 시작하는 것만 정리) */
const CACHE = "singcheck-1.5.0";
const SHELL = ["./", "songs.js", "qrcode.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k.startsWith("singcheck-") && k !== CACHE).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url), mine = url.origin === location.origin;
  if (req.method !== "GET" || req.headers.has("range") || !(mine || /^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname))) return;
  const key = req.mode === "navigate" ? "./" : req;
  e.respondWith(fetch(req).then(res => {
    if (res.ok || res.type === "opaque") { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(key, copy)).catch(() => {})); }
    return res;
  }).catch(() => caches.open(CACHE).then(c => c.match(key, { ignoreSearch: true })).then(hit => hit || Response.error())));
});
