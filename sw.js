
const CACHE_NAME = "rahul-browser-v1";

const FILES = [
  "./",
  "./index.html",
  "./computer.html",
  "./adca.html",
  "./test.html",
  "./word.html",
  "./excel.html",
  "./ppt.html",
  "./html.html",
  "./css.html",
  "./questions.html",
  "./manifest.json"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(FILES))
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then(cached => {
      return cached || fetch(event.request);
    })
  );
});
