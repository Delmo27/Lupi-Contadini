/* Service worker di Lupi e Contadini.
   Serve solo a rendere l'app installabile: non salva copie della pagina,
   così ogni aggiornamento pubblicato su GitHub arriva subito sui telefoni. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response(
    '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="background:#0e0a16;color:#ece5f5;font-family:Georgia,serif;text-align:center;padding:40vh 20px 0">Nessuna connessione. Lupi e Contadini ha bisogno di internet per giocare.</body>',
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
