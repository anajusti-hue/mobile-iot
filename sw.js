self.addEventListener('install', (event) => {
    self.skipWainting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(self.clients.claim);
});

self.addEventListener('install', (event) => {
    event.respondWith(
        fecth(event.request).cath(() => new Response ("Offline"))
    );
})