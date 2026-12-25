const CACHE_NAME = 'honey-ritual-v3';
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./img/hero.jpg",
  "./img/day1.jpg",
  "./img/day2.jpg",
  "./img/day3.jpg",
  "./img/day4.jpg",
  "./img/day5.jpg",
  "./img/day6.jpg",
  "./img/day7.jpg",
  "./img/recipe.jpg",
  "./img/group.jpg"
];
const AUDIO_ASSETS = [
  "./audio/Day_01_Breaking_Disconnection_from_the_Word.mp3",
  "./audio/Day_02_Breaking_Financial_Debt.mp3",
  "./audio/Day_03_Removing_Sickness_and_Infirmity.mp3",
  "./audio/Day_04_Silencing_Anxiety.mp3",
  "./audio/Day_05_Restoring_Relationships.mp3",
  "./audio/Day_06_Deepening_Connection_with_God.mp3",
  "./audio/Day_07_Provision_and_Protection.mp3",
  "./audio/First_Relief_Shortcut_Audio.mp3",
  "./audio/Rescue_Protocol_Audio.mp3",
  "./audio/Emergency_01_A_Day_of_Hard_News.mp3",
  "./audio/Emergency_02_Sudden_Financial_Pressure.mp3",
  "./audio/Emergency_03_A_Sleepless_Night_3AM.mp3"
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async cache => {
      await cache.addAll(CORE_ASSETS);
      // Warm audio cache in background without blocking initial app load
      AUDIO_ASSETS.forEach(url => cache.add(url).catch(() => {}));
    })
  );
  self.skipWaiting();
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(res => res || fetch(event.request).then(netRes => {
      if (netRes && netRes.status === 200 && event.request.method === 'GET') {
        const copy = netRes.clone();
        caches.open(CACHE_NAME).then(c => c.put(event.request, copy)).catch(() => {});
      }
      return netRes;
    }))
  );
});
