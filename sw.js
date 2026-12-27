const CACHE = "budget-v1";
const FICHIERS = ["./", "index.html", "style.css", "script.js", "fond.jpg"];

self.addEventListener("install", function (event) {
    event.waitUntil(caches.open(CACHE).then(function (cache) {
        return cache.addAll(FICHIERS);
    }));
});

// Internet d'abord, la copie gardée si la connexion manque
self.addEventListener("fetch", function (event) {
    if (event.request.method !== "GET") return;
    event.respondWith(
        fetch(event.request).then(function (reponse) {
            const copie = reponse.clone();
            caches.open(CACHE).then(function (cache) {
                cache.put(event.request, copie);
            });
            return reponse;
        }).catch(function () {
            return caches.match(event.request);
        })
    );
});