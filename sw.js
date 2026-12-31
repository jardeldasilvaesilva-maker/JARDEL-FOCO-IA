/* Jardel Foco IA Enfermagem — versao focoia-2026-12-31-correcao-amostra (172 questoes, 93 topicos, 150 flashcards) */
const VERSION='focoia-2026-12-31-correcao-amostra';
self.addEventListener('install',e=>{self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(clients.claim());});
self.addEventListener('fetch',e=>{e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));});
