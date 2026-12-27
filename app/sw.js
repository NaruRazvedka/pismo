// Only for a copy of the app on its own web address: keeps it working with no connection. Inside Claude this file is never used.
// The network comes first, so updates arrive at once; what has been fetched before is there when the network isn't.
const STORE = "pismo";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || e.request.url.startsWith("http://localhost:1234")) return; // LM Studio's list of models is only true now
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok || res.type === "opaque") { const copy = res.clone(); e.waitUntil(caches.open(STORE).then(c => c.put(e.request, copy)).catch(() => {})); }
    return res;
  }).catch(() => caches.match(e.request).then(old => old || Response.error())));
});
