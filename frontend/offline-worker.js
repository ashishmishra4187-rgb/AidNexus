// Only the build manifest is cached. Never store API responses or external tiles.
const cacheName = 'aid-shell-' + BUILD_ID
const files = new Set(BUILD_FILES)
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll([...files])))
})
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith('aid-shell-') && name !== cacheName) await caches.delete(name)
    }
    await self.clients.claim()
  })())
})
self.addEventListener('fetch', event => {
  const request = event.request
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== self.location.origin || /^\/api(?:\/|$)/.test(url.pathname)) return
  const path = request.mode === 'navigate' ? '/index.html' : url.pathname
  if (!files.has(path)) return
  event.respondWith(caches.open(cacheName).then(async cache => (await cache.match(path)) || fetch(request)))
})
