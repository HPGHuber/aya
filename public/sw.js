/**
 * AYA° Serverless Offline Service Worker for aya://wodaonce.web.app
 * Enables true serverless offline execution of the WODA 4.0 Living Organism,
 * ONCE Forge 4.0 SHA-256 DAG, and AYA°DID cryptographic runtime once loaded.
 */

const CACHE_NAME = 'aya-woda4-serverless-v4.7';
const CORE_ASSETS = [
  '/',
  '/index.html',
  '/aya',
  '/aya.html',
  '/browser',
  '/browser.html',
  '/landing',
  '/landing.html',
  '/standard',
  '/standard.html',
  '/manifest.webmanifest',
  '/icons/aya-icon.svg',
  '/aya-sdk.js',
  '/aya-registry.json',
  '/schemas/ucp-4.0.schema.json',
  '/schemas/aya-did-1.0.schema.json',
  '/schemas/aya-name-1.0.schema.json',
  '/css/woda.css?v=4.4',
  '/css/landing.css',
  '/css/standard.css',
  '/css/browser.css',
  '/css/browserLanding.css',
  '/js/main.js?v=4.4',
  '/js/templates.js',
  '/js/highlight.js',
  '/js/organismStudio.js',
  '/js/omniMind.js',
  '/js/onceForge.js',
  '/js/forgeUI.js',
  '/js/ayaProtocol.js',
  '/js/ayaUI.js',
  '/js/ayaNames.js',
  '/js/browser.js',
  '/js/browserLanding.js',
  '/js/landing.js',
  '/js/standard.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Network-first with instant offline serverless fallback
  event.respondWith(
    fetch(event.request)
      .then((resp) => {
        if (resp && resp.status === 200) {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)).catch(() => {});
        }
        return resp;
      })
      .catch(() => caches.match(event.request).then((hit) => hit || caches.match('/index.html')))
  );
});
