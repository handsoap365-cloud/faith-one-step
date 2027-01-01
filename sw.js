/* =============================================================================
   믿음 한 걸음 — 서비스 워커 (오프라인 캐시)  ·  Phase 2 v0.2.0
   - 앱 껍데기(HTML/CSS/JS/아이콘)를 기기에 저장해 인터넷이 없어도 열리게 합니다.
   - 같은 출처 파일: 캐시 먼저 보여 주고, 뒤에서 새 버전을 받아 다음에 반영합니다.
   - 글씨체(CDN): 캐시가 있으면 쓰고, 없으면 인터넷에서 받아 캐시합니다.
   - 유튜브 썸네일 등 다른 사이트: 손대지 않고 그대로 통과시킵니다.
   파일을 고친 뒤에는 CACHE_NAME 의 버전을 올려 주세요.
   ============================================================================ */

var CACHE_NAME = 'mokjang-app-v0.2.0';
var APP_SHELL = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.json',
  './icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(APP_SHELL);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key !== CACHE_NAME) return caches.delete(key);
        return null;
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;

  var url = new URL(req.url);

  // 다른 사이트(유튜브 썸네일, 외부 링크 등)는 그대로 통과
  if (url.origin !== self.location.origin) {
    // 글씨체 CDN(CSS/폰트)만 가볍게 캐시
    if (/cdn\.jsdelivr\.net$/.test(url.hostname)) {
      event.respondWith(
        caches.open(CACHE_NAME).then(function (cache) {
          return cache.match(req).then(function (cached) {
            var network = fetch(req).then(function (res) {
              if (res && (res.status === 200 || res.type === 'opaque')) cache.put(req, res.clone());
              return res;
            }).catch(function () { return cached; });
            return cached || network;
          });
        })
      );
    }
    return;
  }

  // 페이지 이동 요청: 캐시에 없으면 index.html 로
  if (req.mode === 'navigate') {
    event.respondWith(
      caches.match('./index.html').then(function (cached) {
        var network = fetch(req).then(function (res) {
          if (res && res.status === 200) {
            var copy = res.clone();
            caches.open(CACHE_NAME).then(function (cache) { cache.put('./index.html', copy); });
          }
          return res;
        }).catch(function () { return cached; });
        return cached || network;
      })
    );
    return;
  }

  // 같은 출처 파일: 캐시 먼저(빠름·오프라인) + 뒤에서 최신 버전 갱신
  event.respondWith(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.match(req).then(function (cached) {
        var network = fetch(req).then(function (res) {
          if (res && res.status === 200) cache.put(req, res.clone());
          return res;
        }).catch(function () { return cached; });
        return cached || network;
      });
    })
  );
});
