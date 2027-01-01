/* Jardel Foco IA Enfermagem — versao focoia-2027-01-01-questoes (176 questoes, 93 topicos, 150 flashcards) */
const VERSION='focoia-2027-01-01-questoes';
self.addEventListener('install',e=>{self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(clients.claim());});
self.addEventListener('fetch',e=>{e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));});
