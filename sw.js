/* =============================================================================
   믿음 한 걸음 — 서비스 워커 (오프라인 캐시 + 새 버전 즉시 반영)  ·  Phase 2 v0.3.1
   - 페이지(index.html)와 핵심 코드(app.js · styles.css · manifest.json)는
     **네트워크 먼저(network-first)**: 인터넷이 되면 서버에서 늘 새 파일을 받아
     (브라우저 HTTP 캐시도 거치지 않도록 cache: 'no-store') 바로 보여 주고,
     받은 파일을 캐시에도 넣어 둡니다. 인터넷이 끊겼을 때만 캐시의 옛 파일로 엽니다.
   - 아이콘·그림은 캐시 먼저(cache-first) — 한 번 받으면 빠르게.
   - 글씨체(CDN): 캐시가 있으면 쓰고, 뒤에서 새 글씨체를 받아 둡니다.
   - 유튜브 썸네일 등 다른 사이트: 손대지 않고 그대로 통과시킵니다.
   - 새 워커는 install 에서 바로 skipWaiting(), activate 에서 옛 캐시를 모두 지우고
     clients.claim() 으로 열려 있는 화면까지 곧바로 넘겨받습니다.
   파일을 고친 뒤에는 CACHE_NAME 과 APP_VERSION 의 버전을 올려 주세요.
   ============================================================================ */

var CACHE_NAME = 'mokjang-app-v0.3.1';
var APP_VERSION = '0.3.1';

var APP_SHELL = [
  './',
  './index.html',
  './styles.css',
  './supabase-config.js',
  './app.js',
  './manifest.json',
  './icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png'
];

// 늘 서버에서 새로 받아야 하는 핵심 코드 (network-first)
var CORE_ASSET_RE = /\/(index\.html|supabase-config\.js|app\.js|styles\.css|manifest\.json)$/;

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      // 설치할 때도 HTTP 캐시가 아닌 서버의 최신 파일로 채웁니다.
      return Promise.all(APP_SHELL.map(function (u) {
        return fetch(new Request(u, { cache: 'no-store' })).then(function (res) {
          if (res && (res.status === 200 || res.type === 'opaque')) return cache.put(u, res);
          return null;
        }).catch(function () { return null; });
      }));
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key !== CACHE_NAME) return caches.delete(key);   // 옛 버전 캐시 모두 삭제
        return null;
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

// 워커 버전 확인용 (verify 스크립트 · 화면에서 확인할 때)
self.addEventListener('message', function (event) {
  var data = event.data || {};
  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }
  if (data.type === 'GET_VERSION' && event.ports && event.ports[0]) {
    event.ports[0].postMessage({ version: APP_VERSION, cache: CACHE_NAME });
  }
});

// 서버에서 늘 새로 받기 (브라우저 HTTP 캐시 우회)
function fetchFresh(url) {
  return fetch(new Request(url, { cache: 'no-store', credentials: 'same-origin' }));
}

function cacheMatch(cache, req) {
  return cache.match(req, { ignoreSearch: true });
}

// network-first: 온라인이면 서버의 새 파일, 오프라인(또는 서버 오류)이면 캐시
function networkFirst(req, cacheKey, isNavigate) {
  return caches.open(CACHE_NAME).then(function (cache) {
    var fallback = isNavigate ? cache.match('./index.html') : Promise.resolve(undefined);
    return fetchFresh(req.url).then(function (res) {
      if (res && res.redirected) {
        // 리다이렉트된 응답은 페이지 이동에 바로 쓸 수 없어 최종 주소로 다시 받습니다.
        return fetchFresh(res.url);
      }
      return res;
    }).then(function (res) {
      if (res && res.ok) {
        cache.put(cacheKey || req, res.clone());
        return res;
      }
      throw new Error('bad status ' + (res && res.status));
    }).catch(function () {
      return cacheMatch(cache, req).then(function (hit) {
        return hit || fallback;
      });
    });
  });
}

// cache-first: 아이콘·그림처럼 잘 안 바뀌는 파일
function cacheFirst(req) {
  return caches.open(CACHE_NAME).then(function (cache) {
    return cacheMatch(cache, req).then(function (hit) {
      if (hit) return hit;
      return fetchFresh(req.url).then(function (res) {
        if (res && res.status === 200) cache.put(req, res.clone());
        return res;
      });
    });
  });
}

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

  // 1) 페이지 열기(HTML) → network-first, 오프라인이면 index.html 캐시
  if (req.mode === 'navigate') {
    event.respondWith(networkFirst(req, './index.html', true));
    return;
  }

  // 2) 핵심 코드(app.js · styles.css · manifest.json · index.html) → network-first
  if (CORE_ASSET_RE.test(url.pathname) || /\/$/.test(url.pathname)) {
    event.respondWith(networkFirst(req, null, false));
    return;
  }

  // 3) 아이콘·그림 등 나머지 같은 출처 파일 → cache-first
  event.respondWith(cacheFirst(req));
});
