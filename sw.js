// Garde le site entier dans l'appareil : il s'ouvre sans réseau, et jamais avec des fichiers de deux versions mélangées.
// outils/publier_site.py écrit ici le numéro et la liste des fichiers avec leur empreinte. Liste vide (essais) : tout passe par le réseau.
const VERSION = '2.0.0-e9006e4c';
const FILES = {
 "css/app.css": "3e899b38c5e5a85c",
 "firestore.rules": "4608ad125cecd9ba",
 "img/coin-bd.webp": "c1a6169235f7d431",
 "img/coin-bg.webp": "b2b18f14a23565ec",
 "img/coin-hd.webp": "f27d9566bf5a5ac9",
 "img/coin-hg.webp": "4c55ed93ba78274e",
 "img/exd.webp": "54a5d47b81f91949",
 "img/icon-180.png": "71755ed9602278b3",
 "img/icon-192.png": "20d00065144366b8",
 "img/icon-512.png": "860d0908ec0e9606",
 "img/logo-s.webp": "135b932569b6a8d4",
 "img/portraits-jeu.jpg": "6568d92b35f4b5fa",
 "img/portraits.jpg": "331beefd1017bbbc",
 "index.html": "4466f92331c8b7b5",
 "js/app.js": "7002673a125520d6",
 "js/config.js": "8fd3c43d6b813745",
 "js/core/backend-local.js": "96c9e17603d165fe",
 "js/core/backend-online.js": "00c64d06e4edd05a",
 "js/core/backend.js": "7b01d1662dc48293",
 "js/core/champions.js": "e0ec0181d2579b41",
 "js/core/chat.js": "b863bb2e83edf55c",
 "js/core/constants.js": "66322f1a4156d2c7",
 "js/core/device.js": "bdec8be30875894e",
 "js/core/digits.js": "f6c0c38c7cc8f8ed",
 "js/core/dom.js": "c7089c2d1a9ff651",
 "js/core/format.js": "d5833b5faf8c6d54",
 "js/core/glyphs.js": "9ece24855161da36",
 "js/core/icons.js": "d96f6bdedecd0f1e",
 "js/core/install.js": "5bfd9352dc6d13a3",
 "js/core/kv.js": "4916310213cffa11",
 "js/core/marks.js": "4ab7e0638d92e3a1",
 "js/core/names.js": "b671af55db7ed928",
 "js/core/ocr-pages.js": "cc7008f1f7713a41",
 "js/core/ocr-parse.js": "92de8018c2f19665",
 "js/core/ocr-words.js": "d2567455ff18f9ef",
 "js/core/portraits.js": "02b573bd1d15cd5e",
 "js/core/reader.js": "cd0a5a1a5003b82c",
 "js/core/rivals.js": "daaf6e851d49f7a8",
 "js/core/slots.js": "83f166180801e270",
 "js/core/stats.js": "c90c27f25461a77c",
 "js/core/store.js": "855034937cf968a6",
 "js/core/videos.js": "4f2cc582f2f1e07f",
 "js/core/voice-meter.js": "a8e3de544495d47d",
 "js/core/voice-room.js": "541bb2ea87bc8962",
 "js/core/voice.js": "5a931f1e4a1af942",
 "js/core/web.js": "6c25c3aabbe776cc",
 "js/data/champions.js": "b881000bf712edef",
 "js/main.js": "1ca84548d08d8c39",
 "js/ui/charts.js": "dade90d2a4ed447c",
 "js/ui/kit.js": "9cb914b1ead18277",
 "js/views/admin.js": "fba6aa9520d67949",
 "js/views/calendar.js": "b76e428b64458bc1",
 "js/views/capture.js": "83a946dfb373f619",
 "js/views/chat.js": "415dcdf6569e817b",
 "js/views/common.js": "28412817635298a6",
 "js/views/drafts.js": "bf0e1e432a3ffb68",
 "js/views/gate.js": "8ec4905aace91eb5",
 "js/views/home.js": "f2f36813c672c6ba",
 "js/views/match-edit.js": "2c2943cf552ae9bf",
 "js/views/matches.js": "093fcb83b3aaa682",
 "js/views/me.js": "af358488cc3b99e9",
 "js/views/more.js": "897af505775cbb08",
 "js/views/news.js": "152e3e778438e2ed",
 "js/views/notes.js": "ef9e018e557a10d2",
 "js/views/person-edit.js": "e87d933c9e034f54",
 "js/views/person.js": "98d249285a0f7f89",
 "js/views/rivals.js": "d68b220506d2be71",
 "js/views/rules.js": "a08c1a5b26c8e888",
 "js/views/settings.js": "3229c12a36447355",
 "js/views/slots.js": "57b8ba186d565ef5",
 "js/views/solo.js": "53b6a0a297958046",
 "js/views/stats.js": "12ff852f7ed03b9f",
 "js/views/teams.js": "0d8e7ccd81d2b4be",
 "js/views/videos.js": "4b3b06cc30e8c5bf",
 "js/views/voice.js": "73ca0452aca95f5f",
 "manifest.webmanifest": "39201844a8e3b970",
 "vendor/firebase/firebase-app.js": "cfa9ad5f7113a500",
 "vendor/firebase/firebase-auth.js": "6f05fe4fe4d7ff43",
 "vendor/firebase/firebase-firestore.js": "87a4ea4d50766b76",
 "vendor/firebase/LICENCE.txt": "0249f1a21deb055e",
 "vendor/webrtc/LICENCE.txt": "9d9edd874e7ba81d"
};

const NAME = `exode-${VERSION}`;
const ROOT = new URL('./', self.location.href);
const at = (path) => new URL(path, ROOT).href;
const LIST = at('_liste');

const hex = (buf) => Array.from(new Uint8Array(buf), (x) => x.toString(16).padStart(2, '0')).join('').slice(0, 16);

async function download(path, sum) {
  const r = await fetch(`${at(path)}?${sum}`, { cache: 'no-store' });
  if (!r.ok) throw new Error(`${path} : ${r.status}`);
  const body = await r.arrayBuffer();
  if (hex(await crypto.subtle.digest('SHA-256', body)) !== sum) throw new Error(`${path} : pas encore la bonne version`);
  return new Response(body, { headers: { 'Content-Type': r.headers.get('Content-Type') || 'application/octet-stream' } });
}

async function install() {
  const cache = await caches.open(NAME);
  const older = [];
  for (const n of await caches.keys()) {
    if (n === NAME || !n.startsWith('exode-')) continue;
    const c = await caches.open(n);
    const list = await c.match(LIST);
    if (list) older.push([c, await list.json()]);
  }
  await Promise.all(Object.entries(FILES).map(async ([path, sum]) => {
    const same = older.find(([, list]) => list[path] === sum); // rien n'a changé dans ce fichier : on le reprend
    await cache.put(at(path), (same && await same[0].match(at(path))) || await download(path, sum));
  }));
  await cache.put(LIST, new Response(JSON.stringify(FILES)));
}

self.addEventListener('install', (e) => e.waitUntil(install()));

self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const n of await caches.keys()) if (n.startsWith('exode-') && n !== NAME) await caches.delete(n);
  await self.clients.claim();
})()));

// La page demande à passer tout de suite à la version qui attend
self.addEventListener('message', (e) => { if (e.data === 'maintenant') self.skipWaiting(); });

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== ROOT.origin || !url.pathname.startsWith(ROOT.pathname)) return;
  const path = decodeURIComponent(url.pathname.slice(ROOT.pathname.length)) || 'index.html';
  if (!(path in FILES)) return;
  e.respondWith(caches.open(NAME).then((c) => c.match(at(path))).then((r) => r || fetch(e.request)));
});
