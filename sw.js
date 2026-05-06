const SHELL_CACHE = 'cam-shell-v21';
const IMG_CACHE   = 'cam-img-v2';

// Full shell — everything cached on first install for instant reopens
const SHELL = [
  '/',
  '/index.html',
  '/app.js',
  '/lib/react.min.js',
  '/lib/react-dom.min.js',
  '/lib/chart.min.js',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png',
  '/hero.jpg',
  '/ring.jpg',
  '/camera.jpg',
  '/cruise.jpg',
  '/school.jpg',
  '/anniversary.jpg',
];

// ── INSTALL — fast, lean, can't fail ─────────────────────────────────────────
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(SHELL_CACHE)
      .then(c => c.addAll(SHELL))
      .then(() => self.skipWaiting())
  );
});

// ── ACTIVATE — wipe old caches, claim clients ─────────────────────────────────
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k !== SHELL_CACHE && k !== IMG_CACHE)
            .map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

// ── FETCH ─────────────────────────────────────────────────────────────────────
self.addEventListener('fetch', e => {
  const url = e.request.url;

  // Fonts: cache on first use
  if (url.includes('fonts.gstatic.com') || url.includes('fonts.googleapis.com')) {
    e.respondWith(
      caches.open(SHELL_CACHE).then(c =>
        c.match(e.request).then(hit => {
          if (hit) return hit;
          return fetch(e.request).then(res => {
            if (res.ok) c.put(e.request, res.clone());
            return res;
          }).catch(() => new Response('', { status: 503 }));
        })
      )
    );
    return;
  }

  // Images: check ALL caches first (shell pre-cache + lazy img cache), then network
  const ext = url.split('?')[0].split('.').pop().toLowerCase();
  if (['jpg','jpeg','png','webp','gif'].includes(ext)) {
    e.respondWith(
      caches.match(e.request).then(hit => {
        if (hit) return hit;
        return fetch(e.request).then(res => {
          if (res.ok) caches.open(IMG_CACHE).then(c => c.put(e.request, res.clone()));
          return res;
        }).catch(() => new Response('', { status: 404 }));
      })
    );
    return;
  }

  // HTML: stale-while-revalidate — serve cached instantly, update in background
  if (e.request.mode === 'navigate') {
    e.respondWith(
      caches.open(SHELL_CACHE).then(c =>
        c.match('/index.html').then(cached => {
          const update = fetch(e.request)
            .then(res => { if (res.ok) c.put('/index.html', res.clone()); return res; })
            .catch(() => cached);
          return cached || update;
        })
      )
    );
    return;
  }

  // Everything else (app.js, icons, manifest): cache-first
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request))
  );
});

// ── Force activate when page sends SKIP_WAITING ───────────────────────────────
self.addEventListener('message', e => {
  if (e.data?.type === 'SKIP_WAITING') self.skipWaiting();
});
