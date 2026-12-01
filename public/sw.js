const CACHE_NAME = 'kaldirev-cache-v6';
const STATIC_ASSETS = [
  './isotipo-512.png',
  './isotipo-192.png',
  './apple-touch-icon.png',
  './favicon.png',
  './favicon.svg',
  './manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) =>
      Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
          return null;
        })
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = req.url || '';

  // Never intercept non-GET or dynamic API/database/media requests
  if (
    req.method !== 'GET' ||
    !url.startsWith('http') ||
    url.includes('supabase.co') ||
    url.includes('/supabase/') ||
    url.includes('/rest/v1/') ||
    url.includes('/auth/v1/') ||
    url.includes('cloudinary.com') ||
    url.includes('graph.instagram.com') ||
    url.includes('onesignal.com') ||
    url.includes('googletagmanager.com') ||
    url.includes('socket')
  ) {
    return;
  }

  // NETWORK-FIRST for HTML / page navigations so new deploys on Render always load immediately
  const isHtmlRequest =
    req.mode === 'navigate' ||
    (req.headers.get('accept') || '').includes('text/html') ||
    url.endsWith('/') ||
    url.endsWith('/index.html');

  if (isHtmlRequest) {
    event.respondWith(
      fetch(req)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return response;
        })
        .catch(() => caches.match(req))
    );
    return;
  }

  // Cache-first ONLY for immutable static assets (Vite hashed /assets/* and icons)
  event.respondWith(
    caches.match(req).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(req).then((response) => {
        if (!response || response.status !== 200 || response.type !== 'basic') {
          return response;
        }
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        return response;
      });
    })
  );
});

// ==========================================
// WEB PUSH NOTIFICATIONS EVENT HANDLERS
// ==========================================
self.addEventListener('push', (event) => {
  let data = {
    title: 'Kaldirev Bienestar',
    body: '¡Novedades y ofertas exclusivas disponibles en tu tienda!',
    icon: './isotipo-192.png',
    url: './'
  };

  if (event.data) {
    try {
      data = event.data.json();
    } catch (e) {
      data.body = event.data.text();
    }
  }

  const options = {
    body: data.body,
    icon: data.icon || './isotipo-192.png',
    badge: './favicon.png',
    vibrate: [200, 100, 200],
    data: { url: data.url || './' },
    actions: [{ action: 'open_url', title: 'Ver en la Tienda' }]
  };

  event.waitUntil(self.registration.showNotification(data.title || 'Kaldirev', options));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || './';

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windowClients) => {
      for (let client of windowClients) {
        if (client.url === targetUrl && 'focus' in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
    })
  );
});
