// Try the internet first, use the saved copy when offline
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(
    fetch(e.request).then(res => {
      const salinan = res.clone();
      caches.open("stok-v1").then(c => c.put(e.request, salinan));
      return res;
    }).catch(() => caches.match(e.request))
  );
});
