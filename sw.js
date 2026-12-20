/* Garde le site sur le téléphone pour qu'il marche sans réseau.
   Changer VERSION à chaque mise à jour du site. */
const VERSION = 'londres-v3';
const BASE = ['./', 'index.html', 'style.css', 'app.js', 'data.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(BASE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== VERSION && k !== 'londres-photos').map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
/* On répond tout de suite avec la copie gardée, et on la met à jour en arrière-plan si le réseau est là. */
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(garde => {
    const reseau = fetch(r).then(rep => {
      if (rep.ok) { const copie = rep.clone(); caches.open(r.destination === 'image' ? 'londres-photos' : VERSION).then(c => c.put(r, copie)); }
      return rep;
    }).catch(() => garde);
    return garde || reseau;
  }));
});
