/* Jardel Foco IA Enfermagem — versao focoia-2026-12-29-feridas-curativos (168 questoes, 92 topicos, 140 flashcards) */
const VERSION='focoia-2026-12-29-feridas-curativos';
self.addEventListener('install',e=>{self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(clients.claim());});
self.addEventListener('fetch',e=>{e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));});
