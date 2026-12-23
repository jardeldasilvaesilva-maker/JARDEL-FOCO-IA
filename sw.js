/* Jardel Foco IA Enfermagem — versao focoia-2026-12-23-saude-mulher (148 questoes) */
const VERSION='focoia-2026-12-23-saude-mulher';
self.addEventListener('install',e=>{self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(clients.claim());});
self.addEventListener('fetch',e=>{e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));});
