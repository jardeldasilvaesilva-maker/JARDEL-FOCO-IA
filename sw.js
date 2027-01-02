/* Jardel Foco IA Enfermagem — versao focoia-2027-01-02-saude-trabalhador (176 questoes, 94 topicos, 160 flashcards) */
const VERSION='focoia-2027-01-02-saude-trabalhador';
self.addEventListener('install',e=>{self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(clients.claim());});
self.addEventListener('fetch',e=>{e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));});
