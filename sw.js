// Build: 20261222010322
const CACHE_NAME = 'emi-prompt-20261222010322';
const ASSETS = ['/', '/index.html', '/manifest.json', '/icon-192.png', '/icon-512.png', '/fonts/carlito-400.woff2', '/fonts/carlito-700.woff2', '/vendor/sortable.min.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))));
  self.clients.claim();
  // 通知所有頁面有新版本
  self.clients.matchAll().then(clients => {
    clients.forEach(client => client.postMessage({ type: 'SW_UPDATED' }));
  });
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = e.request.url;
  if (url.includes('cdn.') || url.includes('cdnjs.') || url.includes('/fonts/')) {
    // 字型與 CDN：先用快取
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(resp => {
      const copy = resp.clone();
      caches.open(CACHE_NAME).then(c => c.put(e.request, copy));
      return resp;
    })));
  } else {
    // 其他：先抓網路（最多等 4 秒），沒網路就用快取，教室網路不穩也打得開
    const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 4000));
    e.respondWith(Promise.race([fetch(e.request), timeout]).catch(() =>
      caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? caches.match('/index.html') : Response.error()))
    ));
  }
});
