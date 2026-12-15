const CACHE_NAME = 'nk-cache-v1';
const ASSETS = [
    './',
    './index.html',
    './categories.html',
    './map.html',
    './transport.html',
    './route.html',
    './request.html',
    './profile.html',
    './auth.html',
    './settings.html',
    './css/style.css',
    './js/app.js',
    './manifest.json',
    './img/icon-192.png',
    './img/icon-512.png'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
    );
    self.skipWaiting();
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
        )
    );
    self.clients.claim();
});

self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request).then(res => res || fetch(event.request))
    );
});