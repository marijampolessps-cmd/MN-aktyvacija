// Service Worker — MNI Aktyvacijos Sistema
// Saugo aplikaciją cache'e offline veikimui

const CACHE = 'mni-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

// Įdiegimas — saugom viską į cache
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS))
  );
  self.skipWaiting();
});

// Aktyvacija — šalinamas senas cache
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Užklausų strategija:
// Google Sheets CSV — Network first (gauti naujausius), fallback į cache
// Kiti failai — Cache first (greita, offline)
self.addEventListener('fetch', e => {
  const url = e.request.url;

  if (url.includes('docs.google.com') || url.includes('spreadsheets')) {
    // Google Sheets — bandyti tinklą, jei nepavyksta — cache
    e.respondWith(
      fetch(e.request)
        .then(res => {
          const clone = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, clone));
          return res;
        })
        .catch(() => caches.match(e.request))
    );
  } else {
    // Visi kiti — cache pirma, tinklas kaip backup
    e.respondWith(
      caches.match(e.request).then(cached => cached || fetch(e.request))
    );
  }
});
