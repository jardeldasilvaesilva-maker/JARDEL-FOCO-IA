/* Jardel Foco IA Enfermagem — versao focoia-2026-12-27-atualizacao-automatica (164 questoes) */
const VERSION='focoia-2026-12-27-atualizacao-automatica';
self.addEventListener('install',e=>{self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(clients.claim());});
self.addEventListener('fetch',e=>{e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));});
