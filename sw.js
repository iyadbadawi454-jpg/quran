const V = 'quran-shell-v9';
const SHELL = [
  './', 'index.html', 'assets/app.css', 'assets/app.js', 'assets/adhan.js',
  'data/surahs.json', 'data/reciters.json', 'data/cities.json',
  'icon-32.png', 'icon-180.png', 'icon-512.png', 'manifest.webmanifest',
  'assets/fonts/amiri-quran-arabic.woff2', 'assets/fonts/plex-arabic-400.woff2',
  'assets/fonts/plex-arabic-500.woff2', 'assets/fonts/plex-arabic-600.woff2',
  'assets/fonts/plex-arabic-700.woff2'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => {
      const copy = r.clone();
      caches.open(V).then(c => c.put('index.html', copy));
      return r;
    }).catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok && r.type === 'basic') {
      const copy = r.clone();
      caches.open(V).then(c => c.put(req, copy));
    }
    return r;
  })));
});
