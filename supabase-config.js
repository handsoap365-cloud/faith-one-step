/* =============================================================================
   믿음 한 걸음 — supabase-config.js   (v0.3.1 · 로그인 · Supabase 연결 설정)

   ■ 이 파일 한 곳만 채우면 됩니다 (app.js 는 건드리지 않아도 돼요).
       1) Supabase 프로젝트 → Project Settings → API
            · Project URL      → 아래 SUPABASE_URL
            · anon public key  → 아래 SUPABASE_ANON_KEY
       2) Supabase → Authentication → Providers
            · Kakao  켜기  (Kakao REST API Key · Client Secret)
            · Google 켜기  (Google Client ID · Client Secret)
       3) Supabase → Authentication → URL Configuration → Redirect URLs
            · 이 앱이 열리는 주소를 넣습니다.
              예) https://내주소.github.io/faith-one-step/

   ■ 지금처럼 비워 두면 (= 체험 모드)
        · 앱은 이 기기에만 저장되는 100% 체험(로컬) 모드로 지금과 똑같이 잘 동작해요.
        · 로그인 화면에는 “현재 체험 모드예요 …” 안내 배지가 정직하게 보이고,
          버튼을 눌러도 오류가 나지 않아요(네트워크 요청도 하지 않아요).

   ■ 값을 채우면 (= 연결 모드)
        · 카카오·구글 로그인 버튼이 바로 열려요.
        · Supabase Auth 의 PKCE(인증 코드 + 코드 확인) 방식만 사용합니다.
          외부 라이브러리(supabase-js)를 내려받지 않아 추가 용량 0 · 느린 교회 와이파이에서도 가벼워요.
        · 로그인한 계정(닉네임·이메일)은 앱 전체에 바로 반영되고,
          같은 계정으로 여러 기기에서 이어서 쓸 수 있어요.
        · 비밀번호는 이 앱도, 이 파일도 보거나 저장하지 않아요.
          (카카오·구글 공식 로그인 화면에서만 입력합니다)

   ■ 소스 폴더(work/mokjang-app)는 값이 비어 있고(체험 모드 기본), 배포할 때 deploy_v31.py 가
        supabase-config.live.json 의 공개 값(Project URL · publishable/anon public key)을 이 파일의
        빈 자리에 채워 tmp/faith-one-step-deploy/supabase-config.js 를 만듭니다.
        (그래서 자동 점검 도구는 늘 체험 모드로 안전하게 돌고, 라이브 사이트는 바로 연결 모드로 열려요)
        · 배포본의 실제 값 — Project URL: https://zfztmerjhswcktpoocat.supabase.co
          · Kakao OAuth Callback URL: https://zfztmerjhswcktpoocat.supabase.co/auth/v1/callback
        · 연결 모드에서 서버에 닿지 않거나(오프라인) 준비가 덜 됐으면,
          app.js 가 오류 화면 대신 이 기기에만 저장하는 체험 모드로 조용히 이어서 열어요.

   ■ ⚠ 보안 — 여기에 적는 것은 ‘공개돼도 되는 키’(SUPABASE_ANON_KEY · publishable key)뿐입니다.
     · Supabase 의 secret 키 · service_role 키 · 데이터베이스 비밀번호는 절대 적지 마세요.
       (그 키들은 보안을 모두 통과하는 열쇠라 공개 파일에 들어가면 안 됩니다)
     · Kakao Client Secret · Google Client Secret 도 여기가 아니라 Supabase 대시보드에만 입력합니다.
   ========================================================================== */
(function (global) {
  'use strict';

  /* ---------------------------------------------------------------------------
     1) 여기 세 가지(값 두 개 + 켜고 끄기 두 개)만 채우세요.
     --------------------------------------------------------------------------- */
  var CONFIG = {
    SUPABASE_URL: 'https://zfztmerjhswcktpoocat.supabase.co',        // 예) 'https://abcdefghijklmn.supabase.co'
    SUPABASE_ANON_KEY: 'sb_publishable_f_StbiO-yMO6_u4zOUHn_A_GOsEKcOc',   // 예) Supabase → Project Settings → API → anon public / publishable key
    KAKAO_ENABLED: true,     // 카카오 로그인 버튼 보이기
    GOOGLE_ENABLED: true     // 구글 로그인 버튼 보이기
  };

  /* ---------------------------------------------------------------------------
     2) 아래부터는 로그인 도우미 코드예요. (보통 고칠 필요 없음)
     --------------------------------------------------------------------------- */
  var SESSION_KEY = 'mokjang_sb_session_v1';   // app.js 의 Supabase 어댑터와 같은 저장소 키
  var ANON_BACKUP_KEY = 'mokjang_sb_anon_backup_v1';  // 로그인 전에 쓰던 ‘익명(게스트) 세션’을 잠깐 보관해 두는 곳
  var PKCE_KEY = 'mokjang_sb_pkce_v1';         // 로그인을 시작한 브라우저에만 잠깐 두는 확인 값
  var listeners = [];

  function baseUrl() {
    return String(CONFIG.SUPABASE_URL || '').trim().replace(/\/+$/, '');
  }

  // 값 두 개가 모두 들어와 있어야 '연결 모드'예요. (하나라도 비면 체험 모드 — 오류 없음)
  function isConfigured() {
    var u = baseUrl();
    var k = String(CONFIG.SUPABASE_ANON_KEY || '').trim();
    return /^https?:\/\/[^\s]+$/i.test(u) && k.length >= 20;
  }

  function providerEnabled(provider) {
    var p = String(provider || '').toLowerCase();
    if (p === 'kakao') return CONFIG.KAKAO_ENABLED !== false;
    if (p === 'google') return CONFIG.GOOGLE_ENABLED !== false;
    return false;
  }

  function redirectTo() {
    return global.location.origin + global.location.pathname;
  }

  /* ---------- 아주 작은 암호 도우미 (PKCE) ---------- */

  function b64url(bytes) {
    var s = '';
    for (var i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return global.btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function randomBytes(n) {
    var arr = new Uint8Array(n);
    try {
      if (global.crypto && global.crypto.getRandomValues) global.crypto.getRandomValues(arr);
      else for (var i = 0; i < n; i++) arr[i] = Math.floor(Math.random() * 256);
    } catch (e) {
      for (var j = 0; j < n; j++) arr[j] = Math.floor(Math.random() * 256);
    }
    return arr;
  }

  function randomVerifier() {
    return b64url(randomBytes(32));   // 43자 정도의 무작위 문자열
  }

  async function challengeFor(verifier) {
    try {
      if (global.crypto && global.crypto.subtle && global.TextEncoder) {
        var hash = await global.crypto.subtle.digest('SHA-256', new global.TextEncoder().encode(verifier));
        return { method: 'S256', challenge: b64url(new Uint8Array(hash)) };
      }
    } catch (e) { /* 아래의 안전한 기본값으로 */ }
    return { method: 'plain', challenge: verifier };
  }

  /* ---------- 저장소 도우미 ---------- */

  function readSession() {
    try {
      var raw = global.localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      var s = JSON.parse(raw);
      if (s && typeof s === 'object' && s.access_token) return s;
    } catch (e) { /* ignore */ }
    return null;
  }

  function writeSession(s) {
    try { global.localStorage.setItem(SESSION_KEY, JSON.stringify(s)); } catch (e) { /* ignore */ }
  }

  function clearSession() {
    try { global.localStorage.removeItem(SESSION_KEY); } catch (e) { /* ignore */ }
  }

  function readBackup() {
    try {
      var raw = global.localStorage.getItem(ANON_BACKUP_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }

  function writeBackup(s) {
    try {
      if (s) global.localStorage.setItem(ANON_BACKUP_KEY, JSON.stringify(s));
      else global.localStorage.removeItem(ANON_BACKUP_KEY);
    } catch (e) { /* ignore */ }
  }

  // Supabase 의 ‘익명 로그인(게스트)’ 세션인지 — 이건 내 계정 로그인이 아니에요.
  function isAnonymous(session) {
    if (!session || !session.user) return false;
    var u = session.user;
    if (u.is_anonymous === true) return true;
    var am = u.app_metadata || {};
    var p = String(am.provider || (Array.isArray(am.providers) ? am.providers[0] : '') || '').toLowerCase();
    return p === 'anonymous';
  }

  // 내 계정(카카오·구글)으로 로그인한 세션만 돌려줍니다. (익명 세션이면 null)
  function loginSession() {
    var s = readSession();
    return (s && !isAnonymous(s)) ? s : null;
  }

  function readPkce() {
    try {
      var raw = global.localStorage.getItem(PKCE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }

  function writePkce(o) {
    try { global.localStorage.setItem(PKCE_KEY, JSON.stringify(o)); } catch (e) { /* ignore */ }
  }

  function clearPkce() {
    try { global.localStorage.removeItem(PKCE_KEY); } catch (e) { /* ignore */ }
  }

  function notify() {
    var s = loginSession();
    var payload = { session: s, user: s ? s.user : null, provider: providerOf(s) };
    for (var i = 0; i < listeners.length; i++) {
      try { listeners[i](payload); } catch (e) { /* 한 곳이 실패해도 나머지는 계속 */ }
    }
  }

  /* ---------- 주소창 정리 (로그인 결과 code·state 를 주소에서 지움) ---------- */

  function dropAuthParamsFromSearch(search) {
    var q = new URLSearchParams(search || '');
    ['code', 'state', 'error', 'error_description', 'error_code', 'sb'].forEach(function (k) { q.delete(k); });
    var rest = q.toString();
    return rest ? ('?' + rest) : '';
  }

  function dropAuthParamsFromHash(hash) {
    var h = String(hash || '').replace(/^#/, '');
    if (!h) return '';
    var q = new URLSearchParams(h);
    ['access_token', 'refresh_token', 'expires_in', 'expires_at', 'token_type', 'type', 'provider_token', 'provider_refresh_token'].forEach(function (k) { q.delete(k); });
    var rest = q.toString();
    return rest ? ('#' + rest) : '';
  }

  function cleanUrlBar() {
    try {
      var loc = global.location;
      if (!global.history || !global.history.replaceState) return;
      var next = loc.pathname + dropAuthParamsFromSearch(loc.search) + dropAuthParamsFromHash(loc.hash);
      global.history.replaceState(null, '', next);
    } catch (e) { /* ignore */ }
  }

  /* ---------- Supabase Auth REST 도우미 ---------- */

  function authHeaders(token) {
    var h = { 'apikey': String(CONFIG.SUPABASE_ANON_KEY || '').trim() };
    if (token) h['Authorization'] = 'Bearer ' + token;
    return h;
  }

  async function jsonOrNull(res) {
    try { return await res.json(); } catch (e) { return null; }
  }

  function friendlyError(data, res) {
    var msg = (data && (data.error_description || data.msg || data.message || data.error)) || '';
    if (!msg) msg = res ? ('HTTP ' + res.status) : 'unknown';
    return String(msg);
  }

  async function fetchUser(token) {
    var res = await global.fetch(baseUrl() + '/auth/v1/user', { headers: authHeaders(token) });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return await res.json();
  }

  async function refreshSession(refreshToken) {
    var res = await global.fetch(baseUrl() + '/auth/v1/token?grant_type=refresh_token', {
      method: 'POST',
      headers: Object.assign({ 'Content-Type': 'application/json' }, authHeaders()),
      body: JSON.stringify({ refresh_token: refreshToken })
    });
    var data = await jsonOrNull(res);
    if (!res.ok || !data || !data.access_token) throw new Error(friendlyError(data, res));
    if (!data.expires_at) data.expires_at = Math.floor(Date.now() / 1000) + (Number(data.expires_in) || 3600);
    writeSession(data);
    notify();
    return data;
  }

  /* 로그인하고 돌아왔을 때: 주소의 code 로 세션을 받아 옵니다. */
  async function handleRedirectBack() {
    var loc = global.location;
    var q = new URLSearchParams(loc.search || '');
    var code = q.get('code');
    var errText = q.get('error_description') || q.get('error');

    // 혹시 해시(#access_token=…)로 돌아온 경우도 아주 가볍게 받아 줍니다.
    var hashRaw = String(loc.hash || '').replace(/^#/, '');
    if (hashRaw && hashRaw.indexOf('access_token=') >= 0) {
      var hq = new URLSearchParams(hashRaw);
      if (hq.get('access_token')) {
        var hs = {
          access_token: hq.get('access_token'),
          refresh_token: hq.get('refresh_token') || '',
          token_type: hq.get('token_type') || 'bearer',
          expires_in: Number(hq.get('expires_in')) || 3600,
          expires_at: Math.floor(Date.now() / 1000) + (Number(hq.get('expires_in')) || 3600),
          user: null
        };
        try { hs.user = await fetchUser(hs.access_token); } catch (e) { hs.user = null; }
        writeSession(hs);
        cleanUrlBar();
        notify();
        return { session: hs, error: null };
      }
    }

    if (errText) {
      cleanUrlBar();
      return { session: null, error: { message: String(errText) } };
    }
    if (!code) return null;

    var pk = readPkce();
    try {
      if (!pk || !pk.verifier) throw new Error('login-verifier-missing');
      var res = await global.fetch(baseUrl() + '/auth/v1/token?grant_type=pkce', {
        method: 'POST',
        headers: Object.assign({ 'Content-Type': 'application/json' }, authHeaders()),
        body: JSON.stringify({ auth_code: code, code_verifier: pk.verifier })
      });
      var data = await jsonOrNull(res);
      if (!res.ok || !data || !data.access_token) throw new Error(friendlyError(data, res));
      if (!data.expires_at) data.expires_at = Math.floor(Date.now() / 1000) + (Number(data.expires_in) || 3600);
      if (!data.provider && pk.provider) data.provider = pk.provider;
      writeSession(data);
      clearPkce();
      cleanUrlBar();
      notify();
      return { session: data, error: null };
    } catch (e) {
      clearPkce();
      cleanUrlBar();
      return { session: null, error: { message: (e && e.message) || 'login-failed' } };
    }
  }

  /* ---------- 사용자 정보 읽기 도우미 ---------- */

  function displayName(user) {
    if (!user) return '';
    var m = user.user_metadata || {};
    var n = m.name || m.full_name || m.nickname || m.preferred_username || m.user_name || '';
    return String(n || '').trim();
  }

  function emailOf(user) {
    if (!user) return '';
    return String(user.email || (user.user_metadata && user.user_metadata.email) || '').trim();
  }

  function providerOf(session) {
    if (!session || !session.user) return '';
    var am = session.user.app_metadata || {};
    var p = session.provider || am.provider || (Array.isArray(am.providers) ? am.providers[0] : '') || '';
    return String(p).toLowerCase();
  }

  /* ---------- 밖으로 알려 주는 로그인 도우미 ---------- */

  async function signIn(provider) {
    var p = String(provider || '').toLowerCase();
    if (!isConfigured()) return { ok: false, reason: 'demo' };          // 체험 모드: 아무 요청도 하지 않음
    if (!providerEnabled(p)) return { ok: false, reason: 'disabled' };

    // 로그인 전에 쓰던 익명(게스트) 세션이 있으면 잠깐 보관해 두었다가, 로그아웃하면 그대로 돌려줍니다.
    var cur = readSession();
    if (cur && isAnonymous(cur)) writeBackup(cur);

    var verifier = randomVerifier();
    var ch = await challengeFor(verifier);
    var state = b64url(randomBytes(16));
    var back = redirectTo();
    writePkce({ verifier: verifier, method: ch.method, state: state, provider: p, redirect_to: back, at: Date.now() });

    var url = baseUrl() + '/auth/v1/authorize?provider=' + encodeURIComponent(p) +
      '&redirect_to=' + encodeURIComponent(back) +
      '&code_challenge=' + encodeURIComponent(ch.challenge) +
      '&code_challenge_method=' + ch.method +
      '&state=' + encodeURIComponent(state);
    global.location.assign(url);
    return { ok: true, redirected: true, url: url, provider: p };
  }

  async function signOut() {
    var s = readSession();
    if (isConfigured() && s && s.access_token && !isAnonymous(s)) {
      try {
        await global.fetch(baseUrl() + '/auth/v1/logout', {
          method: 'POST',
          headers: Object.assign({ 'Content-Type': 'application/json' }, authHeaders(s.access_token)),
          body: '{}'
        });
      } catch (e) { /* 인터넷이 끊겨도 이 기기에서는 로그아웃해요 */ }
    }
    clearSession();
    clearPkce();
    // 로그인 전에 쓰던 게스트(익명) 세션이 있으면 그대로 되돌려 이 기기 기록이 이어지게 해요.
    var back = readBackup();
    if (back && back.access_token) { writeSession(back); writeBackup(null); }
    notify();
    return { ok: true };
  }

  async function init() {
    if (!isConfigured()) return { session: null, user: null, error: null };   // 체험 모드: 즉시 통과
    var returned = null;
    try { returned = await handleRedirectBack(); } catch (e) { returned = { session: null, error: { message: String(e && e.message || e) } }; }

    var s = (returned && returned.session) ? returned.session : loginSession();
    if (s && s.access_token) {
      var expired = s.expires_at && (Number(s.expires_at) * 1000) < (Date.now() + 30000);
      if (expired && s.refresh_token) {
        try { s = await refreshSession(s.refresh_token); } catch (e) { s = null; clearSession(); }
      }
    }
    notify();
    return { session: s || null, user: s ? s.user : null, error: returned ? returned.error : null };
  }

  function onChange(fn) {
    if (typeof fn !== 'function') return function () {};
    listeners.push(fn);
    return function () {
      var i = listeners.indexOf(fn);
      if (i >= 0) listeners.splice(i, 1);
    };
  }

  var Auth = {
    CONFIG: CONFIG,
    get configured() { return isConfigured(); },
    providerEnabled: providerEnabled,
    enabledProviders: function () {
      return ['kakao', 'google'].filter(function (p) { return providerEnabled(p); });
    },
    redirectTo: redirectTo,
    signIn: signIn,
    signOut: signOut,
    init: init,
    getSession: readSession,                     // 저장된 세션 그대로 (어댑터 호환용 · 익명 포함)
    loginSession: loginSession,                  // 내 계정(카카오·구글) 로그인 세션만 (익명이면 null)
    isAnonymous: isAnonymous,
    currentUser: function () { var s = loginSession(); return s ? (s.user || null) : null; },
    providerOf: providerOf,
    displayName: displayName,
    email: emailOf,
    onChange: onChange
  };

  global.MOKJANG_SUPABASE_CONFIG = CONFIG;
  global.MokjangAuth = Auth;
})(window);
