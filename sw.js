// Oddiy xizmat ishchisi: ilovani o'rnatish uchun kerak. Keshlamaydi, eski versiya qolmaydi.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", () => {});
