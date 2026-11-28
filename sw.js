// Service worker: guarda tudo no aparelho para funcionar totalmente offline.
const CACHE = 'pdf-md-v1';
const FILES = [
 "./",
 "index.html",
 "manifest.webmanifest",
 "icons/icon-192.png",
 "icons/icon-512.png",
 "icons/icon-maskable-512.png",
 "lib/jspdf.umd.min.js",
 "lib/jszip.min.js",
 "lib/pdf.min.js",
 "lib/pdf.worker.min.js",
 "lib/tesseract.min.js",
 "lib/worker.min.js",
 "lib/lang/por.traineddata.gz",
 "lib/tess-core/tesseract-core-lstm.js",
 "lib/tess-core/tesseract-core-lstm.wasm.js",
 "lib/tess-core/tesseract-core-simd-lstm.js",
 "lib/tess-core/tesseract-core-simd-lstm.wasm.js"
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
