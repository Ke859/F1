// Service Worker for F1 Ultimate Widget PWA
const CACHE_NAME = 'f1-widget-v2';
const API_CACHE = 'f1-api-cache-v2';

const urlsToCache = [
  '/',
  '/index.html',
  '/src/main.tsx',
  '/src/index.css',
  '/src/App.tsx',
  '/favicon.svg',
  '/manifest.json'
];

// Cache API responses for offline use
const apiEndpoints = [
  'https://api.jolpi.ca/ergast/f1/',
  'https://api.openf1.org/'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    Promise.all([
      caches.open(CACHE_NAME).then((cache) => cache.addAll(urlsToCache)),
    ])
  );
  // Saltar a la nueva versión inmediatamente
  self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Handle API requests
  if (url.origin === 'https://api.jolpi.ca' || url.origin === 'https://api.openf1.org') {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          // Cache successful responses
          if (response.ok) {
            const responseToCache = response.clone();
            caches.open(API_CACHE).then((cache) => {
              cache.put(event.request, responseToCache);
            });
          }
          return response;
        })
        .catch(() => {
          // Try cache if network fails
          return caches.match(event.request).then((cachedResponse) => {
            if (cachedResponse) {
              return cachedResponse;
            }
            // Return a fallback response
            return new Response(JSON.stringify({ error: 'Datos no disponibles offline' }), {
              status: 503,
              headers: { 'Content-Type': 'application/json' }
            });
          });
        })
    );
    return;
  }

  // Handle local resources
  event.respondWith(
    caches.match(event.request).then((response) => {
      if (response) {
        return response;
      }
      return fetch(event.request);
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    Promise.all(
      caches.keys().then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            // Eliminar cachés antiguos
            if (cacheName !== CACHE_NAME && cacheName !== API_CACHE) {
              return caches.delete(cacheName);
            }
          })
        );
      })
    )
  );
  // Tomar control de las clients inmediatamente
  self.clients.claim();
});