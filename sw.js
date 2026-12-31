// EXODE a changé d'adresse. Cette version remplace celle qui gardait le site dans l'appareil : elle efface cette copie, et la page rechargée envoie à la nouvelle adresse.
self.addEventListener('message', (e) => { if (e.data === 'maintenant') self.skipWaiting(); });
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const n of await caches.keys()) if (n.startsWith('exode-')) await caches.delete(n);
  await self.clients.claim();
})()));
