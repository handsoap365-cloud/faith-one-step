/* =============================================================================
   믿음 한 걸음  —  app.js   (Phase 2 · 무료 PWA)
   -----------------------------------------------------------------------------
   구성
     1. APP_CONFIG        앱 이름·교회명·데모 코드·저장소 연결 (여기만 바꾸면 됩니다)
     2. 상수/유틸          성경 66권 목록 + 대한성서공회 공식 링크 코드, 오늘의 한마디, 날짜·글자 도우미
     3. StorageAdapter    저장소 어댑터 계층
                          - createLocalAdapter()    : 지금 바로 체험 (localStorage)
                          - createSupabaseAdapter() : 무료 Supabase 연결용
                          UI 코드는 Storage.loadAll / add / update / remove / saveProfile 만 씁니다.
                          그래서 APP_CONFIG.storage.driver 를 'supabase' 로 바꾸면
                          화면 코드는 그대로 두고 저장소만 갈아끼워집니다.
     4. 시드 데이터        처음 화면이 비어 보이지 않도록 넣은 '예시' 글들
     5. 화면 렌더          오늘(주님과의 약속·오늘 한 줄·나의 믿음 앨범) / 말씀·필사 / 기도 / 공동체(목장·구역·셀·소그룹) / 선교·찬양
     6. 바텀 시트          입력 폼(모달) + 앨범 카드 패널
     7. 이벤트·타이머·시작
   Phase 2에서 더한 것
     · 주님과의 약속 (promise_items) + ⭕ 참 잘했어요 도장판 (stamp_logs)
     · ✨ 기도 응답 · 기도 응답 보관함 (prayer_requests.is_answered / answered_at / answered_note)
     · 저도 그랬어요 · 같이 기도해요 (prayer_empathy) · 지금 함께 기도 중 · 몰래 응원 쪽지 (encouragement_notes)
     · 오늘 한 줄 감사 (gratitude_notes) · 월말 나의 믿음 앨범 카드(이미지 저장)
     · 어르신 큰 글씨 모드 · 대한성서공회 ‘개역개정 ↗’ 공식 링크(본문 미수록)
   v0.2.4에서 더한 것 (하단 탭은 그대로 5개 · ‘오늘’ 안의 깔끔한 하위 화면)
     · ⛪ 이번 주 나의 예배 생활 (worship_items · worship_logs) — 켜고 끄는 기본 예배 · 직접 추가 · ⭕ 출석 표시
     · 📅 우리 교회 일정표 (church_events) — 달력 · 이번 달/선택한 날 일정 · 일정 추가/고치기/삭제
     · ✅ 오늘 할 일 · 개인 일정 (personal_todos, 🔒 나만 보기) · 📝 나만의 메모장 (personal_notes, 🔒 나만 보기)
     · 🧰 홈 ‘나의 하루 관리’ 바로가기 · 목장 탭 ‘📅 일정표’ 칩
   v0.2.5에서 더한 것 (하단 탭은 그대로 5개)
     · 💬 나눔 · 커뮤니티 방 (community_posts · community_comments · community_likes · community_reports)
       공개 범위(🌏 전체 공개 · 🏡 우리 목장 · 🔒 나만 보기) · 🤍 공감 · 💬 댓글 · 🚩 신고 · 계좌 문구 차단
     · 홈 ‘💬 나눔 · 커뮤니티’ 카드 · 목장 탭 ‘💬 나눔방’ 칩
   v0.2.6에서 더한 것 (하단 탭은 그대로 5개 · 휴대폰 화면은 그대로)
     · 🎧 성경 듣기 — 말씀·필사 탭의 ‘📖 성경 통독(읽기) · 🎧 성경 듣기 · ✍️ 필사 · 📺 라이브·모임’
       같은 책·장·절 3칸 선택기(ref3Html) · 미리보기 🎧 · 개역개정 ↗ 링크 · 장수 세기 · bible_listen_logs
     · 🎁 무료 나눔 — 나눔 · 커뮤니티 방의 글 갈래 + 빠른 필터 칩 + 무료 나눔 안전 안내(판매·흥정·계좌 차단)
     · 📤 간편 공유 바 (shareCardHtml · shareItem) — 카톡·문자(Web Share) · 밴드 · 페북 · URL 복사
       설정 · 목장 초대 · 교회 일정 카드 · 공개/목장 기도 제목(🔒 나만 보기는 공유 버튼 없음)
     · 💻 PC용 왼쪽 세로 메뉴바 (>= 960px) — 220px 사이드바 + 780px 본문 · 하단 탭바 숨김 (휴대폰은 그대로)
   v0.2.7에서 더한 것 (하단 탭은 그대로 5개 · 휴대폰 화면은 그대로)
     · ⛪ 나의 예배 생활 — [이번 주] [이번 달] [올해] 보기 전환 · 이번 달 달력(날짜를 누르면 그날의 예배 ⭕)
       · 올해 12달 한눈에 보기(달을 누르면 그 달로) · 예배별 이번 달/올해 합계 · 주간 표 머리줄 sticky
     · ✅ 오늘 할 일 — 🔔 알림 켜기/끄기 · 알림 시각(정각/10분 전/30분 전) · 앱 안 알림 배너 + 브라우저 알림 + 작은 종소리
       · 📅 캘린더에 담기(.ics · VALARM) · 기기 알림은 앱이 열려 있을 때 동작
   v0.2.8에서 더한 것 (하단 탭은 그대로 5개 · 휴대폰 화면은 그대로)
     · 🙏 매일 기도 타이머 — ‘▶ 기도 시작 / 저장 / 초기화’ 버튼이 좁은 화면·큰 글씨에서도 한 줄로 깔끔하게
     · 🎙️ 기도 음성 녹음 (🔒 나만 보기 · 0원 · 브라우저 안에서만) — MediaRecorder + IndexedDB 보관
       · 녹음 시작/잠깐 멈춤/끝내기 · MM:SS 시계 · 빨간 점 · 제목·메모 · <audio> 듣기 · ⬇ 파일 저장 · 삭제
     · 🗓️ 내 일정표 (🔒 나만 보기 · 여러 개) — 이름·색으로 일정표 추가/이름 바꾸기/삭제 · 월간 달력 · 일정 추가/고치기/삭제
       · ⛪ 우리 교회 일정표 ↔ 내 일정표 전환 칩 · 📅 .ics 파일로 저장 · personal_calendars · personal_events
   v0.2.9에서 더한 것 (하단 탭은 그대로 5개 · 일반 성도님 화면은 그대로)
     · 📚 목사님 전용 도구함 (목회자 모드 — ⚙ 설정에서 켜고 끄기 · 기본 꺼짐 · 켜면 홈 카드 + 💻 PC 사이드바 바로가기)
       · 📖 설교 준비·보관함 — 날짜 · 예배 종류 · 상태(예정/묵상 중/작성 중/완료) · 시리즈 · 제목 · 책·장·절 + 개역개정 ↗
         · 핵심 한 줄 메시지 · 개요(대지) · 예화·적용 · 설교 원고 · 상태 거르기 · 예배 종류 거르기 · 실시간 검색 · 상태 빠른 바꾸기
         · ⬇ 원고 저장 (.txt) · 🖨️ 인쇄용 보기 · 고치기 · 삭제 · pastor_sermons
       · 📊 본문별 설교 통계 — 연도 ◀ ▶ · 설교 수 · 상태별 칩 · 설교한 성경 책별 횟수 가로 막대그래프
       · 🏠 심방 일지 — 날짜 · 성도·가정 이름 · 심방 종류(가정/병원/전화/카페/기타) · 나눈 이야기·기도 제목
         · 다음 심방 날짜 + 완료 체크 · 이름·내용 검색 · pastor_visitations
       · 💡 예화 · 묵상 창고 — 제목 · 태그(쉼표) · 출처 · 내용 · 태그 칩 거르기 · 검색 · pastor_illustrations
       · 모두 🔒 나만 보기(이 기기 전용 localStorage) — supabase/schema.sql 에 owner-only RLS 표 3개 추가
   v0.3.0에서 더한 것 (하단 탭은 그대로 5개 · 모든 역할 모드는 ⚙ 설정에서 켜고 끄기 · 기본 꺼짐)
     · 🎶 성가대 · 찬양단 도구함 (choir_mode) — 🎵 이번 주 찬양 & 파트 연습 · 📅 연간·절기별 선곡 기록
       · 예배 날짜 · 예배 구분 · 절기 태그 · 곡 제목 · 지휘 메모 · 연습 메모 · 파트별 연습 유튜브 링크 5개(소프라노·알토·테너·베이스·합창) · choir_songs
       · 해 선택 ◀ ▶ · 절기 칩 거르기(전체/일반/부활절/맥추감사/추수감사/성탄절/특별) · 검색 · 📤 이번 주 찬양 공유(복사)
     · 🏫 교회학교 교사 도구함 (school_mode) — 🔒 학생·반 기록은 이 기기 안에만 저장
       · 부서 자유 구성(유아부~청년2부 빠른 칩 + 직접 이름·연령) · 반 · 학생 · 출석부(⭕ 출석/결석/새친구 · 요약 막대)
       · 부서 소식 · 준비물 체크(간식·교재·준비물 기본) · 부서 기도 제목 · school_departments · school_classes · school_students · school_attendance · school_notices · school_prep
     · 🤝 봉사부 도구함 (service_mode) — 봉사 부서 자유 구성 · 📆 주간 당번표(이번 주/다음 주 담당 · 목장·남녀선교회 로테이션 · 대타 메모 · 📤 공유)
       · ✅ 준비물 · 인계 체크 · service_departments · service_rotations · service_checklists
     · 📋 이번 주 예배 순서표 — 모든 성도님께 보여요(홈 요약 카드 + 목장 탭 칩). 사회·인도 · 대표기도 · 설교자+본문 3칸(개역개정 ↗) · 성가대 찬양 · 반주 · 방송·음향 · 광고·특송·메모 · 📤 주보 순서 공유 · worship_orders
     · 🤝 모임 · 선교회 — 목장 탭 안에서 모임 종류 칩(목장·구역·셀·남선교회·여선교회·남전도회·여전도회·기타)으로 추가/이름 바꾸기/삭제 · fellowship_groups · 봉사부 당번 고르기에 자동 표시
     · 🔗 우리 교회 SNS 바로가기 — ⚙ 설정에 유튜브 · 카카오톡 · 밴드 · 페이스북 주소(선택) → 홈 맨 아래 아이콘 알약 바 + PC 사이드바 아래 · 설정한 것만 표시
   v0.3.1에서 더한 것 (로그인 화면은 선택 · 앱을 쓰는 데 꼭 필요하지 않아요 · 체험 모드는 그대로)
     · 🔑 카카오 · 구글 로그인 화면 (supabase-config.js 의 값 두 개를 채우면 바로 열림 · 비워 두면 체험 모드)
       · ⚙ 설정 맨 위 ‘🔑 로그인 · 내 계정 동기화’ → 로그인 시트(카카오로 1초 시작 · 구글로 시작 · 로그인 없이 계속)
       · 웰컴 시트 · 공동체(목장) 소개 화면의 조용한 ‘🔑 로그인 (선택)’ 알약
       · supabase-config.js 에 주소·anon key 를 채우면 자동으로 Supabase 연결 모드(실시간 공유 + 로그인)
         — 외부 라이브러리 없이 Supabase Auth PKCE(인증 코드) 방식 · 로그인 상태 변화는 화면에 바로 반영
   ============================================================================ */
(function () {
  'use strict';

  /* ===========================================================================
     1. 설정 (APP_CONFIG)
     =========================================================================== */

  var APP_CONFIG = {
    // ── 앱 이름 바꾸기: 이 세 줄만 고치면 앱 전체(제목·헤더)에 반영됩니다.
    //    (휴대폰 바탕화면 아이콘 이름은 manifest.json 의 name·short_name 도 같이 고쳐 주세요)
    appName: '믿음 한 걸음',
    appShortName: '믿음 한 걸음',
    appTagline: '매일 믿음의 걸음걸이',

    // 공동체 이름을 아직 정하지 않았을 때 헤더에 보이는 중립 문구 (특정 교회 이름을 고정하지 않습니다)
    brandSubtitle: '우리 교회 · 공동체 신앙 나눔',
    // 작은 모임 부르는 이름의 기본값 (설정에서 목장 / 구역 / 셀 / 소그룹 중 선택)
    defaultGroupLabel: '목장',

    version: '0.3.1',
    phaseLabel: 'Phase 2',
    // 공개 주소 (공유 바의 링크 복사·밴드·페북에 쓰는 기본 주소 — 인터넷 주소로 열었을 때는 지금 주소를 그대로 씁니다)
    publicUrl: 'https://handsoap365-cloud.github.io/faith-one-step/',
    demoMode: true,                 // Supabase를 붙이면 false

    // 데모(로컬) 모드에서만 쓰는 예시 공동체·예시 방 코드
    demoInviteCode: 'DEMO-1',
    demoCommunityId: 'cm-demo',
    demoMokjangId: 'mj-demo-1',

    // ── Phase 2: 무료 Supabase 연결 ──────────────────────────────────────────
    //   1) supabase.com 무료 프로젝트를 만들고
    //   2) supabase/schema.sql 을 SQL Editor에 붙여 실행한 뒤
    //   3) 아래 driver를 'supabase', url·anonKey를 채우면 실시간 공유가 켜집니다.
    storage: {
      driver: 'local',              // 'local' | 'supabase'
      supabaseUrl: '',              // 예: 'https://abcdefg.supabase.co'
      supabaseAnonKey: ''           // Supabase → Project Settings → API → anon public
    }
  };

  var DB_VERSION = 1;
  var LS_KEY = 'mokjang_app_v1';            // 로컬 저장소(앱 데이터) 키
  var LS_PREFS_KEY = 'mokjang_app_prefs_v1'; // 기기 환경설정
  var LS_TIMER_KEY = 'mokjang_app_timer_v1'; // 기도 타이머 임시 상태
  var TAB_KEY = 'mokjang_app_tab_v1';

  // Supabase 테이블 이름 = 이 앱의 컬렉션 이름 (schema.sql과 1:1)
  var COLLECTIONS = [
    'communities', 'mokjangs', 'mokjang_members', 'bible_logs', 'transcription_logs',
    'prayer_sessions', 'prayer_requests', 'prayer_amens', 'prayer_replies',
    'mission_updates', 'mission_prayers', 'worship_links', 'study_links',
    // ── Phase 2 ──
    'promise_items', 'stamp_logs', 'gratitude_notes', 'encouragement_notes', 'prayer_empathy',
    // ── v0.2.4 ──
    'worship_items', 'worship_logs', 'church_events', 'personal_todos', 'personal_notes',
    // ── v0.2.5 ──
    'community_posts', 'community_comments', 'community_likes', 'community_reports',
    // ── v0.2.6 ──
    'bible_listen_logs',
    // ── v0.2.8 ──
    'personal_calendars', 'personal_events',
    // ── v0.2.9 ──
    'pastor_sermons', 'pastor_visitations', 'pastor_illustrations',
    // ── v0.3.0 ──
    'choir_songs', 'school_departments', 'school_classes', 'school_students', 'school_attendance', 'school_notices', 'school_prep',
    'service_departments', 'service_rotations', 'service_checklists', 'worship_orders', 'fellowship_groups'
  ];

  // 작은 모임을 부르는 이름 선택지 (설정·웰컴 화면에서 고름)
  var GROUP_LABELS = ['목장', '구역', '셀', '소그룹'];

  /* ===========================================================================
     2. 상수 · 유틸
     =========================================================================== */

  var WD = ['일', '월', '화', '수', '목', '금', '토'];

  // 성경 66권 '이름'만 (본문은 절대 넣지 않습니다 — 저작권 안전)
  var BIBLE_BOOKS = {
    old: ['창세기', '출애굽기', '레위기', '민수기', '신명기', '여호수아', '사사기', '룻기',
      '사무엘상', '사무엘하', '열왕기상', '열왕기하', '역대상', '역대하', '에스라', '느헤미야',
      '에스더', '욥기', '시편', '잠언', '전도서', '아가', '이사야', '예레미야',
      '예레미야애가', '에스겔', '다니엘', '호세아', '요엘', '아모스', '오바댜', '요나',
      '미가', '나훔', '하박국', '스바냐', '학개', '스가랴', '말라기'],
    new: ['마태복음', '마가복음', '누가복음', '요한복음', '사도행전', '로마서', '고린도전서', '고린도후서',
      '갈라디아서', '에베소서', '빌립보서', '골로새서', '데살로니가전서', '데살로니가후서',
      '디모데전서', '디모데후서', '디도서', '빌레몬서', '히브리서', '야고보서',
      '베드로전서', '베드로후서', '요한일서', '요한이서', '요한삼서', '유다서', '요한계시록']
  };

  // (v0.2.2) ‘오늘의 한마디’는 앱이 임의로 문장을 넣어 주지 않고, 사용자가 직접 적은 한마디만 보여 줍니다.

  // 기도 제목 공개 범위 (문구는 community/group label 에 따라 동적으로 만들어집니다)
  function scopeChip(v) {
    if (v === 'private') return '🔒 나만 보기';
    if (v === 'mokjang') return '🏡 우리 ' + grp();
    return '🌏 함께 기도';
  }

  var WORSHIP_CATS = ['찬양', '힐링보이스', '설교'];

  // 대한성서공회(bskorea.or.kr) ‘개역개정’ 공식 페이지로 연결하는 책별 3글자 코드 (66권)
  //  → 앱은 성경 본문을 한 줄도 저장하지 않고, 공식 페이지로만 연결합니다.
  var BIBLE_CODES = {
    '창세기': 'gen', '출애굽기': 'exo', '레위기': 'lev', '민수기': 'num', '신명기': 'deu',
    '여호수아': 'jos', '사사기': 'jdg', '룻기': 'rut', '사무엘상': '1sa', '사무엘하': '2sa',
    '열왕기상': '1ki', '열왕기하': '2ki', '역대상': '1ch', '역대하': '2ch', '에스라': 'ezr',
    '느헤미야': 'neh', '에스더': 'est', '욥기': 'job', '시편': 'psa', '잠언': 'pro',
    '전도서': 'ecc', '아가': 'sng', '이사야': 'isa', '예레미야': 'jer', '예레미야애가': 'lam',
    '에스겔': 'ezk', '다니엘': 'dan', '호세아': 'hos', '요엘': 'jol', '아모스': 'amo',
    '오바댜': 'oba', '요나': 'jon', '미가': 'mic', '나훔': 'nam', '하박국': 'hab',
    '스바냐': 'zep', '학개': 'hag', '스가랴': 'zec', '말라기': 'mal',
    '마태복음': 'mat', '마가복음': 'mrk', '누가복음': 'luk', '요한복음': 'jhn', '사도행전': 'act',
    '로마서': 'rom', '고린도전서': '1co', '고린도후서': '2co', '갈라디아서': 'gal', '에베소서': 'eph',
    '빌립보서': 'php', '골로새서': 'col', '데살로니가전서': '1th', '데살로니가후서': '2th',
    '디모데전서': '1ti', '디모데후서': '2ti', '디도서': 'tit', '빌레몬서': 'phm', '히브리서': 'heb',
    '야고보서': 'jas', '베드로전서': '1pe', '베드로후서': '2pe', '요한일서': '1jn',
    '요한이서': '2jn', '요한삼서': '3jn', '유다서': 'jud', '요한계시록': 'rev'
  };
  var ALL_BOOKS = BIBLE_BOOKS.old.concat(BIBLE_BOOKS.new);

  // 성경 66권 책별 ‘장 수’ (개신교 정경 66권 = 모두 1,189장 · 구약 929장 + 신약 260장)
  //   → ‘성경 읽기’ 시트의 시작 장 · 끝 장 드롭다운과 장수 집계에 씁니다.
  var BIBLE_CHAPTER_COUNTS = {
    '창세기': 50, '출애굽기': 40, '레위기': 27, '민수기': 36, '신명기': 34,
    '여호수아': 24, '사사기': 21, '룻기': 4, '사무엘상': 31, '사무엘하': 24,
    '열왕기상': 22, '열왕기하': 25, '역대상': 29, '역대하': 36, '에스라': 10,
    '느헤미야': 13, '에스더': 10, '욥기': 42, '시편': 150, '잠언': 31,
    '전도서': 12, '아가': 8, '이사야': 66, '예레미야': 52, '예레미야애가': 5,
    '에스겔': 48, '다니엘': 12, '호세아': 14, '요엘': 3, '아모스': 9,
    '오바댜': 1, '요나': 4, '미가': 7, '나훔': 3, '하박국': 3,
    '스바냐': 3, '학개': 2, '스가랴': 14, '말라기': 4,
    '마태복음': 28, '마가복음': 16, '누가복음': 24, '요한복음': 21, '사도행전': 28,
    '로마서': 16, '고린도전서': 16, '고린도후서': 13, '갈라디아서': 6, '에베소서': 6,
    '빌립보서': 4, '골로새서': 4, '데살로니가전서': 5, '데살로니가후서': 3,
    '디모데전서': 6, '디모데후서': 4, '디도서': 3, '빌레몬서': 1, '히브리서': 13,
    '야고보서': 5, '베드로전서': 5, '베드로후서': 3, '요한일서': 5, '요한이서': 1,
    '요한삼서': 1, '유다서': 1, '요한계시록': 22
  };

  // ── Phase 2: 주님과의 약속 카테고리 메뉴판 ──
  var PROMISE_CATS = [
    { key: 'word', icon: '📖', label: '말씀 읽기', presets: ['매일 성경 1장 읽기', '매일 성경 3장 읽기', '이번 주 성경 5장 읽기', '오늘 말씀 한 장 읽기'] },
    { key: 'transcribe', icon: '✍️', label: '성경 필사', presets: ['매일 한 절 필사', '이번 주 3구절 필사', '매일 한 장 필사'] },
    { key: 'prayer', icon: '🙏', label: '매일 기도', presets: ['매일 10분 기도', '매일 30분 기도', '아침·저녁 기도'] },
    { key: 'dawn', icon: '🌅', label: '새벽기도', presets: ['새벽기도 출석', '새벽기도 음향 섬김 (월~금)', '새벽기도 함께 깨우기'] },
    { key: 'worship', icon: '⛪', label: '주일/수요 예배 출석', presets: ['주일 예배 출석', '수요 예배 출석', '주일 1부 예배 출석'] },
    { key: 'evangelism', icon: '📣', label: '전도·복음 전달', presets: ['토요 전도 집회 섬김', '올해 전도 목표 3명', '오늘 복음 한마디 나누기', '전도 대상자를 위해 기도하기'] },
    { key: 'serve', icon: '🤲', label: '나의 섬김 (축복의 통로)', presets: ['반주', '찬양대', '주방 봉사', '차량 봉사', '화장실·주변 청소', '주일학교 교사', '방송/음향', '새가족 안내', '기도 중보'] },
    { key: 'custom', icon: '➕', label: '직접 만들기', presets: [] }
  ];
  var PROMISE_PERIODS = [
    { key: 'day', label: '하루' },
    { key: 'week', label: '이번 주' },
    { key: 'month', label: '이번 달' },
    { key: 'year', label: '올 한 해' }
  ];
  // 월요일부터 일요일 순서
  var WEEKDAY_CHOICES = [
    { v: 1, label: '월' }, { v: 2, label: '화' }, { v: 3, label: '수' }, { v: 4, label: '목' },
    { v: 5, label: '금' }, { v: 6, label: '토' }, { v: 0, label: '일' }
  ];
  // 도장을 찍었을 때 함께 보여 주는 격려 한마디 (평가·재촉 없이)
  var STAMP_MESSAGES = [
    '오늘의 한 걸음을 주님이 기뻐하세요.',
    '이만큼 이어 오셨네요, 감사합니다.',
    '작은 한 걸음이 쌓여 큰 길이 돼요.',
    '오늘도 주님 앞에 한 걸음 남겼어요!',
    '잘하셨어요. 내일도 천천히 이어가요.'
  ];

  function promiseCat(key) {
    for (var i = 0; i < PROMISE_CATS.length; i++) { if (PROMISE_CATS[i].key === key) return PROMISE_CATS[i]; }
    return null;
  }

  function periodWord(type) {
    for (var i = 0; i < PROMISE_PERIODS.length; i++) { if (PROMISE_PERIODS[i].key === type) return PROMISE_PERIODS[i].label; }
    return '';
  }

  /* ---------- ⛪ v0.2.4: 이번 주 나의 예배 생활 · 교회 일정표 기본값 ---------- */
  // 우리 교회에 있는 예배만 ‘예배 구성하기’에서 켜고 끌 수 있는 기본 예배 목록입니다.
  // (켜짐/꺼짐·새벽기도 요일은 worship_items 행에 저장되고, 행이 없으면 아래 기본값을 씁니다)
  var WORSHIP_PRESETS = [
    { key: 'dawn', name: '새벽기도', icon: '🌅', days: [1, 2, 3, 4, 5], defaultOn: true, dawnDays: true },
    { key: 'wed_evening', name: '수요 저녁 예배', icon: '🌙', days: [3], defaultOn: true },
    { key: 'thu_praise', name: '목요 찬양 / 구역 예배', icon: '🎵', days: [4], defaultOn: false },
    { key: 'fri_mokjang', name: '금요 목장 예배', icon: '🏡', days: [5], defaultOn: true },
    { key: 'fri_allnight', name: '금요 철야 기도회', icon: '🕯️', days: [5], defaultOn: false },
    { key: 'sun_am', name: '주일 오전 예배', icon: '⛪', days: [0], defaultOn: true },
    { key: 'sun_pm', name: '주일 오후 예배', icon: '⛪', days: [0], defaultOn: true },
    { key: 'sun_eve', name: '주일 저녁 예배', icon: '🌇', days: [0], defaultOn: false }
  ];
  // 새벽기도 요일 세 가지 (월~금 · 월~토 · 매일)
  var DAWN_DAY_OPTIONS = [
    { key: 'monfri', label: '월~금', days: [1, 2, 3, 4, 5] },
    { key: 'monsat', label: '월~토', days: [1, 2, 3, 4, 5, 6] },
    { key: 'daily', label: '매일', days: [0, 1, 2, 3, 4, 5, 6] }
  ];
  var TODO_FILTERS = [
    { key: 'today', label: '오늘' },
    { key: 'upcoming', label: '예정' },
    { key: 'done', label: '완료' }
  ];
  // ── v0.2.8: 🗓️ 내 일정표 (🔒 나만 보기 · 여러 개) — 빠른 선택 이름·색과 색깔표 ──
  var PCAL_PRESETS = [
    { name: '직장', color: 'sky' }, { name: '사업', color: 'gold' }, { name: '학교', color: 'sage' },
    { name: '수업', color: 'lavender' }, { name: '동아리', color: 'rose' }, { name: '가족', color: 'peach' }, { name: '기타', color: 'slate' }
  ];
  var PCAL_COLORS = [
    { key: 'sky', label: '하늘색', hex: '#5E9FD8' }, { key: 'gold', label: '금색', hex: '#D9A441' },
    { key: 'sage', label: '초록색', hex: '#6FA37D' }, { key: 'lavender', label: '라벤더', hex: '#8E7CC3' },
    { key: 'rose', label: '장미색', hex: '#C2575B' }, { key: 'peach', label: '복숭아색', hex: '#E0895C' },
    { key: 'slate', label: '회색', hex: '#74849A' }
  ];
  function pcalColor(key) {
    for (var pcI = 0; pcI < PCAL_COLORS.length; pcI++) { if (PCAL_COLORS[pcI].key === key) return PCAL_COLORS[pcI]; }
    return PCAL_COLORS[0];
  }

  // v0.2.8: 🎙️ 기도 음성 녹음 — 카드 안에 늘 함께 보여 주는 약속 문구
  var VOICE_NOTE = '🔒 이 휴대폰 안에만 저장돼요 (서버 전송 0%). 화면이 켜져 있을 때 가장 안정적으로 녹음되며, 오래 간직하려면 [파일 저장]을 눌러 보관해 주세요.';

  // v0.2.5: 💬 나눔 · 커뮤니티 방 — 글의 갈래(선택 태그)와 공개 범위
  // v0.2.6: 🎁 무료 나눔 갈래를 더했습니다 (별도 방을 만들지 않고 같은 나눔방 안의 갈래 + 빠른 필터 칩)
  var FREE_SHARE_CAT = '🎁 무료 나눔';
  var FREE_SHARE_NOTICE = '※ 무료 나눔 전용입니다. 판매·가격 흥정·계좌/송금 요구는 올릴 수 없으며, 개인 전화번호는 공개 글에 적지 마세요.';
  var COMMUNITY_CATS = ['은혜 나눔', '일상·안부', '질문·도움', '자유', FREE_SHARE_CAT];
  var COMMUNITY_VIS = [
    { key: 'public', label: '🌏 전체 공개' },
    { key: 'mokjang', label: '🏡 우리 목장' },
    { key: 'private', label: '🔒 나만 보기' }
  ];

  function worshipPreset(key) {
    for (var i = 0; i < WORSHIP_PRESETS.length; i++) { if (WORSHIP_PRESETS[i].key === key) return WORSHIP_PRESETS[i]; }
    return null;
  }

  /* ---------- 글자·날짜 도우미 ---------- */

  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function uid(prefix) {
    return (prefix || 'id') + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
  }

  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  function ymd(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }

  function today() { return ymd(new Date()); }

  function parseYmd(s) {
    var p = String(s || '').split('-');
    return new Date(Number(p[0]) || 1970, (Number(p[1]) || 1) - 1, Number(p[2]) || 1);
  }

  function dateAdd(s, delta) {
    var d = parseYmd(s);
    d.setDate(d.getDate() + delta);
    return ymd(d);
  }

  function fmtDateKo(s) {
    var d = parseYmd(s);
    return (d.getMonth() + 1) + '월 ' + d.getDate() + '일 (' + WD[d.getDay()] + ')';
  }

  // "2027.1.1"
  function fmtDot(s) {
    if (!s) return '';
    var d = parseYmd(s);
    return d.getFullYear() + '.' + (d.getMonth() + 1) + '.' + d.getDate();
  }

  // "1월 1일 (금)"
  function fmtMonthDayKo(s) {
    if (!s) return '';
    var d = parseYmd(s);
    return (d.getMonth() + 1) + '월 ' + d.getDate() + '일 (' + WD[d.getDay()] + ')';
  }

  // "YYYY-MM" (그 달의 열쇠)
  function monthKey(s) { return String(s || '').slice(0, 7); }

  // 두 날짜(YYYY-MM-DD) 사이의 날수
  function daysBetween(fromYmd, toYmd) {
    if (!fromYmd || !toYmd) return 0;
    var ms = parseYmd(toYmd).getTime() - parseYmd(fromYmd).getTime();
    return Math.max(0, Math.round(ms / 86400000));
  }

  // 주어진 기간(하루 / 이번 주 / 이번 달 / 올 한 해)의 시작·끝 날짜
  function periodRange(type) {
    var now = new Date();
    if (type === 'day') { var a = ymd(now); return { start: a, end: a }; }
    if (type === 'week') {
      var ws = startOfWeek(now);
      var we = new Date(ws.getFullYear(), ws.getMonth(), ws.getDate() + 6, 12);
      return { start: ymd(ws), end: ymd(we) };
    }
    if (type === 'month') {
      var m1 = new Date(now.getFullYear(), now.getMonth(), 1, 12);
      var m2 = new Date(now.getFullYear(), now.getMonth() + 1, 0, 12);
      return { start: ymd(m1), end: ymd(m2) };
    }
    return { start: now.getFullYear() + '-01-01', end: now.getFullYear() + '-12-31' };
  }

  // [1,2,3,4,5] → "월~금" / [1,3,5] → "월·수·금" / 7일 전부 → "매일"
  function weekdayText(days) {
    if (!days || !days.length) return '';
    var order = [1, 2, 3, 4, 5, 6, 0];
    var set = days.map(Number);
    var seq = order.filter(function (d) { return set.indexOf(d) >= 0; });
    if (!seq.length) return '';
    if (seq.length === 7) return '매일';
    var i0 = order.indexOf(seq[0]);
    var i1 = order.indexOf(seq[seq.length - 1]);
    if (seq.length >= 3 && (i1 - i0) === seq.length - 1) return WD[seq[0]] + '~' + WD[seq[seq.length - 1]];
    return seq.map(function (d) { return WD[d]; }).join('·');
  }

  /* ---------- 대한성서공회 ‘개역개정’ 공식 링크 (본문 미수록 · 외부 공식 페이지로만 연결) ---------- */

  function bibleLinkUrl(book, chap, sec) {
    var code = BIBLE_CODES[String(book || '').trim()];
    var c = parseInt(chap, 10);
    if (!code || !c || c < 1) return '';
    var url = 'https://www.bskorea.or.kr/bible/korbibReadpage.php?version=GAE&book=' + code + '&chap=' + c;
    var s = parseInt(sec, 10);
    if (s && s >= 1) url += '&sec=' + s;
    return url;
  }

  // ‘시편 23:1-6’ 같은 성경 구절 표기에서 책·장·절을 읽고 공식 링크 주소를 만듭니다.
  function verseLinkFromRef(ref) {
    var s = String(ref || '').trim();
    if (!s) return '';
    var best = '';
    for (var i = 0; i < ALL_BOOKS.length; i++) {
      var b = ALL_BOOKS[i];
      if (s.indexOf(b) === 0 && b.length > best.length) best = b;
    }
    if (!best) return '';
    var rest = s.slice(best.length).trim();
    var m = rest.match(/^(\d+)\s*(?::\s*(\d+))?/);
    if (!m) return '';
    return bibleLinkUrl(best, m[1], m[2] || 0);
  }

  // 성경 읽기 기록의 절 범위(“1-6절”, “3절”)에서 첫 절 번호를 뽑습니다. 없으면 0.
  function firstVerseNum(range) {
    var m = String(range || '').match(/\d+/);
    return m ? parseInt(m[0], 10) : 0;
  }

  /* ---------- 성경 읽기 ‘시작 책·장 ~ 끝 책·장’ 범위 도우미 (v0.2.2) ----------
     한 기록은 book·chapter(시작 책·장) 와 book_end·chapter_end(끝 책·장)를 가집니다.
     · 같은 책이면 chapter 만 있던 예전 기록(chapter_end 없음)도 그대로 ‘1장’으로 읽고 셉니다.
     · book_end 가 없는 예전 기록은 book 과 같은 책으로 읽습니다.
     · 책을 넘어 이어 읽은 기록(예: 베드로후서 1장 ~ 요한일서 2장)은 두 책 사이의 장까지 모두 셉니다. */

  function bibleChapterMax(book) {
    return BIBLE_CHAPTER_COUNTS[String(book || '').trim()] || 1;
  }

  // 성경 66권 순서(0=창세기 … 65=요한계시록). 모르는 책은 -1
  function bibleBookIndex(book) {
    var b = String(book || '').trim();
    var i = BIBLE_BOOKS.old.indexOf(b);
    if (i >= 0) return i;
    var j = BIBLE_BOOKS.new.indexOf(b);
    return j >= 0 ? BIBLE_BOOKS.old.length + j : -1;
  }

  function bibleBookAt(index) {
    var i = Math.max(0, Math.min(65, index | 0));
    return i < BIBLE_BOOKS.old.length ? BIBLE_BOOKS.old[i] : BIBLE_BOOKS.new[i - BIBLE_BOOKS.old.length];
  }

  function bibleLogStartBook(l) {
    var b = l && l.book ? String(l.book) : '';
    return BIBLE_CHAPTER_COUNTS[b] ? b : BIBLE_BOOKS.old[0];
  }

  function bibleLogEndBook(l) {
    var sb = bibleLogStartBook(l);
    var raw = (l && l.book_end != null) ? l.book_end : (l && l.bookEnd);
    var eb = raw ? String(raw) : '';
    if (!BIBLE_CHAPTER_COUNTS[eb]) return sb;
    return bibleBookIndex(eb) < bibleBookIndex(sb) ? sb : eb;
  }

  function bibleLogStart(l) {
    var s = parseInt(l && l.chapter, 10);
    return (s && s > 0) ? s : 1;
  }

  function bibleLogEnd(l) {
    var sb = bibleLogStartBook(l), eb = bibleLogEndBook(l);
    // 새 기록은 chapter_end · 혹시 chapterEnd 로 들어 있어도 함께 읽습니다.
    var raw = (l && l.chapter_end != null) ? l.chapter_end : (l && l.chapterEnd);
    var e = parseInt(raw, 10);
    if (sb !== eb) {
      var emax = bibleChapterMax(eb);
      if (!e || e < 1) return 1;
      return e > emax ? emax : e;
    }
    var s = bibleLogStart(l);
    var max = bibleChapterMax(sb);
    if (!e || e < s) return s;
    if (e > max) e = max;
    return e < s ? s : e;
  }

  // 책을 넘어 읽은 범위까지 정확히 센 ‘읽은 장수’
  //   같은 책 1~3장 = 3장 · 베드로후서 1장~요한일서 2장 = 3 + 2 = 5장 · 창세기 1장~출애굽기 2장 = 50 + 2 = 52장
  function bibleRangeChapters(startBook, startChap, endBook, endChap) {
    var sb = BIBLE_CHAPTER_COUNTS[String(startBook || '').trim()] ? String(startBook).trim() : BIBLE_BOOKS.old[0];
    var eb = BIBLE_CHAPTER_COUNTS[String(endBook || '').trim()] ? String(endBook).trim() : sb;
    var si = bibleBookIndex(sb), ei = bibleBookIndex(eb);
    if (ei < si) { ei = si; eb = sb; }
    var sMax = bibleChapterMax(sb);
    var s = parseInt(startChap, 10) || 1;
    if (s < 1) s = 1;
    if (s > sMax) s = sMax;
    var eMax = bibleChapterMax(eb);
    var e = parseInt(endChap, 10) || 1;
    if (e < 1) e = 1;
    if (e > eMax) e = eMax;
    if (si === ei) {
      if (e < s) e = s;
      return e - s + 1;
    }
    // 서로 다른 책: 시작 책의 남은 장 + 사이의 책 전체 + 끝 책의 끝 장까지
    var total = (sMax - s + 1) + e;
    for (var i = si + 1; i < ei; i++) total += bibleChapterMax(bibleBookAt(i));
    return total;
  }

  // 이 기록이 실제로 읽은 장수 (1장이면 1, 같은 책 1~3장이면 3, 책을 넘으면 두 책 사이 장까지)
  function bibleLogChapters(l) {
    return bibleRangeChapters(bibleLogStartBook(l), bibleLogStart(l), bibleLogEndBook(l), bibleLogEnd(l));
  }

  // ‘베드로후서 1장’ (한 장) · ‘베드로후서 1–3장 (3장)’ (같은 책 여러 장) · ‘베드로후서 1장 ~ 요한일서 2장 (5장)’ (책을 넘은 범위)
  function bibleRangeText(book, start, end, bookEnd) {
    var sb = String(book || '').trim();
    var eb = bookEnd ? String(bookEnd).trim() : sb;
    var s = parseInt(start, 10) || 1;
    var e = parseInt(end, 10) || s;
    if (!eb || eb === sb) {
      if (e < s) e = s;
      if (e === s) return sb + ' ' + s + '장';
      return sb + ' ' + s + '–' + e + '장 (' + (e - s + 1) + '장)';
    }
    var total = bibleRangeChapters(sb, s, eb, e);
    return sb + ' ' + s + '장 ~ ' + eb + ' ' + e + '장 (' + total + '장)';
  }

  // 여러 기록의 장수를 모두 더합니다.
  function sumBibleChapters(list) {
    return (list || []).reduce(function (n, l) { return n + bibleLogChapters(l); }, 0);
  }

  /* ---------- 성경 ‘책 · 장 · 절’ 3칸 선택기 도우미 (v0.2.3) ----------
     성경 읽기와 필사 기록이 똑같은 3칸 선택기를 씁니다.
       시작: [ 시작 책 ▾ ] · [ 시작 장 ▾ ] · [ 시작 절 (선택) ]
       끝:   [ 끝 책 ▾ ]   · [ 끝 장 ▾ ]   · [ 끝 절 (선택) ]
     · 절은 1~999, 비워 두면 ‘그 장 전체’(절 없음)로 적습니다.
     · 같은 책·같은 장이면 끝 절은 시작 절보다 작아질 수 없어요.
     · 표기: 시편 23:1 · 시편 119:1–16 · 시편 23:1 ~ 24:5 · 베드로후서 3:18 ~ 요한일서 1:4 · 시편 23장 */

  var REF3_VERSE_MAX = 999;

  function cleanVerseNum(v) {
    var d = String(v == null ? '' : v).replace(/[^\d]/g, '');
    if (!d) return '';
    var n = parseInt(d, 10);
    if (!n || n < 1) return '';
    if (n > REF3_VERSE_MAX) n = REF3_VERSE_MAX;
    return String(n);
  }

  // 책·장·절 값을 성경 범위 규칙에 맞게 다듬습니다 (끝은 시작보다 앞일 수 없음)
  function normalizeVerseSpan(w) {
    w = w || {};
    var sb = String(w.book || '').trim();
    if (!BIBLE_CHAPTER_COUNTS[sb]) sb = BIBLE_BOOKS.old[0];
    var sc = parseInt(w.chapter, 10) || 1;
    if (sc < 1) sc = 1;
    if (sc > bibleChapterMax(sb)) sc = bibleChapterMax(sb);
    var eb = String(w.bookEnd || '').trim();
    if (!BIBLE_CHAPTER_COUNTS[eb] || bibleBookIndex(eb) < bibleBookIndex(sb)) eb = sb;
    var ec = parseInt(w.chapterEnd, 10) || 1;
    if (ec < 1) ec = 1;
    if (ec > bibleChapterMax(eb)) ec = bibleChapterMax(eb);
    if (sb === eb && ec < sc) ec = sc;
    var sv = parseInt(w.verse, 10) || 0;
    if (sv < 0) sv = 0;
    if (sv > REF3_VERSE_MAX) sv = REF3_VERSE_MAX;
    var ev = parseInt(w.verseEnd, 10) || 0;
    if (ev < 0) ev = 0;
    if (ev > REF3_VERSE_MAX) ev = REF3_VERSE_MAX;
    if (sb === eb && sc === ec) {
      if (sv && !ev) ev = sv;          // 끝 절을 비우면 시작 절과 같은 한 절
      if (!sv && ev) sv = 1;           // 시작 절을 비우고 끝 절만 적으면 1절부터
      if (sv && ev && ev < sv) ev = sv;
    } else if (!sv) {
      ev = 0;                          // 시작 절이 없으면 끝 절도 쓰지 않아요(장 단위)
    }
    return { book: sb, chapter: sc, verse: sv, bookEnd: eb, chapterEnd: ec, verseEnd: ev };
  }

  // 절까지 적었을 때의 표기. 절이 없으면 장 표기(시편 23장 · 창세기 50장 ~ 출애굽기 2장)
  function verseSpanText(r) {
    r = r || {};
    var sb = r.book, sc = r.chapter, sv = r.verse || 0, eb = r.bookEnd, ec = r.chapterEnd, ev = r.verseEnd || 0;
    var sameBook = (sb === eb), sameChap = sameBook && sc === ec;
    if (!sv) {
      if (sameChap) return sb + ' ' + sc + '장';
      if (sameBook) return sb + ' ' + sc + '–' + ec + '장';
      return sb + ' ' + sc + '장 ~ ' + eb + ' ' + ec + '장';
    }
    if (sameChap) return (sv === ev) ? (sb + ' ' + sc + ':' + sv) : (sb + ' ' + sc + ':' + sv + '–' + ev);
    var startPart = sb + ' ' + sc + ':' + sv;
    if (!ev) return startPart + ' ~ ' + (sameBook ? (ec + '장') : (eb + ' ' + ec + '장'));
    return startPart + ' ~ ' + (sameBook ? (ec + ':' + ev) : (eb + ' ' + ec + ':' + ev));
  }

  // 기록에 적힌 절 글(verse_range)이 ‘시편 119:1–16’ 같은 새 형식(책 이름으로 시작)인지
  function verseRangeIsSpan(ref) {
    var s = String(ref || '').trim();
    if (!s) return false;
    for (var i = 0; i < ALL_BOOKS.length; i++) {
      if (s.indexOf(ALL_BOOKS[i]) === 0) return true;
    }
    return false;
  }

  function verseLinkHtml(url, extraClass) {
    if (!url) return '';
    return '<a class="verse-link' + (extraClass ? ' ' + extraClass : '') + '" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer" aria-label="대한성서공회 개역개정에서 보기">개역개정 ↗</a>';
  }

  function fmtDateLongKo(d) {
    return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일 ' + WD[d.getDay()] + '요일';
  }

  function relTime(iso) {
    var t = new Date(iso).getTime();
    if (!t) return '';
    var diff = Date.now() - t;
    if (diff < 60000) return '방금 전';
    if (diff < 3600000) return Math.floor(diff / 60000) + '분 전';
    if (diff < 86400000) return Math.floor(diff / 3600000) + '시간 전';
    var days = Math.floor(diff / 86400000);
    if (days === 1) return '어제';
    if (days < 7) return days + '일 전';
    var d = new Date(t);
    return (d.getMonth() + 1) + '월 ' + d.getDate() + '일';
  }

  // 타이머 표시: 00:00 (분이 60을 넘어도 그대로 표시: 75:10)
  function fmtClock(sec) {
    sec = Math.max(0, Math.floor(sec));
    return pad2(Math.floor(sec / 60)) + ':' + pad2(sec % 60);
  }

  // "10분", "1분 30초", "1시간 5분"
  function fmtDuration(sec) {
    sec = Math.max(0, Math.floor(sec));
    if (sec < 60) return sec + '초';
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    if (m < 60) return m + '분' + (s >= 10 ? ' ' + s + '초' : '');
    return Math.floor(m / 60) + '시간 ' + (m % 60) + '분';
  }

  // 통계용 분 표시
  function fmtMinutes(sec) {
    if (!sec) return '0분';
    if (sec < 60) return '1분 미만';
    return Math.round(sec / 60) + '분';
  }

  function minutesNum(sec) { return Math.round((sec || 0) / 60); }

  // 홈 고리 안에 들어가는 짧은 시간 표시: "6초" → "10분" → "1시간"
  function fmtRingTime(sec) {
    if (!sec) return '0분';
    if (sec < 60) return Math.floor(sec) + '초';
    if (sec < 3600) return Math.round(sec / 60) + '분';
    return Math.floor(sec / 3600) + '시간';
  }

  function startOfWeek(d) {
    var x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    var day = x.getDay();
    x.setDate(x.getDate() + (day === 0 ? -6 : 1 - day)); // 월요일 시작
    return x;
  }

  function last7Days() {
    var out = [];
    var now = new Date();
    for (var i = 6; i >= 0; i--) {
      var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      out.push(ymd(d));
    }
    return out;
  }

  function dayOfYear() {
    var now = new Date();
    var start = new Date(now.getFullYear(), 0, 0);
    return Math.floor((now - start) / 86400000);
  }

  function byCreatedDesc(a, b) { return new Date(b.created_at).getTime() - new Date(a.created_at).getTime(); }
  function byCreatedAsc(a, b) { return new Date(a.created_at).getTime() - new Date(b.created_at).getTime(); }

  function isStandalone() {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator.standalone === true;
  }

  /* ---------- 한국어 조사 도우미 + 공동체/소그룹 이름 (멀티 교회·공동체 템플릿) ---------- */

  function hasBatchim(word) {
    var w = String(word || '').trim();
    if (!w) return false;
    var code = w.charCodeAt(w.length - 1);
    if (code < 0xAC00 || code > 0xD7A3) return false;
    return ((code - 0xAC00) % 28) !== 0;
  }

  function isRieul(word) {
    var w = String(word || '').trim();
    if (!w) return false;
    var code = w.charCodeAt(w.length - 1);
    if (code < 0xAC00 || code > 0xD7A3) return false;
    return ((code - 0xAC00) % 28) === 8;
  }

  // kind: 'eun'(은/는) 'i'(이/가) 'eul'(을/를) 'ro'(으로/로) 'gwa'(과/와)
  function josa(word, kind) {
    var b = hasBatchim(word);
    if (kind === 'eun') return b ? '은' : '는';
    if (kind === 'i') return b ? '이' : '가';
    if (kind === 'eul') return b ? '을' : '를';
    if (kind === 'ro') return (b && !isRieul(word)) ? '으로' : '로';
    if (kind === 'gwa') return b ? '과' : '와';
    return '';
  }

  // 내가 속한 공동체(교회) 행 — 없으면 null
  function community() {
    if (!S || !S.profile || !S.profile.community_id) return null;
    var id = S.profile.community_id;
    var arr = S.communities || [];
    for (var i = 0; i < arr.length; i++) { if (arr[i].id === id) return arr[i]; }
    return null;
  }

  function communityName() {
    var c = community();
    return (c && c.name ? String(c.name).trim() : '');
  }

  // 헤더 등에 보이는 공동체 표기: 내 공동체 이름 → 없으면 중립 문구
  function brandSubtitle() {
    return communityName() || APP_CONFIG.brandSubtitle;
  }

  // 작은 모임 부르는 이름: 목장(기본) / 구역 / 셀 / 소그룹
  function grp() {
    var c = community();
    var label = (c && c.group_label ? String(c.group_label).trim() : '') || APP_CONFIG.defaultGroupLabel || '목장';
    return label;
  }
  function grpEun() { return grp() + josa(grp(), 'eun'); }
  function grpI() { return grp() + josa(grp(), 'i'); }
  function grpEul() { return grp() + josa(grp(), 'eul'); }
  function grpRo() { return grp() + josa(grp(), 'ro'); }
  function grpMember() { return grp() + '원'; }
  function grpLeaderWord() {
    var map = { '목장': '목자', '구역': '구역장', '셀': '셀장', '소그룹': '소그룹장' };
    return map[grp()] || (grp() + '장');
  }
  function grpEsc() { return esc(grp()); }

  /* ---------- YouTube 주소에서 영상 ID 뽑기 ---------- */

  function parseYoutubeId(input) {
    var s = String(input || '').trim();
    if (!s) return '';
    if (/^[A-Za-z0-9_-]{11}$/.test(s)) return s;
    var m = s.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|v\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
    return m ? m[1] : '';
  }

  /* ---------- 계좌번호·후원금 문구 차단(안전 규칙) ---------- */

  function looksLikeMoneyRequest(text) {
    var s = String(text || '');
    if (/계좌|입금|송금|통장/.test(s)) return true;
    // 123-45-678901 / 110 123 456789 같은 숫자 덩어리 (개인 전화번호도 여기서 막힙니다)
    if (/\d{2,6}[-\s]\d{2,6}[-\s]\d{2,8}/.test(s)) return true;
    if (/\d{10,14}/.test(s)) return true;
    return false;
  }

  // v0.2.6: 🎁 무료 나눔 전용 — 판매·가격 흥정·배송비/송금 요구 문구 (무료 나눔 글과 댓글에서만 막습니다)
  function looksLikeSaleRequest(text) {
    var s = String(text || '');
    return /판매|팔아|파는\s|가격|값\s*받|흥정|양도|택배\s*비|배송\s*비|착불|선입금|반값|시세/.test(s);
  }

  // 외부 링크는 http(s) 주소만 받습니다
  function isHttpUrl(u) {
    return /^https?:\/\/[^\s]+$/i.test(String(u || '').trim());
  }

  /* ===========================================================================
     3. 저장소 어댑터 계층 (Storage Adapter Layer)
        ┌────────────────────────────────────────────────────────────────────┐
        │ 모든 화면 코드는 아래 5개 메서드만 호출합니다.                    │
        │   Storage.loadAll()                  → 전체 상태 읽기             │
        │   Storage.add(collection, row)       → 한 줄 추가                 │
        │   Storage.update(collection,id,patch)→ 한 줄 수정                 │
        │   Storage.remove(collection, id)     → 한 줄 삭제                 │
        │   Storage.saveProfile(patch)         → 내 프로필 수정             │
        └────────────────────────────────────────────────────────────────────┘
     =========================================================================== */

  function createLocalAdapter() {
    var mem = null;

    function persist() {
      try { localStorage.setItem(LS_KEY, JSON.stringify(mem)); } catch (e) { /* 저장 공간 부족 등은 조용히 넘어감 */ }
    }

    function ensure() {
      if (mem) return;
      var raw = null;
      try { raw = localStorage.getItem(LS_KEY); } catch (e) { raw = null; }
      if (raw) {
        try { mem = JSON.parse(raw); } catch (e) { mem = null; }
      }
      var hadPhase2 = !!(mem && Array.isArray(mem.promise_items));
      var hadV24 = !!(mem && Array.isArray(mem.church_events));
      var hadV25 = !!(mem && Array.isArray(mem.community_posts));
      if (!mem || mem.version !== DB_VERSION) {
        mem = buildSeedState();
        hadPhase2 = true;
        hadV24 = true;
        hadV25 = true;
      }
      mem = normalizeState(mem);
      // Phase 1 때 저장해 둔 기기 데이터에는 2차 예시 약속을 한 번만 채워 줍니다.
      if (!hadPhase2) seedPhase2Items(mem);
      // v0.2.3 때까지 저장해 둔 기기 데이터에는 v0.2.4 기본(예시 일정 등)을 한 번만 채워 줍니다.
      if (!hadV24) seedV24Items(mem);
      // v0.2.4 때까지 저장해 둔 기기 데이터에는 v0.2.5 나눔 · 커뮤니티 예시 글을 한 번만 채워 줍니다.
      if (!hadV25) seedV25Items(mem);
      persist();
    }

    function col(name) {
      ensure();
      if (!Array.isArray(mem[name])) mem[name] = [];
      return mem[name];
    }

    return {
      name: 'local',
      driverLabel: '이 기기에 저장 (데모 모드)',

      loadAll: async function () {
        ensure();
        return JSON.parse(JSON.stringify(mem));
      },

      add: async function (collection, row) {
        ensure();
        var saved = Object.assign({}, row);
        if (!saved.id) saved.id = uid(collection.slice(0, 2));
        if (!saved.created_at) saved.created_at = new Date().toISOString();
        col(collection).push(saved);
        persist();
        return Object.assign({}, saved);
      },

      update: async function (collection, id, patch) {
        ensure();
        var arr = col(collection);
        for (var i = 0; i < arr.length; i++) {
          if (arr[i].id === id) {
            arr[i] = Object.assign({}, arr[i], patch);
            persist();
            return Object.assign({}, arr[i]);
          }
        }
        return null;
      },

      remove: async function (collection, id) {
        ensure();
        mem[collection] = col(collection).filter(function (r) { return r.id !== id; });
        persist();
        return true;
      },

      saveProfile: async function (patch) {
        ensure();
        var next = Object.assign({}, mem.profile, patch);
        next.id = mem.profile.id;
        mem.profile = next;
        persist();
        return Object.assign({}, mem.profile);
      },

      // 공동체(교회) 이름·소그룹 이름·공식 링크 저장. 내 공동체가 없으면 새로 만들고 초대코드를 발급합니다.
      saveCommunity: async function (name, groupLabel, youtubeUrl, websiteUrl) {
        ensure();
        var nm = String(name || '').trim();
        if (!nm) throw new Error('공동체 이름을 적어 주세요.');
        var label = String(groupLabel || '').trim() || '목장';
        var yt = String(youtubeUrl || '').trim();
        var web = String(websiteUrl || '').trim();
        var cid = mem.profile.community_id;
        var found = cid ? (mem.communities || []).filter(function (c) { return c.id === cid; })[0] : null;
        if (found) {
          found.name = nm;
          found.group_label = label;
          found.church_youtube_url = yt;
          found.church_website_url = web;
          persist();
          return JSON.parse(JSON.stringify(found));
        }
        var charsC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        var ccode = '';
        var cguard = 0;
        do {
          ccode = 'CM-';
          for (var k = 0; k < 4; k++) ccode += charsC.charAt(Math.floor(Math.random() * charsC.length));
          cguard++;
        } while ((mem.communities || []).some(function (c) { return c.invite_code === ccode; }) && cguard < 60);
        var crow = { id: uid('cm'), name: nm, group_label: label, invite_code: ccode, church_youtube_url: yt, church_website_url: web, is_sample: false, created_at: new Date().toISOString() };
        mem.communities.push(crow);
        mem.profile.community_id = crow.id;
        mem.profile.mokjang_id = null;
        persist();
        return JSON.parse(JSON.stringify(crow));
      },

      // 공동체 초대코드로 참여 (데모: 이 기기에 있는 공동체 중에서 찾음)
      joinCommunityByCode: async function (code) {
        ensure();
        var c = String(code || '').trim().toUpperCase();
        var foundC = (mem.communities || []).filter(function (x) { return String(x.invite_code || '').toUpperCase() === c; })[0];
        if (!foundC) {
          var e0 = new Error('NOT_FOUND');
          e0.code = 'NOT_FOUND';
          throw e0;
        }
        mem.profile.community_id = foundC.id;
        mem.profile.mokjang_id = null;
        persist();
        return JSON.parse(JSON.stringify(foundC));
      },

      // 초대코드로 목장 참여 (데모: 이 기기에 있는 목장 중에서 초대코드를 찾습니다)
      joinByCode: async function (code) {
        ensure();
        var c = String(code || '').trim().toUpperCase();
        var found = (mem.mokjangs || []).filter(function (m) { return String(m.invite_code || '').toUpperCase() === c; })[0];
        if (!found) {
          var err = new Error('NOT_FOUND');
          err.code = 'NOT_FOUND';
          throw err;
        }
        // 이미 다른 공동체에 속해 있으면 그 공동체의 목장에는 들어갈 수 없어요
        if (found.community_id && mem.profile.community_id && found.community_id !== mem.profile.community_id) {
          var err2 = new Error('OTHER_COMMUNITY');
          err2.code = 'OTHER_COMMUNITY';
          throw err2;
        }
        // 아직 공동체가 없으면 이 목장이 속한 공동체로 함께 들어갑니다
        if (found.community_id && !mem.profile.community_id) mem.profile.community_id = found.community_id;
        var myid = mem.profile.id;
        var already = (mem.mokjang_members || []).some(function (x) { return x.mokjang_id === found.id && x.user_id === myid; });
        if (!already) {
          mem.mokjang_members.push({
            id: uid('mm'), mokjang_id: found.id, user_id: myid,
            display_name: (mem.profile.display_name || '').trim() || '성도', role: 'member', is_sample: false,
            created_at: new Date().toISOString()
          });
        }
        mem.profile.mokjang_id = found.id;
        persist();
        return JSON.parse(JSON.stringify(found));
      },

      // 새 목장 만들기 + 초대코드 발급 (만든 사람이 목자) — 공동체가 없으면 기본 공동체를 먼저 만듭니다
      createMokjang: async function (name, description) {
        ensure();
        if (!mem.profile.community_id) {
          var cc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
          var ccode2 = 'CM-';
          for (var k2 = 0; k2 < 4; k2++) ccode2 += cc.charAt(Math.floor(Math.random() * cc.length));
          var cdef = { id: uid('cm'), name: '우리 공동체', group_label: '목장', invite_code: ccode2, is_sample: false, created_at: new Date().toISOString() };
          mem.communities.push(cdef);
          mem.profile.community_id = cdef.id;
        }
        var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        var code = '';
        var guard = 0;
        do {
          code = 'MJ-';
          for (var i = 0; i < 4; i++) code += chars.charAt(Math.floor(Math.random() * chars.length));
          guard++;
        } while ((mem.mokjangs || []).some(function (m) { return m.invite_code === code; }) && guard < 60);
        var myid2 = mem.profile.id;
        var row = {
          id: uid('mj'), community_id: mem.profile.community_id, name: name, description: description || '', invite_code: code,
          owner_id: myid2, is_demo: false, is_sample: false, created_at: new Date().toISOString()
        };
        mem.mokjangs.push(row);
        mem.mokjang_members.push({
          id: uid('mm'), mokjang_id: row.id, user_id: myid2,
          display_name: (mem.profile.display_name || '').trim() || '성도', role: 'leader', is_sample: false,
          created_at: new Date().toISOString()
        });
        mem.profile.mokjang_id = row.id;
        persist();
        return JSON.parse(JSON.stringify(row));
      },

      reset: async function () {
        try {
          localStorage.removeItem(LS_KEY);
          localStorage.removeItem(LS_PREFS_KEY);
          localStorage.removeItem(LS_TIMER_KEY);
        } catch (e) { /* ignore */ }
      }
    };
  }

  /* ---------------------------------------------------------------------------
     Phase 2용 Supabase 어댑터 (무료 요금제)
     - Supabase JS 라이브러리 없이 REST(PostgREST) + 익명 로그인만으로 동작합니다.
     - 보안(비공개 기도·목장 비밀방)은 전적으로 schema.sql 의 RLS 정책이 담당합니다.
     - ⚠ 이 어댑터는 Supabase 프로젝트를 연결하기 전까지 실제 실행 검증을 하지 못한
       'Phase 2 준비 코드'입니다. 연결 후 schema.sql 과 함께 꼭 점검하세요.
     --------------------------------------------------------------------------- */
  function createSupabaseAdapter(cfg) {
    var base = String(cfg.supabaseUrl || '').replace(/\/+$/, '');
    var SESSION_KEY = 'mokjang_sb_session_v1';
    var session = null;

    function authHeaders(extra) {
      var h = { 'apikey': cfg.supabaseAnonKey, 'Content-Type': 'application/json' };
      h['Authorization'] = 'Bearer ' + ((session && session.access_token) ? session.access_token : cfg.supabaseAnonKey);
      if (extra) Object.assign(h, extra);
      return h;
    }

    async function ensureSession() {
      if (session && session.access_token) return session;
      try {
        var raw = localStorage.getItem(SESSION_KEY);
        if (raw) session = JSON.parse(raw);
      } catch (e) { session = null; }
      if (session && session.access_token) return session;
      // 익명 로그인: Supabase 대시보드 → Authentication → Sign In / Providers → Anonymous sign-ins ON
      var res = await fetch(base + '/auth/v1/signup', {
        method: 'POST',
        headers: { 'apikey': cfg.supabaseAnonKey, 'Content-Type': 'application/json' },
        body: '{}'
      });
      if (!res.ok) throw new Error('Supabase 익명 로그인에 실패했어요 (' + res.status + ')');
      session = await res.json();
      try { localStorage.setItem(SESSION_KEY, JSON.stringify(session)); } catch (e) { /* ignore */ }
      return session;
    }

    async function rest(method, path, body, prefer) {
      await ensureSession();
      var res = await fetch(base + '/rest/v1/' + path, {
        method: method,
        headers: authHeaders(prefer ? { 'Prefer': prefer } : null),
        body: body ? JSON.stringify(body) : undefined
      });
      var text = await res.text();
      var data = null;
      try { data = text ? JSON.parse(text) : null; } catch (e) { data = null; }
      if (!res.ok) {
        var msg = (data && (data.message || data.error_description || data.msg)) || text || ('HTTP ' + res.status);
        throw new Error('Supabase 오류(' + res.status + '): ' + msg);
      }
      return data;
    }

    return {
      name: 'supabase',
      driverLabel: 'Supabase 실시간 공유',

      loadAll: async function () {
        var s = await ensureSession();
        var myId = s.user.id;
        var prof = await rest('GET', 'profiles?id=eq.' + myId + '&select=*');
        if (!prof || !prof.length) {
          await rest('POST', 'profiles', [{ id: myId, display_name: '' }]);
          prof = [{ id: myId, display_name: '', community_id: null, role: 'member', mokjang_id: null, created_at: new Date().toISOString() }];
        }
        var state = { version: DB_VERSION, profile: prof[0] };
        for (var i = 0; i < COLLECTIONS.length; i++) {
          var t = COLLECTIONS[i];
          state[t] = await rest('GET', t + '?select=*&order=created_at.desc&limit=500');
        }
        return normalizeState(state);
      },

      add: async function (collection, row) {
        // 로컬(localStorage)에서 만든 문자열 id(예: 'pr-…')는 uuid 컬럼에 넣을 수 없으므로,
        // Supabase 모드에서는 uuid 가 아닌 id 를 빼고 서버(gen_random_uuid)가 만들게 합니다.
        var payload = Object.assign({}, row);
        if (payload.id && !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(payload.id))) {
          delete payload.id;
        }
        var data = await rest('POST', collection, [payload], 'return=representation');
        return (data && data[0]) || row;
      },

      update: async function (collection, id, patch) {
        var data = await rest('PATCH', collection + '?id=eq.' + encodeURIComponent(id), patch, 'return=representation');
        return (data && data[0]) || null;
      },

      remove: async function (collection, id) {
        await rest('DELETE', collection + '?id=eq.' + encodeURIComponent(id));
        return true;
      },

      saveProfile: async function (patch) {
        var s = await ensureSession();
        var data = await rest('PATCH', 'profiles?id=eq.' + s.user.id, patch, 'return=representation');
        return (data && data[0]) || patch;
      },

      // Phase 2: 초대코드 참여·목장 생성은 SECURITY DEFINER RPC 로만 가능합니다(schema.sql 참고).
      joinByCode: async function (code) {
        var data = await rest('POST', 'rpc/join_mokjang_by_code', { p_code: String(code || '').trim().toUpperCase() });
        return Array.isArray(data) ? data[0] : data;
      },

      createMokjang: async function (name, description) {
        var data = await rest('POST', 'rpc/create_mokjang', { p_name: String(name || '').trim(), p_description: String(description || '') });
        return Array.isArray(data) ? data[0] : data;
      },

      // 공동체(교회) 만들기 또는 내 공동체 이름·소그룹 이름·공식 링크 저장
      saveCommunity: async function (name, groupLabel, youtubeUrl, websiteUrl) {
        var data = await rest('POST', 'rpc/save_community', {
          p_name: String(name || '').trim(),
          p_group_label: String(groupLabel || '목장'),
          p_youtube_url: String(youtubeUrl || ''),
          p_website_url: String(websiteUrl || '')
        });
        return Array.isArray(data) ? data[0] : data;
      },

      joinCommunityByCode: async function (code) {
        var data = await rest('POST', 'rpc/join_community_by_code', { p_code: String(code || '').trim().toUpperCase() });
        return Array.isArray(data) ? data[0] : data;
      },

      reset: async function () { /* 서버 데이터는 기기에서 지우지 않습니다 */ }
    };
  }

  // v0.3.1: supabase-config.js 에 실제 주소·anon key 를 채우면 그 값으로 바로 연결 모드가 됩니다.
  //         비워 두면(지금) null → 아래 APP_CONFIG.storage 설정을 따르고, 그것도 비면 체험(로컬) 모드예요.
  function fileSupabaseConfig() {
    var raw = (typeof window !== 'undefined' && window.MOKJANG_SUPABASE_CONFIG) ? window.MOKJANG_SUPABASE_CONFIG : null;
    if (!raw) return null;
    var url = String(raw.SUPABASE_URL || '').trim().replace(/\/+$/, '');
    var key = String(raw.SUPABASE_ANON_KEY || '').trim();
    if (/^https?:\/\/[^\s]+$/i.test(url) && key.length >= 20) {
      return { supabaseUrl: url, supabaseAnonKey: key };
    }
    return null;
  }

  function chooseStorage() {
    var c = APP_CONFIG.storage || {};
    var f = fileSupabaseConfig();
    if (f) return createSupabaseAdapter(f);
    if (c.driver === 'supabase' && c.supabaseUrl && c.supabaseAnonKey) {
      return createSupabaseAdapter(c);
    }
    return createLocalAdapter();
  }

  var Storage = chooseStorage();
  // v0.3.1: 연결 모드(Supabase)로 켜졌는데 서버에 닿지 않을 때(오프라인 · 아직 준비 덜 됨)
  //         → 오류 화면 대신 이 기기에만 저장하는 체험 모드로 조용히 이어서 엽니다.
  var serverUnreachable = false;

  /* ---------- 기기 환경설정 (저장소 어댑터와 무관한 이 기기 설정) ---------- */

  var Prefs = {
    data: {
      prayer_goal_min: 10, install_dismissed: false, welcome_done: false,
      // Phase 2 (이 기기에만 저장되는 환경설정)
      large_text: false,                                 // 어르신 큰 글씨 모드
      together_on: false,                               // 지금 함께 기도 중 참여
      together_time: '밤 9시 5분 기도',                    // 우리 모임 약속 시간
      daily_words: {},                                   // 오늘의 한마디 — 날짜별(YYYY-MM-DD)로 사용자가 직접 적은 한 줄 (v0.2.2)
      pastor_mode: false,                                // v0.2.9: 📚 목사님 전용 도구함 (목회자 모드 · 기본 꺼짐)
      // v0.3.0: 역할별 도구함 (모두 기본 꺼짐 · ⚙ 설정에서 켜고 끄기) + 우리 교회 SNS 바로가기
      choir_mode: false,                                 // 🎶 성가대 · 찬양단 모드
      school_mode: false,                                // 🏫 교회학교 교사 모드
      service_mode: false,                               // 🤝 봉사부 모드
      church_sns: { youtube: '', kakao: '', band: '', facebook: '' }  // 우리 교회 SNS 주소 (비워 두면 숨김)
    },
    load: function () {
      try {
        var raw = localStorage.getItem(LS_PREFS_KEY);
        if (raw) {
          var o = JSON.parse(raw);
          if (o && typeof o === 'object') Object.assign(this.data, o);
        }
      } catch (e) { /* ignore */ }
      return this.data;
    },
    save: function () {
      try { localStorage.setItem(LS_PREFS_KEY, JSON.stringify(this.data)); } catch (e) { /* ignore */ }
    }
  };

  // 큰 글씨 모드를 화면(body)에 적용합니다. CSS 의 body.large-text 규칙이 글씨·버튼·여백을 키워요.
  function applyPrefs() {
    try {
      if (document.body) document.body.classList.toggle('large-text', !!Prefs.data.large_text);
    } catch (e) { /* ignore */ }
  }

  /* ---------- 상태 정리(모든 어댑터가 같은 모양을 돌려주도록) ---------- */

  function normalizeState(s) {
    s = s || {};
    s.version = DB_VERSION;
    for (var i = 0; i < COLLECTIONS.length; i++) {
      if (!Array.isArray(s[COLLECTIONS[i]])) s[COLLECTIONS[i]] = [];
    }
    if (!s.profile || typeof s.profile !== 'object') {
      s.profile = { id: uid('me'), display_name: '', community_id: null, role: 'member', mokjang_id: null, created_at: new Date().toISOString() };
    }
    if (typeof s.profile.community_id === 'undefined') s.profile.community_id = null;
    if (typeof s.profile.display_name !== 'string') s.profile.display_name = '';
    if (typeof s.profile.mokjang_id === 'undefined') s.profile.mokjang_id = null;
    // 공동체 행 기본값
    for (var j = 0; j < s.communities.length; j++) {
      var cm = s.communities[j];
      if (typeof cm.group_label !== 'string' || !cm.group_label) cm.group_label = APP_CONFIG.defaultGroupLabel;
      if (typeof cm.church_youtube_url !== 'string') cm.church_youtube_url = '';
      if (typeof cm.church_website_url !== 'string') cm.church_website_url = '';
    }
    // v0.2.4: 예배 항목 · 교회 일정 · 개인 할 일 · 개인 메모 기본값
    for (var w = 0; w < s.worship_items.length; w++) {
      var wi = s.worship_items[w];
      if (!Array.isArray(wi.days)) wi.days = [];
      wi.days = wi.days.map(Number).filter(function (x) { return !isNaN(x) && x >= 0 && x <= 6; });
      if (typeof wi.preset_key !== 'string') wi.preset_key = '';
      if (typeof wi.name !== 'string') wi.name = '';
      if (typeof wi.time !== 'string') wi.time = '';
      wi.is_preset = !!wi.is_preset;
      wi.is_custom = !!wi.is_custom;
      wi.is_enabled = (wi.is_enabled !== false);
    }
    for (var e = 0; e < s.church_events.length; e++) {
      var ce = s.church_events[e];
      if (typeof ce.event_time !== 'string') ce.event_time = '';
      if (typeof ce.memo !== 'string') ce.memo = '';
      if (ce.scope !== 'mokjang') ce.scope = 'church';
      if (ce.mokjang_id === undefined) ce.mokjang_id = null;
    }
    for (var td = 0; td < s.personal_todos.length; td++) {
      var ptd = s.personal_todos[td];
      if (typeof ptd.todo_time !== 'string') ptd.todo_time = '';
      if (typeof ptd.memo !== 'string') ptd.memo = '';
      ptd.is_done = !!ptd.is_done;
      // v0.2.7: 🔔 할 일 알림 기본값
      ptd.notify = !!ptd.notify;
      ptd.notify_before = (Number(ptd.notify_before) === 10 || Number(ptd.notify_before) === 30) ? Number(ptd.notify_before) : 0;
      if (typeof ptd.notified_key !== 'string') ptd.notified_key = '';
    }
    for (var nt = 0; nt < s.personal_notes.length; nt++) {
      var pnt = s.personal_notes[nt];
      if (typeof pnt.title !== 'string') pnt.title = '';
      if (typeof pnt.body !== 'string') pnt.body = '';
    }
    // v0.2.5: 나눔 · 커뮤니티 글 · 댓글 · 공감 · 신고 기본값
    for (var cpi = 0; cpi < s.community_posts.length; cpi++) {
      var cpo = s.community_posts[cpi];
      if (typeof cpo.title !== 'string') cpo.title = '';
      if (typeof cpo.body !== 'string') cpo.body = '';
      if (typeof cpo.author_name !== 'string') cpo.author_name = '';
      if (cpo.visibility !== 'public' && cpo.visibility !== 'mokjang' && cpo.visibility !== 'private') cpo.visibility = 'public';
      if (typeof cpo.category !== 'string' || !cpo.category) cpo.category = '자유';
      if (cpo.mokjang_id === undefined) cpo.mokjang_id = null;
      cpo.is_sample = !!cpo.is_sample;
    }
    for (var cci = 0; cci < s.community_comments.length; cci++) {
      var cco = s.community_comments[cci];
      if (typeof cco.body !== 'string') cco.body = '';
      if (typeof cco.author_name !== 'string') cco.author_name = '';
      if (typeof cco.post_id !== 'string') cco.post_id = '';
      cco.is_sample = !!cco.is_sample;
    }
    for (var cli = 0; cli < s.community_likes.length; cli++) {
      var clo = s.community_likes[cli];
      if (typeof clo.post_id !== 'string') clo.post_id = '';
      clo.is_sample = !!clo.is_sample;
    }
    for (var cri = 0; cri < s.community_reports.length; cri++) {
      var cro = s.community_reports[cri];
      if (typeof cro.post_id !== 'string') cro.post_id = '';
      if (typeof cro.reason !== 'string') cro.reason = '';
      cro.is_sample = !!cro.is_sample;
    }
    // v0.2.8: 🗓️ 내 일정표 · 내 일정 기본값
    for (var pci = 0; pci < s.personal_calendars.length; pci++) {
      var pcd = s.personal_calendars[pci];
      if (typeof pcd.name !== 'string') pcd.name = '';
      pcd.color = pcalColor(pcd.color).key;
      pcd.is_sample = !!pcd.is_sample;
    }
    for (var pei = 0; pei < s.personal_events.length; pei++) {
      var pev = s.personal_events[pei];
      if (typeof pev.calendar_id !== 'string') pev.calendar_id = '';
      if (typeof pev.event_time !== 'string') pev.event_time = '';
      if (typeof pev.memo !== 'string') pev.memo = '';
      if (typeof pev.title !== 'string') pev.title = '';
      pev.is_sample = !!pev.is_sample;
    }
    // v0.2.9: 📚 목사님 전용 도구함 (목회자 모드 · 모두 🔒 나만 보기)
    s.pastor_mode = !!(Prefs.data && Prefs.data.pastor_mode);
    for (var psi = 0; psi < s.pastor_sermons.length; psi++) {
      var psm = s.pastor_sermons[psi];
      if (typeof psm.title !== 'string') psm.title = '';
      if (typeof psm.sermon_date !== 'string') psm.sermon_date = '';
      if (typeof psm.worship_type !== 'string' || !psm.worship_type) psm.worship_type = SERMON_WORSHIPS[0];
      if (typeof psm.status !== 'string' || !psm.status) psm.status = 'planned';
      if (typeof psm.series !== 'string') psm.series = '';
      if (typeof psm.book !== 'string') psm.book = '';
      psm.chapter = Number(psm.chapter) || 0;
      psm.verse = Number(psm.verse) || 0;
      if (typeof psm.book_end !== 'string') psm.book_end = '';
      psm.chapter_end = Number(psm.chapter_end) || 0;
      psm.verse_end = Number(psm.verse_end) || 0;
      if (typeof psm.scripture !== 'string') psm.scripture = '';
      if (typeof psm.message !== 'string') psm.message = '';
      if (typeof psm.outline !== 'string') psm.outline = '';
      if (typeof psm.illustration !== 'string') psm.illustration = '';
      if (typeof psm.manuscript !== 'string') psm.manuscript = '';
      psm.is_sample = !!psm.is_sample;
    }
    for (var pvi = 0; pvi < s.pastor_visitations.length; pvi++) {
      var pvs = s.pastor_visitations[pvi];
      if (typeof pvs.visit_date !== 'string') pvs.visit_date = '';
      if (typeof pvs.person !== 'string') pvs.person = '';
      if (typeof pvs.visit_type !== 'string' || !pvs.visit_type) pvs.visit_type = VISIT_TYPES[0];
      if (typeof pvs.notes !== 'string') pvs.notes = '';
      if (typeof pvs.follow_date !== 'string') pvs.follow_date = '';
      pvs.follow_done = !!pvs.follow_done;
      pvs.is_sample = !!pvs.is_sample;
    }
    for (var pii = 0; pii < s.pastor_illustrations.length; pii++) {
      var pil = s.pastor_illustrations[pii];
      if (typeof pil.title !== 'string') pil.title = '';
      pil.tags = parseTags(pil.tags);
      if (typeof pil.source !== 'string') pil.source = '';
      if (typeof pil.content !== 'string') pil.content = '';
      pil.is_sample = !!pil.is_sample;
    }
    // v0.3.0: 역할별 도구함 · 예배 순서표 · 모임·선교회 기본값
    for (var chi = 0; chi < s.choir_songs.length; chi++) {
      var chs = s.choir_songs[chi];
      if (typeof chs.worship_date !== 'string') chs.worship_date = '';
      if (typeof chs.service_type !== 'string' || !chs.service_type) chs.service_type = '주일 1부';
      if (typeof chs.season !== 'string' || !chs.season) chs.season = '일반';
      if (typeof chs.title !== 'string') chs.title = '';
      if (typeof chs.conductor_note !== 'string') chs.conductor_note = '';
      if (typeof chs.rehearsal_note !== 'string') chs.rehearsal_note = '';
      for (var chp = 0; chp < 5; chp++) {
        var chKey = ['link_soprano', 'link_alto', 'link_tenor', 'link_bass', 'link_choir'][chp];
        if (typeof chs[chKey] !== 'string') chs[chKey] = '';
      }
      chs.is_sample = !!chs.is_sample;
    }
    for (var sdi0 = 0; sdi0 < s.school_departments.length; sdi0++) {
      var sdp = s.school_departments[sdi0];
      if (typeof sdp.name !== 'string') sdp.name = '';
      if (typeof sdp.age_label !== 'string') sdp.age_label = '';
    }
    for (var sci0 = 0; sci0 < s.school_classes.length; sci0++) {
      var scl = s.school_classes[sci0];
      if (typeof scl.name !== 'string') scl.name = '';
      if (typeof scl.department_id !== 'string') scl.department_id = '';
    }
    for (var ssi0 = 0; ssi0 < s.school_students.length; ssi0++) {
      var sst = s.school_students[ssi0];
      if (typeof sst.name !== 'string') sst.name = '';
      if (typeof sst.department_id !== 'string') sst.department_id = '';
      if (typeof sst.class_id !== 'string') sst.class_id = '';
    }
    for (var sai0 = 0; sai0 < s.school_attendance.length; sai0++) {
      var sat = s.school_attendance[sai0];
      if (typeof sat.student_id !== 'string') sat.student_id = '';
      if (typeof sat.department_id !== 'string') sat.department_id = '';
      if (typeof sat.class_id !== 'string') sat.class_id = '';
      if (typeof sat.attend_date !== 'string') sat.attend_date = '';
      if (sat.status !== 'attend' && sat.status !== 'absent' && sat.status !== 'new') sat.status = 'attend';
    }
    for (var sni0 = 0; sni0 < s.school_notices.length; sni0++) {
      var snt = s.school_notices[sni0];
      if (snt.kind !== 'prayer') snt.kind = 'notice';
      if (typeof snt.title !== 'string') snt.title = '';
      if (typeof snt.body !== 'string') snt.body = '';
      if (typeof snt.event_date !== 'string') snt.event_date = '';
      if (typeof snt.department_id !== 'string') snt.department_id = '';
    }
    for (var spr0 = 0; spr0 < s.school_prep.length; spr0++) {
      var spr = s.school_prep[spr0];
      if (typeof spr.label !== 'string') spr.label = '';
      if (typeof spr.department_id !== 'string') spr.department_id = '';
      spr.is_done = !!spr.is_done;
    }
    for (var svdi = 0; svdi < s.service_departments.length; svdi++) {
      var svd = s.service_departments[svdi];
      if (typeof svd.name !== 'string') svd.name = '';
    }
    for (var sri = 0; sri < s.service_rotations.length; sri++) {
      var srt = s.service_rotations[sri];
      if (typeof srt.department_id !== 'string') srt.department_id = '';
      if (typeof srt.duty_date !== 'string') srt.duty_date = '';
      if (typeof srt.group_name !== 'string') srt.group_name = '';
      if (typeof srt.memo !== 'string') srt.memo = '';
    }
    for (var svci = 0; svci < s.service_checklists.length; svci++) {
      var svc = s.service_checklists[svci];
      if (typeof svc.department_id !== 'string') svc.department_id = '';
      if (typeof svc.label !== 'string') svc.label = '';
      svc.is_done = !!svc.is_done;
    }
    for (var woi = 0; woi < s.worship_orders.length; woi++) {
      var wro = s.worship_orders[woi];
      if (typeof wro.service_date !== 'string') wro.service_date = '';
      if (typeof wro.service_name !== 'string' || !wro.service_name) wro.service_name = '주일 오전 예배';
      if (typeof wro.presider !== 'string') wro.presider = '';
      if (typeof wro.prayer !== 'string') wro.prayer = '';
      if (typeof wro.preacher !== 'string') wro.preacher = '';
      if (typeof wro.book !== 'string') wro.book = '';
      wro.chapter = Number(wro.chapter) || 0;
      wro.verse = Number(wro.verse) || 0;
      if (typeof wro.book_end !== 'string') wro.book_end = '';
      wro.chapter_end = Number(wro.chapter_end) || 0;
      wro.verse_end = Number(wro.verse_end) || 0;
      if (typeof wro.scripture !== 'string') wro.scripture = '';
      if (typeof wro.choir !== 'string') wro.choir = '';
      if (typeof wro.pianist !== 'string') wro.pianist = '';
      if (typeof wro.media !== 'string') wro.media = '';
      if (typeof wro.notes !== 'string') wro.notes = '';
      wro.is_sample = !!wro.is_sample;
    }
    for (var fgi = 0; fgi < s.fellowship_groups.length; fgi++) {
      var fgr = s.fellowship_groups[fgi];
      if (typeof fgr.name !== 'string') fgr.name = '';
      if (typeof fgr.group_type !== 'string' || !fgr.group_type) fgr.group_type = '모임';
      if (typeof fgr.meeting_date !== 'string') fgr.meeting_date = '';
      if (typeof fgr.meeting_note !== 'string') fgr.meeting_note = '';
      if (typeof fgr.memo !== 'string') fgr.memo = '';
    }
    return s;
  }

  /* ===========================================================================
     4. 시드 데이터 — 처음 열었을 때 화면이 살아 있어 보이도록 넣는 '예시' 글
        (모두 is_sample: true 로 표시되고, 화면에 '예시' 배지가 붙습니다)
     =========================================================================== */

  function buildSeedPromises(userId) {
    var yr = new Date().getFullYear();
    var now = Date.now();
    return [
      {
        id: 'pm-sample-1', user_id: userId, community_id: APP_CONFIG.demoCommunityId,
        category: 'serve', label: '새벽기도 음향 섬김 (월~금)', period_type: 'year',
        start_date: yr + '-01-01', end_date: yr + '-12-31', weekdays: [1, 2, 3, 4, 5],
        is_active: true, is_paused: false, is_sample: true, created_at: new Date(now - 3600000).toISOString()
      },
      {
        id: 'pm-sample-2', user_id: userId, community_id: APP_CONFIG.demoCommunityId,
        category: 'word', label: '매일 성경 1장 읽기', period_type: 'year',
        start_date: yr + '-01-01', end_date: yr + '-12-31', weekdays: [],
        is_active: true, is_paused: false, is_sample: true, created_at: new Date(now - 7200000).toISOString()
      }
    ];
  }

  // Phase 1 때 이 기기에 저장해 둔 데이터에 2차 예시 약속을 한 번만 채워 넣습니다.
  function seedPhase2Items(s) {
    if (!s.promise_items || !s.promise_items.length) s.promise_items = buildSeedPromises(s.profile.id);
  }

  // v0.2.4: 달력이 처음부터 텅 비어 보이지 않도록, 조용한 ‘예시’ 일정 두 개를 넣어 둡니다.
  // (계좌·개인 이름 없음 · ‘예시’ 배지가 붙고 언제든 고치거나 지울 수 있어요)
  function buildSeedChurchEvents(userId) {
    var t = today();
    function sameMonthDay(delta) {
      var d = dateAdd(t, delta);
      if (monthKey(d) !== monthKey(t)) d = dateAdd(t, -delta);
      if (monthKey(d) !== monthKey(t)) d = t;
      return d;
    }
    var now = Date.now();
    return [
      {
        id: 'ce-sample-1', user_id: userId, community_id: APP_CONFIG.demoCommunityId, mokjang_id: null,
        scope: 'church', event_date: sameMonthDay(3), event_time: '05:30',
        title: '신년 특별 새벽기도회',
        memo: '새해를 주님 앞에 올려드리는 특별 새벽기도회예요. (예시 일정 — 고치거나 지우셔도 돼요)',
        is_sample: true, created_at: new Date(now - 7200000).toISOString(), updated_at: new Date(now - 7200000).toISOString()
      },
      {
        id: 'ce-sample-2', user_id: userId, community_id: APP_CONFIG.demoCommunityId, mokjang_id: APP_CONFIG.demoMokjangId,
        scope: 'mokjang', event_date: sameMonthDay(6), event_time: '19:00',
        title: '금요 목장 모임',
        memo: '이번 주 금요일 저녁에 함께 모여요. (예시 일정 — 고치거나 지우셔도 돼요)',
        is_sample: true, created_at: new Date(now - 3600000).toISOString(), updated_at: new Date(now - 3600000).toISOString()
      }
    ];
  }

  // v0.2.3 때까지 이 기기에 저장해 둔 데이터에 v0.2.4 컬렉션을 한 번만 채워 넣습니다.
  function seedV24Items(s) {
    if (!Array.isArray(s.worship_items)) s.worship_items = [];
    if (!Array.isArray(s.worship_logs)) s.worship_logs = [];
    if (!Array.isArray(s.church_events) || !s.church_events.length) s.church_events = buildSeedChurchEvents(s.profile.id);
    if (!Array.isArray(s.personal_todos)) s.personal_todos = [];
    if (!Array.isArray(s.personal_notes)) s.personal_notes = [];
  }

  // v0.2.5: 💬 나눔 · 커뮤니티 방이 처음부터 텅 비어 보이지 않도록, 조용한 ‘예시’ 글 두 개를 넣어 둡니다.
  //   · 글 1 : 🌏 전체 공개 — ‘예시’ 댓글 1개
  //   · 글 2 : 🏡 우리 목장 — 목장에 참여하면 함께 보임
  // (계좌·헌금 안내 없음 · 실제 개인 이름 없음 · 모두 is_sample: true 로 ‘예시’ 배지가 붙어요)
  function buildSeedCommunity() {
    var now = Date.now(), H = 3600000;
    var demoId = APP_CONFIG.demoMokjangId;
    return {
      posts: [
        {
          id: 'cp-sample-1', user_id: 'sample-eunhye', author_name: '예시 성도', community_id: APP_CONFIG.demoCommunityId,
          mokjang_id: null, visibility: 'public', category: '은혜 나눔', title: '새해 첫 묵상 나눔',
          body: '새해 첫날, 시편 23편을 천천히 읽었어요. “주님은 나의 목자, 부족함이 없네요.”라는 한 절이 오늘 하루를 참 평안하게 감싸 주었습니다. 올 한 해도 이 말씀을 붙들고 걸어가고 싶어요. (예시 글 — 지우거나 고치셔도 돼요)',
          is_sample: true, created_at: new Date(now - 5 * H).toISOString(), updated_at: new Date(now - 5 * H).toISOString()
        },
        {
          id: 'cp-sample-2', user_id: 'sample-leader', author_name: '예시 식구', community_id: APP_CONFIG.demoCommunityId,
          mokjang_id: demoId, visibility: 'mokjang', category: '일상·안부', title: '이번 주 함께 기도해요',
          body: '이번 주 우리 목장 식구들 모두 평안하시길 바라요. 처음 오신 분이 편안히 머물 수 있도록, 서로의 형편을 위해 조용히 함께 기도해요. (예시 글 — 목장에 참여하면 함께 보여요)',
          is_sample: true, created_at: new Date(now - 3 * H).toISOString(), updated_at: new Date(now - 3 * H).toISOString()
        }
      ],
      comments: [
        {
          id: 'cc-sample-1', post_id: 'cp-sample-1', user_id: 'sample-leader', author_name: '예시 식구',
          body: '따뜻한 나눔 감사해요 🤍 저도 오늘 같은 말씀을 붙들고 시작했어요.',
          is_sample: true, created_at: new Date(now - 4 * H).toISOString()
        }
      ],
      likes: [],
      reports: []
    };
  }

  // v0.2.4 때까지 이 기기에 저장해 둔 데이터에 v0.2.5 커뮤니티 컬렉션을 한 번만 채워 넣습니다.
  function seedV25Items(s) {
    if (!Array.isArray(s.community_posts)) s.community_posts = [];
    if (!Array.isArray(s.community_comments)) s.community_comments = [];
    if (!Array.isArray(s.community_likes)) s.community_likes = [];
    if (!Array.isArray(s.community_reports)) s.community_reports = [];
    if (!s.community_posts.length) {
      var seed = buildSeedCommunity();
      s.community_posts = seed.posts;
      if (!s.community_comments.length) s.community_comments = seed.comments;
    }
  }

  function buildSeedState() {
    var now = Date.now();
    var MIN = 60000, H = 3600000, D = 86400000;
    function iso(ago) { return new Date(now - ago).toISOString(); }
    var t = today();
    var me = uid('me');
    var demoId = APP_CONFIG.demoMokjangId;
    var seedCommunity = buildSeedCommunity();

    return {
      version: DB_VERSION,
      profile: {
        id: me, display_name: '', community_id: null,
        role: 'member', mokjang_id: null, created_at: iso(0)
      },

      // 공동체(교회) — 멀티 교회·공동체 템플릿의 최상위 공간. 예시로 하나만 들어 있습니다.
      communities: [
        {
          id: APP_CONFIG.demoCommunityId, name: '예시 공동체 (데모)', group_label: '목장',
          invite_code: APP_CONFIG.demoInviteCode, church_youtube_url: '', church_website_url: '',
          is_demo: true, is_sample: true, created_at: iso(30 * D)
        }
      ],

      mokjangs: [
        {
          id: demoId, community_id: APP_CONFIG.demoCommunityId, name: '1번방 (데모)',
          description: '처음 오셨다면 초대코드 ' + APP_CONFIG.demoInviteCode + ' 로 참여해 보세요. 함께 모이는 식구끼리 기도 제목과 말씀 나눔을 함께 보는 작은 방이에요.',
          invite_code: APP_CONFIG.demoInviteCode, owner_id: 'sample-leader', is_demo: true, is_sample: true, created_at: iso(30 * D)
        }
      ],

      mokjang_members: [
        { id: 'mm-sample-1', mokjang_id: demoId, user_id: 'sample-leader', display_name: '박정은', role: 'leader', is_sample: true, created_at: iso(30 * D) },
        { id: 'mm-sample-2', mokjang_id: demoId, user_id: 'sample-eunhye', display_name: '김은혜', role: 'member', is_sample: true, created_at: iso(22 * D) },
        { id: 'mm-sample-3', mokjang_id: demoId, user_id: 'sample-pyeongan', display_name: '이평안', role: 'member', is_sample: true, created_at: iso(14 * D) }
      ],

      bible_logs: [],

      transcription_logs: [
        {
          id: 'tr-sample-1', user_id: 'sample-eunhye', author_name: '김은혜', log_date: dateAdd(t, -1),
          verse_ref: '시편 23:1', memo: '주님은 나의 목자, 부족함이 없네요. 오늘 이 한 절을 천천히 세 번 썼어요.',
          photo_name: '', photo_url: '', share_to_mokjang: true, mokjang_id: demoId, is_sample: true, created_at: iso(1 * D + 2 * H)
        },
        {
          id: 'tr-sample-2', user_id: 'sample-pyeongan', author_name: '이평안', log_date: dateAdd(t, -2),
          verse_ref: '빌립보서 4:6', memo: '염려 대신 기도로. 오늘 마음이 참 놓였어요.',
          photo_name: '', photo_url: '', share_to_mokjang: true, mokjang_id: demoId, is_sample: true, created_at: iso(2 * D + 5 * H)
        }
      ],

      prayer_sessions: [],

      prayer_requests: [
        {
          id: 'pr-sample-1', user_id: me, author_name: '', mokjang_id: null, visibility: 'private',
          title: '나의 기도 제목', body: '올해는 매일 말씀을 가까이하게 하소서.\n(이 예시 글은 지우고 나만의 기도 제목을 적어 보세요.)',
          verse_ref: '시편 23:1',
          is_answered: false, answered_at: '', answered_note: '', is_sample: true, created_at: iso(2 * H)
        },
        {
          id: 'pr-sample-2', user_id: 'sample-leader', author_name: '박정은', mokjang_id: demoId, visibility: 'mokjang',
          title: '이번 주 우리 모임', body: '이번 주 함께 모이는 시간에 평안함과 은혜가 있기를, 처음 오시는 분이 편안히 머물 수 있기를 함께 기도해요.',
          verse_ref: '', is_answered: false, answered_at: '', answered_note: '', is_sample: true, created_at: iso(5 * H)
        },
        {
          id: 'pr-sample-3', user_id: 'sample-eunhye', author_name: '김은혜', mokjang_id: demoId, visibility: 'mokjang',
          title: '몸이 편찮으신 이웃', body: '요즘 기력이 약해지신 우리 식구의 회복과 마음의 평안을 함께 기도해요.',
          verse_ref: '시편 41:3', is_answered: false, answered_at: '', answered_note: '', is_sample: true, created_at: iso(1 * D + 3 * H)
        },
        {
          id: 'pr-sample-4', user_id: 'sample-pyeongan', author_name: '이평안', mokjang_id: null, visibility: 'public',
          title: '2027년 말씀의 해', body: '한 해 동안 우리 교회 모든 성도가 말씀 앞에 바른 마음으로 서고, 날마다 한 절씩이라도 마음에 새기도록 함께 기도해요.',
          verse_ref: '', is_answered: false, answered_at: '', answered_note: '', is_sample: true, created_at: iso(8 * H)
        },
        {
          id: 'pr-sample-5', user_id: 'sample-leader', author_name: '박정은', mokjang_id: null, visibility: 'public',
          title: '다음 세대', body: '우리 아이들이 예배를 사랑하고 교회를 집처럼 느끼며 자라도록 함께 기도해요.',
          verse_ref: '', is_answered: false, answered_at: '', answered_note: '', is_sample: true, created_at: iso(2 * D)
        }
      ],

      prayer_amens: [
        { id: 'pa-s1', prayer_id: 'pr-sample-2', user_id: 'sample-eunhye', created_at: iso(4 * H) },
        { id: 'pa-s2', prayer_id: 'pr-sample-2', user_id: 'sample-pyeongan', created_at: iso(3 * H) },
        { id: 'pa-s3', prayer_id: 'pr-sample-2', user_id: 'sample-leader', created_at: iso(2 * H) },
        { id: 'pa-s4', prayer_id: 'pr-sample-3', user_id: 'sample-leader', created_at: iso(1 * D) },
        { id: 'pa-s5', prayer_id: 'pr-sample-3', user_id: 'sample-pyeongan', created_at: iso(20 * H) },
        { id: 'pa-s6', prayer_id: 'pr-sample-4', user_id: 'sample-leader', created_at: iso(7 * H) },
        { id: 'pa-s7', prayer_id: 'pr-sample-4', user_id: 'sample-eunhye', created_at: iso(6 * H) },
        { id: 'pa-s8', prayer_id: 'pr-sample-4', user_id: 'sample-pyeongan', created_at: iso(5 * H) },
        { id: 'pa-s9', prayer_id: 'pr-sample-5', user_id: 'sample-eunhye', created_at: iso(30 * H) },
        { id: 'pa-s10', prayer_id: 'pr-sample-5', user_id: 'sample-pyeongan', created_at: iso(26 * H) }
      ],

      prayer_replies: [
        { id: 'prp-s1', prayer_id: 'pr-sample-2', user_id: 'sample-eunhye', author_name: '김은혜', body: '함께 기도할게요 🙏', is_sample: true, created_at: iso(3 * H) },
        { id: 'prp-s2', prayer_id: 'pr-sample-4', user_id: 'sample-leader', author_name: '박정은', body: '한 해 동안 말씀으로 함께 세워지길 기도합니다.', is_sample: true, created_at: iso(6 * H) }
      ],

      mission_updates: [
        {
          id: 'mu-sample-1', user_id: 'sample-leader', title: '새 학기를 앞둔 아이들을 위해',
          field_name: '태국 치앙마이', missionary_name: '현지 선교팀',
          body: '개학을 앞두고 아이들과 가정에 필요한 것이 채워지도록, 그리고 현지 교회의 다음 세대 모임이 잘 세워지도록 함께 기도해 주세요.',
          update_date: dateAdd(t, -3), official_url: '', is_sample: true, created_at: iso(3 * D)
        },
        {
          id: 'mu-sample-2', user_id: 'sample-leader', title: '마을 식수 지원 사업',
          field_name: '필리핀 세부', missionary_name: '지역 사역팀',
          body: '마을 공동 우물 보수 공사가 안전하게 마무리되고, 이 일을 통해 이웃들의 마음이 열리도록 기도해 주세요.',
          update_date: dateAdd(t, -10), official_url: '', is_sample: true, created_at: iso(10 * D)
        }
      ],

      mission_prayers: [
        { id: 'mp-s1', mission_id: 'mu-sample-1', user_id: 'sample-eunhye', created_at: iso(2 * D) },
        { id: 'mp-s2', mission_id: 'mu-sample-1', user_id: 'sample-pyeongan', created_at: iso(1 * D) },
        { id: 'mp-s3', mission_id: 'mu-sample-2', user_id: 'sample-leader', created_at: iso(8 * D) }
      ],

      // 유튜브 '공식 채널' 영상 링크 4개 (2027-01-01 oEmbed로 제목·채널 확인)
      worship_links: [
        {
          id: 'wl-sample-1', user_id: 'sample-leader', title: '오직 주만이 (힐링보이스 김성결 · Official Audio)',
          category: '힐링보이스', youtube_id: 'JVkSTsOS9ag', youtube_url: 'https://www.youtube.com/watch?v=JVkSTsOS9ag',
          channel_name: 'DanalEntertainment', note: '마음을 채우는 맑은 목소리', is_sample: true, created_at: iso(4 * D)
        },
        {
          id: 'wl-sample-2', user_id: 'sample-leader', title: '주 안에 있는 나에게 (Official Lyrics · 어노인팅 찬송가 1집)',
          category: '찬양', youtube_id: 'g-T7TJNwNGk', youtube_url: 'https://www.youtube.com/watch?v=g-T7TJNwNGk',
          channel_name: 'ANOINTING', note: '함께 부르기 좋은 찬송', is_sample: true, created_at: iso(3 * D)
        },
        {
          id: 'wl-sample-3', user_id: 'sample-eunhye', title: '주 은혜임을 (소진영 인도 · 마커스워십)',
          category: '찬양', youtube_id: '7kuBu5Qa3PA', youtube_url: 'https://www.youtube.com/watch?v=7kuBu5Qa3PA',
          channel_name: 'MARKERS WORSHIP', note: '주의 은혜를 노래하는 찬양', is_sample: true, created_at: iso(2 * D)
        },
        {
          id: 'wl-sample-4', user_id: 'sample-eunhye', title: '주 안에 있는 나에게 (힐링보이스 김성결 무대)',
          category: '힐링보이스', youtube_id: 'V92UaLhUxnw', youtube_url: 'https://www.youtube.com/watch?v=V92UaLhUxnw',
          channel_name: 'CGN', note: '힐링보이스 무대 클립', is_sample: true, created_at: iso(1 * D)
        }
      ],

      study_links: [
        {
          id: 'sl-sample-1', mokjang_id: null, title: '주일 예배 유튜브 생중계', url: '',
          schedule_note: '주일 오전 10시 · 교회 공식 유튜브 채널에서 함께 드려요',
          is_sample: true, created_at: iso(5 * D)
        },
        {
          id: 'sl-sample-2', mokjang_id: demoId, title: '우리 모임 필사 나눔 라이브', url: '',
          schedule_note: '매주 수요일 오후 8시 · 모임 시작 전에 링크를 등록해요',
          is_sample: true, created_at: iso(4 * D)
        }
      ],

      /* ── Phase 2 시드 ── */
      // 주님과의 약속 (예시 2개 — ‘예시’ 배지가 붙고, 언제든 잠시 쉬기·빼기가 돼요)
      promise_items: buildSeedPromises(me),
      stamp_logs: [],
      gratitude_notes: [],
      // 몰래 응원 쪽지함에 미리 들어 있는 예시 쪽지 한 장
      encouragement_notes: [
        {
          id: 'en-sample-1', community_id: APP_CONFIG.demoCommunityId, mokjang_id: demoId,
          from_user_id: 'sample-eunhye', from_name: '김은혜', to_user_id: me, to_name: '',
          body: '오늘 기도 중에 생각나서 기도했어요 🤍', is_sample: true, created_at: iso(6 * H)
        }
      ],
      // ‘저도 그랬어요 · 같이 기도해요’ 공감 (예시 기도 제목에 미리 담긴 공감)
      prayer_empathy: [
        { id: 'pe-s1', prayer_id: 'pr-sample-2', user_id: 'sample-eunhye', kind: 'me_too', is_sample: true, created_at: iso(3 * H) },
        { id: 'pe-s2', prayer_id: 'pr-sample-3', user_id: 'sample-pyeongan', kind: 'me_too', is_sample: true, created_at: iso(20 * H) },
        { id: 'pe-s3', prayer_id: 'pr-sample-4', user_id: 'sample-eunhye', kind: 'me_too', is_sample: true, created_at: iso(6 * H) },
        { id: 'pe-s4', prayer_id: 'pr-sample-5', user_id: 'sample-pyeongan', kind: 'me_too', is_sample: true, created_at: iso(26 * H) }
      ],

      /* ── v0.2.4 시드 ── */
      // 이번 주 나의 예배 생활: 기본 예배 구성은 WORSHIP_PRESETS, 바꾼 설정만 worship_items 에 저장됩니다.
      worship_items: [],
      worship_logs: [],
      // 우리 교회 일정표: 조용한 ‘예시’ 일정 두 개 (지우거나 고쳐도 돼요)
      church_events: buildSeedChurchEvents(me),
      // ✅ 오늘 할 일 · 📝 나만의 메모장 — 철저히 🔒 나만 보기 (예시 없이 비워 둡니다)
      personal_todos: [],
      personal_notes: [],
      // 🗓️ v0.2.8: 내 일정표 — 처음에는 비워 두고, 사용자가 직접 추가합니다 (🔒 나만 보기)
      personal_calendars: [],
      personal_events: [],

      /* ── v0.2.5 시드 ── */
      // 💬 나눔 · 커뮤니티 방 — 조용한 ‘예시’ 글 두 개 (전체 공개 1 + 예시 댓글 1 · 우리 목장 1)
      community_posts: seedCommunity.posts,
      community_comments: seedCommunity.comments,
      community_likes: seedCommunity.likes,
      community_reports: seedCommunity.reports
    };
  }

  /* ===========================================================================
     5. 앱 상태 · 화면 렌더
     =========================================================================== */

  var S = null;                 // 저장소에서 불러온 전체 상태(화면 캐시)
  var deferredPrompt = null;    // PWA 설치 안내(prompt) 이벤트 보관

  var ui = {
    tab: 'today',
    wordSub: 'bible',      // bible | listen | transcribe | live
    prayerScope: 'private', // private | mokjang | public | answered
    mokjangSub: 'prayers',  // prayers | feed | links | members | notes
    missionSub: 'mission',  // mission | worship
    worshipFilter: 'all',
    openReplies: {},
    openCal: {},            // 펼쳐 둔 ‘이번 달 도장판’ (item id → true)
    dailyWordEdit: false,   // 오늘의 한마디 ‘고치기’ 중인지
    sheet: null,
    sheetCtx: {},
    // ── v0.2.4 ──
    todaySub: 'main',       // main | todos | notes | calendar | community  (‘오늘’ 탭 안의 하위 화면)
    todoFilter: 'today',    // today | upcoming | done
    calMonth: '',           // 'YYYY-MM' (비어 있으면 이번 달)
    calSelectedDay: '',     // 'YYYY-MM-DD'
    calKind: 'church',      // v0.2.8: 'church' | 내 일정표 id (여러 개)
    noteQuery: '',          // 메모 검색어
    // ── v0.2.5 ──
    communityScope: 'public', // public | mokjang | mine  (나눔 · 커뮤니티 필터)
    openThreads: {},          // 펼쳐 둔 댓글 창 (post id → true)
    // ── v0.2.6 ──
    communityCat: 'all',      // all | '🎁 무료 나눔'  (나눔방 안의 무료 나눔 빠른 필터)
    // ── v0.2.7 ──
    wsView: 'week',           // week | month | year  (나의 예배 생활 보기)
    wsMonth: '',              // 'YYYY-MM' (비어 있으면 이번 달)
    wsYear: '',               // 'YYYY' (비어 있으면 올해)
    wsSelDay: '',             // ‘이번 달’ 보기에서 고른 날짜 (YYYY-MM-DD)
    // ── v0.2.9: 📚 목사님 전용 도구함 ──
    pastorTab: 'sermons',     // sermons | stats | visit | illus
    pastorStatus: 'all',      // all | planned | meditating | writing | done
    pastorWorship: 'all',     // all | 주일 오전 | …
    pastorQuery: '',          // 설교 검색어
    pastorYear: '',           // 'YYYY' (비어 있으면 올해)
    pastorVisitQuery: '',     // 심방 검색어
    pastorTag: '',            // 예화 태그 거르기 (빈 글자 = 전체)
    pastorIllusQuery: '',     // 예화 검색어
    // ── v0.3.0: 역할별 도구함 · 예배 순서표 ──
    choirTab: 'week',         // week | archive (성가대·찬양단)
    choirYear: '',            // 'YYYY' (연간 선곡 기록 · 비어 있으면 올해)
    choirSeason: 'all',       // all | 일반 | 부활절 | … (절기 칩)
    choirQuery: '',           // 찬양 검색어
    schoolTab: 'attend',      // attend | notices (교회학교 교사)
    schoolDept: '',           // 고른 부서 id
    schoolClass: 'all',       // 'all' | 반 id
    schoolDate: '',           // 출석 날짜 'YYYY-MM-DD' (비어 있으면 이번 주 주일)
    serviceTab: 'roster',     // roster | checklist (봉사부)
    serviceDept: ''           // 고른 봉사 부서 id
  };

  function myId() { return S.profile.id; }
  function myName() { return (S.profile.display_name || '').trim() || '성도'; }
  function myMokjangId() { return S.profile.mokjang_id || null; }
  function myMokjang() {
    var id = myMokjangId();
    if (!id) return null;
    var found = S.mokjangs.filter(function (m) { return m.id === id; });
    return found.length ? found[0] : null;
  }

  function chipRow(items, current, action, dataName) {
    return '<div class="subchips" role="tablist">' + items.map(function (it) {
      var act = it.key === current;
      return '<button type="button" role="tab" aria-selected="' + (act ? 'true' : 'false') + '" class="chip' + (act ? ' is-active' : '') + '" data-action="' + action + '" data-' + dataName + '="' + esc(it.key) + '">' + it.label + '</button>';
    }).join('') + '</div>';
  }

  function emptyBox(emoji, title, desc) {
    return '<div class="empty"><span class="empty-emoji" aria-hidden="true">' + emoji + '</span><strong>' + esc(title) + '</strong><span>' + esc(desc) + '</span></div>';
  }

  /* ---------- 오늘 (Home) ---------- */

  function ringSvg(pct, color, value, label) {
    pct = Math.max(0, Math.min(100, pct || 0));
    var r = 34;
    var c = 2 * Math.PI * r;
    var off = c * (1 - pct / 100);
    return '<div class="ring-item">' +
      '<div class="ring-wrap">' +
        '<svg class="ring" viewBox="0 0 88 88" aria-hidden="true">' +
          '<circle class="ring-bg" cx="44" cy="44" r="' + r + '"></circle>' +
          '<circle class="ring-fg" cx="44" cy="44" r="' + r + '" style="stroke:' + color + ';stroke-dasharray:' + c.toFixed(2) + ';stroke-dashoffset:' + off.toFixed(2) + ';transform:rotate(-90deg);transform-origin:44px 44px"></circle>' +
        '</svg>' +
        '<div class="ring-center"><strong>' + esc(value) + '</strong></div>' +
      '</div>' +
      '<span class="ring-label">' + esc(label) + '</span>' +
    '</div>';
  }

  function todayStats() {
    var t = today();
    var bibleCount = sumBibleChapters(S.bible_logs.filter(function (l) { return l.log_date === t && l.completed; }));
    var transCount = S.transcription_logs.filter(function (l) { return l.log_date === t && l.user_id === myId(); }).length;
    var prayerSec = S.prayer_sessions.filter(function (p) { return p.session_date === t; }).reduce(function (a, p) { return a + (Number(p.seconds) || 0); }, 0);
    return { bible: bibleCount, trans: transCount, prayerSec: prayerSec };
  }

  function viewToday() {
    var t = today();
    var now = new Date();
    var p = S.profile;
    var mk = myMokjang();
    var name = (p.display_name || '').trim();
    var hr = now.getHours();
    var greet = hr < 5 ? '고요한 새벽에도 주님이 함께하세요' : hr < 12 ? '좋은 아침이에요' : hr < 18 ? '평안한 오후예요' : '오늘도 수고 많으셨어요';
    var st = todayStats();
    var goalMin = Prefs.data.prayer_goal_min || 10;
    var goalSec = goalMin * 60;

    var biblePct = st.bible > 0 ? 100 : 0;
    var transPct = st.trans > 0 ? 100 : 0;
    var prayerPct = goalSec > 0 ? Math.min(100, st.prayerSec / goalSec * 100) : 0;

    var summary;
    if (!st.bible && !st.trans && !st.prayerSec) {
      summary = '아직 오늘의 기록이 없어요. 작은 한 걸음부터 시작해 보세요.';
    } else {
      summary = '오늘 성경 ' + st.bible + '장 · 필사 ' + st.trans + '편 · 기도 ' + fmtMinutes(st.prayerSec);
    }

    // 이번 주 (월요일 시작) — 성경은 ‘읽은 날짜 수’가 아니라 ‘읽은 장수’를 셉니다 (1~3장 = 3장)
    var wk = ymd(startOfWeek(now));
    var wBible = sumBibleChapters(S.bible_logs.filter(function (l) { return l.completed && l.log_date >= wk && l.log_date <= t; }));
    var wTrans = S.transcription_logs.filter(function (l) { return l.user_id === myId() && l.log_date >= wk && l.log_date <= t; }).length;
    var wPrayer = S.prayer_sessions.filter(function (s) { return s.session_date >= wk && s.session_date <= t; }).reduce(function (a, s) { return a + (Number(s.seconds) || 0); }, 0);

    var cname = communityName();
    var sub = cname || APP_CONFIG.brandSubtitle;
    var hasCommunity = !!community();

    var html = '';

    html += '<section class="hero">' +
      '<p class="hero-greeting">' + esc(greet) + (name ? ', ' + esc(name) + '님' : '') + ' 🙏</p>' +
      '<h1 class="hero-title">오늘도 주님과 함께</h1>' +
      '<p class="hero-date">' + esc(fmtDateLongKo(now)) + (cname ? ' · ' + esc(cname) : '') + '</p>' +
      '<div class="hero-badges">' +
        (hasCommunity
          ? '<span class="badge badge-sky">⛪ ' + esc(sub) + '</span>'
          : '<button type="button" class="badge badge-sky" data-action="open-sheet" data-sheet="community" data-mode="setup">⛪ ' + esc(sub) + ' · 설정하기</button>') +
        '<button type="button" class="badge badge-gold" data-action="tab" data-tab="mokjang">🏡 ' + (mk ? esc(mk.name) : grpEsc() + ' 미가입 · 참여하기') + '</button>' +
        '<button type="button" class="badge badge-sage large-toggle' + (Prefs.data.large_text ? ' is-on' : '') + '" id="btn-large-text" data-action="toggle-large-text" aria-pressed="' + (Prefs.data.large_text ? 'true' : 'false') + '">' + (Prefs.data.large_text ? '🔡 보통 글씨로' : '🔠 큰 글씨 모드') + '</button>' +
        // v0.3.1: 로그인한 계정이 있을 때만 보이는 알약 (닉네임·이메일이 바로 바뀌어요)
        (authState().user
          ? '<button type="button" class="badge badge-gold account-chip" id="hero-account" data-action="open-sheet" data-sheet="login">🔑 ' + esc(authProviderLabel(authState().provider)) + ' · ' + esc(authNickname(authState().user) || authEmail(authState().user) || '내 계정') + '</button>'
          : '') +
      '</div>' +
    '</section>';

    // 우리 교회 공식 링크 카드 — 유튜브(주일 설교) · 홈페이지 (외부 공식 링크만, 영상·음원 보관 없음)
    var cm = community();
    var ytUrl = (cm && cm.church_youtube_url) ? cm.church_youtube_url : '';
    var webUrl = (cm && cm.church_website_url) ? cm.church_website_url : '';
    if (ytUrl || webUrl) {
      html += '<section class="card church-card">' +
        '<div class="church-card-head"><span class="badge badge-sky">📺 이번 주 설교 말씀</span><span class="muted-small">' + esc(sub) + '</span></div>' +
        '<h2 class="church-card-title">' + esc(cname || '우리 교회') + ' 바로가기</h2>' +
        (ytUrl ? '<a class="btn btn-primary btn-block" href="' + esc(ytUrl) + '" target="_blank" rel="noopener noreferrer">📺 우리 교회 유튜브 · 주일 설교 보기 ↗</a>' : '') +
        (webUrl ? '<a class="btn btn-secondary btn-block" href="' + esc(webUrl) + '" target="_blank" rel="noopener noreferrer">🏠 우리 교회 홈페이지 · 안내 페이지 ↗</a>' : '') +
        '<p class="muted-small">교회 공식 유튜브·홈페이지로만 연결돼요. 앱이 영상이나 음원을 직접 보관하지 않습니다.</p>' +
      '</section>';
    } else {
      html += '<section class="card church-card is-empty">' +
        '<div class="church-card-head"><span class="badge badge-sky">📺 이번 주 설교 말씀 · 우리 교회 바로가기</span></div>' +
        '<p class="church-card-empty-text">설정에서 우리 교회 유튜브·홈페이지 링크를 넣어 보세요. 주일 설교 영상으로 바로 달려갈 수 있어요.</p>' +
        '<button type="button" class="btn btn-secondary btn-block" data-action="open-sheet" data-sheet="community" data-mode="setup">🔗 우리 교회 링크 넣기</button>' +
      '</section>';
    }

    // ⛪ v0.2.4: 이번 주 나의 예배 생활 — 우리 교회 예배를 켜고 끄고, 참석한 날은 ⭕로 콕
    html += worshipLifeCard();

    // 📋 v0.3.0: 이번 주 예배 순서표 — 모든 성도님께 보여요 (우리 교회 일정표 바로 위 · 요약 카드)
    html += worshipOrderShortcutCard();

    // 🧰 v0.2.4: 나의 하루 관리 — 오늘 할 일 · 메모장 · 우리 교회 일정표로 한 번에
    html += dayHubCard();

    // 📚 v0.2.9: 목사님 전용 도구함 — ⚙ 설정에서 ‘목회자 모드’를 켰을 때만 보여요 (기본은 깔끔하게 숨김)
    html += pastorToolCard();

    // 🎶 v0.3.0: 성가대·찬양단 도구함 — ⚙ 설정에서 ‘성가대·찬양단 모드’를 켰을 때만 보여요 (기본 꺼짐)
    html += choirToolCard();

    // 🏫 v0.3.0: 교회학교 교사 도구함 — ⚙ 설정에서 ‘교회학교 교사 모드’를 켰을 때만 보여요 (기본 꺼짐)
    html += schoolToolCard();

    // 🤝 v0.3.0: 봉사부 도구함 — ⚙ 설정에서 ‘봉사부 모드’를 켰을 때만 보여요 (기본 꺼짐)
    html += serviceToolCard();

    // 💬 v0.2.5: 나눔 · 커뮤니티 — 은혜와 일상을 나누고 공감하는 따뜻한 방 (전체 공개)
    html += communityCard();

    // 📜 주님과의 약속 — 내가 고른 약속만 내 홈에 카드로 펼쳐집니다 (고른 약속만 담아 두는 방식)
    html += promiseSection();

    html += '<section class="card progress-card">' +
      '<div class="card-head"><h2>오늘의 성장</h2><span>기도 목표 ' + goalMin + '분</span></div>' +
      '<div class="rings">' +
        ringSvg(biblePct, '#5E9FD8', st.bible + '장', '성경 읽기') +
        ringSvg(transPct, '#D9A441', st.trans + '편', '필사') +
        ringSvg(prayerPct, '#7FAE8B', fmtRingTime(st.prayerSec), '기도') +
      '</div>' +
      '<p class="summary-line">' + esc(summary) + '</p>' +
    '</section>';

    html += '<section>' +
      '<h2 class="section-title">바로 시작하기</h2>' +
      '<div class="quick-grid" style="margin-top:10px">' +
        '<button type="button" class="quick-btn qb-sky" data-action="quick" data-quick="bible"><span class="q-ico" aria-hidden="true">📖</span><span>성경 읽기</span></button>' +
        '<button type="button" class="quick-btn qb-gold" data-action="quick" data-quick="transcription"><span class="q-ico" aria-hidden="true">✍️</span><span>필사 쓰기</span></button>' +
        '<button type="button" class="quick-btn qb-rose" data-action="quick" data-quick="prayer"><span class="q-ico" aria-hidden="true">🙏</span><span>기도 시작</span></button>' +
        '<button type="button" class="quick-btn qb-sage" data-action="quick" data-quick="mokjang"><span class="q-ico" aria-hidden="true">🏡</span><span>우리 ' + grpEsc() + '</span></button>' +
      '</div>' +
    '</section>';

    html += '<section class="week-strip">' +
      '<div class="wstat"><strong>' + wBible + '장</strong><span>이번 주 성경</span></div>' +
      '<div class="wstat"><strong>' + wTrans + '편</strong><span>이번 주 필사</span></div>' +
      '<div class="wstat"><strong>' + esc(fmtMinutes(wPrayer)) + '</strong><span>이번 주 기도</span></div>' +
    '</section>';

    // 🌿 오늘 한 줄 감사 (날짜별 한 줄)
    html += gratitudeCard();

    // 📸 월말 나의 믿음 앨범 (1장 카드)
    html += albumTeaserCard();

    // 🕊️ 오늘의 한마디 (앱이 임의로 넣지 않고, 사용자가 직접 적은 한 줄만 · 날짜별)
    html += dailyWordCard();

    // 🔗 v0.3.0: 우리 교회 SNS 바로가기 아이콘 바 — ⚙ 설정에 주소를 넣은 SNS만 보여요 (없으면 안내 한 줄)
    html += snsBarHtml();

    if (!isStandalone() && !Prefs.data.install_dismissed) {
      html += '<section class="card install-card">' +
        '<h3>📲 홈 화면에 추가하면 앱처럼 열려요</h3>' +
        '<p>브라우저 메뉴에서 <b>‘홈 화면에 추가’</b>(아이폰은 공유 → 홈 화면에 추가)를 누르면 바탕화면에 아이콘이 생기고, 인터넷이 없어도 열려요.</p>' +
        '<div class="btn-row">' +
          (deferredPrompt ? '<button type="button" class="btn btn-primary btn-small" data-action="install">홈 화면에 추가</button>' : '') +
          '<button type="button" class="btn btn-ghost btn-small" data-action="dismiss-install">나중에 할게요</button>' +
        '</div>' +
      '</section>';
    }
    return html;
  }

  /* ===========================================================================
     5-b. Phase 2 — 주님과의 약속 · 참 잘했어요 도장판 · 오늘 한 줄 · 나의 믿음 앨범
     =========================================================================== */

  function myPromises() {
    return (S.promise_items || []).filter(function (p) { return p.user_id === myId(); })
      .sort(function (a, b) { return String(a.created_at || '').localeCompare(String(b.created_at || '')); });
  }

  function findPromise(id) {
    var arr = S.promise_items || [];
    for (var i = 0; i < arr.length; i++) { if (arr[i].id === id) return arr[i]; }
    return null;
  }

  function stampsFor(itemId) {
    return (S.stamp_logs || []).filter(function (s) { return s.item_id === itemId && s.user_id === myId(); });
  }

  function stampOn(itemId, date) {
    return stampsFor(itemId).some(function (s) { return s.stamped_on === date; });
  }

  // 그 달(YYYY-MM)에 찍은 도장 수
  function countStampsIn(itemId, prefix) {
    return stampsFor(itemId).filter(function (s) { return monthKey(s.stamped_on) === prefix; }).length;
  }

  function promisePeriodLine(item) {
    var w = periodWord(item.period_type) || '기간';
    return w + ' · ' + fmtDot(item.start_date) + ' ~ ' + fmtDot(item.end_date);
  }

  // 이번 주 도장 칸 (요일을 정한 약속은 그 요일만 보여요)
  function promiseWeekStrip(item) {
    var ws = startOfWeek(new Date());
    var t = today();
    var cells = '';
    var wds = (item.weekdays || []).map(Number);
    for (var i = 0; i < 7; i++) {
      var d = new Date(ws.getFullYear(), ws.getMonth(), ws.getDate() + i, 12);
      var ds = ymd(d);
      if (wds.length && wds.indexOf(d.getDay()) < 0) continue;
      var on = stampOn(item.id, ds);
      var future = ds > t;
      var isToday = ds === t;
      cells += '<span class="pw-day' + (on ? ' is-on' : '') + (future ? ' is-future' : '') + (isToday ? ' is-today' : '') + '">' +
        '<span class="pw-wd">' + WD[d.getDay()] + '</span>' +
        '<span class="pw-mark" aria-hidden="true">' + (on ? '⭕' : (future ? '·' : '')) + '</span>' +
      '</span>';
    }
    if (!cells) return '';
    return '<div class="promise-week" aria-label="이번 주 도장">' + cells + '</div>';
  }

  // 펼칠 수 있는 ‘이번 달 도장판’ — 빠진 날은 그냥 빈칸 (빨간 X 없음)
  function promiseCalendar(item) {
    var now = new Date();
    var y = now.getFullYear(), m = now.getMonth();
    var t = today();
    var first = new Date(y, m, 1, 12);
    var startDow = (first.getDay() + 6) % 7; // 월요일이 0
    var total = new Date(y, m + 1, 0, 12).getDate();
    var prefix = y + '-' + pad2(m + 1);
    var cnt = countStampsIn(item.id, prefix);

    var grid = '';
    var wdOrder = [1, 2, 3, 4, 5, 6, 0];
    for (var w = 0; w < 7; w++) grid += '<span class="pcal-wd">' + WD[wdOrder[w]] + '</span>';
    for (var b = 0; b < startDow; b++) grid += '<span class="pc-blank" aria-hidden="true"></span>';
    for (var day = 1; day <= total; day++) {
      var d = new Date(y, m, day, 12);
      var ds = y + '-' + pad2(m + 1) + '-' + pad2(day);
      var inRange = ds >= item.start_date && ds <= item.end_date;
      var future = ds > t;
      var on = stampOn(item.id, ds);
      var cls = 'pc-day';
      var inner = '<span class="pc-num">' + day + '</span><span class="pc-mark" aria-hidden="true">';
      if (!inRange) {
        cls += ' is-off';
        grid += '<span class="' + cls + '">' + inner + '</span></span>';
      } else if (future) {
        cls += ' is-future' + (ds === t ? ' is-today' : '');
        grid += '<span class="' + cls + '">' + inner + '·</span></span>';
      } else {
        cls += (on ? ' is-stamp' : '') + ' is-open' + (ds === t ? ' is-today' : '');
        grid += '<button type="button" class="' + cls + '" data-action="promise-stamp-day" data-item="' + esc(item.id) + '" data-date="' + ds + '" data-day="' + day + '" aria-pressed="' + (on ? 'true' : 'false') + '" aria-label="' + (m + 1) + '월 ' + day + '일 ' + (on ? '도장 취소' : '참 잘했어요 도장') + '">' + inner + (on ? '⭕' : '') + '</span></button>';
      }
    }

    return '<div class="promise-cal" data-cal="' + esc(item.id) + '">' +
      '<div class="pcal-head"><strong>' + y + '년 ' + (m + 1) + '월 도장판</strong><span>' + esc(item.label) + '</span></div>' +
      '<div class="pcal-grid">' + grid + '</div>' +
      '<p class="pcal-sum">이번 달 ' + esc(item.label) + ' <strong>' + cnt + '번</strong> 도장! 🎉</p>' +
      '<p class="pcal-gentle">빈칸은 그냥 빈칸이에요. 괜찮아요, 오늘 다시 이어가요!</p>' +
    '</div>';
  }

  function promiseCard(item) {
    var cat = promiseCat(item.category) || { icon: '📜' };
    var t = today();
    var todayOn = stampOn(item.id, t);
    var mCount = countStampsIn(item.id, monthKey(t));
    var wkTxt = weekdayText(item.weekdays);
    var calOpen = !!ui.openCal[item.id];
    var wds = (item.weekdays || []).map(Number);
    var todayWdOff = wds.length > 0 && wds.indexOf(new Date().getDay()) < 0;

    return '<article class="card promise-card' + (item.is_sample ? ' is-sample' : '') + (todayOn ? ' is-stamped' : '') + '" data-promise="' + esc(item.id) + '">' +
      '<div class="promise-head">' +
        '<div class="promise-title-wrap"><span class="promise-ico" aria-hidden="true">' + cat.icon + '</span>' +
          '<h3 class="promise-title">' + esc(item.label) + '</h3></div>' +
        (item.is_sample ? '<span class="sample-chip">예시</span>' : '') +
      '</div>' +
      '<p class="promise-period">' + esc(promisePeriodLine(item)) + (wkTxt ? ' · ' + esc(wkTxt) : '') + '</p>' +
      promiseWeekStrip(item) +
      '<p class="promise-count">이번 달 ' + esc(item.label) + ' <strong>' + mCount + '번</strong> 도장!</p>' +
      (todayWdOff ? '<p class="promise-rest">오늘은 요일을 정해 두지 않은 날이에요. 그래도 마음이 되면 찍어도 좋아요.</p>' : '') +
      '<div class="promise-actions">' +
        '<button type="button" class="stamp-btn' + (todayOn ? ' is-on' : '') + '" data-action="stamp" data-id="' + esc(item.id) + '" aria-pressed="' + (todayOn ? 'true' : 'false') + '">' + (todayOn ? '⭕ 참 잘했어요!' : '✔ 오늘 참 잘했어요') + '</button>' +
        '<button type="button" class="mini-btn" data-action="promise-cal" data-id="' + esc(item.id) + '" aria-expanded="' + (calOpen ? 'true' : 'false') + '">📅 도장판</button>' +
        '<button type="button" class="mini-btn" data-action="promise-pause" data-id="' + esc(item.id) + '">⏸ 잠시 쉬기</button>' +
        '<button type="button" class="mini-btn is-danger" data-action="del" data-collection="promise_items" data-id="' + esc(item.id) + '">✕ 빼기</button>' +
      '</div>' +
      (calOpen ? promiseCalendar(item) : '') +
    '</article>';
  }

  function promiseSection() {
    var all = myPromises();
    var t = today();
    var active = all.filter(function (p) { return !p.is_paused && t <= p.end_date; });
    var paused = all.filter(function (p) { return p.is_paused && t <= p.end_date; });
    var ended = all.filter(function (p) { return t > p.end_date; });

    var html = '<section class="promise-section" id="promise-section">' +
      '<div class="promise-sec-head"><h2 class="section-title">📜 주님과의 약속</h2>' +
        '<button type="button" class="btn btn-secondary btn-small" data-action="open-sheet" data-sheet="promise">➕ 약속 담기</button></div>' +
      '<p class="promise-sec-sub">올 한 해 하나님 앞에 고른 약속을 내 홈에서 한 칸씩 채워요. 도장판은 <b>나만 보기</b>가 기본이에요.</p>';

    if (!active.length) {
      html += '<div class="empty promise-empty"><span class="empty-emoji" aria-hidden="true">📜</span>' +
        '<strong>아직 담긴 약속이 없어요</strong>' +
        '<span>올 한 해 하나님 앞에 무엇을 해 볼까요? 카테고리 메뉴판에서 골라 담아 보세요.</span>' +
        '<button type="button" class="btn btn-secondary btn-small" data-action="open-sheet" data-sheet="promise">카테고리 보기</button></div>';
    } else {
      html += '<div class="promise-list">' + active.map(promiseCard).join('') + '</div>';
    }

    if (paused.length) {
      html += '<div class="promise-paused"><p class="promise-paused-title">⏸ 잠시 쉬는 약속 ' + paused.length + '개 <span>— 기록은 그대로 남아 있어요</span></p>' +
        paused.map(function (p) {
          return '<div class="promise-row"><span class="pr-name">' + esc(p.label) + '</span>' +
            '<button type="button" class="mini-btn" data-action="promise-pause" data-id="' + esc(p.id) + '">▶ 다시 시작</button>' +
            '<button type="button" class="mini-btn is-danger" data-action="del" data-collection="promise_items" data-id="' + esc(p.id) + '">✕ 빼기</button></div>';
        }).join('') + '</div>';
    }

    if (ended.length) {
      html += '<div class="promise-paused"><p class="promise-paused-title">🎉 잘 마쳤어요 <span>— 기간이 끝난 약속은 조용히 접어 두었어요</span></p>' +
        ended.map(function (p) {
          var n = stampsFor(p.id).length;
          return '<div class="promise-row"><span class="pr-name">' + esc(p.label) + ' · ' + n + '번 도장</span>' +
            '<button type="button" class="mini-btn" data-action="promise-again" data-id="' + esc(p.id) + '">다시 담을까요?</button>' +
            '<button type="button" class="mini-btn is-danger" data-action="del" data-collection="promise_items" data-id="' + esc(p.id) + '">✕ 빼기</button></div>';
        }).join('') + '</div>';
    }

    return html + '</section>';
  }

  function showStampBurst() {
    try {
      var el = document.createElement('div');
      el.className = 'stamp-burst';
      el.setAttribute('aria-hidden', 'true');
      el.innerHTML = '<span class="stamp-burst-circle">⭕</span><span class="stamp-burst-text">참 잘했어요!</span>';
      document.body.appendChild(el);
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 1150);
    } catch (e) { /* 손맛 애니메이션이 안 보여도 저장은 됩니다 */ }
  }

  async function toggleStamp(itemId, date) {
    var item = findPromise(itemId);
    if (!item) return;
    var ds = date || today();
    var existing = stampsFor(itemId).filter(function (s) { return s.stamped_on === ds; })[0];
    if (existing) {
      await dbRemove('stamp_logs', existing.id);
      render();
      toast('도장을 취소했어요.');
      return;
    }
    if (ds > today()) { toast('아직 오지 않은 날이에요.'); return; }
    if (ds < item.start_date || ds > item.end_date) { toast('약속 기간 밖의 날이에요.'); return; }
    await dbAdd('stamp_logs', {
      id: uid('st'), item_id: itemId, user_id: myId(), stamped_on: ds, thank_note: '',
      is_sample: false, created_at: new Date().toISOString()
    });
    var n = countStampsIn(itemId, monthKey(today()));
    render();
    showStampBurst();
    toast('⭕ 참 잘했어요! ' + STAMP_MESSAGES[n % STAMP_MESSAGES.length]);
  }

  async function togglePromisePause(id) {
    var item = findPromise(id);
    if (!item) return;
    var next = !item.is_paused;
    await dbUpdate('promise_items', id, { is_paused: next });
    render();
    toast(next ? '잠시 쉬어요. 여기까지 찍은 도장은 그대로 남아 있어요.' : '다시 시작해요! 오늘도 한 칸씩 천천히.');
  }

  // 약속 담기 시트 — 카테고리에 따라 ‘무엇을 담을까요?’ 목록을 바꿉니다.
  function promiseItemZone(catKey, curPreset) {
    var cat = promiseCat(catKey) || PROMISE_CATS[0];
    var presets = cat.presets || [];
    var opts = '';
    for (var i = 0; i < presets.length; i++) {
      opts += '<option value="' + esc(presets[i]) + '"' + (curPreset === presets[i] ? ' selected' : '') + '>' + esc(presets[i]) + '</option>';
    }
    var isCustomVal = (curPreset && curPreset !== '__custom__' && presets.indexOf(curPreset) < 0);
    opts += '<option value="__custom__"' + ((!curPreset || curPreset === '__custom__' || isCustomVal) ? ' selected' : '') + '>✍️ 직접 입력</option>';
    var customVal = isCustomVal ? curPreset : '';
    return '<label class="form-label" for="f-pr-item">무엇을 담을까요?</label>' +
      '<select class="form-select" id="f-pr-item" name="item_preset">' + opts + '</select>' +
      '<input class="form-input" id="f-pr-custom" name="label_custom" type="text" maxlength="60" value="' + esc(customVal) + '" placeholder="직접 적기 (예: 매일 감사 3가지, 가족 축복 기도)" autocomplete="off">' +
      '<p class="form-help">‘직접 입력’을 고르면 위에 적은 이름으로 약속을 만들어 드려요.</p>';
  }

  function promiseFields(ctx) {
    var curCat = (ctx.category && promiseCat(ctx.category)) ? ctx.category : 'word';
    var curPeriod = ctx.period || 'year';
    var curPreset = ctx.preset || '';
    var curWds = (ctx.weekdays || []).map(Number);
    return '<div class="form-row"><span class="form-label">어떤 약속을 담을까요? <span class="opt">(카테고리 메뉴판)</span></span>' +
        '<div class="promise-cat-grid" role="radiogroup" aria-label="약속 카테고리">' +
        PROMISE_CATS.map(function (c) {
          return '<label class="promise-cat-chip"><input type="radio" name="category" value="' + c.key + '"' + (c.key === curCat ? ' checked' : '') + '><span><span aria-hidden="true">' + c.icon + '</span>' + esc(c.label) + '</span></label>';
        }).join('') +
        '</div></div>' +
      '<div class="form-row" id="promise-item-zone">' + promiseItemZone(curCat, curPreset) + '</div>' +
      '<div class="form-row"><span class="form-label">기간</span>' +
        '<div class="radio-chips period-chips" role="radiogroup" aria-label="기간">' +
        PROMISE_PERIODS.map(function (p) {
          return '<label class="radio-chip"><input type="radio" name="period_type" value="' + p.key + '"' + (p.key === curPeriod ? ' checked' : '') + '><span>' + esc(p.label) + '</span></label>';
        }).join('') + '</div>' +
        '<p class="form-help">하루 / 이번 주 / 이번 달 / 올 한 해 중에서 고르세요. 기간이 끝나면 카드가 조용히 ‘잘 마쳤어요’로 접혀요.</p></div>' +
      '<div class="form-row"><span class="form-label">요일 정하기 <span class="opt">(선택 · 안 정하면 아무 날이나)</span></span>' +
        '<div class="weekday-chips" role="group" aria-label="요일 고르기">' +
        WEEKDAY_CHOICES.map(function (w) {
          var on = curWds.indexOf(w.v) >= 0;
          return '<label class="wd-chip"><input type="checkbox" name="weekdays" value="' + w.v + '"' + (on ? ' checked' : '') + '><span>' + w.label + '</span></label>';
        }).join('') + '</div>' +
        '<p class="form-help">예) 월~금 새벽기도 섬김처럼 요일을 정하면 그 요일 칸에 도장을 찍어요. 몸이 힘든 날은 그냥 비워 두셔도 괜찮아요.</p></div>';
  }

  /* ---------- 🌿 오늘 한 줄 (감사 메모) ---------- */

  function myGratitude() {
    return (S.gratitude_notes || []).filter(function (g) { return g.user_id === myId(); })
      .sort(function (a, b) { return String(b.note_date || '').localeCompare(String(a.note_date || '')); });
  }

  /* ---------- 🕊️ 오늘의 한마디 — 사용자가 직접 적는 한 줄 (날짜별 · 이 기기에만 저장) ----------
     v0.2.2: 앱이 임의로 정해 주던 격려 문장을 없애고, 쓰고 싶은 사람만 직접 적도록 비워 두었습니다.
     ‘오늘 한 줄(감사)’과는 따로 저장되어 서로 영향을 주지 않습니다. ---------- */
  function dailyWordFor(dateKey) {
    var map = Prefs.data.daily_words;
    if (!map || typeof map !== 'object') return '';
    return String(map[dateKey] || '').trim();
  }

  function setDailyWord(dateKey, text) {
    if (!Prefs.data.daily_words || typeof Prefs.data.daily_words !== 'object') Prefs.data.daily_words = {};
    var txt = String(text || '').trim();
    if (txt) Prefs.data.daily_words[dateKey] = txt;
    else delete Prefs.data.daily_words[dateKey];
    Prefs.save();
  }

  function dailyWordCard() {
    var t = today();
    var saved = dailyWordFor(t);
    var editing = !!ui.dailyWordEdit || !saved;
    var html = '<section class="card note-card" id="daily-word-card">' +
      '<span class="note-label">오늘의 한마디</span>';
    if (editing) {
      html += '<form class="daily-word-form" data-form="daily-word">' +
        '<textarea class="form-textarea" id="f-dw-text" name="text" rows="2" maxlength="80" placeholder="오늘 마음에 품고 싶은 한마디를 직접 적어 보세요 (선택)" aria-label="오늘의 한마디">' + esc(saved) + '</textarea>' +
        '<button type="submit" class="btn btn-primary btn-small" id="btn-dw-save">저장</button>' +
      '</form>' +
      '<p class="muted-small note-hint">쓰고 싶은 분만 직접 적어 보세요. 이 기기에만 저장되고, 비워 두어도 괜찮아요.</p>';
    } else {
      html += '<p class="note-text">' + esc(saved) + '</p>' +
        '<div class="note-actions">' +
          '<button type="button" class="btn btn-ghost btn-small" data-action="daily-word-edit">고치기</button>' +
          '<button type="button" class="btn btn-ghost btn-small" data-action="daily-word-clear">비우기</button>' +
        '</div>';
    }
    html += '</section>';
    return html;
  }

  function submitDailyWord(form) {
    var field = form.querySelector('textarea[name="text"], input[name="text"]');
    var text = field ? String(field.value || '').trim() : '';
    if (text.length > 80) text = text.slice(0, 80);
    setDailyWord(today(), text);
    ui.dailyWordEdit = false;
    render();
    toast(text ? '🕊️ 오늘의 한마디를 저장했어요.' : '오늘의 한마디를 비웠어요.');
  }

  function gratitudeCard() {
    var t = today();
    var all = myGratitude();
    var todayNote = null;
    for (var i = 0; i < all.length; i++) { if (all[i].note_date === t) { todayNote = all[i]; break; } }
    var recent = all.slice(0, 6);
    var rows = recent.map(function (g) {
      return '<li class="grat-item"><span class="grat-date">' + esc(fmtMonthDayKo(g.note_date)) + '</span>' +
        '<span class="grat-body">' + esc(g.body) + '</span>' +
        '<button type="button" class="icon-del" aria-label="이 감사 한 줄 삭제" data-action="del" data-collection="gratitude_notes" data-id="' + esc(g.id) + '">✕</button></li>';
    }).join('');

    return '<section class="card gratitude-card" id="gratitude-card">' +
      '<div class="card-head"><h2>🌿 오늘 한 줄</h2><span>나의 감사 365 · ' + all.length + '줄</span></div>' +
      '<p class="gratitude-sub">오늘 마음에 남은 감사 한 줄을 적어 두세요.</p>' +
      '<form class="gratitude-form" data-form="gratitude">' +
        '<input class="form-input" type="text" id="f-grat-body" name="body" maxlength="120" autocomplete="off" placeholder="예) 오늘도 건강하게 하루를 열게 하셔서 감사합니다" value="' + esc(todayNote ? todayNote.body : '') + '" aria-label="오늘의 감사 한 줄">' +
        '<button type="submit" class="btn btn-primary btn-small" id="btn-grat-save">' + (todayNote ? '고치기' : '남기기') + '</button>' +
      '</form>' +
      (recent.length ? '<ul class="gratitude-list">' + rows + '</ul>' : '<p class="muted-small">첫 감사 한 줄을 남기면 이곳에 조용히 쌓여요. 하루 한 줄이면 충분해요.</p>') +
    '</section>';
  }

  async function submitGratitude(form) {
    var input = form.querySelector('input[name="body"]');
    var body = input ? String(input.value || '').trim() : '';
    if (!body) {
      toast('오늘의 감사를 한 줄 적어 주세요.');
      if (input) input.focus();
      return;
    }
    if (body.length > 120) body = body.slice(0, 120);
    var t = today();
    var existing = null;
    var arr = S.gratitude_notes || [];
    for (var i = 0; i < arr.length; i++) {
      if (arr[i].user_id === myId() && arr[i].note_date === t) { existing = arr[i]; break; }
    }
    if (existing) {
      await dbUpdate('gratitude_notes', existing.id, { body: body, updated_at: new Date().toISOString() });
      render();
      toast('🌿 오늘의 감사를 고쳐서 남겼어요.');
    } else {
      await dbAdd('gratitude_notes', {
        id: uid('gr'), user_id: myId(), note_date: t, body: body, is_sample: false, created_at: new Date().toISOString()
      });
      render();
      toast('🌿 오늘의 감사를 남겼어요. 감사합니다.');
    }
  }

  /* ---------- 📸 월말 나의 믿음 앨범 (1장 카드 + 이미지 저장) ---------- */

  function albumStats() {
    var now = new Date();
    var y = now.getFullYear(), m = now.getMonth() + 1;
    var prefix = y + '-' + pad2(m);
    var me = myId();
    function inM(d) { return monthKey(d) === prefix; }
    var bible = sumBibleChapters((S.bible_logs || []).filter(function (l) { return l.completed && (l.user_id === me || !l.user_id) && inM(l.log_date); }));
    var trans = (S.transcription_logs || []).filter(function (l) { return l.user_id === me && inM(l.log_date); }).length;
    var stamps = (S.stamp_logs || []).filter(function (s) { return s.user_id === me && inM(s.stamped_on); }).length;
    var grat = (S.gratitude_notes || []).filter(function (g) { return g.user_id === me && inM(g.note_date); }).length;
    var answered = (S.prayer_requests || []).filter(function (p) {
      return p.is_answered && p.answered_at && inM(p.answered_at) && (p.user_id === me || (p.visibility === 'private' && APP_CONFIG.storage.driver === 'local'));
    }).length;
    return { year: y, month: m, prefix: prefix, bible: bible, trans: trans, stamps: stamps, gratitude: grat, answered: answered };
  }

  function albumSummaryText(a) {
    return a.year + '년 ' + a.month + '월, 내가 걸은 믿음 한 걸음: 말씀 ' + a.bible + '장 · 필사 ' + a.trans + '편 · 참 잘했어요 도장 ' + a.stamps + '개 · 감사 ' + a.gratitude + '줄 · 응답된 기도 ' + a.answered + '건';
  }

  function albumTeaserCard() {
    var a = albumStats();
    return '<section class="card album-teaser" id="album-teaser">' +
      '<div class="album-teaser-top"><span class="badge badge-gold">📸 나의 믿음 앨범</span><span class="muted-small">' + a.year + '년 ' + a.month + '월</span></div>' +
      '<h2 class="album-teaser-title">' + a.year + '년 ' + a.month + '월, 내가 걸은 믿음 한 걸음</h2>' +
      '<p class="album-teaser-line">말씀 ' + a.bible + '장 · 필사 ' + a.trans + '편 · 참 잘했어요 도장 ' + a.stamps + '개 · 감사 ' + a.gratitude + '줄 · 응답된 기도 ' + a.answered + '건</p>' +
      '<button type="button" class="btn btn-gold btn-block" data-action="open-album">📸 이번 달 앨범 카드 보기</button>' +
    '</section>';
  }

  function albumCardHtml() {
    var a = albumStats();
    return '<div class="album-card" id="album-card">' +
      '<span class="album-kicker">믿음 한 걸음 · 매일 믿음의 걸음걸이</span>' +
      '<h3 class="album-title">' + a.year + '년 ' + a.month + '월,<br>내가 걸은 믿음 한 걸음</h3>' +
      '<span class="album-ornament" aria-hidden="true">✦ ✦ ✦</span>' +
      '<dl class="album-stats">' +
        '<div><dt>말씀</dt><dd><strong>' + a.bible + '</strong>장</dd></div>' +
        '<div><dt>필사</dt><dd><strong>' + a.trans + '</strong>편</dd></div>' +
        '<div><dt>참 잘했어요 도장</dt><dd><strong>' + a.stamps + '</strong>개</dd></div>' +
        '<div><dt>감사</dt><dd><strong>' + a.gratitude + '</strong>줄</dd></div>' +
        '<div><dt>응답된 기도</dt><dd><strong>' + a.answered + '</strong>건</dd></div>' +
      '</dl>' +
      '<p class="album-line">이만큼 이어 오셨네요. 감사합니다.</p>' +
      '<p class="album-foot">완벽한 신앙인이 아니라, 넘어져도 혼자가 아닌 동행</p>' +
      '<p class="sr-only" id="album-summary">' + esc(albumSummaryText(a)) + '</p>' +
    '</div>';
  }

  function albumSheetHtml() {
    return '<div class="sheet-backdrop" data-action="backdrop">' +
      '<div class="sheet album-sheet" role="dialog" aria-label="나의 믿음 앨범">' +
        '<div class="sheet-handle" aria-hidden="true"></div>' +
        '<div class="sheet-head"><h2 class="sheet-title">📸 나의 믿음 앨범</h2>' +
          '<button type="button" class="sheet-close" data-action="close-sheet" aria-label="닫기">✕</button></div>' +
        '<div class="sheet-body">' + albumCardHtml() +
          '<p class="muted-small">이 카드는 이 기기에만 보여요. 이미지로 저장해 우리 모임 카카오톡에 조용히 나눠 보세요.</p>' +
        '</div>' +
        '<div class="sheet-foot">' +
          '<button type="button" class="btn btn-ghost" data-action="close-sheet">닫기</button>' +
          '<button type="button" class="btn btn-primary" data-action="album-save" id="album-save-btn">📥 이미지 저장</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function albumRoundRect(ctx, x, y, w, h, r) {
    if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); return; }
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  // 나의 믿음 앨범 카드를 PNG 이미지로 저장합니다 (canvas → toBlob → 내려받기)
  function saveAlbumImage() {
    try {
      var a = albumStats();
      var W = 1080, H = 1350;
      var cv = document.createElement('canvas');
      cv.width = W; cv.height = H;
      var ctx = cv.getContext('2d');
      if (!ctx) { toast('이 기기에서는 이미지 저장이 어려워요.'); return; }
      var F = '"Pretendard Variable", Pretendard, "Noto Sans KR", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';

      var g = ctx.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, '#DCEEFC');
      g.addColorStop(0.52, '#FBF7EF');
      g.addColorStop(1, '#FFF0D2');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      // 은은한 원 두 개
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.beginPath(); ctx.arc(930, 150, 230, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(120, 1210, 260, 0, Math.PI * 2); ctx.fill();
      // 카드
      ctx.fillStyle = 'rgba(255,255,255,0.9)';
      albumRoundRect(ctx, 70, 90, W - 140, H - 180, 56);
      ctx.fill();
      ctx.strokeStyle = 'rgba(217,164,65,0.55)';
      ctx.lineWidth = 4;
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillStyle = '#A9781F';
      ctx.font = '700 36px ' + F;
      ctx.fillText('믿음 한 걸음 · 매일 믿음의 걸음걸이', W / 2, 225);

      ctx.fillStyle = '#22303F';
      ctx.font = '800 82px ' + F;
      ctx.fillText(a.year + '년 ' + a.month + '월,', W / 2, 380);
      ctx.fillText('내가 걸은 믿음 한 걸음', W / 2, 485);

      ctx.strokeStyle = '#E7BE6B';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(350, 560); ctx.lineTo(730, 560); ctx.stroke();

      ctx.fillStyle = '#2F6699';
      ctx.font = '800 56px ' + F;
      ctx.fillText('말씀 ' + a.bible + '장  ·  필사 ' + a.trans + '편', W / 2, 680);
      ctx.fillText('참 잘했어요 도장 ' + a.stamps + '개', W / 2, 785);
      ctx.fillText('감사 ' + a.gratitude + '줄  ·  응답된 기도 ' + a.answered + '건', W / 2, 890);

      ctx.fillStyle = '#46724F';
      ctx.font = '800 48px ' + F;
      ctx.fillText('이만큼 이어 오셨네요. 감사합니다.', W / 2, 1040);

      ctx.fillStyle = '#74849A';
      ctx.font = '600 32px ' + F;
      ctx.fillText('완벽한 신앙인이 아니라, 넘어져도 혼자가 아닌 동행', W / 2, 1150);

      var fname = '믿음한걸음_나의믿음앨범_' + a.prefix + '.png';
      cv.toBlob(function (blob) {
        if (!blob) { toast('이미지를 만들지 못했어요.'); return; }
        var url = URL.createObjectURL(blob);
        var link = document.createElement('a');
        link.href = url; link.download = fname; link.style.display = 'none';
        document.body.appendChild(link);
        link.click();
        setTimeout(function () {
          try { if (link.parentNode) link.parentNode.removeChild(link); URL.revokeObjectURL(url); } catch (e) { /* ignore */ }
        }, 1500);
        toast('📥 이번 달 앨범 카드를 이미지로 저장했어요.');
      }, 'image/png');
    } catch (e) {
      toast('이미지를 만들지 못했어요.');
    }
  }

  /* ---------- 말씀·필사 (Bible & Transcription) ---------- */

  function viewWord() {
    var chips = chipRow([
      { key: 'bible', label: '📖 성경 통독(읽기)' },
      { key: 'listen', label: '🎧 성경 듣기' },
      { key: 'transcribe', label: '✍️ 필사' },
      { key: 'live', label: '📺 라이브·모임' }
    ], ui.wordSub, 'word-sub', 'sub');
    var body = ui.wordSub === 'bible' ? wordBible() : (ui.wordSub === 'listen' ? wordListen() : (ui.wordSub === 'transcribe' ? wordTranscribe() : wordLive()));
    return wordSubStats() + chips + body;
  }

  // v0.2.6: 통독 · 듣기 · 필사 각각의 누적 합계를 한 줄로 (홈은 건드리지 않습니다)
  function wordSubStats() {
    var readCh = sumBibleChapters((S.bible_logs || []).filter(function (l) { return l.completed; }));
    var listenCh = sumBibleChapters((S.bible_listen_logs || []).filter(function (l) { return l.completed; }));
    var transCnt = (S.transcription_logs || []).filter(function (l) { return l.user_id === myId(); }).length;
    return '<div class="word-substats" id="word-substats" role="status" aria-label="말씀 기록 합계">' +
      '<span class="wss-item"><b>📖 통독</b> <strong>' + readCh + '장</strong></span>' +
      '<span class="wss-item"><b>🎧 듣기</b> <strong>' + listenCh + '장</strong></span>' +
      '<span class="wss-item"><b>✍️ 필사</b> <strong>' + transCnt + '건</strong></span>' +
    '</div>';
  }

  function bibleStreak() {
    var done = {};
    S.bible_logs.forEach(function (l) { if (l.completed) done[l.log_date] = 1; });
    var cursor = today();
    if (!done[cursor]) cursor = dateAdd(cursor, -1); // 오늘 아직 안 했어도 어제까지의 연속은 살아 있게
    var n = 0;
    while (done[cursor]) { n++; cursor = dateAdd(cursor, -1); }
    return n;
  }

  function bibleLogCard(l) {
    var badge = l.completed ? '<span class="badge badge-sage">✓ 읽음</span>' : '<span class="chip-soft">읽는 중</span>';
    var startBook = bibleLogStartBook(l), endBook = bibleLogEndBook(l);
    var startCh = bibleLogStart(l), endCh = bibleLogEnd(l);
    var total = bibleLogChapters(l);
    var isRange = total > 1;
    // v0.2.3: 절까지 적은 새 기록은 그 절 범위 글로 보여 주고, ‘개역개정 ↗’ 도 시작 절에서 엽니다.
    //        예전 기록(‘1-6절’ 같은 글)은 그대로 ‘시작 책·시작 장’(+한 장이면 첫 절)으로 열어요.
    var span = String(l.verse_range || '').trim();
    var hasSpan = verseRangeIsSpan(span);
    var vLink = verseLinkHtml(hasSpan ? verseLinkFromRef(span) : bibleLinkUrl(startBook, startCh, isRange ? 0 : firstVerseNum(l.verse_range)));
    var refText = hasSpan ? (span + (total > 1 ? ' (' + total + '장)' : '')) : bibleRangeText(startBook, startCh, endCh, endBook);
    var verseExtra = (!hasSpan && !isRange && l.verse_range) ? l.verse_range : '';
    return '<div class="log-item">' +
      '<div class="log-bullet" aria-hidden="true">📖</div>' +
      '<div class="log-main">' +
        '<div class="log-top"><span class="log-ref">' + esc(refText) + (verseExtra ? ' <span class="muted">' + esc(verseExtra) + '</span>' : '') + '</span>' + badge + vLink + '</div>' +
        '<div class="log-meta">' + (l.testament === 'new' ? '신약' : '구약') + ' · ' + esc(fmtDateKo(l.log_date)) + '</div>' +
        (l.reflection ? '<p class="log-note">' + esc(l.reflection) + '</p>' : '') +
      '</div>' +
      '<button type="button" class="icon-del" aria-label="이 기록 삭제" data-action="del" data-collection="bible_logs" data-id="' + esc(l.id) + '">✕</button>' +
    '</div>';
  }

  function wordBible() {
    var t = today();
    var streak = bibleStreak();
    var wkStart = ymd(startOfWeek(new Date()));
    // 이번 주 · 누적 모두 ‘읽은 장수’로 셉니다 (베드로후서 1~3장 = 3장)
    var weekCh = sumBibleChapters(S.bible_logs.filter(function (l) { return l.completed && l.log_date >= wkStart && l.log_date <= t; }));
    var totalCh = sumBibleChapters(S.bible_logs.filter(function (l) { return l.completed; }));
    var all = S.bible_logs.slice().sort(function (a, b) {
      var ka = (a.log_date || '') + (a.created_at || '');
      var kb = (b.log_date || '') + (b.created_at || '');
      return kb.localeCompare(ka);
    });
    var todays = all.filter(function (l) { return l.log_date === t; });
    var older = all.filter(function (l) { return l.log_date !== t; }).slice(0, 7);

    var html = '<section class="card stat-strip">' +
      '<div><strong>🔥 ' + streak + '일</strong><span>연속 읽기</span></div>' +
      '<div><strong>' + weekCh + '장</strong><span>이번 주</span></div>' +
      '<div><strong>' + totalCh + '장</strong><span>누적 읽은 말씀</span></div>' +
    '</section>';
    html += '<button type="button" class="btn btn-primary btn-block" data-action="open-sheet" data-sheet="bible">＋ 오늘 읽은 말씀 기록하기</button>';
    html += '<p class="muted-small">📌 성경 본문은 앱에 담지 않아요. 읽으신 책·장과 나만의 한 줄 메모만 기록합니다.</p>';
    html += '<h3 class="list-title">오늘 읽은 말씀 <small>' + todays.length + '건</small></h3>';
    html += todays.length
      ? '<div class="log-list">' + todays.map(bibleLogCard).join('') + '</div>'
      : emptyBox('📖', '아직 오늘 기록이 없어요', '오늘 읽으신 책과 장을 남겨 보세요. 한 장이면 충분해요.');

    if (older.length) {
      html += '<h3 class="list-title">지난 기록 <small>최근 ' + older.length + '건</small></h3>';
      html += '<div class="log-list">' + older.map(bibleLogCard).join('') + '</div>';
    }
    return html;
  }

  /* ---------- 🎧 성경 듣기 (v0.2.6) ----------
     성경 통독(읽기)과 똑같은 책·장·절 3칸 선택기(ref3Html · ref3Sync)를 그대로 쓰고,
     들으신 책·장만 ‘들은 장수’로 셉니다. 앱은 음원·본문을 담지 않아요. */

  function listenStreak() {
    var done = {};
    (S.bible_listen_logs || []).forEach(function (l) { if (l.completed) done[l.log_date] = 1; });
    var cursor = today();
    if (!done[cursor]) cursor = dateAdd(cursor, -1);
    var n = 0;
    while (done[cursor]) { n++; cursor = dateAdd(cursor, -1); }
    return n;
  }

  function listenLogCard(l) {
    var badge = l.completed ? '<span class="badge badge-sky">🎧 들음</span>' : '<span class="chip-soft">듣는 중</span>';
    var startBook = bibleLogStartBook(l), endBook = bibleLogEndBook(l);
    var startCh = bibleLogStart(l), endCh = bibleLogEnd(l);
    var total = bibleLogChapters(l);
    var isRange = total > 1;
    var span = String(l.verse_range || '').trim();
    var hasSpan = verseRangeIsSpan(span);
    var vLink = verseLinkHtml(hasSpan ? verseLinkFromRef(span) : bibleLinkUrl(startBook, startCh, isRange ? 0 : firstVerseNum(l.verse_range)));
    var refText = hasSpan ? (span + (total > 1 ? ' (' + total + '장)' : '')) : bibleRangeText(startBook, startCh, endCh, endBook);
    var verseExtra = (!hasSpan && !isRange && l.verse_range) ? l.verse_range : '';
    return '<div class="log-item is-listen">' +
      '<div class="log-bullet" aria-hidden="true">🎧</div>' +
      '<div class="log-main">' +
        '<div class="log-top"><span class="log-ref">' + esc(refText) + (verseExtra ? ' <span class="muted">' + esc(verseExtra) + '</span>' : '') + '</span>' + badge + vLink + '</div>' +
        '<div class="log-meta">' + (l.testament === 'new' ? '신약' : '구약') + ' · ' + esc(fmtDateKo(l.log_date)) + ' · ' + total + '장</div>' +
        (l.memo ? '<p class="log-note">' + esc(l.memo) + '</p>' : '') +
      '</div>' +
      '<button type="button" class="icon-del" aria-label="이 듣기 기록 삭제" data-action="del" data-collection="bible_listen_logs" data-id="' + esc(l.id) + '">✕</button>' +
    '</div>';
  }

  function wordListen() {
    var t = today();
    var streak = listenStreak();
    var wkStart = ymd(startOfWeek(new Date()));
    var logs = S.bible_listen_logs || [];
    var weekCh = sumBibleChapters(logs.filter(function (l) { return l.completed && l.log_date >= wkStart && l.log_date <= t; }));
    var totalCh = sumBibleChapters(logs.filter(function (l) { return l.completed; }));
    var all = logs.slice().sort(function (a, b) {
      var ka = (a.log_date || '') + (a.created_at || '');
      var kb = (b.log_date || '') + (b.created_at || '');
      return kb.localeCompare(ka);
    });
    var todays = all.filter(function (l) { return l.log_date === t; });
    var older = all.filter(function (l) { return l.log_date !== t; }).slice(0, 7);

    var html = '<section class="card stat-strip listen-strip">' +
      '<div><strong>🔥 ' + streak + '일</strong><span>연속 듣기</span></div>' +
      '<div><strong>' + weekCh + '장</strong><span>이번 주</span></div>' +
      '<div><strong>' + totalCh + '장</strong><span>누적 들은 말씀</span></div>' +
    '</section>';
    html += '<button type="button" class="btn btn-primary btn-block" data-action="open-sheet" data-sheet="listen">＋ 오늘 들은 말씀 기록하기</button>';
    html += '<p class="muted-small">🎧 쓰시는 성경 듣기 앱이나 유튜브 공식 채널로 말씀을 들으신 뒤, 들으신 책·장을 남겨 보세요. 앱은 음원과 성경 본문을 담지 않아요.</p>';
    html += '<h3 class="list-title">오늘 들은 말씀 <small>' + todays.length + '건</small></h3>';
    html += todays.length
      ? '<div class="log-list">' + todays.map(listenLogCard).join('') + '</div>'
      : emptyBox('🎧', '아직 오늘 듣기 기록이 없어요', '오늘 들으신 책과 장을 남겨 보세요. 한 장이면 충분해요.');

    if (older.length) {
      html += '<h3 class="list-title">지난 듣기 기록 <small>최근 ' + older.length + '건</small></h3>';
      html += '<div class="log-list">' + older.map(listenLogCard).join('') + '</div>';
    }
    return html;
  }

  function transcriptionCard(l, showAuthor) {
    var tags = '';
    if (l.is_sample) tags += '<span class="sample-chip">예시</span>';
    if (l.share_to_mokjang) tags += '<span class="mine-chip">🏡 ' + grpEsc() + '에 나눔</span>';
    if (l.photo_name) tags += '<span class="chip-soft">📷 ' + esc(l.photo_name) + '</span>';
    var who = showAuthor ? esc(l.author_name || '성도') + ' · ' : '';
    var canDel = (l.user_id === myId() || l.is_sample);
    var vLink = verseLinkHtml(verseLinkFromRef(l.verse_ref));
    return '<div class="log-item is-gold' + (l.is_sample ? ' is-sample' : '') + '">' +
      '<div class="log-bullet" aria-hidden="true">✍️</div>' +
      '<div class="log-main">' +
        '<div class="log-top"><span class="log-ref">' + esc(l.verse_ref) + '</span>' + tags + vLink + '</div>' +
        '<div class="log-meta">' + who + esc(fmtDateKo(l.log_date)) + ' · ' + esc(relTime(l.created_at)) + '</div>' +
        (l.memo ? '<p class="log-note">' + esc(l.memo) + '</p>' : '') +
      '</div>' +
      (canDel ? '<button type="button" class="icon-del" aria-label="이 기록 삭제" data-action="del" data-collection="transcription_logs" data-id="' + esc(l.id) + '">✕</button>' : '') +
    '</div>';
  }

  function wordTranscribe() {
    var mine = S.transcription_logs.filter(function (l) { return l.user_id === myId(); }).sort(byCreatedDesc);
    var mk = myMokjang();
    var html = '<button type="button" class="btn btn-primary btn-block" data-action="open-sheet" data-sheet="transcription">＋ 오늘의 필사 기록하기</button>';
    html += '<p class="muted-small">✍️ 오늘 만난 말씀 한 절을 옮겨 적고, 마음에 남은 생각을 적어 두세요.' +
      (mk ? ' ‘우리 ' + grpEsc() + '에 나누기’를 체크하면 ' + grpEsc() + ' 나눔 피드에도 올라가요.' : ' ' + grpEsc() + '에 참여하면 나눔 피드에 함께 나눌 수 있어요.') + '</p>';
    html += '<h3 class="list-title">나의 필사 기록 <small>' + mine.length + '편</small></h3>';
    if (!mine.length) {
      html += emptyBox('✍️', '아직 필사 기록이 없어요', '오늘 읽은 말씀 한 절을 적어 보세요. 예) 시편 23:1');
    } else {
      html += '<div class="log-list">' + mine.slice(0, 30).map(function (l) { return transcriptionCard(l, false); }).join('') + '</div>';
    }
    return html;
  }

  function visibleStudyLinks() {
    var mkid = myMokjangId();
    return S.study_links.filter(function (l) {
      return !l.mokjang_id || (mkid && l.mokjang_id === mkid);
    }).sort(byCreatedDesc);
  }

  function studyLinkCard(l) {
    var sub = l.schedule_note || (l.url ? '등록된 링크를 눌러 바로 열 수 있어요' : '링크 등록 전');
    var scopeChip = l.mokjang_id ? '<span class="chip-soft">🏡 우리 ' + grpEsc() + '</span>' : '<span class="chip-soft">⛪ ' + esc(communityName() || '공동체 전체') + '</span>';
    var inner = '<span class="link-ico" aria-hidden="true">📺</span>' +
      '<span class="link-main">' +
        '<span class="link-title">' + esc(l.title) + '</span>' +
        '<span class="link-sub">' + esc(sub) + '</span>' +
        '<span class="log-tags">' + scopeChip + (l.is_sample ? '<span class="sample-chip">예시</span>' : '') + '</span>' +
      '</span>' +
      '<span class="link-go">' + (l.url ? '열기 ↗' : '준비 중') + '</span>';
    var card = l.url
      ? '<a class="link-card' + (l.is_sample ? ' is-sample' : '') + '" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + inner + '</a>'
      : '<div class="link-card' + (l.is_sample ? ' is-sample' : '') + '">' + inner + '</div>';
    return '<div class="link-row">' + card +
      '<button type="button" class="icon-del" aria-label="삭제" data-action="del" data-collection="study_links" data-id="' + esc(l.id) + '">✕</button></div>';
  }

  function wordLive() {
    var mk = myMokjang();
    var links = visibleStudyLinks();
    var html = '<section class="card info-card">' +
      '<h3>📺 유튜브 라이브 · 실시간 필사 방송</h3>' +
      '<p>교회 유튜브 생중계나 실시간 필사 나눔 방송 링크를 이곳에 모아 둘 수 있어요. 앱이 직접 방송을 하지 않고 <b>유튜브 링크만 안내</b>해서 서버 비용이 들지 않습니다.</p>' +
    '</section>';
    html += '<div class="btn-row">' +
      '<button type="button" class="btn btn-primary" data-action="open-sheet" data-sheet="study_link" data-scope="church">＋ 교회 라이브 링크 추가</button>' +
      (mk ? '<button type="button" class="btn btn-secondary" data-action="open-sheet" data-sheet="study_link" data-scope="mokjang">＋ 우리 ' + grpEsc() + ' 모임 링크</button>' : '') +
    '</div>';
    html += '<h3 class="list-title">등록된 라이브 · 모임 링크 <small>' + links.length + '개</small></h3>';
    html += links.length ? '<div class="link-list">' + links.map(studyLinkCard).join('') + '</div>'
      : emptyBox('📺', '아직 등록된 링크가 없어요', '유튜브 라이브 주소를 붙여넣어 추가해 보세요.');
    return html;
  }

  /* ---------- 기도 (Prayer Timer & Requests) ---------- */

  function amensOf(pid) { return S.prayer_amens.filter(function (a) { return a.prayer_id === pid; }); }
  function didAmen(pid) { return S.prayer_amens.some(function (a) { return a.prayer_id === pid && a.user_id === myId(); }); }
  function repliesOf(pid) { return S.prayer_replies.filter(function (r) { return r.prayer_id === pid; }).sort(byCreatedAsc); }

  /* ── Phase 2: 기도 응답 · 공감(저도 그랬어요) · 함께 기도 중 ── */

  function findPrayer(pid) {
    var arr = S.prayer_requests || [];
    for (var i = 0; i < arr.length; i++) { if (arr[i].id === pid) return arr[i]; }
    return null;
  }

  function isMyPrayer(p) {
    return !!p && ((p.user_id === myId()) || (p.visibility === 'private' && APP_CONFIG.storage.driver === 'local'));
  }

  function empathyOf(pid) { return (S.prayer_empathy || []).filter(function (e) { return e.prayer_id === pid; }); }
  function didEmpathy(pid) { return empathyOf(pid).some(function (e) { return e.user_id === myId(); }); }

  // 응답으로 기록한 기도만 응답 날짜 순으로 (원래 공개 범위 visibility 는 그대로 유지)
  function answeredPrayers() {
    return (S.prayer_requests || []).filter(function (p) { return p.is_answered && p.answered_at; }).sort(function (a, b) {
      var ka = a.answered_at || '', kb = b.answered_at || '';
      if (ka !== kb) return kb.localeCompare(ka);
      return byCreatedDesc(a, b);
    });
  }

  // 기도 제목을 처음 올린 날부터 응답 날짜까지 기다린 날수 (추가 컬럼 없이 계산)
  function waitedDays(p) {
    if (!p || !p.is_answered || !p.answered_at) return 0;
    if (!p.created_at) return 0;
    var d = new Date(p.created_at);
    if (isNaN(d.getTime())) return 0;
    return daysBetween(ymd(d), p.answered_at);
  }

  function waitedText(p) {
    if (!p || !p.is_answered || !p.answered_at) return '';
    var n = waitedDays(p);
    return n <= 0 ? '당일 응답' : (n + '일 기다림');
  }

  function answerBox(p, mine) {
    if (!p.is_answered) return '';
    var wt = waitedText(p);
    return '<div class="answer-box">' +
      '<div class="answer-head"><span class="answer-badge">✨ 응답 · ' + esc(fmtDot(p.answered_at || '')) + '</span>' +
        (wt ? '<span class="wait-chip" title="기도 제목을 올린 날부터 응답 날짜까지">🕊️ ' + esc(wt) + '</span>' : '') +
      '</div>' +
      (p.answered_note ? '<p class="answer-note">' + esc(p.answered_note) + '</p>' : '') +
      (mine ? '<div class="answer-actions">' +
        '<button type="button" class="mini-btn" data-action="open-sheet" data-sheet="answered" data-id="' + esc(p.id) + '">✎ 고치기</button>' +
        '<button type="button" class="mini-btn is-danger" data-action="answer-cancel" data-id="' + esc(p.id) + '">응답 취소</button>' +
      '</div>' : '') +
    '</div>';
  }

  function prayerTogetherCard() {
    var on = !!Prefs.data.together_on;
    var timeTxt = String(Prefs.data.together_time || '').trim() || '밤 9시 5분 기도';
    var cnt = 2 + (on ? 1 : 0); // 데모: 함께 기도하는 예시 식구 2명 + (참여 중이면) 나
    return '<section class="card together-card' + (on ? ' is-on' : '') + '" id="together-card">' +
      '<div class="together-top"><span class="badge badge-sky">🕊️ 지금 함께 기도 중</span>' +
        '<button type="button" class="mini-btn" data-action="open-sheet" data-sheet="together">✎ 약속 시간</button></div>' +
      '<p class="together-time">우리 모임 약속 시간 · <strong>' + esc(timeTxt) + '</strong></p>' +
      '<div class="together-count" id="together-count">지금 <strong>' + cnt + '명</strong>이 함께 기도 중이에요</div>' +
      '<button type="button" class="btn ' + (on ? 'btn-gold' : 'btn-primary') + ' btn-block" id="btn-together" data-action="together-toggle" aria-pressed="' + (on ? 'true' : 'false') + '">' + (on ? '🙌 지금 함께 기도 중이에요 (잠시 쉬기)' : '지금 기도 참여하기') + '</button>' +
      '<p class="muted-small">🤝 ' + (on ? '지금 이 시간, 함께 기도하는 마음으로 이어져 있어요.' : '약속 시간에 함께 마음을 모아요. 준비되면 눌러 주세요.') + ' 지금은 이 기기에만 기록되는 데모라 참여 인원은 예시 숫자예요 — Supabase 연결 후 실제 인원이 보여요.</p>' +
    '</section>';
  }

  function toggleTogether() {
    Prefs.data.together_on = !Prefs.data.together_on;
    Prefs.save();
    render();
    toast(Prefs.data.together_on ? '🕊️ 지금 함께 기도 중이에요.' : '함께 기도 자리에서 잠시 쉬어요. 언제든 다시 함께해요.');
  }

  function prayersForScope(scope) {
    var mkid = myMokjangId();
    return S.prayer_requests.filter(function (p) {
      if (scope === 'private') return p.visibility === 'private';
      if (scope === 'mokjang') return p.visibility === 'mokjang' && p.mokjang_id && p.mokjang_id === mkid;
      return p.visibility === 'public';
    }).sort(byCreatedDesc);
  }

  function scopeHelp(scope) {
    var txt = scope === 'private'
      ? '<b>나만 보기</b> — 이 기기에만 저장되고 다른 사람은 볼 수 없어요. 마음 깊이 담아 두고 싶은 기도 제목을 적어 두세요.'
      : scope === 'mokjang'
        ? '<b>우리 ' + grpEsc() + '</b> — 같은 ' + grpEsc() + ' 식구들끼리만 함께 보는 비밀방이에요. 서로의 기도 제목을 보고 ‘아멘’으로 함께 기도해요.'
        : '<b>함께 기도</b> — ' + esc(communityName() || '공동체') + ' 식구 누구나 볼 수 있는 공개 기도 제목이에요. 모두가 함께 기도할 수 있어요.';
    var out = '<div class="scope-help"><span>' + txt + '</span></div>';
    if (scope !== 'private') {
      out += '<p class="muted-small">🧪 지금은 데모 모드예요. 이 기기 밖으로 나누는 실시간 공유는 무료 DB(Supabase) 연결 후 켜집니다.</p>';
    }
    return out;
  }

  function segBtn(scope, label) {
    var act = ui.prayerScope === scope;
    return '<button type="button" role="tab" aria-selected="' + (act ? 'true' : 'false') + '" class="seg-btn' + (act ? ' is-active' : '') + '" data-action="prayer-scope" data-scope="' + scope + '">' + label + '</button>';
  }

  function presetBtn(min) {
    return '<button type="button" class="preset" data-action="timer-preset" data-min="' + min + '">' + min + '분</button>';
  }

  function prayerTimerCard() {
    return '<section class="card timer-card">' +
      '<div class="timer-top"><span class="badge badge-sky">🙏 매일 기도 타이머</span><span class="timer-state" id="timer-state">준비됨</span></div>' +
      '<div class="timer-face">' +
        '<div class="timer-time" id="timer-display">' + fmtClock(elapsedSec()) + '</div>' +
        '<div class="timer-target" id="timer-target"></div>' +
        '<div class="timer-bar"><div class="timer-bar-fill" id="timer-bar-fill"></div></div>' +
      '</div>' +
      '<div class="preset-row" role="group" aria-label="기도 시간 선택">' + presetBtn(5) + presetBtn(10) + presetBtn(20) + presetBtn(30) +
        '<button type="button" class="preset" data-action="timer-preset" data-min="0">자유</button>' +
      '</div>' +
      '<div class="timer-controls">' +
        '<button type="button" class="btn btn-primary" id="timer-toggle-btn" data-action="timer-toggle">▶ 기도 시작</button>' +
        '<button type="button" class="btn btn-ghost" id="timer-save-btn" data-action="timer-save" disabled>저장</button>' +
        '<button type="button" class="btn btn-ghost" data-action="timer-reset">초기화</button>' +
      '</div>' +
      '<p class="form-help">시작을 누르고 기도한 뒤 <b>저장</b>을 누르면 오늘 기도 시간에 더해져요. 화면을 꺼도 시간은 흘러갑니다.</p>' +
    '</section>';
  }

  function prayerStatsCard() {
    var days = last7Days();
    var map = {};
    S.prayer_sessions.forEach(function (s) { map[s.session_date] = (map[s.session_date] || 0) + (Number(s.seconds) || 0); });
    var vals = days.map(function (d) { return { date: d, sec: map[d] || 0 }; });
    var max = Math.max.apply(null, vals.map(function (v) { return v.sec; })) || 1;
    var t = today();
    var wkStart = ymd(startOfWeek(new Date()));
    var totalSec = S.prayer_sessions.reduce(function (a, s) { return a + (Number(s.seconds) || 0); }, 0);
    var weekSec = S.prayer_sessions.filter(function (s) { return s.session_date >= wkStart && s.session_date <= t; }).reduce(function (a, s) { return a + (Number(s.seconds) || 0); }, 0);

    var bars = vals.map(function (v) {
      var h = v.sec > 0 ? Math.max(8, Math.round(v.sec / max * 100)) : 0;
      var isToday = v.date === t;
      var d = parseYmd(v.date);
      var lbl = isToday ? '오늘' : WD[d.getDay()];
      var mv = v.sec > 0 ? (minutesNum(v.sec) > 0 ? String(minutesNum(v.sec)) : '&lt;1') : '';
      return '<div class="bar-col' + (isToday ? ' is-today' : '') + '">' +
        '<span class="bar-val">' + mv + '</span>' +
        '<div class="bar" title="' + esc(fmtDateKo(v.date)) + ' ' + esc(fmtMinutes(v.sec)) + '">' + (v.sec > 0 ? '<div class="bar-fill" style="height:' + h + '%"></div>' : '') + '</div>' +
        '<span class="bar-label">' + lbl + '</span>' +
      '</div>';
    }).join('');

    return '<section class="card stats-card">' +
      '<div class="stat-row">' +
        '<div><strong>' + esc(fmtMinutes(map[t] || 0)) + '</strong><span>오늘</span></div>' +
        '<div><strong>' + esc(fmtMinutes(weekSec)) + '</strong><span>이번 주</span></div>' +
        '<div><strong>' + esc(fmtMinutes(totalSec)) + '</strong><span>전체</span></div>' +
      '</div>' +
      '<div class="bars" aria-label="최근 7일 기도 시간">' + bars + '</div>' +
    '</section>';
  }

  function prayerCard(p) {
    var isPrivate = p.visibility === 'private';
    var mine = isMyPrayer(p);
    var amens = amensOf(p.id);
    var did = didAmen(p.id);
    var emps = empathyOf(p.id);
    var didEmp = didEmpathy(p.id);
    var replies = repliesOf(p.id);
    var open = !!ui.openReplies[p.id];
    var scChip = scopeChip(p.visibility);
    var vLink = verseLinkHtml(verseLinkFromRef(p.verse_ref));
    var answerBtn = (mine && !p.is_answered)
      ? '<button type="button" class="answer-btn" data-action="open-sheet" data-sheet="answered" data-id="' + esc(p.id) + '">✨ 응답됐어요!</button>'
      : '';

    var head = '<header class="prayer-head"><div class="prayer-tags">' +
      '<span class="chip-soft">' + scChip + '</span>' +
      (p.visibility === 'private' ? '' : '') +
      (p.is_sample ? '<span class="sample-chip">예시</span>' : '') +
      (mine && !isPrivate ? '<span class="mine-chip">내 글</span>' : '') +
      (p.is_answered ? '<span class="answered-chip">✨ 응답</span>' : '') +
      '</div>' +
      (mine ? '<button type="button" class="icon-del" aria-label="기도 제목 삭제" data-action="del" data-collection="prayer_requests" data-id="' + esc(p.id) + '">✕</button>' : '') +
      '</header>';

    var body = (p.title ? '<h3 class="prayer-title">' + esc(p.title) + '</h3>' : '') +
      (vLink ? '<p class="prayer-verse">📖 붙든 말씀 ' + esc(p.verse_ref) + ' ' + vLink + '</p>' : '') +
      '<p class="prayer-body">' + esc(p.body) + '</p>' +
      '<footer class="prayer-foot"><span>' + esc(isPrivate ? '나' : (p.author_name || '익명의 성도')) + '</span><span>' + esc(relTime(p.created_at)) + '</span></footer>';

    var tail = '';
    if (isPrivate) {
      tail = answerBox(p, mine) +
        '<div class="private-note"><span aria-hidden="true">🔒</span><span>나만 보기 — 이 기기에만 저장돼요. 다른 사람에게는 보이지 않아요.</span></div>' +
        (answerBtn ? '<div class="prayer-actions">' + answerBtn + '</div>' : '');
    } else {
      tail = answerBox(p, mine) +
        '<div class="prayer-actions">' +
        '<button type="button" class="amen-btn' + (did ? ' is-on' : '') + '" data-action="amen" data-id="' + esc(p.id) + '" aria-pressed="' + (did ? 'true' : 'false') + '">🙏 아멘 · 함께 기도했어요 <span class="amen-count">' + amens.length + '</span></button>' +
        '<button type="button" class="empathy-btn' + (didEmp ? ' is-on' : '') + '" data-action="empathy" data-id="' + esc(p.id) + '" aria-pressed="' + (didEmp ? 'true' : 'false') + '">🤍 저도 그랬어요 · 같이 기도해요 <span class="empathy-count">' + emps.length + '</span></button>' +
        '<button type="button" class="reply-toggle" data-action="toggle-replies" data-id="' + esc(p.id) + '" aria-expanded="' + (open ? 'true' : 'false') + '">💬 위로 한마디' + (replies.length ? ' ' + replies.length : '') + '</button>' +
        answerBtn +
        (!mine ? '<button type="button" class="enc-btn" data-action="encourage" data-to-user="' + esc(p.user_id || '') + '" data-to-name="' + esc(p.author_name || '성도') + '">🤍 응원 쪽지</button>' : '') +
      '</div>';
      if (replies.length || open) {
        var rHtml = replies.map(function (r) {
          return '<div class="reply">' +
            '<div class="reply-who">' + esc(r.author_name || '익명') + ' · ' + esc(relTime(r.created_at)) + (r.is_sample ? ' <span class="sample-chip">예시</span>' : '') + '</div>' +
            '<div class="reply-body">' + esc(r.body) + '</div>' +
          '</div>';
        }).join('');
        var rForm = open
          ? '<form class="reply-form" data-form="reply" data-id="' + esc(p.id) + '">' +
              '<input type="text" name="body" maxlength="160" placeholder="짧은 위로 한마디를 남겨 주세요" autocomplete="off" aria-label="위로 한마디">' +
              '<button type="submit" class="btn btn-primary btn-small">등록</button>' +
            '</form>'
          : '';
        tail += '<div class="replies">' + rHtml + rForm + '</div>';
      }
    }

    // v0.2.6: 📤 기도 요청 공유 — 공개(함께 기도) · 우리 목장 기도 제목에만. 🔒 나만 보기에는 절대 붙이지 않아요.
    if (!isPrivate) {
      var prayShareText = '🙏 기도 제목: ' + (p.title ? p.title + ' — ' : '') + String(p.body || '').slice(0, 180) + '\n함께 기도해 주세요.';
      tail += '<div class="prayer-share">' + shareCardHtml({ key: 'prayer-' + p.id, text: prayShareText, compact: true }) + '</div>';
    }

    return '<article class="card prayer-card' + (p.is_sample ? ' is-sample' : '') + (p.is_answered ? ' is-answered' : '') + '">' + head + body + tail + '</article>';
  }

  function viewPrayer() {
    var html = prayerTimerCard() + prayerVoiceCard() + prayerTogetherCard() + prayerStatsCard();
    html += '<div class="segmented is-four" role="tablist" aria-label="기도 제목 공개 범위">' +
      segBtn('private', '🔒 나만 보기') + segBtn('mokjang', '🏡 우리 ' + grpEsc()) + segBtn('public', '🌏 함께 기도') + segBtn('answered', '✨ 응답 보관함') +
    '</div>';

    if (ui.prayerScope === 'answered') {
      var got = answeredPrayers();
      html += '<div class="scope-help"><span><b>✨ 기도 응답 보관함</b> — <b>✨ 응답됐어요!</b>로 기록한 기도 제목만 응답 날짜 순으로 모았어요. 원래 공개 범위(🔒 나만 / 🏡 우리 ' + grpEsc() + ' / 🌏 함께 기도)를 그대로 지켜요.</span></div>';
      html += '<h3 class="list-title">✨ 기도 응답 보관함 <small>' + got.length + '건</small></h3>';
      if (!got.length) {
        html += emptyBox('✨', '아직 응답으로 기록한 기도 제목이 없어요', '기도가 응답되면 ✨ 응답됐어요!로 남겨 보세요. 기다린 날만큼의 감사도 함께 쌓여요.');
      } else {
        html += '<div class="prayer-list">' + got.map(prayerCard).join('') + '</div>';
      }
      return html;
    }

    html += scopeHelp(ui.prayerScope);
    html += '<button type="button" class="btn btn-primary btn-block" data-action="open-sheet" data-sheet="prayer" data-scope="' + ui.prayerScope + '">＋ 기도 제목 올리기</button>';

    var list = prayersForScope(ui.prayerScope);
    var title = ui.prayerScope === 'private' ? '🔒 나만 보기' : (ui.prayerScope === 'mokjang' ? '🏡 우리 ' + grpEsc() + ' 기도 제목' : '🌏 함께 기도');
    html += '<h3 class="list-title">' + title + ' <small>' + list.length + '개</small></h3>';

    if (ui.prayerScope === 'mokjang' && !myMokjang()) {
      html += emptyBox('🏡', '아직 ' + grp() + '에 참여하지 않았어요', grp() + '에 참여하면 우리 ' + grp() + ' 식구들과 기도 제목을 나눌 수 있어요.');
      html += '<button type="button" class="btn btn-secondary btn-block" data-action="open-sheet" data-sheet="join">초대코드로 참여하기 (데모: ' + esc(APP_CONFIG.demoInviteCode) + ')</button>';
    } else if (!list.length) {
      html += emptyBox('🙏', '아직 기도 제목이 없어요', '기도 제목을 올리면 이곳에 모여요.');
    } else {
      html += '<div class="prayer-list">' + list.map(prayerCard).join('') + '</div>';
    }
    return html;
  }

  /* ---------- 목장 (House-Church Secret Rooms) ---------- */

  function demoMokjangName() {
    var m = S.mokjangs.filter(function (x) { return x.id === APP_CONFIG.demoMokjangId; })[0];
    return m ? m.name : '데모 방';
  }

  function mokjangIntro() {
    var g = grp();
    var html = '';
    if (!community()) {
      html += '<section class="card mj-hero">' +
        '<span class="mj-hero-emoji" aria-hidden="true">⛪</span>' +
        '<h2>우리 교회 · 공동체를 먼저 알려 주세요</h2>' +
        '<p>우리 교회(공동체) 이름을 정하면 앱 전체에 그 이름이 보이고, ' + esc(g) + ' 초대코드도 여기서 만들 수 있어요.</p>' +
        '<button type="button" class="btn btn-primary btn-block" data-action="open-sheet" data-sheet="community" data-mode="setup">⛪ 우리 교회 · 공동체 설정하기</button>' +
        '<button type="button" class="btn btn-ghost btn-block" data-action="open-sheet" data-sheet="community" data-mode="join">초대코드로 이미 있는 공동체에 참여</button>' +
      '</section>';
    }
    html += '<section class="card mj-hero">' +
      '<span class="mj-hero-emoji" aria-hidden="true">🏡</span>' +
      '<h2>우리 ' + esc(g) + '</h2>' +
      '<p>' + esc(g) + josa(g, 'eun') + ' 함께 모여 말씀을 나누고, 서로의 형편을 위해 기도하는 작은 공동체예요. ' + esc(grpEul()) + ' 새로 만들거나 초대코드로 참여해 보세요.</p>' +
      '<div class="banner-demo" style="text-align:left"><span aria-hidden="true">🧪</span><span>지금은 <strong>' + esc(APP_CONFIG.phaseLabel) + ' 데모 모드</strong>예요. 데모 초대코드 <code>' + esc(APP_CONFIG.demoInviteCode) + '</code> 로 예시 공동체의 ‘' + esc(demoMokjangName()) + '’에 참여해 볼 수 있어요.</span></div>' +
      '<button type="button" class="btn btn-primary btn-block" data-action="open-sheet" data-sheet="join">초대코드로 참여하기</button>' +
      '<button type="button" class="btn btn-secondary btn-block" data-action="open-sheet" data-sheet="create_mokjang">새 ' + esc(g) + ' 만들기</button>' +
      loginPillHtml() +
      '<div class="share-block" id="mokjang-share"><h3 class="share-head">📤 ' + esc(APP_CONFIG.appName) + ' 초대하기</h3>' +
        shareCardHtml({ key: 'mokjang-intro', text: '매일 말씀·기도·나눔을 함께하는 무료 신앙 웹앱 ‘' + APP_CONFIG.appName + '’을 함께해요. ' + g + ' 식구들과 초대코드로 함께해요.' }) +
      '</div>' +
    '</section>';
    return html;
  }

  function mokjangPrayers(mk) {
    var list = S.prayer_requests.filter(function (p) { return p.visibility === 'mokjang' && p.mokjang_id === mk.id; }).sort(byCreatedDesc);
    var g = grpEsc();
    var html = '<div class="btn-row"><button type="button" class="btn btn-primary" data-action="open-sheet" data-sheet="prayer" data-scope="mokjang">＋ ' + g + ' 기도 제목 올리기</button></div>';
    html += list.length ? '<div class="prayer-list">' + list.map(prayerCard).join('') + '</div>'
      : emptyBox('🙏', '아직 ' + g + ' 기도 제목이 없어요', '우리 ' + g + '의 첫 기도 제목을 올려 보세요.');
    return html;
  }

  function mokjangFeed(mk) {
    var list = S.transcription_logs.filter(function (l) { return l.share_to_mokjang && l.mokjang_id === mk.id; }).sort(byCreatedDesc);
    var html = '<div class="btn-row"><button type="button" class="btn btn-primary" data-action="open-sheet" data-sheet="transcription" data-share="1">＋ 내 필사 나누기</button></div>';
    html += list.length ? '<div class="log-list">' + list.map(function (l) { return transcriptionCard(l, true); }).join('') + '</div>'
      : emptyBox('📖', '아직 나눔이 없어요', '필사한 말씀을 ' + grpEsc() + ' 식구들과 나눠 보세요.');
    return html;
  }

  function mokjangLinks(mk) {
    var list = S.study_links.filter(function (l) { return l.mokjang_id && l.mokjang_id === mk.id; }).sort(byCreatedDesc);
    var g = grpEsc();
    var html = '<div class="btn-row"><button type="button" class="btn btn-primary" data-action="open-sheet" data-sheet="study_link" data-scope="mokjang">＋ ' + g + ' 라이브·모임 링크 추가</button></div>';
    html += list.length ? '<div class="link-list">' + list.map(studyLinkCard).join('') + '</div>'
      : emptyBox('📺', '등록된 모임 링크가 없어요', g + ' 모임을 유튜브 라이브로 함께할 때 링크를 등록해 보세요.');
    return html;
  }

  function mokjangMembers(mk) {
    var mems = S.mokjang_members.filter(function (m) { return m.mokjang_id === mk.id; }).sort(function (a, b) {
      return (b.role === 'leader' ? 1 : 0) - (a.role === 'leader' ? 1 : 0);
    });
    var memberWord = grpMember();
    var rows = mems.map(function (m) {
      var nm = m.display_name || '성도';
      var isMe = m.user_id === myId();
      return '<div class="member-row">' +
        '<span class="avatar" aria-hidden="true">' + esc(nm.slice(0, 1)) + '</span>' +
        '<span class="member-name">' + esc(nm) + (isMe ? ' <span class="mine-chip">나</span>' : '') + '</span>' +
        '<span class="member-side">' +
          (m.role === 'leader' ? '<span class="badge badge-gold">' + esc(grpLeaderWord()) + '</span>' : '<span class="chip-soft">' + esc(memberWord) + '</span>') +
          (!isMe ? '<button type="button" class="enc-btn" data-action="encourage" data-to-user="' + esc(m.user_id || '') + '" data-to-name="' + esc(nm) + '" data-mokjang="' + esc(mk.id) + '" aria-label="' + esc(nm) + '님께 응원 쪽지 보내기">🤍 오늘 기도했어요</button>' : '') +
        '</span>' +
      '</div>';
    }).join('');
    return '<section class="card">' +
      '<h3 class="list-title" style="margin:0 0 4px">👥 함께하는 ' + esc(memberWord) + ' <small>' + mems.length + '명</small></h3>' +
      '<p class="muted-small" style="margin:0 0 6px">🤍 ‘오늘 기도했어요’를 누르면 그분께 몰래 응원 쪽지가 조용히 전해져요.</p>' +
      (rows || emptyBox('👥', '아직 ' + esc(memberWord) + josa(memberWord, 'i') + ' 없어요', '초대코드를 알려 주면 식구들이 들어올 수 있어요.')) +
      '<p class="muted-small" style="margin-top:8px">데모 모드에서는 이 기기에서 함께하는 사람만 보여요. 실제 ' + esc(memberWord) + ' 목록은 Supabase 연결 후 서버에서 불러옵니다.</p>' +
    '</section>';
  }

  // 몰래 응원 쪽지함 — 받은 쪽지와 보낸 쪽지를 모아 봅니다 (기본 비공개)
  function mokjangNotes(mk) {
    var all = S.encouragement_notes || [];
    var recv = all.filter(function (n) { return n.to_user_id === myId(); }).sort(byCreatedDesc);
    var sent = all.filter(function (n) { return n.from_user_id === myId(); }).sort(byCreatedDesc);

    function card(n, isSent) {
      var who = isSent ? (n.to_name || '성도') : (n.from_name || '성도');
      var head = isSent
        ? '→ ' + esc(who) + '님께 보낸 쪽지'
        : '← ' + esc(who) + ' 님이 보내 주셨어요';
      return '<div class="enc-item' + (n.is_sample ? ' is-sample' : '') + '">' +
        '<span class="enc-ava" aria-hidden="true">' + esc(String(who).slice(0, 1)) + '</span>' +
        '<div class="enc-main">' +
          '<div class="enc-who">' + head + ' · ' + esc(relTime(n.created_at)) + (n.is_sample ? ' <span class="sample-chip">예시</span>' : '') + '</div>' +
          '<div class="enc-body">' + esc(n.body) + '</div>' +
        '</div>' +
        (isSent ? '<button type="button" class="icon-del" aria-label="이 쪽지 삭제" data-action="del" data-collection="encouragement_notes" data-id="' + esc(n.id) + '">✕</button>' : '') +
      '</div>';
    }

    var html = '<div class="btn-row"><button type="button" class="btn btn-secondary" data-action="mokjang-sub" data-sub="members">👥 ' + grpEsc() + ' 식구 보기 · 응원 쪽지 보내기</button></div>';
    html += '<section class="card enc-card">' +
      '<h3 class="list-title" style="margin:0 0 2px">💌 받은 응원 쪽지 <small>' + recv.length + '장</small></h3>' +
      (recv.length ? recv.map(function (n) { return card(n, false); }).join('')
        : '<p class="muted-small">아직 받은 응원 쪽지가 없어요. ‘우리 ' + grpEsc() + '’ 식구들이 오늘 기도 중에 생각나면 이곳에 조용히 닿아요.</p>') +
    '</section>';
    html += '<section class="card enc-card">' +
      '<h3 class="list-title" style="margin:0 0 2px">📮 내가 보낸 응원 쪽지 <small>' + sent.length + '장</small></h3>' +
      (sent.length ? sent.map(function (n) { return card(n, true); }).join('')
        : '<p class="muted-small">아직 보낸 응원 쪽지가 없어요. ‘👥 ' + grpEsc() + ' 식구’나 기도 제목 카드에서 🤍 응원 쪽지를 한 번 눌러 보세요.</p>') +
    '</section>';
    html += '<p class="muted-small">🤫 응원 쪽지는 보낸 사람과 받은 사람만 조용히 보는 ‘몰래 응원’이에요. 지금은 이 기기에만 저장되고, Supabase 연결 후 서로의 쪽지함에 전해져요.</p>';
    return html;
  }

  async function sendEncouragement(toUserId, toName, mokjangId) {
    var who = String(toName || '').trim() || '성도';
    if (toUserId && toUserId === myId()) return;
    var body = who + '님, 오늘 기도 중에 생각나서 기도했어요 🤍';
    await dbAdd('encouragement_notes', {
      id: uid('en'), community_id: (S.profile.community_id || null), mokjang_id: mokjangId || null,
      from_user_id: myId(), from_name: myName(), to_user_id: toUserId || null, to_name: who,
      body: body, is_sample: false, created_at: new Date().toISOString()
    });
    render();
    toast('🤍 ' + who + '님께 응원 쪽지를 남겼어요.');
  }

  function viewMokjang() {
    var mk = myMokjang();
    if (!mk) return mokjangIntro() + fellowshipSectionHtml();
    var g = grpEsc();
    var memberWord = grpMember();

    var html = '<section class="card mj-card">' +
      '<div class="mj-top"><span class="badge badge-gold">🏡 나의 ' + g + '</span>' + (mk.is_demo ? '<span class="sample-chip">데모</span>' : '') + '</div>' +
      '<h2 class="mj-name">' + esc(mk.name) + '</h2>' +
      (mk.description ? '<p class="mj-desc">' + esc(mk.description) + '</p>' : '') +
      '<div class="invite-row">' +
        '<div><span>초대코드</span><strong class="invite-code">' + esc(mk.invite_code) + '</strong></div>' +
        '<button type="button" class="btn btn-secondary btn-small" data-action="copy-invite" data-code="' + esc(mk.invite_code) + '">복사</button>' +
      '</div>' +
      '<div class="share-block mj-share" id="mokjang-invite-share"><h3 class="share-head">📤 ' + esc(APP_CONFIG.appName) + ' 초대 안내</h3>' +
        shareCardHtml({ key: 'mokjang-invite', text: '우리 ' + grp() + ' ‘' + mk.name + '’ 함께해요 — 초대코드 ' + mk.invite_code + ' · 무료 신앙 웹앱 ‘' + APP_CONFIG.appName + '’', compact: true }) +
      '</div>' +
      '<div class="mj-actions">' +
        '<button type="button" class="btn btn-ghost btn-small" data-action="open-sheet" data-sheet="join">초대코드로 참여</button>' +
        '<button type="button" class="btn btn-ghost btn-small" data-action="open-sheet" data-sheet="create_mokjang">새 ' + g + ' 만들기</button>' +
        '<button type="button" class="btn btn-ghost btn-small" data-action="leave-mokjang">' + g + ' 나가기</button>' +
      '</div>' +
    '</section>';

    html += '<div class="banner-demo"><span aria-hidden="true">🧪</span><span>실제 ' + esc(memberWord) + '끼리 실시간으로 주고받는 공유는 무료 DB(Supabase) 연결 후 켜집니다. 지금은 이 기기에만 저장되는 <strong>데모 모드</strong>예요.</span></div>';

    html += chipRow([
      { key: 'prayers', label: '🙏 ' + g + ' 기도' },
      { key: 'feed', label: '📖 말씀·필사 나눔' },
      { key: 'links', label: '📺 라이브·모임' },
      { key: 'calendar', label: '📅 일정표' },
      { key: 'order', label: '📋 예배 순서' },
      { key: 'community', label: '💬 나눔방' },
      { key: 'fellowship', label: '🤝 모임·선교회' },
      { key: 'members', label: '👥 ' + esc(memberWord) },
      { key: 'notes', label: '💌 응원 쪽지' }
    ], ui.mokjangSub, 'mokjang-sub', 'sub');

    if (ui.mokjangSub === 'prayers') html += mokjangPrayers(mk);
    else if (ui.mokjangSub === 'feed') html += mokjangFeed(mk);
    else if (ui.mokjangSub === 'links') html += mokjangLinks(mk);
    else if (ui.mokjangSub === 'calendar') {
      html += '<p class="subview-sub">우리 교회 전체 일정과 우리 ' + g + ' 일정을 함께 봐요. 일정이 있는 날에는 달력에 점(●)이 찍혀요.</p>';
      html += churchCalendarHtml();
    }
    else if (ui.mokjangSub === 'order') {
      html += '<p class="subview-sub">이번 주 예배 순서표(주보)예요. 공동체 모두 함께 보는 순서라 개인 사연·연락처는 적지 마세요.</p>';
      html += worshipOrderBody();
    }
    else if (ui.mokjangSub === 'fellowship') html += fellowshipSectionHtml();
    else if (ui.mokjangSub === 'community') html += communityHtml(true);
    else if (ui.mokjangSub === 'notes') html += mokjangNotes(mk);
    else html += mokjangMembers(mk);

    return html;
  }

  /* ---------- 선교·찬양 (Missions & Worship) ---------- */

  function viewMission() {
    var chips = chipRow([
      { key: 'mission', label: '🌍 선교 소식' },
      { key: 'worship', label: '🎵 찬양 · 힐링보이스' }
    ], ui.missionSub, 'mission-sub', 'sub');
    return chips + (ui.missionSub === 'mission' ? missionView() : worshipView());
  }

  function missionCard(m) {
    var prayers = S.mission_prayers.filter(function (x) { return x.mission_id === m.id; });
    var did = prayers.some(function (x) { return x.user_id === myId(); });
    return '<article class="card mission-card' + (m.is_sample ? ' is-sample' : '') + '">' +
      '<div class="mission-head">' +
        (m.field_name ? '<span class="chip-soft">🌍 ' + esc(m.field_name) + '</span>' : '') +
        (m.is_sample ? '<span class="sample-chip">예시</span>' : '') +
      '</div>' +
      '<h3 class="mission-title">' + esc(m.title) + '</h3>' +
      '<p class="mission-body">' + esc(m.body) + '</p>' +
      '<div class="mission-foot">' + (m.missionary_name ? esc(m.missionary_name) + ' · ' : '') + (m.update_date ? esc(fmtDateKo(m.update_date)) + ' 소식' : '') + '</div>' +
      '<div class="mission-actions">' +
        '<button type="button" class="amen-btn is-gold' + (did ? ' is-on' : '') + '" data-action="mission-pray" data-id="' + esc(m.id) + '" aria-pressed="' + (did ? 'true' : 'false') + '">🙏 기도 후원하기 <span class="amen-count">' + prayers.length + '</span></button>' +
        (m.official_url
          ? '<a class="btn btn-secondary btn-small" href="' + esc(m.official_url) + '" target="_blank" rel="noopener noreferrer">공식 안내 페이지 열기 ↗</a>'
          : '<span class="muted-small">공식 안내 링크는 아직 없어요</span>') +
      '</div>' +
      ((m.user_id === myId() || m.is_sample) ? '<div style="display:flex;justify-content:flex-end"><button type="button" class="mini-del" data-action="del" data-collection="mission_updates" data-id="' + esc(m.id) + '">✕ 삭제</button></div>' : '') +
    '</article>';
  }

  function missionView() {
    var list = S.mission_updates.slice().sort(function (a, b) {
      var da = a.update_date || '', db2 = b.update_date || '';
      if (da !== db2) return db2.localeCompare(da);
      return byCreatedDesc(a, b);
    });
    var html = '<section class="safety-box">' +
      '<strong>🛡️ 안전 안내</strong>' +
      '<span>이 앱은 후원금을 받거나 <b>계좌번호를 저장하지 않아요</b>. 후원과 참여는 반드시 교회·선교단체의 <b>공식 안내 페이지</b>를 통해서만 해 주세요. ‘기도 후원하기’는 돈이 아니라 함께 기도하는 버튼이에요.</span>' +
    '</section>';
    html += '<button type="button" class="btn btn-primary btn-block" data-action="open-sheet" data-sheet="mission">＋ 선교 소식 올리기</button>';
    html += list.length ? '<div class="prayer-list">' + list.map(missionCard).join('') + '</div>'
      : emptyBox('🌍', '아직 선교 소식이 없어요', '선교 소식과 기도 제목을 올려 보세요.');
    return html;
  }

  function catIcon(cat) {
    return cat === '힐링보이스' ? '🎧' : (cat === '설교' ? '📖' : '🎵');
  }

  function worshipCard(l) {
    var url = l.youtube_url || ('https://www.youtube.com/watch?v=' + l.youtube_id);
    var thumb = 'https://i.ytimg.com/vi/' + esc(l.youtube_id) + '/hqdefault.jpg';
    var canDel = (l.user_id === myId() || l.is_sample);
    return '<article class="yt-card' + (l.is_sample ? ' is-sample' : '') + '">' +
      '<a class="yt-link" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(l.title) + ' — 유튜브에서 보기">' +
        '<div class="yt-thumb">' +
          '<img src="' + thumb + '" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">' +
          '<span class="yt-badge">' + catIcon(l.category) + ' ' + esc(l.category || '찬양') + (l.is_sample ? ' · 예시' : '') + '</span>' +
          '<span class="yt-play" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"></path></svg></span>' +
        '</div>' +
        '<div class="yt-info">' +
          '<h3 class="yt-title">' + esc(l.title) + '</h3>' +
          '<div class="yt-meta">' + (l.channel_name ? '<span>📺 ' + esc(l.channel_name) + '</span>' : '') + '<span>YouTube 공식 영상</span></div>' +
          (l.note ? '<p class="yt-note">' + esc(l.note) + '</p>' : '') +
        '</div>' +
      '</a>' +
      '<div class="yt-foot">' +
        '<a class="go" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">▶ 유튜브에서 보기 ↗</a>' +
        (canDel ? '<button type="button" class="mini-del" data-action="del" data-collection="worship_links" data-id="' + esc(l.id) + '">✕ 삭제</button>' : '') +
      '</div>' +
    '</article>';
  }

  function worshipView() {
    var counts = { all: S.worship_links.length };
    WORSHIP_CATS.forEach(function (c) { counts[c] = S.worship_links.filter(function (l) { return l.category === c; }).length; });
    var filterItems = [{ key: 'all', label: '전체 ' + counts.all }].concat(WORSHIP_CATS.map(function (c) { return { key: c, label: c + ' ' + counts[c] }; }));
    var chips = chipRow(filterItems, ui.worshipFilter, 'worship-filter', 'cat');

    var list = S.worship_links.filter(function (l) { return ui.worshipFilter === 'all' || l.category === ui.worshipFilter; }).sort(byCreatedDesc);

    var html = '<section class="card info-card">' +
      '<h3>🎵 찬양 · 힐링보이스 나누기</h3>' +
      '<p>유튜브 <b>공식 영상 링크</b>만 모아요. 음원 파일(MP3)을 직접 올리지 않으니 저작권 걱정이 없고, 썸네일을 누르면 유튜브로 넘어가 바로 재생돼요.</p>' +
    '</section>';
    html += chips;
    html += '<button type="button" class="btn btn-primary btn-block" data-action="open-sheet" data-sheet="worship">＋ 유튜브 찬양 링크 나누기</button>';
    html += list.length ? '<div class="worship-grid">' + list.map(worshipCard).join('') + '</div>'
      : emptyBox('🎵', '아직 나눈 찬양이 없어요', '좋았던 유튜브 찬양 주소를 붙여넣어 함께 나눠 보세요.');
    return html;
  }

  /* ===========================================================================
     5-c. v0.2.4 — ⛪ 이번 주 나의 예배 생활 · 🧰 나의 하루 관리
          ✅ 오늘 할 일 · 📝 나만의 메모장 · 📅 우리 교회 일정표
     =========================================================================== */

  /* ---------- ⛪ 이번 주 나의 예배 생활 ---------- */

  // 기본 예배(WORSHIP_PRESETS) + 직접 추가한 예배를 한 목록으로 돌려줍니다.
  // 기본 예배는 worship_items 행이 있으면 그 행의 설정(켜짐/꺼짐 · 요일)을, 없으면 기본값을 씁니다.
  function worshipItemsAll() {
    var mine = (S.worship_items || []).filter(function (w) { return w.user_id === myId(); });
    var out = [];
    WORSHIP_PRESETS.forEach(function (p) {
      var row = null;
      for (var i = 0; i < mine.length; i++) {
        if (mine[i].is_preset && mine[i].preset_key === p.key) { row = mine[i]; break; }
      }
      out.push({
        id: row ? row.id : ('preset-' + p.key),
        preset_key: p.key, is_preset: true, is_custom: false,
        name: p.name, icon: p.icon,
        days: (row && Array.isArray(row.days) && row.days.length) ? row.days.map(Number) : p.days.slice(),
        time: row && row.time ? row.time : '',
        is_enabled: row ? (row.is_enabled !== false) : !!p.defaultOn,
        row: row
      });
    });
    mine.filter(function (w) { return w.is_custom; }).sort(byCreatedAsc).forEach(function (w) {
      out.push({
        id: w.id, preset_key: '', is_preset: false, is_custom: true,
        name: w.name || '예배', icon: '✝️',
        days: Array.isArray(w.days) ? w.days.map(Number) : [],
        time: w.time || '',
        is_enabled: (w.is_enabled !== false),
        row: w
      });
    });
    return out;
  }

  function activeWorshipItems() {
    return worshipItemsAll().filter(function (w) { return w.is_enabled; });
  }

  function findWorshipItem(id) {
    var all = worshipItemsAll();
    for (var i = 0; i < all.length; i++) { if (all[i].id === id) return all[i]; }
    return null;
  }

  function worshipStampOn(itemId, date) {
    return (S.worship_logs || []).some(function (l) {
      return l.item_id === itemId && l.worshipped_on === date && l.user_id === myId();
    });
  }

  function dawnChoiceFor(days) {
    var set = (days || []).map(Number).slice().sort(function (a, b) { return a - b; });
    for (var i = 0; i < DAWN_DAY_OPTIONS.length; i++) {
      var o = DAWN_DAY_OPTIONS[i].days.slice().sort(function (a, b) { return a - b; });
      if (JSON.stringify(o) === JSON.stringify(set)) return DAWN_DAY_OPTIONS[i].key;
    }
    return 'monfri';
  }

  // 이번 주(월요일 시작) 7일 날짜
  function weekDatesFromNow() {
    var now = new Date();
    var mon = startOfWeek(now);
    var out = [];
    for (var i = 0; i < 7; i++) out.push(ymd(new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + i)));
    return out;
  }

  // v0.2.5: 주간 매트릭스 왼쪽에 들어가는 짧은 이름 (한 줄에 2글자 안팠게)
  var WORSHIP_SHORT = {
    dawn: '새벽', wed_evening: '수요\n저녁', thu_praise: '목\n찬양', fri_mokjang: '금요\n목장',
    fri_allnight: '철야', sun_am: '주일\n오전', sun_pm: '주일\n오후', sun_eve: '주일\n저녁'
  };
  function worshipShortLabel(it) {
    if (it.is_preset && WORSHIP_SHORT[it.preset_key]) return WORSHIP_SHORT[it.preset_key];
    return String(it.name || '예배');
  }

  // v0.2.5: ⛪ 이번 주 나의 예배 생활 — 5개의 거대한 카드 대신 **이일規 일주일 매트릭스 표 하나**로
  //   · 머리줄: 월 · 화 · 수 · 목 · 금 · 토 · 일 (아래 작은 날짜 숫자)
  //   · 한 줄에 예배 하나 (짧은 이름) · 예배하는 날만 누를 수 있는 칸, 나머지는 —
  //   · 누르면 ⭕ · 다시 누르면 취소 · 오지 않은 날은 흐리게(disabled) · 못한 날은 빈칸(빨간 표시 없음)
  // v0.2.7: ⛪ 나의 예배 생활 — [이번 주] [이번 달] [올해] 세 가지 보기
  //   · 이번 주: 지금의 주간 매트릭스 (머리줄 월~일은 스크롤해도 위에 sticky)
  //   · 이번 달: 달력 · 날짜를 누르면 그날의 예배를 바로 ⭕/취소 · 아래에 예배별 이번 달 합계
  //   · 올해: 12달 한눈에 보기 · 달을 누르면 그 달의 ‘이번 달’ 보기로 이동 · 아래에 올해 합계

  var WS_VIEWS = [
    { key: 'week', label: '이번 주' },
    { key: 'month', label: '이번 달' },
    { key: 'year', label: '올해' }
  ];
  var WS_WD_MON = ['월', '화', '수', '목', '금', '토', '일'];
  var WORSHIP_TINY = {
    dawn: '새벽', wed_evening: '수요저녁', thu_praise: '목찬양', fri_mokjang: '금요목장',
    fri_allnight: '철야', sun_am: '주일오전', sun_pm: '주일오후', sun_eve: '주일저녁'
  };
  var TODO_NOTIFY_LABELS = ['정각', '10분 전', '30분 전'];
  var TODO_NOTIFY_MINS = [0, 10, 30];

  function worshipTinyLabel(it) {
    if (it.is_preset && WORSHIP_TINY[it.preset_key]) return WORSHIP_TINY[it.preset_key];
    return String(it.name || '예배');
  }

  function wsViewKey() {
    return (ui.wsView === 'month' || ui.wsView === 'year') ? ui.wsView : 'week';
  }

  function wsMonthStart() {
    return (ui.wsMonth && /^\d{4}-\d{2}$/.test(ui.wsMonth)) ? ui.wsMonth : monthKey(today());
  }

  function wsYearStart() {
    return (ui.wsYear && /^\d{4}$/.test(String(ui.wsYear))) ? String(ui.wsYear) : today().slice(0, 4);
  }

  // 기간(from~to · YYYY-MM-DD) 안의 내 ⭕ 기록을 예배별로 셉니다 (많은 순 → 원래 순서).
  function worshipRangeSummary(fromDs, toDs) {
    var items = worshipItemsAll();
    var byId = {};
    var i;
    for (i = 0; i < items.length; i++) byId[items[i].id] = items[i];
    var counts = {}, total = 0;
    var logs = S.worship_logs || [];
    for (i = 0; i < logs.length; i++) {
      var l = logs[i];
      if (l.user_id !== myId()) continue;
      if (!l.worshipped_on || l.worshipped_on < fromDs || l.worshipped_on > toDs) continue;
      if (!byId[l.item_id]) continue;
      counts[l.item_id] = (counts[l.item_id] || 0) + 1;
      total++;
    }
    var rows = [];
    for (i = 0; i < items.length; i++) {
      var c = counts[items[i].id] || 0;
      if (c > 0) rows.push({ item: items[i], count: c, order: i });
    }
    rows.sort(function (a, b) { return (b.count - a.count) || (a.order - b.order); });
    return { total: total, rows: rows, counts: counts, items: items };
  }

  // 기간 안 날짜별 ⭕ 개수 (달력 칸 표시용)
  function worshipDayCounts(fromDs, toDs) {
    var out = {};
    var items = worshipItemsAll();
    var known = {};
    var i;
    for (i = 0; i < items.length; i++) known[items[i].id] = true;
    var logs = S.worship_logs || [];
    for (i = 0; i < logs.length; i++) {
      var l = logs[i];
      if (l.user_id !== myId()) continue;
      if (!l.worshipped_on || l.worshipped_on < fromDs || l.worshipped_on > toDs) continue;
      if (!known[l.item_id]) continue;
      out[l.worshipped_on] = (out[l.worshipped_on] || 0) + 1;
    }
    return out;
  }

  function worshipTotalsHtml(summary, titleTxt, sumTxt, emptyTxt) {
    var html = '<div class="ws-totals" id="ws-totals">' +
      '<div class="ws-total-head"><strong>' + esc(titleTxt) + '</strong>' +
        (sumTxt ? '<span class="ws-total-sum">' + esc(sumTxt) + '</span>' : '') +
      '</div>';
    if (!summary.rows.length) {
      html += '<p class="ws-total-empty">' + esc(emptyTxt) + '</p>';
    } else {
      var max = summary.rows[0].count || 1;
      html += '<div class="ws-trows">' + summary.rows.map(function (r) {
        var pct = Math.max(10, Math.round(r.count / max * 100));
        return '<div class="ws-trow" data-ws-total-item="' + esc(r.item.preset_key || r.item.id) + '">' +
          '<span class="ws-tname">' + esc(worshipTinyLabel(r.item)) + '</span>' +
          '<span class="ws-tbar" aria-hidden="true"><i style="width:' + pct + '%"></i></span>' +
          '<span class="ws-tnum">' + r.count + '번</span>' +
        '</div>';
      }).join('') + '</div>';
    }
    html += '</div>';
    return html;
  }

  // ── 이번 주: 컴팩트 주간 매트릭스 (기존 그대로 + 머리줄 sticky) ──
  function worshipWeekBody(items, t) {
    var weekDates = weekDatesFromNow();
    var doneCount = 0;

    var headCells = weekDates.map(function (ds) {
      var d = parseYmd(ds);
      var wd = d.getDay();
      return '<span class="wm-hd' + (ds === t ? ' is-today' : '') + (wd === 0 ? ' is-sun' : '') + (wd === 6 ? ' is-sat' : '') + '" aria-hidden="true">' +
        '<span class="wm-wd">' + WD[wd] + '</span><span class="wm-date">' + d.getDate() + '</span></span>';
    }).join('');

    var rows = items.map(function (it) {
      var stamped = 0;
      var cells = weekDates.map(function (ds) {
        var d = parseYmd(ds);
        var wd = d.getDay();
        if (it.days.indexOf(wd) < 0) {
          // 예배하는 날이 아니면 — (누를 수 없는 흐린 표시)
          return '<span class="wm-off" aria-hidden="true">—</span>';
        }
        var isToday = ds === t;
        var isFuture = ds > t;
        var on = worshipStampOn(it.id, ds);
        if (on) stamped++;
        return '<button type="button" class="ws-day wm-cell' + (on ? ' is-on' : '') + (isToday ? ' is-today' : '') + (isFuture ? ' is-future' : '') + '" data-action="worship-stamp" data-id="' + esc(it.id) + '" data-date="' + ds + '" aria-pressed="' + (on ? 'true' : 'false') + '" aria-label="' + esc(it.name + ' ' + fmtMonthDayKo(ds) + (on ? ' ⭕ 표시됨 · 누르면 취소' : ' ⭕ 표시하기')) + '"' + (isFuture ? ' disabled' : '') + '>' +
          '<span class="ws-mark" aria-hidden="true">' + (on ? '⭕' : '') + '</span></button>';
      }).join('');
      doneCount += stamped;
      var shortLbl = worshipShortLabel(it).split('\n').map(esc).join('<br>');
      return '<div class="ws-item wm-row" data-worship-item="' + esc(it.preset_key || it.id) + '" role="row">' +
        '<span class="wm-name" role="rowheader"><span class="wm-short" aria-hidden="true">' + shortLbl + '</span>' +
          '<span class="sr-only">' + esc(it.name) + ' · ' + esc(weekdayText(it.days)) + (it.time ? ' · ' + esc(it.time) : '') + '</span></span>' +
        cells +
      '</div>';
    }).join('');

    var mon = parseYmd(weekDates[0]);
    var sun = parseYmd(weekDates[6]);
    var rangeTxt = (mon.getMonth() + 1) + '월 ' + mon.getDate() + '일 ~ ' + (sun.getMonth() + 1) + '월 ' + sun.getDate() + '일';
    var html = '';
    if (!items.length) {
      html += '<div class="empty promise-empty"><span class="empty-emoji" aria-hidden="true">⛪</span><strong>켜 둔 예배가 없어요</strong><span>‘⚙ 구성’에서 우리 교회 예배를 켜 보세요.</span></div>';
    } else {
      html += '<div class="wm" role="table" aria-label="이번 주 예배 생활 주간 표">' +
        '<div class="wm-row wm-head" role="row"><span class="wm-name wm-corner" aria-hidden="true"></span>' + headCells + '</div>' +
        rows +
      '</div>';
    }
    return { html: html, doneCount: doneCount, rangeTxt: rangeTxt };
  }

  // ── 이번 달: 달력 + 고른 날 예배 요약 + 예배별 합계 ──
  function worshipMonthBody(items, t) {
    var mk = wsMonthStart();
    var y = parseInt(mk.slice(0, 4), 10), mo = parseInt(mk.slice(5, 7), 10);
    var curY = parseInt(t.slice(0, 4), 10), curMo = parseInt(t.slice(5, 7), 10);
    var first = new Date(y, mo - 1, 1);
    var daysInMonth = new Date(y, mo, 0).getDate();
    var offset = (first.getDay() + 6) % 7; // 월요일 시작
    var fromDs = mk + '-01', toDs = mk + '-' + pad2(daysInMonth);
    var summary = worshipRangeSummary(fromDs, toDs);
    var dayCounts = worshipDayCounts(fromDs, toDs);

    var selDay = (ui.wsSelDay && monthKey(ui.wsSelDay) === mk && ui.wsSelDay <= t) ? ui.wsSelDay : '';
    if (ui.wsSelDay && ui.wsSelDay !== selDay) ui.wsSelDay = '';

    var cells = '';
    var b, d;
    for (b = 0; b < offset; b++) cells += '<span class="ws-md-blank" aria-hidden="true"></span>';
    for (d = 1; d <= daysInMonth; d++) {
      var ds = mk + '-' + pad2(d);
      var wd = new Date(y, mo - 1, d).getDay();
      var cnt = dayCounts[ds] || 0;
      var isFuture = ds > t;
      var lv = cnt >= 4 ? 4 : cnt >= 3 ? 3 : cnt >= 2 ? 2 : 1;
      var cls = 'ws-md' + (cnt ? ' is-on ws-lv' + lv : '') +
        (ds === t ? ' is-today' : '') + (ds === selDay ? ' is-sel' : '') + (isFuture ? ' is-future' : '') +
        (wd === 0 ? ' is-sun' : '') + (wd === 6 ? ' is-sat' : '');
      var aria = fmtMonthDayKo(ds) + (cnt ? ' · 예배 ⭕ ' + cnt + '번' : ' · 예배 ⭕ 없음') + (isFuture ? ' · 아직 오지 않은 날' : '');
      cells += '<button type="button" class="' + cls + '" data-action="ws-day" data-date="' + ds + '" data-ws-md-date="' + ds + '" aria-pressed="' + (ds === selDay ? 'true' : 'false') + '" aria-label="' + esc(aria) + '"' + (isFuture ? ' disabled' : '') + '>' +
        '<span class="ws-mdnum">' + d + '</span>' +
        (cnt ? '<span class="ws-mdcnt ' + (cnt === 1 ? 'is-one' : 'is-many') + '" aria-hidden="true">' + (cnt === 1 ? '⭕' : String(cnt)) + '</span>' : '') +
      '</button>';
    }

    var wdHtml = '<div class="ws-md-wd" aria-hidden="true">' + WS_WD_MON.map(function (w, idx) {
      return '<span' + (idx === 6 ? ' class="is-sun"' : idx === 5 ? ' class="is-sat"' : '') + '>' + w + '</span>';
    }).join('') + '</div>';

    var html = '<div class="ws-cal">' +
      '<div class="ws-nav">' +
        '<button type="button" class="ws-nav-btn" data-action="ws-month-nav" data-delta="-1" aria-label="이전 달">&lt;</button>' +
        '<strong class="ws-nav-title" id="ws-month-title">' + y + '년 ' + mo + '월</strong>' +
        '<button type="button" class="ws-nav-btn" data-action="ws-month-nav" data-delta="1" aria-label="다음 달">&gt;</button>' +
      '</div>' +
      wdHtml +
      '<div class="ws-md-grid" role="group" aria-label="' + y + '년 ' + mo + '월 예배 달력">' + cells + '</div>' +
    '</div>';

    var foot = '';
    if (!selDay || mk !== monthKey(t)) {
      foot = '<div class="ws-cal-foot">' +
        (selDay ? '' : '<span class="ws-hint">날짜를 누르면 그날의 예배를 볼 수 있어요.</span>') +
        (mk !== monthKey(t) ? '<button type="button" class="mini-btn ws-now-btn" data-action="ws-month-today">이번 달 보기</button>' : '') +
      '</div>';
    }
    html += foot;

    if (selDay) {
      var selWd = parseYmd(selDay).getDay();
      var chips = [];
      for (var q = 0; q < items.length; q++) {
        var it = items[q];
        var on = worshipStampOn(it.id, selDay);
        var scheduled = it.is_enabled && it.days.indexOf(selWd) >= 0;
        if (!scheduled && !on) continue;
        chips.push({ item: it, on: on });
      }
      var dayCnt = dayCounts[selDay] || 0;
      html += '<div class="ws-daybox" id="ws-daybox" data-date="' + selDay + '">' +
        '<div class="ws-daybox-head"><strong class="ws-daybox-date">📌 ' + esc(fmtMonthDayKo(selDay)) + '</strong>' +
          '<span class="ws-daybox-cnt">⭕ ' + dayCnt + '번</span></div>' +
        (chips.length
          ? '<div class="ws-daychips">' + chips.map(function (c) {
              var nm = c.item.name || '예배';
              return '<button type="button" class="ws-wchip' + (c.on ? ' is-on' : '') + '" data-action="worship-stamp" data-id="' + esc(c.item.id) + '" data-date="' + selDay + '" aria-pressed="' + (c.on ? 'true' : 'false') + '" aria-label="' + esc(nm + ' ' + fmtMonthDayKo(selDay) + (c.on ? ' ⭕ 표시됨 · 누르면 취소' : ' ⭕ 표시하기')) + '">' +
                '<span class="ws-wmark" aria-hidden="true">' + (c.on ? '⭕' : '○') + '</span><span class="ws-wname">' + esc(nm) + '</span></button>';
            }).join('') + '</div>'
          : '<p class="ws-daybox-none">이 날은 예배 일정이 없어요.</p>') +
      '</div>';
    }

    var periodTxt = (y === curY ? mo + '월' : y + '년 ' + mo + '월');
    html += worshipTotalsHtml(summary, (y === curY ? mo + '월' : y + '년 ' + mo + '월') + ' 예배별 합계',
      '총 ⭕ ' + summary.total + '번', '아직 ' + periodTxt + '에 찍은 ⭕가 없어요. 날짜를 눌러 예배를 표시해 보세요.');
    return {
      html: html,
      badge: periodTxt + ' · ⭕ ' + summary.total + '번',
      title: (y === curY && mo === curMo) ? '⛪ 이번 달 나의 예배 생활' : '⛪ ' + y + '년 ' + mo + '월 나의 예배 생활',
      aria: y + '년 ' + mo + '월 나의 예배 생활'
    };
  }

  // ── 올해: 12달 한눈에 + 올해 합계 ──
  function worshipYearBody(items, t) {
    var y = wsYearStart();
    var curY = t.slice(0, 4);
    var fromDs = y + '-01-01', toDs = y + '-12-31';
    var summary = worshipRangeSummary(fromDs, toDs);
    var dayCounts = worshipDayCounts(fromDs, toDs);
    var monthCounts = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    Object.keys(dayCounts).forEach(function (ds) {
      var m = parseInt(ds.slice(5, 7), 10);
      if (m >= 1 && m <= 12) monthCounts[m - 1] += dayCounts[ds];
    });
    var maxM = Math.max.apply(null, monthCounts.concat([1]));
    var tiles = '';
    for (var m = 1; m <= 12; m++) {
      var cnt = monthCounts[m - 1];
      var ratio = cnt / maxM;
      var lv = cnt ? (ratio > 0.75 ? 4 : ratio > 0.5 ? 3 : ratio > 0.25 ? 2 : 1) : 0;
      var ymk = y + '-' + pad2(m);
      var isCur = (y === curY && m === parseInt(t.slice(5, 7), 10));
      var cls = 'ws-ym' + (cnt ? ' is-on ws-lv' + lv : '') + (isCur ? ' is-current' : '');
      tiles += '<button type="button" class="' + cls + '" data-action="ws-year-month" data-month="' + ymk + '" aria-label="' + esc(y + '년 ' + m + '월 · ⭕ ' + cnt + '번 · 이 달 보기') + '">' +
        '<span class="ws-ym-name">' + m + '월</span>' +
        '<span class="ws-ym-num">' + cnt + '<span class="ws-ym-unit">번</span></span>' +
        '<span class="ws-ym-bar" aria-hidden="true"><i style="width:' + (cnt ? Math.max(10, Math.round(ratio * 100)) : 0) + '%"></i></span>' +
      '</button>';
    }
    var html = '<div class="ws-year">' +
      '<div class="ws-nav">' +
        '<button type="button" class="ws-nav-btn" data-action="ws-year-nav" data-delta="-1" aria-label="이전 해">&lt;</button>' +
        '<strong class="ws-nav-title" id="ws-year-title">' + y + '년</strong>' +
        '<button type="button" class="ws-nav-btn" data-action="ws-year-nav" data-delta="1" aria-label="다음 해">&gt;</button>' +
      '</div>' +
      '<div class="ws-ygrid" role="group" aria-label="' + y + '년 예배 달력 (12달)">' + tiles + '</div>' +
    '</div>';
    html += '<div class="ws-cal-foot"><span class="ws-hint">달을 누르면 그 달의 예배를 한눈에 볼 수 있어요.</span>' +
      (y !== curY ? '<button type="button" class="mini-btn ws-now-btn" data-action="ws-year-today">올해 보기</button>' : '') + '</div>';
    html += '<p class="ws-ysum"><strong>' + (y === curY ? '올해 총' : y + '년 총') + ' <span class="ws-ysum-big">⭕ ' + summary.total + '번</span></strong></p>';
    html += worshipTotalsHtml(summary, '예배별 ' + (y === curY ? '올해' : y + '년') + ' 합계', '',
      '아직 ' + y + '년에 찍은 ⭕가 없어요. 달을 눌러 예배를 표시해 보세요.');
    return {
      html: html,
      badge: y + '년 · ⭕ ' + summary.total + '번',
      title: (y === curY) ? '⛪ 올해 나의 예배 생활' : '⛪ ' + y + '년 나의 예배 생활',
      aria: y + '년 나의 예배 생활'
    };
  }

  function worshipLifeCard() {
    var t = today();
    var view = wsViewKey();
    var items = activeWorshipItems();
    var title = '⛪ 이번 주 나의 예배 생활', badge = '', aria = '', body = '';

    if (view === 'month') {
      var mb = worshipMonthBody(items, t);
      body = mb.html; badge = mb.badge; title = mb.title; aria = mb.aria;
    } else if (view === 'year') {
      var yb = worshipYearBody(items, t);
      body = yb.html; badge = yb.badge; title = yb.title; aria = yb.aria;
    } else {
      var wb = worshipWeekBody(items, t);
      body = wb.html; badge = '이번 주 ⭕ ' + wb.doneCount + '번'; aria = '이번 주 나의 예배 생활 · ' + wb.rangeTxt;
    }

    var tabs = '<div class="ws-tabs" role="tablist" aria-label="예배 생활 기간 고르기">' + WS_VIEWS.map(function (v) {
      var on = (v.key === view);
      return '<button type="button" role="tab" class="ws-tab' + (on ? ' is-active' : '') + '" aria-selected="' + (on ? 'true' : 'false') + '" data-action="ws-view" data-view="' + v.key + '">' + v.label + '</button>';
    }).join('') + '</div>';

    var html = '<section class="card worship-card" id="worship-card" data-ws-view="' + view + '" aria-label="' + esc(aria) + '">' +
      '<div class="wcard-head"><h2>' + esc(title) + '</h2></div>' +
      tabs +
      '<div class="worship-actions">' +
        '<span class="wm-count" title="' + esc(aria) + '">' + esc(badge) + '</span>' +
        '<button type="button" class="btn btn-secondary btn-small ws-act" data-action="open-sheet" data-sheet="worship_item" aria-label="예배 직접 추가">＋ 추가</button>' +
        '<button type="button" class="btn btn-ghost btn-small ws-act" data-action="open-sheet" data-sheet="worship_config" aria-label="예배 구성하기">⚙ 구성</button>' +
      '</div>' +
      body +
    '</section>';
    return html;
  }

  // 예배/날짜 칸을 누르면 ⭕ 추가 · 다시 누르면 깔끔하게 취소 (못한 날은 아무 표시도 하지 않아요)
  async function toggleWorshipStamp(itemId, date) {
    var item = findWorshipItem(itemId);
    if (!item) return;
    var ds = String(date || '');
    if (ds > today()) { toast('아직 오지 않은 날이에요. 그날이 오면 ⭕ 표시할 수 있어요.'); return; }
    var existing = null;
    var logs = S.worship_logs || [];
    for (var i = 0; i < logs.length; i++) {
      if (logs[i].item_id === itemId && logs[i].worshipped_on === ds && logs[i].user_id === myId()) { existing = logs[i]; break; }
    }
    // v0.2.7: 이미 찍은 ⭕는 예배를 꺼 두었거나 요일이 바뀌었어도 취소할 수 있게 먼저 지웁니다
    if (existing) {
      await dbRemove('worship_logs', existing.id);
      render();
      toast('⭕ 표시를 지웠어요.');
      return;
    }
    if (!item.is_enabled) return;
    if (item.days.indexOf(parseYmd(ds).getDay()) < 0) return;
    var realId = itemId;
    if (item.is_preset && !item.row) {
      // 기본 예배를 처음 누르면 이 기기의 설정 행을 하나 만들어 둡니다 (Supabase 에서도 진짜 id 가 생겨요)
      var nowIso = new Date().toISOString();
      var saved = await dbAdd('worship_items', {
        id: uid('wi'), user_id: myId(), preset_key: item.preset_key, name: item.name, days: item.days, time: '',
        is_preset: true, is_enabled: true, is_custom: false, is_sample: false, created_at: nowIso, updated_at: nowIso
      });
      realId = saved.id;
    }
    await dbAdd('worship_logs', {
      id: uid('wlg'), user_id: myId(), item_id: realId, worshipped_on: ds, is_sample: false, created_at: new Date().toISOString()
    });
    var itemNow = findWorshipItem(realId);
    render();
    toast('⭕ ' + ((itemNow && itemNow.name) || item.name) + ' — 은혜로운 예배였길 바라요.');
  }

  /* ---------- 🧰 나의 하루 관리 (홈 바로가기) ---------- */

  function todoSummary() {
    var t = today();
    var mine = (S.personal_todos || []).filter(function (x) { return x.user_id === myId(); });
    var todayAll = mine.filter(function (x) { return x.todo_date === t; }).length;
    var todayUndone = mine.filter(function (x) { return x.todo_date === t && !x.is_done; }).length;
    var upCnt = mine.filter(function (x) { return x.todo_date > t && !x.is_done; }).length;
    if (!todayAll && !upCnt) return '아직 할 일이 없어요 · 가볍게 시작해 보세요';
    return '오늘 ' + todayUndone + '개' + (todayAll && todayUndone !== todayAll ? ' (완료 ' + (todayAll - todayUndone) + ')' : '') + ' · 예정 ' + upCnt + '개';
  }

  function notesSummary() {
    var n = (S.personal_notes || []).filter(function (x) { return x.user_id === myId(); }).length;
    return n ? '메모 ' + n + '개 · 최근 고친 순서' : '첫 메모를 적어 보세요';
  }

  function calSummary() {
    var mk = monthKey(today());
    var n = calEvents().filter(function (e) { return monthKey(e.event_date) === mk; }).length;
    return '이번 달 일정 ' + n + '개 · 달력 보기';
  }

  // v0.2.8: 🗓️ 내 일정표 — 홈 ‘나의 하루 관리’의 한 줄 요약
  function myCalSummary() {
    var cals = myCalendars();
    if (!cals.length) return '직장·학교·동아리 등 나만의 일정표 · 추가하기';
    var mk = monthKey(today());
    var n = 0;
    cals.forEach(function (c) {
      n += personalCalEvents(c.id).filter(function (e) { return monthKey(e.event_date) === mk; }).length;
    });
    var names = cals.map(function (c) { return c.name; });
    return names.slice(0, 3).join(' · ') + (names.length > 3 ? ' 외 ' + (names.length - 3) + '개' : '') + ' · 이번 달 일정 ' + n + '개';
  }

  function dayHubCard() {
    return '<section class="card dayhub-card" id="dayhub-card">' +
      '<div class="card-head"><h2>🧰 나의 하루 관리</h2><span>🔒 나만 보기</span></div>' +
      '<div class="dayhub-list">' +
        '<button type="button" class="dayhub-btn dh-sky" data-action="today-sub" data-sub="todos"><span class="dh-ico" aria-hidden="true">✅</span><span class="dh-text"><strong>오늘 할 일 · 일정</strong><span>' + esc(todoSummary()) + '</span></span><span class="dh-go" aria-hidden="true">›</span></button>' +
        '<button type="button" class="dayhub-btn dh-gold" data-action="today-sub" data-sub="notes"><span class="dh-ico" aria-hidden="true">📝</span><span class="dh-text"><strong>나만의 메모장</strong><span>' + esc(notesSummary()) + '</span></span><span class="dh-go" aria-hidden="true">›</span></button>' +
        '<button type="button" class="dayhub-btn dh-sage" data-action="today-sub" data-sub="calendar"><span class="dh-ico" aria-hidden="true">📅</span><span class="dh-text"><strong>우리 교회 일정표</strong><span>' + esc(calSummary()) + '</span></span><span class="dh-go" aria-hidden="true">›</span></button>' +
        '<button type="button" class="dayhub-btn dh-rose" data-action="today-sub" data-sub="mycal"><span class="dh-ico" aria-hidden="true">🗓️</span><span class="dh-text"><strong>내 일정표</strong><span>' + esc(myCalSummary()) + '</span></span><span class="dh-go" aria-hidden="true">›</span></button>' +
      '</div>' +
    '</section>';
  }

  /* ---------- ‘오늘’ 탭의 하위 화면 (뒤로 가기 한 번으로 홈) ---------- */

  function subviewHead(title) {
    return '<div class="subview-head">' +
      '<button type="button" class="btn btn-ghost btn-small subview-back" data-action="today-sub" data-sub="main">← 오늘로</button>' +
      '<h1 class="subview-title">' + title + '</h1>' +
    '</div>';
  }

  function privacyNote(text) {
    return '<div class="privacy-note"><span class="priv-badge">🔒 나만 보기</span><span>' + esc(text) + '</span></div>';
  }

  function viewTodaySub() {
    if (ui.todaySub === 'todos') return todosView();
    if (ui.todaySub === 'notes') return notesView();
    if (ui.todaySub === 'calendar' || ui.todaySub === 'mycal') return calendarView();
    if (ui.todaySub === 'community') return communityView();
    if (ui.todaySub === 'pastor') return pastorView();
    // ── v0.3.0 ──
    if (ui.todaySub === 'choir') return choirView();
    if (ui.todaySub === 'school') return schoolView();
    if (ui.todaySub === 'service') return serviceView();
    if (ui.todaySub === 'order') return worshipOrderView();
    return viewToday();
  }

  /* ---------- ✅ 나의 오늘 할 일 · 개인 일정 (🔒 나만 보기) ---------- */

  function myTodos() {
    return (S.personal_todos || []).filter(function (x) { return x.user_id === myId(); });
  }

  function findTodo(id) {
    var arr = S.personal_todos || [];
    for (var i = 0; i < arr.length; i++) { if (arr[i].id === id) return arr[i]; }
    return null;
  }

  function todoSort(a, b) {
    var da = a.todo_date || '', db = b.todo_date || '';
    if (da !== db) return da.localeCompare(db);
    var ta = a.todo_time || '99:99', tb = b.todo_time || '99:99';
    if (ta !== tb) return ta.localeCompare(tb);
    return String(a.created_at || '').localeCompare(String(b.created_at || ''));
  }

  function todosFiltered() {
    var t = today();
    var mine = myTodos();
    if (ui.todoFilter === 'upcoming') return mine.filter(function (x) { return x.todo_date > t && !x.is_done; }).sort(todoSort);
    if (ui.todoFilter === 'done') return mine.filter(function (x) { return x.is_done; }).sort(function (a, b) { return String(b.done_at || b.todo_date || '').localeCompare(String(a.done_at || a.todo_date || '')); });
    return mine.filter(function (x) { return x.todo_date === t; }).sort(todoSort);
  }

  function todoItemHtml(x) {
    var t = today();
    var overdue = !x.is_done && x.todo_date < t;
    var beforeMin = (Number(x.notify_before) === 10 || Number(x.notify_before) === 30) ? Number(x.notify_before) : 0;
    var beforeTxt = beforeMin === 0 ? '정각' : (beforeMin + '분 전');
    // v0.2.7: 시간이 있는 할 일에는 🔔 알림 켜기/끄기 칩을 바로 보여 줍니다
    var bell = x.todo_time
      ? '<button type="button" class="todo-bell' + (x.notify ? ' is-on' : '') + '" data-action="todo-notify" data-id="' + esc(x.id) + '" aria-pressed="' + (x.notify ? 'true' : 'false') + '" aria-label="' + esc((x.title || '할 일') + ' 알림 ' + (x.notify ? '끄기 · ' + beforeTxt + ' 알림' : '켜기')) + '">' + (x.notify ? '🔔 알림 켬' : '🔕 알림 끔') + '</button>'
      : '';
    return '<article class="todo-item' + (x.is_done ? ' is-done' : '') + '" data-todo-id="' + esc(x.id) + '">' +
      '<div class="todo-row">' +
        '<button type="button" class="todo-check' + (x.is_done ? ' is-on' : '') + '" data-action="todo-toggle" data-id="' + esc(x.id) + '" aria-pressed="' + (x.is_done ? 'true' : 'false') + '" aria-label="' + (x.is_done ? '완료 표시 풀기' : '완료 표시하기') + '">' + (x.is_done ? '✓' : '') + '</button>' +
        '<div class="todo-main">' +
          '<h3 class="todo-title">' + esc(x.title) + '</h3>' +
          '<div class="todo-meta">' +
            '<span class="todo-date">📅 ' + esc(fmtMonthDayKo(x.todo_date)) + (overdue ? ' · 지난 날' : '') + '</span>' +
            (x.todo_time ? '<span class="todo-time">🕘 ' + esc(x.todo_time) + (x.notify ? ' · ' + beforeTxt : '') + '</span>' : '') +
            (x.is_done ? '<span class="todo-badge">✓ 완료</span>' : '') +
            bell +
          '</div>' +
          (x.memo ? '<p class="todo-memo">' + esc(x.memo) + '</p>' : '') +
        '</div>' +
      '</div>' +
      '<div class="todo-acts">' +
        '<button type="button" class="mini-btn todo-ics-btn" data-action="todo-ics" data-id="' + esc(x.id) + '">📅 캘린더에 담기 (.ics)</button>' +
        '<button type="button" class="mini-btn" data-action="todo-edit" data-id="' + esc(x.id) + '">고치기</button>' +
        '<button type="button" class="mini-btn is-danger" data-action="del" data-collection="personal_todos" data-id="' + esc(x.id) + '">삭제</button>' +
      '</div>' +
    '</article>';
  }

  function todosView() {
    var f = ui.todoFilter;
    if (f !== 'today' && f !== 'upcoming' && f !== 'done') f = 'today';
    var list = todosFiltered();
    var html = subviewHead('✅ 오늘 할 일 · 개인 일정');
    html += privacyNote('이 할 일과 개인 일정은 나만 볼 수 있고, 이 기기에만 저장돼요.');
    html += '<p class="todo-help-line">🔔 할 일에 시간을 넣으면 그 시각에 알림으로 알려 드려요. 휴대폰이 잠겨 있어도 꼭 받아야 할 일정은 <b>📅 캘린더에 담기 (.ics)</b>를 눌러 휴대폰 캘린더에 담아 주세요.</p>';
    html += chipRow(TODO_FILTERS, f, 'todo-filter', 'f');
    html += '<button type="button" class="btn btn-primary btn-block" data-action="open-sheet" data-sheet="personal_todo">＋ 할 일 추가</button>';
    if (!list.length) {
      if (f === 'upcoming') html += emptyBox('🗓️', '예정된 할 일이 없어요', '‘＋ 할 일 추가’에서 날짜를 골라 적어 보세요.');
      else if (f === 'done') html += emptyBox('✓', '완료한 할 일이 없어요', '할 일을 다 하셨으면 왼쪽 동그라미를 콕 눌러 완료 표시를 해 보세요.');
      else html += emptyBox('✅', '오늘 할 일이 없어요', '작은 할 일 하나부터 가볍게 적어 보세요. 나만 볼 수 있어요.');
    } else {
      html += '<div class="todo-list">' + list.map(todoItemHtml).join('') + '</div>';
    }
    return html;
  }

  async function toggleTodo(id) {
    var td = findTodo(id);
    if (!td) return;
    var next = !td.is_done;
    var nowIso = new Date().toISOString();
    await dbUpdate('personal_todos', id, { is_done: next, done_at: next ? nowIso : null, updated_at: nowIso });
    if (next) removeTodoReminder(id);
    render();
    toast(next ? '✅ 완료! 오늘 할 일 하나를 해냈어요.' : '완료 표시를 풀었어요.');
  }

  /* ---------- 🔔 v0.2.7: 할 일 알림 (앱 안 배너 · 브라우저 알림 · 작은 종소리) ----------
     · 0원 · 이 기기에서만 동작: 앱이 열려 있을 때 20초마다 확인합니다.
     · 한 할 일은 notified_key(YYYY-MM-DD HH:MM) 당 한 번만 울려요.
     · 휴대폰이 잠겨 있어도 울리려면 [📅 캘린더에 담기 (.ics)]로 캘린더에 담아 주세요. */

  var TODO_REMIND_CHECK_MS = 20000;          // 20초마다 확인
  var TODO_REMIND_GRACE_MS = 60 * 60000;     // 정한 시각에서 1시간 안에 앱을 열었을 때만 알려요
  var todoRemindTicker = null;

  function todoReminderKey(td) { return String(td.todo_date || '') + ' ' + String(td.todo_time || ''); }

  // 정한 시각(분 단위)에서 notify_before 분을 뺀 때를 밀리초로
  function todoRemindAt(td) {
    var d = parseYmd(td.todo_date);
    var hm = String(td.todo_time || '').split(':');
    var hh = parseInt(hm[0], 10) || 0, mm = parseInt(hm[1], 10) || 0;
    var at = new Date(d.getFullYear(), d.getMonth(), d.getDate(), hh, mm, 0, 0).getTime();
    return at - (Number(td.notify_before) || 0) * 60000;
  }

  function requestNotifyPermission() {
    try {
      if (typeof window.Notification === 'undefined') return;
      if (window.Notification.permission === 'default' && typeof window.Notification.requestPermission === 'function') {
        var p = window.Notification.requestPermission();
        if (p && typeof p.catch === 'function') p.catch(function () { /* 거절해도 앱 안 알림은 그대로 동작 */ });
      }
    } catch (e) { /* 브라우저가 알림을 못 물어봐도 앱은 그대로 */ }
  }

  function todoChime() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      var ctx = new AC();
      var now = ctx.currentTime;
      [784, 988].forEach(function (freq, idx) {
        var o = ctx.createOscillator();
        var g = ctx.createGain();
        o.type = 'sine';
        o.frequency.value = freq;
        var t0 = now + idx * 0.22;
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(0.08, t0 + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.7);
        o.connect(g);
        g.connect(ctx.destination);
        o.start(t0);
        o.stop(t0 + 0.8);
      });
      setTimeout(function () { try { ctx.close(); } catch (e) { /* ignore */ } }, 1800);
    } catch (e) { /* 소리가 안 나도 알림은 그대로 */ }
  }

  function todoRemindRoot() {
    var root = document.getElementById('todo-remind-root');
    if (!root) {
      root = document.createElement('div');
      root.id = 'todo-remind-root';
      root.className = 'todo-remind-root';
      root.setAttribute('aria-live', 'assertive');
      document.body.appendChild(root);
    }
    return root;
  }

  function removeTodoReminder(id) {
    var root = document.getElementById('todo-remind-root');
    if (!root) return;
    var el = root.querySelector('[data-remind-id="' + String(id).replace(/"/g, '') + '"]');
    if (el && el.parentNode) el.parentNode.removeChild(el);
  }

  function showTodoReminder(td) {
    if (!td) return;
    var root = todoRemindRoot();
    if (root.querySelector('[data-remind-id="' + String(td.id).replace(/"/g, '') + '"]')) return;
    var el = document.createElement('div');
    el.className = 'todo-remind-banner';
    el.setAttribute('role', 'alert');
    el.setAttribute('data-remind-id', td.id);
    el.innerHTML =
      '<div class="trb-main">' +
        '<div class="trb-text"><strong>🔔 지금 할 일: ' + esc(td.title) + '</strong>' +
          '<span class="trb-sub">🕘 ' + esc((td.todo_time || '') + ' · ' + fmtMonthDayKo(td.todo_date)) + (td.memo ? ' · ' + esc(td.memo) : '') + '</span></div>' +
      '</div>' +
      '<div class="trb-acts">' +
        '<button type="button" class="trb-btn trb-done" data-action="todo-remind-done" data-id="' + esc(td.id) + '">완료</button>' +
        '<button type="button" class="trb-btn trb-close" data-action="todo-remind-close" data-id="' + esc(td.id) + '">닫기</button>' +
      '</div>';
    root.appendChild(el);
    todoChime();
    try {
      if (typeof window.Notification !== 'undefined' && window.Notification.permission === 'granted') {
        new window.Notification('믿음 한 걸음 · 할 일 알림', {
          body: '🔔 지금 할 일: ' + td.title + (td.todo_time ? ' (' + td.todo_time + ')' : ''),
          tag: 'todo-' + td.id
        });
      }
    } catch (e) { /* 브라우저 알림을 못 띄워도 앱 안 배너는 보여요 */ }
  }

  // 20초마다 도는 알림 확인 — 한 할 일은 notified_key(YYYY-MM-DD HH:MM) 당 한 번만 울려요
  function checkTodoReminders(nowMs) {
    if (!S) return;
    var now = (typeof nowMs === 'number') ? nowMs : Date.now();
    var mine = myTodos();
    for (var i = 0; i < mine.length; i++) {
      var td = mine[i];
      if (td.is_done || !td.notify || !td.todo_time || !td.todo_date) continue;
      var key = todoReminderKey(td);
      if (td.notified_key === key) continue;
      var due = todoRemindAt(td);
      if (now < due) continue;
      if (now - due > TODO_REMIND_GRACE_MS) continue;
      td.notified_key = key;
      showTodoReminder(td);
      dbUpdate('personal_todos', td.id, { notified_key: key }).catch(function () { /* 저장이 늦어도 배너는 이미 떴어요 */ });
    }
  }

  function startTodoReminderTicker() {
    if (todoRemindTicker) return;
    todoRemindTicker = setInterval(function () { checkTodoReminders(); }, TODO_REMIND_CHECK_MS);
    if (document.addEventListener) {
      document.addEventListener('visibilitychange', function () {
        if (!document.hidden) checkTodoReminders();
      });
    }
  }

  async function toggleTodoNotify(id) {
    var td = findTodo(id);
    if (!td) return;
    if (!td.todo_time) { toast('알림을 받으려면 시간을 먼저 골라 주세요.'); return; }
    var next = !td.notify;
    var nowIso = new Date().toISOString();
    await dbUpdate('personal_todos', id, {
      notify: next, notified_key: next ? '' : (td.notified_key || ''), updated_at: nowIso
    });
    if (next) { removeTodoReminder(id); requestNotifyPermission(); }
    render();
    if (next) {
      toast('🔔 알림을 켰어요. 이 앱이 열려 있을 때 ' + td.todo_time + '에 알려 드려요.');
      setTimeout(function () { checkTodoReminders(); }, 400);
    } else {
      toast('🔕 할 일 알림을 껐어요.');
    }
  }

  /* ---------- 📅 v0.2.7: 할 일을 휴대폰 캘린더에 담기 (.ics · VALARM) ----------
     표준 iCalendar(text/calendar) 파일 하나를 내려받아, 삼성·안드로이드·아이폰 캘린더에서
     화면이 잠겨 있어도 정한 시각(정각/10분 전/30분 전)에 울리게 합니다. */

  function icsEscape(v) {
    return String(v == null ? '' : v)
      .replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,')
      .replace(/\r?\n/g, '\\n');
  }

  // RFC 5545: 한 줄은 75 바이트 이하로 접습니다 (UTF-8 글자는 3바이트)
  function icsFold(line) {
    var s = String(line);
    var out = [], cur = '', bytes = 0;
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      var code = s.charCodeAt(i);
      if (code >= 0xD800 && code <= 0xDBFF && i + 1 < s.length) { ch += s.charAt(i + 1); i++; } // 이모지 등 서로게이트 쌍
      var b = encodeURIComponent(ch).replace(/%[0-9A-F]{2}/g, 'x').length;
      if (bytes + b > 75) { out.push(cur); cur = ' ' + ch; bytes = 1 + b; }
      else { cur += ch; bytes += b; }
    }
    out.push(cur);
    return out.join('\r\n');
  }

  function icsUtcStamp(d) {
    return d.getUTCFullYear() + pad2(d.getUTCMonth() + 1) + pad2(d.getUTCDate()) + 'T' +
      pad2(d.getUTCHours()) + pad2(d.getUTCMinutes()) + pad2(d.getUTCSeconds()) + 'Z';
  }

  function icsLocalStamp(d) {
    return d.getFullYear() + pad2(d.getMonth() + 1) + pad2(d.getDate()) + 'T' +
      pad2(d.getHours()) + pad2(d.getMinutes()) + '00';
  }

  function buildTodoIcs(td) {
    var date = parseYmd(td.todo_date);
    var before = (Number(td.notify_before) === 10 || Number(td.notify_before) === 30) ? Number(td.notify_before) : 0;
    var hasTime = !!td.todo_time;
    var uid = 'todo-' + String(td.id || 'x').replace(/[^A-Za-z0-9_-]/g, '') + '@faith-one-step';
    var lines = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Faith One Step//Todo Reminder//KO',
      'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      'UID:' + uid,
      'DTSTAMP:' + icsUtcStamp(new Date())
    ];
    if (hasTime) {
      var hm = String(td.todo_time).split(':');
      var hh = parseInt(hm[0], 10) || 0, mm = parseInt(hm[1], 10) || 0;
      var st = new Date(date.getFullYear(), date.getMonth(), date.getDate(), hh, mm, 0, 0);
      var en = new Date(st.getTime() + 30 * 60000);
      lines.push('DTSTART:' + icsLocalStamp(st));
      lines.push('DTEND:' + icsLocalStamp(en));
    } else {
      var nd = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
      lines.push('DTSTART;VALUE=DATE:' + String(td.todo_date).replace(/-/g, ''));
      lines.push('DTEND;VALUE=DATE:' + ymd(nd).replace(/-/g, ''));
    }
    lines.push('SUMMARY:' + icsEscape('🔔 ' + (td.title || '할 일')));
    lines.push('DESCRIPTION:' + icsEscape('믿음 한 걸음 · 오늘 할 일') + (td.memo ? '\\n' + icsEscape(td.memo) : '') + (hasTime ? '' : '\\n시간 미정 — 오전 9시에 알려 드려요'));
    lines.push('BEGIN:VALARM');
    lines.push('ACTION:DISPLAY');
    lines.push('DESCRIPTION:' + icsEscape(td.title || '할 일'));
    if (hasTime) {
      lines.push('TRIGGER:-PT' + before + 'M');
    } else {
      var al = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 9, 0, 0, 0);
      lines.push('TRIGGER;VALUE=DATE-TIME:' + icsUtcStamp(al));
    }
    lines.push('END:VALARM');
    lines.push('END:VEVENT');
    lines.push('END:VCALENDAR');
    var out = [];
    for (var i = 0; i < lines.length; i++) out.push(icsFold(lines[i]));
    return out.join('\r\n') + '\r\n';
  }

  function downloadTodoIcs(td) {
    if (!td) return;
    try {
      var text = buildTodoIcs(td);
      var blob = new Blob([text], { type: 'text/calendar;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var safeTitle = String(td.title || '할일').replace(/[\\/:*?"<>|;,\s]+/g, '').slice(0, 24) || '할일';
      var fname = '믿음한걸음_할일_' + safeTitle + '_' + td.todo_date + '.ics';
      var a = document.createElement('a');
      a.href = url;
      a.download = fname;
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { try { document.body.removeChild(a); URL.revokeObjectURL(url); } catch (e) { /* ignore */ } }, 600);
      toast('📅 캘린더에 담을 파일(.ics)을 만들었어요. 내려받은 파일을 눌러 캘린더에 담아 주세요.');
    } catch (e) {
      toast('캘린더 파일을 만들지 못했어요. 다시 시도해 주세요.');
    }
  }

  /* ---------- 📝 나만의 메모장 (🔒 나만 보기) ---------- */

  function myNotes() {
    return (S.personal_notes || []).filter(function (x) { return x.user_id === myId(); });
  }

  function findNote(id) {
    var arr = S.personal_notes || [];
    for (var i = 0; i < arr.length; i++) { if (arr[i].id === id) return arr[i]; }
    return null;
  }

  function noteUpdated(n) { return n.updated_at || n.created_at || ''; }

  // ISO 시각 문자열 → 이 기기의 날짜(YYYY-MM-DD). 화면에는 이 날짜로 보여 줍니다.
  function isoDay(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return String(iso).slice(0, 10);
    return ymd(d);
  }

  function notesSorted() {
    return myNotes().slice().sort(function (a, b) { return String(noteUpdated(b)).localeCompare(String(noteUpdated(a))); });
  }

  function noteItemHtml(n) {
    var title = String(n.title || '').trim() || '제목 없는 메모';
    var hay = (title + ' ' + (n.body || '')).toLowerCase();
    var day = isoDay(noteUpdated(n));
    return '<article class="card note-item" data-note-id="' + esc(n.id) + '" data-search="' + esc(hay) + '">' +
      '<div class="note-item-head"><h3 class="note-item-title">' + esc(title) + '</h3><span class="note-item-date">' + esc(day ? fmtMonthDayKo(day) : '') + ' 고침</span></div>' +
      '<p class="note-item-body">' + esc(n.body || '') + '</p>' +
      '<div class="note-item-acts">' +
        '<button type="button" class="mini-btn" data-action="note-edit" data-id="' + esc(n.id) + '">고치기</button>' +
        '<button type="button" class="mini-btn is-danger" data-action="del" data-collection="personal_notes" data-id="' + esc(n.id) + '">삭제</button>' +
      '</div>' +
    '</article>';
  }

  function notesView() {
    var list = notesSorted();
    var q = String(ui.noteQuery || '');
    var html = subviewHead('📝 나만의 메모장');
    html += privacyNote('나만의 메모는 나만 볼 수 있고, 이 기기에만 저장돼요.');
    if (!list.length) {
      html += '<button type="button" class="btn btn-primary btn-block" data-action="open-sheet" data-sheet="personal_note">＋ 새 메모</button>';
      html += emptyBox('📝', '아직 적은 메모가 없어요', '기도 제목, 설교 메모, 기억하고 싶은 말씀을 자유롭게 적어 보세요.');
      return html;
    }
    html += '<div class="note-tools">' +
      '<input class="form-input note-search" id="note-search" type="search" name="note_search" autocomplete="off" placeholder="🔍 메모 검색 (제목 · 내용)" aria-label="메모 검색" value="' + esc(q) + '">' +
      '<button type="button" class="btn btn-primary btn-block" data-action="open-sheet" data-sheet="personal_note">＋ 새 메모</button>' +
    '</div>';
    html += '<p class="note-count muted-small">모두 ' + list.length + '개 · 최근에 고친 순서예요.</p>';
    html += '<div class="note-list" id="note-list">' + list.map(noteItemHtml).join('') + '</div>';
    html += '<div class="empty note-search-empty" id="note-search-empty" style="display:none"><span class="empty-emoji" aria-hidden="true">🔍</span><strong>찾는 메모가 없어요</strong><span>다른 낱말로 검색해 보세요.</span></div>';
    return html;
  }

  // 검색어에 맞는 메모 카드만 남깁니다 (화면을 다시 그리지 않아 입력 중에도 커서가 그대로예요)
  function filterNoteList() {
    var box = document.getElementById('note-list');
    if (!box) return;
    var q = String(ui.noteQuery || '').trim().toLowerCase();
    var cards = box.querySelectorAll('.note-item');
    var shown = 0;
    for (var i = 0; i < cards.length; i++) {
      var hay = String(cards[i].getAttribute('data-search') || '');
      var ok = !q || hay.indexOf(q) >= 0;
      cards[i].style.display = ok ? '' : 'none';
      if (ok) shown++;
    }
    var empty = document.getElementById('note-search-empty');
    if (empty) empty.style.display = shown ? 'none' : '';
  }

  /* ---------- 📅 우리 교회 일정표 (달력) ---------- */

  function calMonthStart() {
    return (ui.calMonth && /^\d{4}-\d{2}$/.test(ui.calMonth)) ? ui.calMonth : monthKey(today());
  }

  function calEvents() {
    var cm = community();
    var myMk = myMokjangId();
    return (S.church_events || []).filter(function (e) {
      if (cm && e.community_id && e.community_id !== cm.id) return false;
      if (e.scope === 'mokjang' && e.mokjang_id && myMk && e.mokjang_id !== myMk) return false;
      return true;
    });
  }

  function findChurchEvent(id) {
    var arr = S.church_events || [];
    for (var i = 0; i < arr.length; i++) { if (arr[i].id === id) return arr[i]; }
    return null;
  }

  function calSort(a, b) {
    var da = a.event_date || '', db = b.event_date || '';
    if (da !== db) return da.localeCompare(db);
    var ta = a.event_time || '99:99', tb = b.event_time || '99:99';
    if (ta !== tb) return ta.localeCompare(tb);
    return String(a.created_at || '').localeCompare(String(b.created_at || ''));
  }

  // 달력을 열 때: 달력이 비어 있으면 이번 달, 고른 날이 없으면 오늘(이번 달일 때)을 조용히 골라 둡니다.
  function prepCal() {
    var t = today();
    if (!ui.calMonth || !/^\d{4}-\d{2}$/.test(ui.calMonth)) ui.calMonth = monthKey(t);
    if (!ui.calSelectedDay && ui.calMonth === monthKey(t)) ui.calSelectedDay = t;
  }

  function calNav(delta) {
    var mk = calMonthStart();
    var y = parseInt(mk.slice(0, 4), 10), mo = parseInt(mk.slice(5, 7), 10);
    var d = new Date(y, mo - 1 + delta, 1);
    ui.calMonth = d.getFullYear() + '-' + pad2(d.getMonth() + 1);
    ui.calSelectedDay = (ui.calMonth === monthKey(today())) ? today() : '';
    render();
  }

  function calGridHtml(mk, monthEvents) {
    var y = parseInt(mk.slice(0, 4), 10), mo = parseInt(mk.slice(5, 7), 10);
    var first = new Date(y, mo - 1, 1);
    var daysInMonth = new Date(y, mo, 0).getDate();
    var startWd = first.getDay();
    var byDate = {};
    monthEvents.forEach(function (e) { (byDate[e.event_date] = byDate[e.event_date] || []).push(e); });
    var t = today();
    var out = '';
    for (var b = 0; b < startWd; b++) out += '<span class="cal-blank" aria-hidden="true"></span>';
    for (var d = 1; d <= daysInMonth; d++) {
      var ds = mk + '-' + pad2(d);
      var wd = new Date(y, mo - 1, d).getDay();
      var cnt = (byDate[ds] || []).length;
      var cls = 'cal-day' + (cnt ? ' has-ev' : '') + (ds === t ? ' is-today' : '') + (ds === ui.calSelectedDay ? ' is-sel' : '') + (wd === 0 ? ' is-sun' : '') + (wd === 6 ? ' is-sat' : '');
      out += '<button type="button" class="' + cls + '" data-action="cal-day" data-date="' + ds + '" aria-pressed="' + (ds === ui.calSelectedDay ? 'true' : 'false') + '" aria-label="' + esc(fmtMonthDayKo(ds) + (cnt ? ' · 일정 ' + cnt + '개' : '')) + '">' +
        '<span class="cal-num">' + d + '</span>' +
        '<span class="cal-dot' + (cnt ? ' is-on' : '') + '" aria-hidden="true">' + (cnt ? '●' : '') + '</span>' +
      '</button>';
    }
    return out;
  }

  function calEventRow(e) {
    var mine = (e.user_id === myId() || e.is_sample);
    // v0.2.6: 📤 일정 카드 공유 (날짜 · 시간 · 제목 · 장소)
    var evShareText = '📅 ' + fmtMonthDayKo(e.event_date) + (e.event_time ? ' ' + e.event_time : '') + ' · ' + e.title + (e.memo ? '\n' + e.memo : '');
    return '<article class="cal-ev' + (e.is_sample ? ' is-sample' : '') + '" data-event-id="' + esc(e.id) + '">' +
      '<div class="cal-ev-top">' +
        '<span class="cal-ev-date">📅 ' + esc(fmtMonthDayKo(e.event_date)) + '</span>' +
        (e.event_time ? '<span class="cal-ev-time">🕘 ' + esc(e.event_time) + '</span>' : '') +
        '<span class="cal-ev-scope">' + (e.scope === 'mokjang' ? '🏡 우리 ' + grpEsc() : '⛪ 우리 교회 전체') + '</span>' +
        (e.is_sample ? '<span class="sample-chip">예시</span>' : '') +
      '</div>' +
      '<h3 class="cal-ev-title">' + esc(e.title) + '</h3>' +
      (e.memo ? '<p class="cal-ev-memo">' + esc(e.memo) + '</p>' : '') +
      (mine ? '<div class="cal-ev-acts">' +
        '<button type="button" class="mini-btn" data-action="church-event-edit" data-id="' + esc(e.id) + '">고치기</button>' +
        '<button type="button" class="mini-btn is-danger" data-action="del" data-collection="church_events" data-id="' + esc(e.id) + '">삭제</button>' +
      '</div>' : '') +
      '<div class="cal-share">' + shareCardHtml({ key: 'event-' + e.id, text: evShareText, compact: true }) + '</div>' +
    '</article>';
  }

  function churchCalendarHtml() {
    prepCal();
    var mk = calMonthStart();
    var y = parseInt(mk.slice(0, 4), 10), mo = parseInt(mk.slice(5, 7), 10);
    var monthEvents = calEvents().filter(function (e) { return monthKey(e.event_date) === mk; }).sort(calSort);
    var sel = (ui.calSelectedDay && monthKey(ui.calSelectedDay) === mk) ? ui.calSelectedDay : '';
    var selEvents = sel ? monthEvents.filter(function (e) { return e.event_date === sel; }) : [];

    var html = '<section class="card cal-card" id="cal-card">' +
      '<div class="cal-nav">' +
        '<button type="button" class="cal-nav-btn" data-action="cal-nav" data-delta="-1" aria-label="이전 달">&lt;</button>' +
        '<strong class="cal-title" id="cal-title">' + y + '년 ' + mo + '월</strong>' +
        '<button type="button" class="cal-nav-btn" data-action="cal-nav" data-delta="1" aria-label="다음 달">&gt;</button>' +
      '</div>' +
      '<div class="cal-wd-row" aria-hidden="true"><span class="is-sun">일</span><span>월</span><span>화</span><span>수</span><span>목</span><span>금</span><span class="is-sat">토</span></div>' +
      '<div class="cal-grid" role="group" aria-label="' + y + '년 ' + mo + '월 달력">' + calGridHtml(mk, monthEvents) + '</div>' +
      '<div class="cal-foot">' +
        '<span class="cal-legend"><span class="cal-dot is-on" aria-hidden="true">●</span> 일정이 있는 날</span>' +
        '<button type="button" class="mini-btn cal-today-btn" data-action="cal-today">오늘로</button>' +
      '</div>' +
    '</section>';

    html += '<button type="button" class="btn btn-primary btn-block" data-action="open-sheet" data-sheet="church_event">＋ 일정 추가</button>';

    if (sel) {
      html += '<section class="cal-day-sec">' +
        '<h2 class="section-title">📌 ' + esc(fmtMonthDayKo(sel)) + ' 일정</h2>' +
        (selEvents.length ? '<div class="cal-ev-list">' + selEvents.map(calEventRow).join('') + '</div>'
          : '<p class="cal-none">이 날에는 일정이 없어요. 위의 ‘＋ 일정 추가’로 더해 보세요.</p>') +
      '</section>';
    }

    html += '<section class="cal-month-sec">' +
      '<h2 class="section-title">🗓️ ' + mo + '월 전체 일정 <small class="cal-cnt">' + monthEvents.length + '개</small></h2>' +
      (monthEvents.length ? '<div class="cal-ev-list">' + monthEvents.map(calEventRow).join('') + '</div>'
        : emptyBox('📅', '이 달에는 아직 일정이 없어요', '‘＋ 일정 추가’로 우리 교회 · 우리 목장 일정을 적어 보세요.')) +
    '</section>';

    return html;
  }

  /* ===========================================================================
     5-c-2. v0.2.8 — 🗓️ 내 일정표 (🔒 나만 보기 · 여러 개)
        · ⛪ 우리 교회 일정표는 공동체 달력으로 그대로 두고,
          나만의 일정표를 이름·색으로 여러 개 만들어 달력을 따로 씁니다.
        · personal_calendars(일정표) · personal_events(일정) — 모두 user_id = 나만
        · 월간 달력 · 일정 추가/고치기/삭제 · 📅 .ics 내보내기 · .ics는 그 일정표 전체
     =========================================================================== */

  function myCalendars() {
    return (S.personal_calendars || []).filter(function (c) { return c.user_id === myId(); })
      .slice().sort(function (a, b) { return String(a.created_at || '').localeCompare(String(b.created_at || '')); });
  }

  function findPersonalCal(id) {
    var arr = S.personal_calendars || [];
    for (var i = 0; i < arr.length; i++) { if (arr[i].id === id) return arr[i]; }
    return null;
  }

  function personalCalEvents(calId) {
    return (S.personal_events || []).filter(function (e) { return e.user_id === myId() && e.calendar_id === calId; });
  }

  function findPersonalEvent(id) {
    var arr = S.personal_events || [];
    for (var i = 0; i < arr.length; i++) { if (arr[i].id === id) return arr[i]; }
    return null;
  }

  // 달력 위의 전환 칩: ⛪ 우리 교회 일정표 | 직장 | 학교 | … | ＋ 새 일정표
  function calSwitcherHtml(activeId) {
    var cals = myCalendars();
    var out = '<div class="cal-switch" role="tablist" aria-label="일정표 고르기">';
    out += '<button type="button" role="tab" aria-selected="' + (activeId === 'church' ? 'true' : 'false') + '" class="cal-tab' + (activeId === 'church' ? ' is-active' : '') + '" data-action="pcal-kind" data-kind="church">⛪ 우리 교회 일정표</button>';
    cals.forEach(function (c) {
      var col = pcalColor(c.color);
      var on = activeId === c.id;
      out += '<button type="button" role="tab" aria-selected="' + (on ? 'true' : 'false') + '" class="cal-tab' + (on ? ' is-active' : '') + '" data-action="pcal-kind" data-kind="' + esc(c.id) + '">' +
        '<span class="cal-tab-dot" style="background:' + col.hex + '" aria-hidden="true"></span>' + esc(c.name) + '</button>';
    });
    out += '<button type="button" class="cal-tab cal-tab-add" data-action="open-sheet" data-sheet="personal_calendar">＋ 새 일정표</button>';
    out += '</div>';
    return out;
  }

  function pcalEventRow(e, cal) {
    var col = pcalColor(cal.color);
    return '<article class="cal-ev pcal-ev" data-event-id="' + esc(e.id) + '">' +
      '<div class="cal-ev-top">' +
        '<span class="cal-ev-date">📅 ' + esc(fmtMonthDayKo(e.event_date)) + '</span>' +
        (e.event_time ? '<span class="cal-ev-time">🕘 ' + esc(e.event_time) + '</span>' : '') +
        '<span class="cal-ev-scope pcal-tag"><span class="cal-tab-dot" style="background:' + col.hex + '" aria-hidden="true"></span>' + esc(cal.name) + ' · 🔒 나만 보기</span>' +
      '</div>' +
      '<h3 class="cal-ev-title">' + esc(e.title) + '</h3>' +
      (e.memo ? '<p class="cal-ev-memo">' + esc(e.memo) + '</p>' : '') +
      '<div class="cal-ev-acts">' +
        '<button type="button" class="mini-btn" data-action="pcal-event-edit" data-id="' + esc(e.id) + '">고치기</button>' +
        '<button type="button" class="mini-btn is-danger" data-action="del" data-collection="personal_events" data-id="' + esc(e.id) + '">삭제</button>' +
      '</div>' +
    '</article>';
  }

  function pcalCalendarHtml(cal) {
    prepCal();
    var mk = calMonthStart();
    var y = parseInt(mk.slice(0, 4), 10), mo = parseInt(mk.slice(5, 7), 10);
    var col = pcalColor(cal.color);
    var all = personalCalEvents(cal.id).slice().sort(calSort);
    var monthEvents = all.filter(function (e) { return monthKey(e.event_date) === mk; });
    var sel = (ui.calSelectedDay && monthKey(ui.calSelectedDay) === mk) ? ui.calSelectedDay : '';
    var selEvents = sel ? monthEvents.filter(function (e) { return e.event_date === sel; }) : [];

    var html = '<section class="card cal-card pcal-card" id="pcal-card">' +
      '<div class="pcal-head">' +
        '<span class="pcal-pill"><span class="cal-tab-dot" style="background:' + col.hex + '" aria-hidden="true"></span>' + esc(cal.name) + '</span>' +
        '<span class="pcal-priv">🔒 나만 보기</span>' +
      '</div>' +
      '<div class="pcal-tools">' +
        '<button type="button" class="mini-btn" data-action="pcal-edit" data-id="' + esc(cal.id) + '">✏️ 이름·색 바꾸기</button>' +
        '<button type="button" class="mini-btn is-danger" data-action="del" data-collection="personal_calendars" data-id="' + esc(cal.id) + '">🗑 일정표 삭제</button>' +
      '</div>' +
      '<div class="cal-nav">' +
        '<button type="button" class="cal-nav-btn" data-action="cal-nav" data-delta="-1" aria-label="이전 달">&lt;</button>' +
        '<strong class="cal-title" id="pcal-title">' + y + '년 ' + mo + '월</strong>' +
        '<button type="button" class="cal-nav-btn" data-action="cal-nav" data-delta="1" aria-label="다음 달">&gt;</button>' +
      '</div>' +
      '<div class="cal-wd-row" aria-hidden="true"><span class="is-sun">일</span><span>월</span><span>화</span><span>수</span><span>목</span><span>금</span><span class="is-sat">토</span></div>' +
      '<div class="cal-grid" role="group" aria-label="' + y + '년 ' + mo + '월 달력">' + calGridHtml(mk, monthEvents) + '</div>' +
      '<div class="cal-foot">' +
        '<span class="cal-legend"><span class="cal-dot is-on" aria-hidden="true">●</span> 일정이 있는 날</span>' +
        '<button type="button" class="mini-btn cal-today-btn" data-action="cal-today">오늘로</button>' +
      '</div>' +
    '</section>';

    html += '<div class="pcal-actions">' +
      '<button type="button" class="btn btn-primary btn-block" data-action="open-sheet" data-sheet="personal_event" data-cal="' + esc(cal.id) + '">＋ 일정 추가</button>' +
      '<button type="button" class="btn btn-ghost btn-block" data-action="pcal-ics" data-id="' + esc(cal.id) + '">📅 .ics 파일로 저장 (이 일정표 전체)</button>' +
    '</div>';

    if (sel) {
      html += '<section class="cal-day-sec">' +
        '<h2 class="section-title">📌 ' + esc(fmtMonthDayKo(sel)) + ' 일정</h2>' +
        (selEvents.length ? '<div class="cal-ev-list">' + selEvents.map(function (e) { return pcalEventRow(e, cal); }).join('') + '</div>'
          : '<p class="cal-none">이 날에는 일정이 없어요. 위의 ‘＋ 일정 추가’로 더해 보세요.</p>') +
      '</section>';
    }

    html += '<section class="cal-month-sec">' +
      '<h2 class="section-title">🗓️ ' + mo + '월 전체 일정 <small class="cal-cnt">' + monthEvents.length + '개</small></h2>' +
      (monthEvents.length ? '<div class="cal-ev-list">' + monthEvents.map(function (e) { return pcalEventRow(e, cal); }).join('') + '</div>'
        : emptyBox('🗓️', '이 달에는 아직 일정이 없어요', '‘＋ 일정 추가’로 나만의 일정을 적어 보세요.')) +
    '</section>';

    return html;
  }

  function pcalEmptyHtml() {
    return '<section class="card pcal-empty-card" id="pcal-empty">' +
      emptyBox('🗓️', '아직 내 일정표가 없어요', '직장·학교·동아리처럼 나만의 일정표를 여러 개 만들어 쓸 수 있어요. 모두 🔒 나만 보기로 이 기기에만 저장돼요.') +
      '<button type="button" class="btn btn-primary btn-block" data-action="open-sheet" data-sheet="personal_calendar">＋ 내 일정표 추가 (직장·학교·동아리 등)</button>' +
    '</section>';
  }

  // 내 일정표를 .ics 파일(표준 iCalendar)로 내려받기 — 그 일정표의 모든 일정
  function buildPersonalCalIcs(cal, events) {
    var lines = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Faith One Step//My Calendar//KO',
      'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:' + icsEscape(cal.name || '내 일정표')
    ];
    events.forEach(function (ev) {
      var date = parseYmd(ev.event_date);
      var evUid = 'pcal-' + String(ev.id || 'x').replace(/[^A-Za-z0-9_-]/g, '') + '@faith-one-step';
      lines.push('BEGIN:VEVENT');
      lines.push('UID:' + evUid);
      lines.push('DTSTAMP:' + icsUtcStamp(new Date()));
      if (ev.event_time) {
        var hm = String(ev.event_time).split(':');
        var hh = parseInt(hm[0], 10) || 0, mm = parseInt(hm[1], 10) || 0;
        var st = new Date(date.getFullYear(), date.getMonth(), date.getDate(), hh, mm, 0, 0);
        var en = new Date(st.getTime() + 60 * 60000);
        lines.push('DTSTART:' + icsLocalStamp(st));
        lines.push('DTEND:' + icsLocalStamp(en));
      } else {
        var nd = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
        lines.push('DTSTART;VALUE=DATE:' + String(ev.event_date).replace(/-/g, ''));
        lines.push('DTEND;VALUE=DATE:' + ymd(nd).replace(/-/g, ''));
      }
      lines.push('SUMMARY:' + icsEscape(ev.title || '일정'));
      lines.push('DESCRIPTION:' + icsEscape((ev.memo ? ev.memo + '\n' : '') + '믿음 한 걸음 · 내 일정표(' + (cal.name || '') + ') · 🔒 나만 보기'));
      lines.push('END:VEVENT');
    });
    lines.push('END:VCALENDAR');
    var out = [];
    for (var i = 0; i < lines.length; i++) out.push(icsFold(lines[i]));
    return out.join('\r\n') + '\r\n';
  }

  function exportPersonalCalIcs(calId) {
    var cal = findPersonalCal(calId);
    if (!cal) { toast('일정표를 찾지 못했어요.'); return; }
    var evs = personalCalEvents(cal.id).slice().sort(calSort);
    try {
      var text = buildPersonalCalIcs(cal, evs);
      var blob = new Blob([text], { type: 'text/calendar;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var safeName = String(cal.name || '내일정표').replace(/[\\/:*?"<>|;,\s]+/g, '_').slice(0, 24) || '내일정표';
      var fname = '믿음한걸음_내일정표_' + safeName + '.ics';
      var a = document.createElement('a');
      a.href = url;
      a.download = fname;
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { try { document.body.removeChild(a); URL.revokeObjectURL(url); } catch (e) { /* ignore */ } }, 600);
      toast(evs.length ? ('📅 ‘' + cal.name + '’ 일정 ' + evs.length + '개를 .ics 파일로 만들었어요.') : '아직 저장된 일정이 없어 빈 .ics 파일을 만들었어요.');
    } catch (e) {
      toast('캘린더 파일을 만들지 못했어요. 다시 시도해 주세요.');
    }
  }

  function calendarView() {
    if (ui.todaySub === 'mycal') {
      var persons = myCalendars();
      var active = persons.filter(function (c) { return c.id === ui.calKind; })[0] || persons[0] || null;
      ui.calKind = active ? active.id : '';
      var myHtml = subviewHead('🗓️ 내 일정표');
      myHtml += '<p class="subview-sub">내가 만든 일정표만 모아 보여요. 모두 <b>🔒 나만 보기</b>라 이 휴대폰(기기)에만 저장돼요.</p>';
      myHtml += calSwitcherHtml(active ? active.id : '');
      if (!active) return myHtml + pcalEmptyHtml();
      return myHtml + pcalCalendarHtml(active);
    }
    ui.calKind = 'church';
    var html = subviewHead('📅 우리 교회 일정표');
    html += '<p class="subview-sub">우리 교회 전체 일정과 우리 ' + grpEsc() + ' 일정을 함께 봐요. 일정이 있는 날에는 달력에 점(●)이 찍혀요.</p>';
    html += calSwitcherHtml('church');
    html += churchCalendarHtml();
    return html;
  }

  /* ===========================================================================
     5-d. v0.2.5 — 💬 나눔 · 커뮤니티 방
        · 공개 범위(🌏 전체 공개 · 🏡 우리 목장 · 🔒 나만 보기) · 🤍 공감 · 💬 댓글 · 🚩 신고
        · 계좌번호·헌금 안내 문구는 글 제목·본문·댓글 모두에서 막습니다 (looksLikeMoneyRequest)
     =========================================================================== */

  function communityVisLabel(v) {
    if (v === 'private') return '🔒 나만 보기';
    if (v === 'mokjang') return '🏡 우리 ' + grpEsc();
    return '🌏 전체 공개';
  }

  function communitySummary() {
    var posts = S.community_posts || [];
    var pub = posts.filter(function (p) { return p.visibility === 'public'; }).length;
    var mine = posts.filter(function (p) { return p.user_id === myId(); }).length;
    return '전체 공개 글 ' + pub + '개 · 내가 쓴 글 ' + mine + '개';
  }

  function communityCard() {
    return '<section class="card comm-card" id="community-card">' +
      '<div class="card-head"><h2>💬 나눔 · 커뮤니티</h2><span>🌏 전체 공개</span></div>' +
      '<p class="comm-lead">은혜와 일상을 편하게 나눠요. 글마다 공개 범위를 내가 고를 수 있어요.</p>' +
      '<button type="button" class="dayhub-btn comm-enter" data-action="today-sub" data-sub="community">' +
        '<span class="dh-ico comm-ico" aria-hidden="true">💬</span>' +
        '<span class="dh-text"><strong>나눔 · 커뮤니티 방</strong><span>' + esc(communitySummary()) + '</span></span>' +
        '<span class="dh-go" aria-hidden="true">›</span>' +
      '</button>' +
    '</section>';
  }

  function findCommunityPost(id) {
    var arr = S.community_posts || [];
    for (var i = 0; i < arr.length; i++) { if (arr[i].id === id) return arr[i]; }
    return null;
  }

  function communityCommentsOf(pid) {
    return (S.community_comments || []).filter(function (c) { return c.post_id === pid; })
      .sort(function (a, b) { return String(a.created_at || '').localeCompare(String(b.created_at || '')); });
  }

  function communityLikesOf(pid) {
    return (S.community_likes || []).filter(function (l) { return l.post_id === pid; });
  }

  function communityReportedByMe(pid) {
    return (S.community_reports || []).some(function (r) { return r.post_id === pid && r.user_id === myId(); });
  }

  function communityPostsForScope(sc) {
    var posts = (S.community_posts || []).slice();
    var out;
    if (sc === 'mine') {
      out = posts.filter(function (p) { return p.user_id === myId(); }).sort(byCreatedDesc);
    } else if (sc === 'mokjang') {
      var mk = myMokjangId();
      if (!mk) return [];
      out = posts.filter(function (p) { return p.visibility === 'mokjang' && p.mokjang_id === mk; }).sort(byCreatedDesc);
    } else {
      out = posts.filter(function (p) { return p.visibility === 'public'; }).sort(byCreatedDesc);
    }
    // v0.2.6: 🎁 무료 나눔 빠른 필터
    if (ui.communityCat === FREE_SHARE_CAT) {
      out = out.filter(function (p) { return p.category === FREE_SHARE_CAT; });
    }
    return out;
  }

  function communityCommentHtml(c) {
    var mine = c.user_id === myId();
    return '<div class="ccomment' + (c.is_sample ? ' is-sample' : '') + '" data-comment-id="' + esc(c.id) + '">' +
      '<div class="ccomment-who">' +
        '<span class="ccomment-name">' + esc((c.author_name || '').trim() || (mine ? '나' : '익명의 성도')) + '</span>' +
        '<span class="ccomment-time">' + esc(relTime(c.created_at)) + (c.is_sample ? ' <span class="sample-chip">예시</span>' : '') + '</span>' +
      '</div>' +
      '<div class="ccomment-body">' + esc(c.body) + '</div>' +
      (mine ? '<div class="ccomment-acts"><button type="button" class="mini-btn is-danger ccomment-del" data-action="del" data-collection="community_comments" data-id="' + esc(c.id) + '">내 댓글 삭제</button></div>' : '') +
    '</div>';
  }

  function communityPostCard(p) {
    var mine = p.user_id === myId();
    var canManage = (mine || p.is_sample);
    var priv = p.visibility === 'private';
    var comments = communityCommentsOf(p.id);
    var likes = communityLikesOf(p.id);
    var liked = likes.some(function (l) { return l.user_id === myId(); });
    var open = !!ui.openThreads[p.id];
    var reported = communityReportedByMe(p.id);
    var author = priv ? '나' : ((p.author_name || '').trim() || '익명의 성도');

    var tags = '<span class="cpost-vis vis-' + esc(p.visibility) + '">' + communityVisLabel(p.visibility) + '</span>' +
      (p.category ? '<span class="chip-soft' + (p.category === FREE_SHARE_CAT ? ' chip-free' : '') + '">' + esc(p.category) + '</span>' : '') +
      (p.is_sample ? '<span class="sample-chip">예시</span>' : '') +
      (mine && !priv ? '<span class="mine-chip">내 글</span>' : '') +
      (reported ? '<span class="reported-chip">🚩 신고됨</span>' : '');

    var html = '<article class="card cpost' + (p.is_sample ? ' is-sample' : '') + (priv ? ' is-private' : '') + '" data-post-id="' + esc(p.id) + '">' +
      '<header class="cpost-head"><div class="cpost-tags">' + tags + '</div></header>' +
      (p.title ? '<h3 class="cpost-title">' + esc(p.title) + '</h3>' : '') +
      '<p class="cpost-body">' + esc(p.body) + '</p>' +
      '<div class="cpost-meta"><span>' + esc(author) + '</span><span>' + esc(relTime(p.created_at)) + '</span></div>';

    if (priv) {
      html += '<div class="private-note"><span aria-hidden="true">🔒</span><span>나만 보기 — 나만 볼 수 있고, 다른 사람에게는 보이지 않아요.</span></div>';
    } else {
      html += '<div class="cpost-actions">' +
        '<button type="button" class="cpost-like' + (liked ? ' is-on' : '') + '" data-action="cpost-like" data-id="' + esc(p.id) + '" aria-pressed="' + (liked ? 'true' : 'false') + '">🤍 공감 <span class="cpost-like-count">' + likes.length + '</span></button>' +
        '<button type="button" class="cpost-thread-btn" data-action="cpost-thread" data-id="' + esc(p.id) + '" aria-expanded="' + (open ? 'true' : 'false') + '">💬 댓글 ' + comments.length + '</button>' +
        (!mine && !reported ? '<button type="button" class="mini-btn cpost-report" data-action="cpost-report" data-id="' + esc(p.id) + '">🚩 신고</button>' : '') +
      '</div>';
      if (open) {
        var threadList = comments.length ? comments.map(communityCommentHtml).join('')
          : '<p class="cnone">아직 댓글이 없어요. 첫 댓글을 남겨 보세요.</p>';
        html += '<div class="cpost-thread" data-thread="' + esc(p.id) + '">' + threadList +
          '<form class="ccomment-form" data-form="community_comment" data-id="' + esc(p.id) + '">' +
            '<input type="text" name="body" maxlength="300" placeholder="따뜻한 댓글을 남겨 주세요" autocomplete="off" aria-label="댓글">' +
            '<button type="submit" class="btn btn-primary btn-small">등록</button>' +
          '</form>' +
          '<p class="form-help ccomment-help">🛡️ 계좌번호·헌금 안내 문구는 댓글에도 적을 수 없어요.</p>' +
        '</div>';
      }
    }

    if (canManage) {
      html += '<div class="cpost-acts">' +
        '<button type="button" class="mini-btn" data-action="cpost-edit" data-id="' + esc(p.id) + '">고치기</button>' +
        '<button type="button" class="mini-btn is-danger" data-action="del" data-collection="community_posts" data-id="' + esc(p.id) + '">삭제</button>' +
      '</div>';
    }
    return html + '</article>';
  }

  function communityHtml(embedded) {
    var g = grpEsc();
    var sc = ui.communityScope;
    if (sc !== 'public' && sc !== 'mokjang' && sc !== 'mine') sc = 'public';
    var mk = myMokjang();

    var html = '';
    if (!embedded) html += subviewHead('💬 나눔 · 커뮤니티');
    html += '<div class="banner-demo comm-banner" id="comm-banner"><span aria-hidden="true">🧪</span><span>지금은 이 기기에서 먼저 체험하는 화면이에요. 실제 성도님들끼리 실시간 글·댓글 공유는 무료 DB(Supabase) 연결 후 켜집니다.</span></div>';
    html += '<p class="form-help comm-safety">🛡️ 계좌번호·헌금(후원) 안내 문구는 글과 댓글에 적을 수 없어요. 서로를 세워 주는 말만 편안히 나눠 주세요.</p>';
    html += chipRow([
      { key: 'public', label: '🌏 전체 공개' },
      { key: 'mokjang', label: '🏡 우리 ' + g },
      { key: 'mine', label: '📝 내 글' }
    ], sc, 'community-scope', 'f');
    // v0.2.6: 🎁 무료 나눔 빠른 필터 칩 — 별도 방을 만들지 않고 같은 나눔방 안에서 나눔판처럼 골라 봅니다
    var catOn = ui.communityCat === FREE_SHARE_CAT;
    html += '<div class="comm-quick" role="group" aria-label="무료 나눔 빠른 필터">' +
      '<button type="button" class="cat-chip' + (catOn ? '' : ' is-active') + '" data-action="community-cat" data-c="all" aria-pressed="' + (catOn ? 'false' : 'true') + '">전체 글</button>' +
      '<button type="button" class="cat-chip cat-chip-free' + (catOn ? ' is-active' : '') + '" data-action="community-cat" data-c="' + esc(FREE_SHARE_CAT) + '" aria-pressed="' + (catOn ? 'true' : 'false') + '">' + esc(FREE_SHARE_CAT) + '</button>' +
    '</div>';
    if (catOn) html += '<div class="free-share-notice is-board" id="free-share-board-notice" role="note">' + esc(FREE_SHARE_NOTICE) + '</div>';
    html += '<button type="button" class="btn btn-primary btn-block comm-write" data-action="open-sheet" data-sheet="community_post">＋ 글 쓰기</button>';

    if (sc === 'mokjang' && !mk) {
      html += emptyBox('🏡', '아직 ' + grp() + '에 참여하지 않았어요', grp() + '에 참여하면 우리 ' + grp() + ' 식구들과 함께 보는 나눔 글이 보여요.');
      html += '<button type="button" class="btn btn-secondary btn-block" data-action="open-sheet" data-sheet="join">초대코드로 참여하기 (데모: ' + esc(APP_CONFIG.demoInviteCode) + ')</button>';
      return html;
    }

    var list = communityPostsForScope(sc);
    var title = sc === 'mine' ? '📝 내가 쓴 글' : (sc === 'mokjang' ? '🏡 우리 ' + g + ' 나눔' : '🌏 전체 공개 나눔');
    if (catOn) title = '🎁 무료 나눔 글';
    html += '<h3 class="list-title comm-list-title">' + title + ' <small>' + list.length + '개</small></h3>';
    if (!list.length) {
      if (catOn) html += emptyBox('🎁', '아직 무료 나눔 글이 없어요', '나누고 싶은 물건이 있으면 ‘＋ 글 쓰기’에서 🎁 무료 나눔을 골라 올려 보세요.');
      else if (sc === 'mine') html += emptyBox('📝', '아직 쓴 글이 없어요', '‘＋ 글 쓰기’로 첫 나눔을 남겨 보세요. 🔒 나만 보기로 적어 두어도 돼요.');
      else if (sc === 'mokjang') html += emptyBox('🏡', '아직 우리 ' + g + ' 나눔이 없어요', '우리 ' + g + ' 식구들과 나눌 첫 글을 올려 보세요.');
      else html += emptyBox('💬', '아직 전체 공개 글이 없어요', '‘＋ 글 쓰기’로 은혜와 일상을 나눠 보세요.');
    } else {
      html += '<div class="cpost-list">' + list.map(communityPostCard).join('') + '</div>';
    }
    return html;
  }

  function communityView() {
    return communityHtml(false);
  }

  async function toggleCommunityLike(pid) {
    var p = findCommunityPost(pid);
    if (!p) return;
    var mine = (S.community_likes || []).filter(function (l) { return l.post_id === pid && l.user_id === myId(); });
    if (mine.length) {
      for (var i = 0; i < mine.length; i++) await dbRemove('community_likes', mine[i].id);
      render();
      toast('🤍 공감을 취소했어요.');
      return;
    }
    await dbAdd('community_likes', {
      id: uid('cl'), post_id: pid, user_id: myId(), is_sample: false, created_at: new Date().toISOString()
    });
    render();
    toast('🤍 마음이 닿았어요. 공감을 보냈어요.');
  }

  // 💬 댓글 등록 — 계좌번호·헌금 안내 문구가 들어 있으면 저장하지 않고 알려 줌
  async function submitCommunityComment(form) {
    var pid = form.getAttribute('data-id');
    var input = form.querySelector('input[name="body"]');
    var body = input ? String(input.value || '').trim() : '';
    if (!body) { if (input) input.focus(); return; }
    if (looksLikeMoneyRequest(body)) {
      toast('🛡️ 계좌번호·헌금 안내 문구는 댓글에 적을 수 없어요.');
      if (input) input.focus();
      return;
    }
    var cpost = findCommunityPost(pid);
    if (cpost && cpost.category === FREE_SHARE_CAT && looksLikeSaleRequest(body)) {
      toast('🛡️ 🎁 무료 나눔 댓글에는 판매·가격 흥정·배송비 요구를 적을 수 없어요.');
      if (input) input.focus();
      return;
    }
    await dbAdd('community_comments', {
      id: uid('cc'), post_id: pid, user_id: myId(), author_name: myName(), body: body.slice(0, 300),
      is_sample: false, created_at: new Date().toISOString()
    });
    ui.openThreads[pid] = true;
    render();
    toast('💬 댓글을 남겼어요.');
  }

  // 🚩 신고 — 다른 사람의 공개·목장 글에만. 이 기기에 ‘신고됨’ 표시를 남기고 기록을 저장합니다.
  async function reportCommunityPost(pid) {
    var p = findCommunityPost(pid);
    if (!p) return;
    if (p.user_id === myId()) { toast('내 글은 신고하지 않아도 돼요.'); return; }
    if (communityReportedByMe(pid)) { toast('이미 신고한 글이에요. 운영자가 확인할 수 있도록 기록해 두었어요.'); return; }
    if (!window.confirm('이 글을 신고할까요? 계좌·헌금 요구나 불편한 글이면 운영자가 확인할 수 있도록 조용히 기록을 남겨요.')) return;
    await dbAdd('community_reports', {
      id: uid('cr'), post_id: pid, user_id: myId(), reporter_name: myName(), reason: '불편한 글 신고',
      is_sample: false, created_at: new Date().toISOString()
    });
    render();
    toast('🚩 신고를 접수했어요. 이 글에 ‘신고됨’ 표시를 남겼어요.');
  }

  /* ===========================================================================
     5-i. v0.2.9 — 📚 목사님 전용 도구함 (목회자 모드 · 모두 🔒 나만 보기)
          ⚙ 설정에서 ‘목회자 모드’를 켰을 때만 홈 카드·PC 사이드바 바로가기·이 화면이 나타납니다.
          모든 기록은 이 기기(localStorage)에만 저장되고 외부로 전송되지 않아요.
     =========================================================================== */

  var SERMON_STATUSES = [
    { key: 'planned', label: '예정' },
    { key: 'meditating', label: '묵상 중' },
    { key: 'writing', label: '작성 중' },
    { key: 'done', label: '완료' }
  ];
  var SERMON_WORSHIPS = ['주일 오전', '주일 오후', '수요', '금요', '새벽', '심방·장례·결혼', '기타'];
  var VISIT_TYPES = ['가정', '병원', '전화', '카페', '기타'];
  var PASTOR_TABS = [
    { key: 'sermons', label: '📖 설교 준비·보관함' },
    { key: 'stats', label: '📊 본문별 설교 통계' },
    { key: 'visit', label: '🏠 심방 일지' },
    { key: 'illus', label: '💡 예화·묵상 창고' }
  ];
  var PASTOR_SIDE_ID = 'side-pastor-link';
  var smRefUsed = false;
  var woRefUsed = false;   // v0.3.0: 📋 예배 순서표 설교 본문 선택기 사용 여부

  function pastorModeOn() { return !!(Prefs.data && Prefs.data.pastor_mode); }

  function sermonStatus(key) {
    for (var i = 0; i < SERMON_STATUSES.length; i++) if (SERMON_STATUSES[i].key === key) return SERMON_STATUSES[i];
    return SERMON_STATUSES[0];
  }

  function sermonStatusLabel(key) { return sermonStatus(key).label; }

  function sermonNextStatus(key) {
    for (var i = 0; i < SERMON_STATUSES.length; i++) {
      if (SERMON_STATUSES[i].key === key) return SERMON_STATUSES[(i + 1) % SERMON_STATUSES.length].key;
    }
    return SERMON_STATUSES[0].key;
  }

  // ‘감사, 은혜, 가정’ 같은 쉼표 글 → 태그 배열 (중복·빈칸 정리)
  function parseTags(input) {
    var arr = Array.isArray(input) ? input : String(input == null ? '' : input).split(/[,，]+/);
    var out = [];
    for (var i = 0; i < arr.length; i++) {
      var t = String(arr[i] == null ? '' : arr[i]).trim().replace(/^#+/, '').slice(0, 20);
      if (t && out.indexOf(t) < 0) out.push(t);
    }
    return out.slice(0, 12);
  }

  function pstDateKo(s) {
    if (!s) return '';
    var d = parseYmd(s);
    return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일 (' + WD[d.getDay()] + '요일)';
  }

  /* ---------- 모아 두기 (내 것만) ---------- */

  function mySermons() {
    return (S.pastor_sermons || []).filter(function (x) { return x.user_id === myId(); });
  }
  function findSermon(id) {
    var arr = S.pastor_sermons || [];
    for (var i = 0; i < arr.length; i++) { if (arr[i].id === id) return arr[i]; }
    return null;
  }
  function sermonSort(a, b) {
    return String(b.sermon_date || '').localeCompare(String(a.sermon_date || '')) ||
      String(b.created_at || '').localeCompare(String(a.created_at || ''));
  }
  function myVisitations() {
    return (S.pastor_visitations || []).filter(function (x) { return x.user_id === myId(); });
  }
  function findVisitation(id) {
    var arr = S.pastor_visitations || [];
    for (var i = 0; i < arr.length; i++) { if (arr[i].id === id) return arr[i]; }
    return null;
  }
  function visitSort(a, b) {
    return String(b.visit_date || '').localeCompare(String(a.visit_date || '')) ||
      String(b.created_at || '').localeCompare(String(a.created_at || ''));
  }
  function myIllustrations() {
    return (S.pastor_illustrations || []).filter(function (x) { return x.user_id === myId(); });
  }
  function findIllustration(id) {
    var arr = S.pastor_illustrations || [];
    for (var i = 0; i < arr.length; i++) { if (arr[i].id === id) return arr[i]; }
    return null;
  }
  function illusSort(a, b) {
    return String(b.created_at || '').localeCompare(String(a.created_at || ''));
  }

  // 설교의 본문 책 — 저장한 book, 없으면 scripture 글에서 읽어요
  function sermonBook(s) {
    if (s && s.book && BIBLE_CHAPTER_COUNTS[s.book]) return s.book;
    var ref = String((s && s.scripture) || '').trim();
    var best = '';
    for (var i = 0; i < ALL_BOOKS.length; i++) {
      var b = ALL_BOOKS[i];
      if (ref.indexOf(b) === 0 && b.length > best.length) best = b;
    }
    return best;
  }

  function sermonBookCounts(list) {
    var map = {};
    for (var i = 0; i < list.length; i++) {
      var b = sermonBook(list[i]);
      if (b) map[b] = (map[b] || 0) + 1;
    }
    var arr = Object.keys(map).map(function (k) { return { book: k, count: map[k] }; });
    arr.sort(function (a, b) { return (b.count - a.count) || (bibleBookIndex(a.book) - bibleBookIndex(b.book)); });
    return arr;
  }

  function pastorIllusTags() {
    var seen = {}, out = [];
    var list = myIllustrations();
    for (var i = 0; i < list.length; i++) {
      var ts = list[i].tags || [];
      for (var j = 0; j < ts.length; j++) {
        var k = String(ts[j] || '').trim();
        if (!k) continue;
        if (!seen[k]) { seen[k] = 0; out.push(k); }
        seen[k]++;
      }
    }
    out.sort(function (a, b) { return (seen[b] - seen[a]) || a.localeCompare(b, 'ko'); });
    return out;
  }

  /* ---------- 홈 카드 한 줄 요약 ---------- */

  function pastorSermonSummary() {
    var list = mySermons();
    if (!list.length) return '아직 기록한 설교가 없어요 · ＋ 새 설교';
    var done = 0, planned = 0, ing = 0;
    for (var i = 0; i < list.length; i++) {
      if (list[i].status === 'done') done++;
      else if (list[i].status === 'planned') planned++;
      else ing++;
    }
    return '설교 ' + list.length + '편 · 완료 ' + done + '편' + (ing ? ' · 작성·묵상 중 ' + ing + '편' : '') + (planned ? ' · 예정 ' + planned + '편' : '');
  }

  function pastorStatsSummary() {
    var yr = today().slice(0, 4);
    var list = mySermons().filter(function (s) { return String(s.sermon_date || '').slice(0, 4) === yr; });
    if (!list.length) return '올해 설교 0편 · 기록하면 본문별 횟수를 보여 드려요';
    var bc = sermonBookCounts(list);
    var top = bc.slice(0, 2).map(function (x) { return x.book + ' ' + x.count + '편'; }).join(' · ');
    return '올해 ' + list.length + '편' + (top ? ' · ' + top : '');
  }

  function pastorVisitSummary() {
    var list = myVisitations();
    if (!list.length) return '첫 심방 기록을 남겨 보세요';
    var pending = list.filter(function (v) { return v.follow_date && !v.follow_done; }).length;
    return '심방 기록 ' + list.length + '건' + (pending ? ' · 다음 심방 ' + pending + '건' : '');
  }

  function pastorIllusSummary() {
    var list = myIllustrations();
    if (!list.length) return '평소 떠오른 예화·묵상을 담아 두세요';
    return '예화 ' + list.length + '개 · 태그 ' + pastorIllusTags().length + '개';
  }

  function pastorToolCard() {
    if (!pastorModeOn()) return '';
    function btn(tab, cls, ico, title, sub) {
      return '<button type="button" class="dayhub-btn ' + cls + '" data-action="pastor-open" data-ptab="' + tab + '">' +
        '<span class="dh-ico" aria-hidden="true">' + ico + '</span>' +
        '<span class="dh-text"><strong>' + title + '</strong><span>' + esc(sub) + '</span></span>' +
        '<span class="dh-go" aria-hidden="true">›</span></button>';
    }
    return '<section class="card pastor-card role-toolbox" id="pastor-card">' +
      '<div class="card-head"><h2>📚 목사님 전용 도구함</h2><span>🔒 나만 보기</span></div>' +
      '<p class="pastor-lead">설교 준비부터 심방 기록까지 — 목회 현장의 기록을 한곳에 모아 두었어요. 이 기기에만 저장돼요.</p>' +
      '<div class="dayhub-list">' +
        btn('sermons', 'dh-sky', '📖', '설교 준비·보관함', pastorSermonSummary()) +
        btn('stats', 'dh-gold', '📊', '본문별 설교 통계', pastorStatsSummary()) +
        btn('visit', 'dh-sage', '🏠', '심방 일지', pastorVisitSummary()) +
        btn('illus', 'dh-rose', '💡', '예화 · 묵상 창고', pastorIllusSummary()) +
      '</div>' +
    '</section>';
  }

  // 💻 PC 사이드바 ‘바로가기’에 📚 목사님 도구함을 켰을 때만 끼워 넣고, 끄면 조용히 뺍니다.
  function syncPastorSideLink() {
    var ex = document.getElementById(PASTOR_SIDE_ID);
    if (!pastorModeOn()) {
      if (ex && ex.parentNode) ex.parentNode.removeChild(ex);
      return;
    }
    if (ex) return;
    var nav = document.querySelector('#side-nav .side-group[aria-label="바로가기"]');
    if (!nav) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.id = PASTOR_SIDE_ID;
    b.className = 'side-item side-short';
    b.setAttribute('data-action', 'today-sub');
    b.setAttribute('data-sub', 'pastor');
    b.setAttribute('data-side-sub', 'pastor');
    b.innerHTML = '<span class="side-ico" aria-hidden="true">📚</span>목사님 도구함';
    nav.appendChild(b);
  }

  /* ---------- 📚 목사님 전용 도구함 화면 ---------- */

  function pastorView() {
    var tab = ui.pastorTab || 'sermons';
    if (tab !== 'stats' && tab !== 'visit' && tab !== 'illus') tab = 'sermons';
    var html = subviewHead('📚 목사님 전용 도구함');
    html += privacyNote('목사님·전도사님의 설교 준비 · 본문 통계 · 심방 일지 · 예화 창고예요. 모든 기록은 이 기기에만 저장되고 다른 사람에게 보이지 않아요.');
    html += '<div class="subchips pastor-tabs" role="tablist" aria-label="목사님 도구함 갈래">' + PASTOR_TABS.map(function (t) {
      var on = t.key === tab;
      return '<button type="button" role="tab" aria-selected="' + (on ? 'true' : 'false') + '" class="chip pastor-tab' + (on ? ' is-active' : '') + '" data-action="pastor-tab" data-ptab="' + t.key + '">' + t.label + '</button>';
    }).join('') + '</div>';
    if (tab === 'stats') html += pastorStatsView();
    else if (tab === 'visit') html += pastorVisitsView();
    else if (tab === 'illus') html += pastorIllusView();
    else html += pastorSermonsView();
    return html;
  }

  /* ---------- Tab 1: 📖 설교 준비·보관함 ---------- */

  function sermonHay(s) {
    return [s.title, s.series, s.scripture, s.message, s.outline, s.illustration, s.manuscript, s.worship_type, sermonStatusLabel(s.status), s.sermon_date]
      .join(' ').toLowerCase();
  }

  function sermonCardHtml(s) {
    var st = sermonStatus(s.status);
    var vUrl = s.scripture ? verseLinkFromRef(s.scripture) : '';
    var meta = [pstDateKo(s.sermon_date), s.worship_type].filter(Boolean).join(' · ');
    var more = '';
    if (s.outline) more += '<div class="sermon-sec"><h4>개요 (대지 1·2·3)</h4><p>' + esc(s.outline) + '</p></div>';
    if (s.illustration) more += '<div class="sermon-sec"><h4>예화 · 적용</h4><p>' + esc(s.illustration) + '</p></div>';
    if (s.manuscript) more += '<div class="sermon-sec"><h4>설교 원고</h4><p>' + esc(s.manuscript) + '</p></div>';
    return '<article class="card sermon-card st-' + st.key + '" data-sermon-id="' + esc(s.id) + '" data-search="' + esc(sermonHay(s)) + '">' +
      '<div class="sermon-top">' +
        '<span class="sermon-status s-' + st.key + '">' + esc(st.label) + '</span>' +
        '<span class="sermon-meta">' + esc(meta) + '</span>' +
      '</div>' +
      '<h3 class="sermon-title">' + esc(s.title || '제목 없는 설교') + '</h3>' +
      (s.series ? '<p class="sermon-series">📚 시리즈 · ' + esc(s.series) + '</p>' : '') +
      (s.scripture ? '<p class="sermon-scripture">📖 <b>' + esc(s.scripture) + '</b> ' + verseLinkHtml(vUrl) + '</p>' : '') +
      (s.message ? '<p class="sermon-msg"><span class="sermon-tag">💬 핵심 한 줄 메시지</span><span>' + esc(s.message) + '</span></p>' : '') +
      (more ? '<details class="sermon-more"><summary>개요 · 예화 · 원고 펼쳐 보기</summary>' + more + '</details>' : '') +
      '<div class="sermon-acts">' +
        '<button type="button" class="mini-btn" data-action="sermon-edit" data-id="' + esc(s.id) + '">고치기</button>' +
        '<button type="button" class="mini-btn" data-action="sermon-cycle" data-id="' + esc(s.id) + '" title="다음 상태로 바꾸기">🔄 상태 바꾸기</button>' +
        '<button type="button" class="mini-btn" data-action="sermon-txt" data-id="' + esc(s.id) + '">⬇ 원고 저장 (.txt)</button>' +
        '<button type="button" class="mini-btn" data-action="sermon-print" data-id="' + esc(s.id) + '">🖨️ 인쇄용 보기</button>' +
        '<button type="button" class="mini-btn is-danger" data-action="del" data-collection="pastor_sermons" data-id="' + esc(s.id) + '">삭제</button>' +
      '</div>' +
    '</article>';
  }

  function pastorSermonsView() {
    var all = mySermons().slice().sort(sermonSort);
    var stF = ui.pastorStatus || 'all';
    if (stF !== 'all' && !SERMON_STATUSES.some(function (x) { return x.key === stF; })) stF = 'all';
    var woF = ui.pastorWorship || 'all';
    if (woF !== 'all' && SERMON_WORSHIPS.indexOf(woF) < 0) woF = 'all';
    var list = all.filter(function (s) {
      if (stF !== 'all' && sermonStatus(s.status).key !== stF) return false;
      if (woF !== 'all' && s.worship_type !== woF) return false;
      return true;
    });
    var statusChips = [{ key: 'all', label: '전체' }].concat(SERMON_STATUSES.map(function (x) { return { key: x.key, label: x.label }; }));
    var html = '<div class="pastor-tools">' +
      '<div class="subchips" id="sermon-status-chips" role="tablist" aria-label="상태로 거르기">' +
        statusChips.map(function (c) {
          var on = c.key === stF;
          return '<button type="button" role="tab" aria-selected="' + (on ? 'true' : 'false') + '" class="chip sermon-status-chip' + (on ? ' is-active' : '') + '" data-action="sermon-status" data-status="' + c.key + '">' + c.label + '</button>';
        }).join('') +
      '</div>' +
      '<div class="pastor-filter-row">' +
        '<select class="form-select pastor-worship-sel" id="pastor-worship-filter" aria-label="예배 종류로 거르기">' +
          '<option value="all"' + (woF === 'all' ? ' selected' : '') + '>예배 종류 · 전체</option>' +
          SERMON_WORSHIPS.map(function (w) { return '<option value="' + esc(w) + '"' + (woF === w ? ' selected' : '') + '>' + esc(w) + '</option>'; }).join('') +
        '</select>' +
        '<button type="button" class="btn btn-primary btn-small" data-action="open-sheet" data-sheet="pastor_sermon">＋ 새 설교</button>' +
      '</div>' +
      '<input class="form-input pastor-search" id="pastor-sermon-search" type="search" autocomplete="off" placeholder="🔍 설교 검색 (제목 · 시리즈 · 본문 · 메시지 · 원고)" aria-label="설교 검색" value="' + esc(ui.pastorQuery || '') + '">' +
    '</div>';

    if (!all.length) {
      html += '<p class="note-count muted-small" id="pastor-sermon-count">설교 0편</p>';
      html += emptyBox('📖', '아직 기록한 설교가 없어요', '‘＋ 새 설교’를 눌러 설교 제목·본문·원고를 차곡차곡 보관해 보세요.');
      return html;
    }
    html += '<p class="note-count muted-small" id="pastor-sermon-count">설교 ' + list.length + '편</p>';
    html += '<div class="sermon-list" id="sermon-list">' + list.map(sermonCardHtml).join('') + '</div>';
    html += '<div class="empty pastor-search-empty" id="pastor-sermon-empty" style="display:' + (list.length ? 'none' : '') + '"><span class="empty-emoji" aria-hidden="true">🔍</span><strong>찾는 설교가 없어요</strong><span>다른 낱말이나 다른 상태·예배 종류로 찾아보세요.</span></div>';
    return html;
  }

  // 검색어에 맞는 설교 카드만 남깁니다 (화면을 다시 그리지 않아 입력 중에도 커서가 그대로예요)
  function filterSermonList() {
    var box = document.getElementById('sermon-list');
    if (!box) return;
    var q = String(ui.pastorQuery || '').trim().toLowerCase();
    var cards = box.querySelectorAll('.sermon-card');
    var shown = 0;
    for (var i = 0; i < cards.length; i++) {
      var hay = String(cards[i].getAttribute('data-search') || '');
      var ok = !q || hay.indexOf(q) >= 0;
      cards[i].style.display = ok ? '' : 'none';
      if (ok) shown++;
    }
    var empty = document.getElementById('pastor-sermon-empty');
    if (empty) empty.style.display = shown ? 'none' : '';
    var cnt = document.getElementById('pastor-sermon-count');
    if (cnt) cnt.textContent = '설교 ' + shown + '편' + (q ? ' · 검색 결과' : '');
  }

  async function cycleSermonStatus(id) {
    var s = findSermon(id);
    if (!s) return;
    var next = sermonNextStatus(sermonStatus(s.status).key);
    await dbUpdate('pastor_sermons', id, { status: next, updated_at: new Date().toISOString() });
    render();
    toast('상태를 ‘' + sermonStatusLabel(next) + '’으로 바꿨어요.');
  }

  function sermonTextLines(s) {
    var lines = [];
    lines.push(String(s.title || '제목 없는 설교'));
    var meta = [];
    if (s.sermon_date) meta.push(pstDateKo(s.sermon_date));
    if (s.worship_type) meta.push(s.worship_type);
    meta.push(sermonStatusLabel(s.status));
    lines.push(meta.join(' · '));
    if (s.series) lines.push('시리즈: ' + s.series);
    if (s.scripture) {
      lines.push('본문: ' + s.scripture);
      var url = verseLinkFromRef(s.scripture);
      if (url) lines.push('  개역개정 ↗ ' + url);
    }
    function sec(title, body) {
      if (!body) return;
      lines.push(''); lines.push('■ ' + title); lines.push('');
      lines.push(String(body));
    }
    sec('핵심 한 줄 메시지', s.message);
    sec('개요 (대지 1·2·3)', s.outline);
    sec('예화 · 적용', s.illustration);
    sec('설교 원고', s.manuscript);
    lines.push('');
    lines.push('— 믿음 한 걸음 · 목사님 전용 도구함 (🔒 나만 보기)');
    return lines.join('\r\n');
  }

  function downloadSermonTxt(id) {
    var s = findSermon(id);
    if (!s) return;
    try {
      var text = '\ufeff' + sermonTextLines(s);
      var blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
      var safeTitle = String(s.title || '설교').replace(/[\\/:*?"<>|;,\s]+/g, '_').slice(0, 30) || '설교';
      var fname = '믿음한걸음_설교_' + (s.sermon_date || today()) + '_' + safeTitle + '.txt';
      voiceTriggerDownload(blob, fname);
      toast('⬇ 설교 원고를 .txt 파일로 저장했어요.');
    } catch (err) {
      toast('원고 파일을 만들지 못했어요. 다시 시도해 주세요.');
    }
  }

  function sermonPrintHtml(id) {
    var s = findSermon(id);
    if (!s) {
      return '<div class="sheet-backdrop print-backdrop" data-action="backdrop"><div class="sheet print-sheet" role="dialog" aria-modal="true" aria-label="인쇄용 설교">' +
        '<div class="sheet-head"><h2 class="sheet-title">🖨️ 인쇄용 보기</h2><button type="button" class="sheet-close" data-action="close-sheet" aria-label="닫기">✕</button></div>' +
        '<div class="sheet-body"><p class="form-help">설교를 찾지 못했어요.</p></div>' +
        '<div class="sheet-foot"><button type="button" class="btn btn-ghost" data-action="close-sheet">닫기</button></div></div></div>';
    }
    var st = sermonStatus(s.status);
    var vUrl = s.scripture ? verseLinkFromRef(s.scripture) : '';
    function sec(title, body) {
      if (!body) return '';
      return '<section class="print-sec"><h3>' + esc(title) + '</h3><p>' + esc(body) + '</p></section>';
    }
    var anyBody = !!(s.message || s.outline || s.illustration || s.manuscript);
    return '<div class="sheet-backdrop print-backdrop" data-action="backdrop">' +
      '<div class="sheet print-sheet" role="dialog" aria-modal="true" aria-label="인쇄용 설교">' +
        '<div class="sheet-handle" aria-hidden="true"></div>' +
        '<div class="sheet-head"><h2 class="sheet-title">🖨️ 인쇄용 보기</h2><button type="button" class="sheet-close" data-action="close-sheet" aria-label="닫기">✕</button></div>' +
        '<div class="sheet-body">' +
          '<article class="print-doc" id="print-doc">' +
            '<p class="print-kicker">' + esc([pstDateKo(s.sermon_date), s.worship_type, st.label].filter(Boolean).join(' · ')) + '</p>' +
            '<h1 class="print-title">' + esc(s.title || '제목 없는 설교') + '</h1>' +
            (s.series ? '<p class="print-series">시리즈 · ' + esc(s.series) + '</p>' : '') +
            (s.scripture ? '<p class="print-scripture">본문 · ' + esc(s.scripture) + (vUrl ? ' <span class="print-url">' + esc(vUrl) + '</span>' : '') + '</p>' : '') +
            sec('핵심 한 줄 메시지', s.message) +
            sec('개요 (대지 1·2·3)', s.outline) +
            sec('예화 · 적용', s.illustration) +
            sec('설교 원고', s.manuscript) +
            (anyBody ? '' : '<p class="print-empty">아직 적은 내용이 없어요. ‘고치기’에서 설교 내용을 채워 보세요.</p>') +
          '</article>' +
        '</div>' +
        '<div class="sheet-foot">' +
          '<button type="button" class="btn btn-ghost" data-action="close-sheet">닫기</button>' +
          '<button type="button" class="btn btn-primary" data-action="sermon-do-print">🖨️ 인쇄하기 · PDF 저장</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  /* ---------- Tab 2: 📊 본문별 설교 통계 ---------- */

  function pastorStatsView() {
    var thisY = parseInt(today().slice(0, 4), 10) || 2027;
    var curY = parseInt(ui.pastorYear || String(thisY), 10) || thisY;
    var yr = String(curY);
    var list = mySermons().filter(function (s) { return String(s.sermon_date || '').slice(0, 4) === yr; });
    var cnt = { planned: 0, meditating: 0, writing: 0, done: 0 };
    for (var i = 0; i < list.length; i++) {
      var k = sermonStatus(list[i].status).key;
      cnt[k] = (cnt[k] || 0) + 1;
    }
    var bars = sermonBookCounts(list);
    var max = bars.length ? bars[0].count : 0;
    var html = '<section class="card pstat-card" id="pstat-card">' +
      '<div class="pstat-year">' +
        '<button type="button" class="mini-btn pstat-arrow" data-action="pastor-year" data-delta="-1" aria-label="이전 해">◀</button>' +
        '<strong id="pastor-year-label" class="pstat-year-label">' + esc(yr) + '년</strong>' +
        '<button type="button" class="mini-btn pstat-arrow" data-action="pastor-year" data-delta="1" aria-label="다음 해">▶</button>' +
      '</div>' +
      '<p class="pstat-total"><span>설교</span> <strong id="pastor-stat-total">' + list.length + '편</strong></p>' +
      '<div class="pstat-status" id="pastor-stat-status">' +
        '<span class="pstat-chip s-done" data-status="done">완료 ' + cnt.done + '편</span>' +
        '<span class="pstat-chip s-writing" data-status="writing">작성 중 ' + cnt.writing + '편</span>' +
        '<span class="pstat-chip s-meditating" data-status="meditating">묵상 중 ' + cnt.meditating + '편</span>' +
        '<span class="pstat-chip s-planned" data-status="planned">예정 ' + cnt.planned + '편</span>' +
      '</div>' +
      '<h3 class="pstat-sub">📊 설교한 성경 책별 횟수 <small>' + esc(yr) + '년 · 설교 날짜 기준</small></h3>';
    if (!list.length) {
      html += emptyBox('📊', yr + '년에 기록한 설교가 없어요', '설교를 기록하면 어느 성경 책으로 몇 번 설교했는지 한눈에 보여 드려요.');
    } else if (!bars.length) {
      html += emptyBox('📊', '본문 구절이 적힌 설교가 없어요', '설교의 본문 구절을 넣어 주시면 책별 횟수를 세어 드려요.');
    } else {
      html += '<div class="pstat-bars" id="pastor-stat-bars">' + bars.map(function (b) {
        var pct = max ? Math.max(8, Math.round(b.count / max * 100)) : 0;
        return '<div class="pstat-bar-row" data-book="' + esc(b.book) + '" data-count="' + b.count + '">' +
          '<span class="pstat-bar-label">' + esc(b.book) + '</span>' +
          '<span class="pstat-bar-track"><span class="pstat-bar-fill" style="width:' + pct + '%"></span></span>' +
          '<span class="pstat-bar-val">' + b.count + '편</span>' +
        '</div>';
      }).join('') + '</div>';
      var booked = bars.reduce(function (a, b) { return a + b.count; }, 0);
      if (list.length - booked > 0) html += '<p class="muted-small pstat-note">본문 구절을 아직 넣지 않은 설교 ' + (list.length - booked) + '편은 세지 않았어요.</p>';
      html += '<p class="muted-small pstat-note">설교 날짜가 ' + esc(yr) + '년인 설교를 본문의 첫 번째 책으로 셉니다. 한 책에 치우치지 않게 균형 있게 살펴보세요.</p>';
    }
    html += '</section>';
    return html;
  }

  /* ---------- Tab 3: 🏠 심방 일지 ---------- */

  function visitHay(v) {
    return [v.person, v.visit_type, v.notes, v.follow_date, v.visit_date].join(' ').toLowerCase();
  }

  function visitationCardHtml(v) {
    var html = '<article class="card visit-card' + (v.follow_done ? ' is-followed' : '') + '" data-visit-id="' + esc(v.id) + '" data-search="' + esc(visitHay(v)) + '">' +
      '<div class="visit-top">' +
        '<span class="visit-type">🏠 ' + esc(v.visit_type || '가정') + '</span>' +
        '<span class="visit-date">' + esc(pstDateKo(v.visit_date)) + '</span>' +
      '</div>' +
      '<h3 class="visit-person">' + esc(v.person || '이름 없는 심방') + '</h3>' +
      (v.notes ? '<p class="visit-notes">' + esc(v.notes) + '</p>' : '') +
      (v.follow_date
        ? '<div class="visit-follow">' +
            '<span class="visit-follow-when">📅 다음 심방 · ' + esc(pstDateKo(v.follow_date)) + '</span>' +
            '<button type="button" class="visit-follow-btn' + (v.follow_done ? ' is-on' : '') + '" aria-pressed="' + (v.follow_done ? 'true' : 'false') + '" data-action="visit-follow" data-id="' + esc(v.id) + '">' + (v.follow_done ? '✅ 완료됨' : '완료') + '</button>' +
          '</div>'
        : '') +
      '<div class="visit-acts">' +
        '<button type="button" class="mini-btn" data-action="visit-edit" data-id="' + esc(v.id) + '">고치기</button>' +
        '<button type="button" class="mini-btn is-danger" data-action="del" data-collection="pastor_visitations" data-id="' + esc(v.id) + '">삭제</button>' +
      '</div>' +
    '</article>';
    return html;
  }

  function pastorVisitsView() {
    var all = myVisitations().slice().sort(visitSort);
    var html = privacyNote('성도님 개인 사연이 담기므로 기기 안에서만 저장되고 절대 외부로 전송되지 않아요.');
    html += '<div class="pastor-tools">' +
      '<input class="form-input pastor-search" id="pastor-visit-search" type="search" autocomplete="off" placeholder="🔍 심방 검색 (이름 · 나눈 이야기)" aria-label="심방 검색" value="' + esc(ui.pastorVisitQuery || '') + '">' +
      '<button type="button" class="btn btn-primary btn-small btn-block" data-action="open-sheet" data-sheet="pastor_visit">＋ 새 심방 일지</button>' +
    '</div>';
    if (!all.length) {
      html += '<p class="note-count muted-small" id="pastor-visit-count">심방 0건</p>';
      html += emptyBox('🏠', '아직 심방 기록이 없어요', '‘＋ 새 심방 일지’를 눌러 가정·병원·전화 심방에서 나눈 이야기와 기도 제목을 남겨 보세요.');
      return html;
    }
    html += '<p class="note-count muted-small" id="pastor-visit-count">심방 ' + all.length + '건 · 최근 심방 순서예요.</p>';
    html += '<div class="visit-list" id="visit-list">' + all.map(visitationCardHtml).join('') + '</div>';
    html += '<div class="empty pastor-search-empty" id="pastor-visit-empty" style="display:none"><span class="empty-emoji" aria-hidden="true">🔍</span><strong>찾는 심방 기록이 없어요</strong><span>다른 이름이나 낱말로 검색해 보세요.</span></div>';
    return html;
  }

  function filterVisitList() {
    var box = document.getElementById('visit-list');
    if (!box) return;
    var q = String(ui.pastorVisitQuery || '').trim().toLowerCase();
    var cards = box.querySelectorAll('.visit-card');
    var shown = 0;
    for (var i = 0; i < cards.length; i++) {
      var hay = String(cards[i].getAttribute('data-search') || '');
      var ok = !q || hay.indexOf(q) >= 0;
      cards[i].style.display = ok ? '' : 'none';
      if (ok) shown++;
    }
    var empty = document.getElementById('pastor-visit-empty');
    if (empty) empty.style.display = shown ? 'none' : '';
    var cnt = document.getElementById('pastor-visit-count');
    if (cnt) cnt.textContent = '심방 ' + shown + '건' + (q ? ' · 검색 결과' : ' · 최근 심방 순서예요.');
  }

  async function toggleVisitFollow(id) {
    var v = findVisitation(id);
    if (!v) return;
    var next = !v.follow_done;
    await dbUpdate('pastor_visitations', id, { follow_done: next, updated_at: new Date().toISOString() });
    render();
    toast(next ? '✅ 다음 심방 완료로 표시했어요.' : '다음 심방 완료 표시를 풀었어요.');
  }

  /* ---------- Tab 4: 💡 예화 · 묵상 창고 ---------- */

  function illusHay(it) {
    return [it.title, (it.tags || []).join(' '), it.source, it.content].join(' ').toLowerCase();
  }

  function illustrationCardHtml(it) {
    var tags = it.tags || [];
    return '<article class="card illus-card" data-illus-id="' + esc(it.id) + '" data-search="' + esc(illusHay(it)) + '">' +
      '<h3 class="illus-title">💡 ' + esc(it.title || '제목 없는 예화') + '</h3>' +
      (tags.length ? '<div class="illus-tags">' + tags.map(function (t) {
        return '<button type="button" class="tag-chip' + ((ui.pastorTag && ui.pastorTag === t) ? ' is-active' : '') + '" data-action="pastor-tag" data-tag="' + esc(t) + '">#' + esc(t) + '</button>';
      }).join('') + '</div>' : '') +
      (it.source ? '<p class="illus-source">출처 · ' + esc(it.source) + '</p>' : '') +
      '<p class="illus-content">' + esc(it.content || '') + '</p>' +
      '<div class="illus-acts">' +
        '<button type="button" class="mini-btn" data-action="illus-edit" data-id="' + esc(it.id) + '">고치기</button>' +
        '<button type="button" class="mini-btn is-danger" data-action="del" data-collection="pastor_illustrations" data-id="' + esc(it.id) + '">삭제</button>' +
      '</div>' +
    '</article>';
  }

  function pastorIllusView() {
    var all = myIllustrations().slice().sort(illusSort);
    var tags = pastorIllusTags();
    var tagF = ui.pastorTag || '';
    if (tagF && tags.indexOf(tagF) < 0) { ui.pastorTag = ''; tagF = ''; }
    var list = all.filter(function (it) { return !tagF || (it.tags || []).indexOf(tagF) >= 0; });
    var html = '<div class="pastor-tools">' +
      '<input class="form-input pastor-search" id="pastor-illus-search" type="search" autocomplete="off" placeholder="🔍 예화 검색 (제목 · 태그 · 출처 · 내용)" aria-label="예화 검색" value="' + esc(ui.pastorIllusQuery || '') + '">' +
      '<button type="button" class="btn btn-primary btn-small btn-block" data-action="open-sheet" data-sheet="pastor_illustration">＋ 새 예화 · 묵상</button>' +
      (tags.length ? '<div class="illus-tag-row" id="pastor-illus-tags" role="group" aria-label="태그로 거르기">' +
        '<button type="button" class="tag-chip' + (!tagF ? ' is-active' : '') + '" data-action="pastor-tag" data-tag="">전체</button>' +
        tags.map(function (t) {
          return '<button type="button" class="tag-chip' + (tagF === t ? ' is-active' : '') + '" data-action="pastor-tag" data-tag="' + esc(t) + '">#' + esc(t) + '</button>';
        }).join('') + '</div>' : '') +
    '</div>';
    if (!all.length) {
      html += '<p class="note-count muted-small" id="pastor-illus-count">예화 0개</p>';
      html += emptyBox('💡', '아직 담아 둔 예화가 없어요', '설교에 쓰고 싶은 예화·묵상·인용을 태그와 함께 담아 두면 설교 준비 때 바로 찾을 수 있어요.');
      return html;
    }
    html += '<p class="note-count muted-small" id="pastor-illus-count">예화 ' + list.length + '개' + (tagF ? ' · #' + esc(tagF) : '') + '</p>';
    html += '<div class="illus-list" id="illus-list">' + list.map(illustrationCardHtml).join('') + '</div>';
    html += '<div class="empty pastor-search-empty" id="pastor-illus-empty" style="display:' + (list.length ? 'none' : '') + '"><span class="empty-emoji" aria-hidden="true">🔍</span><strong>찾는 예화가 없어요</strong><span>다른 낱말이나 다른 태그로 찾아보세요.</span></div>';
    return html;
  }

  function filterIllusList() {
    var box = document.getElementById('illus-list');
    if (!box) return;
    var q = String(ui.pastorIllusQuery || '').trim().toLowerCase();
    var cards = box.querySelectorAll('.illus-card');
    var shown = 0;
    for (var i = 0; i < cards.length; i++) {
      var hay = String(cards[i].getAttribute('data-search') || '');
      var ok = !q || hay.indexOf(q) >= 0;
      cards[i].style.display = ok ? '' : 'none';
      if (ok) shown++;
    }
    var empty = document.getElementById('pastor-illus-empty');
    if (empty) empty.style.display = shown ? 'none' : '';
    var cnt = document.getElementById('pastor-illus-count');
    if (cnt) cnt.textContent = '예화 ' + shown + '개' + (ui.pastorTag ? ' · #' + ui.pastorTag : '') + (q ? ' · 검색 결과' : '');
  }

  /* ---------- 시트 필드 ---------- */

  function pastorSermonFields(ctx) {
    var s = ctx.id ? findSermon(ctx.id) : null;
    var st = s ? sermonStatus(s.status).key : 'planned';
    var wo = s ? (s.worship_type || SERMON_WORSHIPS[0]) : SERMON_WORSHIPS[0];
    if (SERMON_WORSHIPS.indexOf(wo) < 0) wo = SERMON_WORSHIPS[0];
    smRefUsed = !!(s && s.scripture);
    ref3Touched['f-sm'] = smRefUsed;
    var statusOpts = SERMON_STATUSES.map(function (x) { return '<option value="' + x.key + '"' + (x.key === st ? ' selected' : '') + '>' + x.label + '</option>'; }).join('');
    var woOpts = SERMON_WORSHIPS.map(function (w) { return '<option value="' + esc(w) + '"' + (w === wo ? ' selected' : '') + '>' + esc(w) + '</option>'; }).join('');
    return '<div class="form-grid-2">' +
        '<div class="form-row is-half"><label class="form-label" for="f-sm-date">설교 날짜 (필수)</label>' +
          '<input class="form-input" id="f-sm-date" type="date" name="sermon_date" value="' + esc(s ? (s.sermon_date || today()) : today()) + '"></div>' +
        '<div class="form-row is-half"><label class="form-label" for="f-sm-worship">예배 종류</label>' +
          '<select class="form-select" id="f-sm-worship" name="worship_type">' + woOpts + '</select></div>' +
      '</div>' +
      '<div class="form-row"><label class="form-label" for="f-sm-status">준비 상태</label>' +
        '<select class="form-select" id="f-sm-status" name="status">' + statusOpts + '</select></div>' +
      '<div class="form-row"><label class="form-label" for="f-sm-series">시리즈 <span class="opt">(선택)</span></label>' +
        '<input class="form-input" id="f-sm-series" type="text" name="series" maxlength="60" placeholder="예) 산상수훈 강해 · 시편 묵상" value="' + esc(s ? (s.series || '') : '') + '"></div>' +
      '<div class="form-row"><label class="form-label" for="f-sm-title">설교 제목 (필수)</label>' +
        '<input class="form-input" id="f-sm-title" type="text" name="title" maxlength="80" placeholder="예) 마음이 가난한 자는 복이 있나니" value="' + esc(s ? (s.title || '') : '') + '"></div>' +
      '<div class="form-row"><span class="form-label" id="f-sm-ref-label">본문 구절 <span class="opt">(책 · 장 · 절)</span></span>' +
        ref3Html('f-sm') +
        '<p class="range-preview" id="sermon-ref-preview" aria-live="polite">📖 ' + esc(s && s.scripture ? s.scripture : verseSpanText(normalizeVerseSpan({}))) + '</p>' +
        '<p class="form-help">책을 고르면 그 책의 장 수만큼 장 선택지가 바뀌어요. <b>절</b>을 비워 두면 그 장 전체로 적히고, 적으면 <b>개역개정 ↗</b> 링크가 그 절에서 열려요.</p>' +
      '</div>' +
      '<div class="form-row"><label class="form-label" for="f-sm-message">핵심 한 줄 메시지 <span class="opt">(선택)</span></label>' +
        '<textarea class="form-textarea" id="f-sm-message" name="message" maxlength="500" rows="2" placeholder="이 설교를 한 문장으로 줄이면?">' + esc(s ? (s.message || '') : '') + '</textarea></div>' +
      '<div class="form-row"><label class="form-label" for="f-sm-outline">개요 (대지 1·2·3) <span class="opt">(선택)</span></label>' +
        '<textarea class="form-textarea" id="f-sm-outline" name="outline" maxlength="3000" rows="4" placeholder="1. ...&#10;2. ...&#10;3. ...">' + esc(s ? (s.outline || '') : '') + '</textarea></div>' +
      '<div class="form-row"><label class="form-label" for="f-sm-illustration">예화 · 적용 <span class="opt">(선택)</span></label>' +
        '<textarea class="form-textarea" id="f-sm-illustration" name="illustration" maxlength="4000" rows="4" placeholder="예화, 삶의 적용 한 가지를 적어 보세요.">' + esc(s ? (s.illustration || '') : '') + '</textarea></div>' +
      '<div class="form-row"><label class="form-label" for="f-sm-manuscript">설교 원고 <span class="opt">(선택)</span></label>' +
        '<textarea class="form-textarea" id="f-sm-manuscript" name="manuscript" maxlength="20000" rows="6" placeholder="설교 원고를 자유롭게 적어 보세요.">' + esc(s ? (s.manuscript || '') : '') + '</textarea></div>' +
      '<p class="form-help">🔒 설교 기록은 <b>나만 보기</b> — 이 기기에만 저장되고 다른 사람에게 보이지 않아요. 성경 본문은 저장하지 않고 대한성서공회 공식 페이지로만 연결해요.</p>';
  }

  function pastorVisitFields(ctx) {
    var v = ctx.id ? findVisitation(ctx.id) : null;
    var tp = v ? (v.visit_type || '가정') : '가정';
    if (VISIT_TYPES.indexOf(tp) < 0) tp = '가정';
    return '<div class="form-grid-2">' +
        '<div class="form-row is-half"><label class="form-label" for="f-ps-date">심방 날짜 (필수)</label>' +
          '<input class="form-input" id="f-ps-date" type="date" name="visit_date" value="' + esc(v ? (v.visit_date || today()) : today()) + '"></div>' +
        '<div class="form-row is-half"><label class="form-label" for="f-ps-person">성도 · 가정 이름 (필수)</label>' +
          '<input class="form-input" id="f-ps-person" type="text" name="person" maxlength="40" placeholder="예) 김은혜 성도 가정" value="' + esc(v ? (v.person || '') : '') + '"></div>' +
      '</div>' +
      '<div class="form-row"><span class="form-label">심방 종류</span>' + radioChips('visit_type', VISIT_TYPES, tp) + '</div>' +
      '<div class="form-row"><label class="form-label" for="f-ps-notes">나눈 이야기 · 기도 제목 <span class="opt">(선택)</span></label>' +
        '<textarea class="form-textarea" id="f-ps-notes" name="notes" maxlength="2000" rows="5" placeholder="나눈 이야기, 기도 제목, 기억할 것을 적어 보세요.">' + esc(v ? (v.notes || '') : '') + '</textarea></div>' +
      '<div class="form-row"><label class="form-label" for="f-ps-follow">다음 심방 날짜 <span class="opt">(선택)</span></label>' +
        '<input class="form-input" id="f-ps-follow" type="date" name="follow_date" value="' + esc(v ? (v.follow_date || '') : '') + '"></div>' +
      '<p class="form-help">🔒 성도님 개인 사연이 담기므로 기기 안에서만 저장되고 절대 외부로 전송되지 않아요.</p>';
  }

  function pastorIllustrationFields(ctx) {
    var it = ctx.id ? findIllustration(ctx.id) : null;
    return '<div class="form-row"><label class="form-label" for="f-pi-title">제목 (필수)</label>' +
        '<input class="form-input" id="f-pi-title" type="text" name="title" maxlength="80" placeholder="예) 씨앗과 흙의 비유" value="' + esc(it ? (it.title || '') : '') + '"></div>' +
      '<div class="form-row"><label class="form-label" for="f-pi-tags">태그 <span class="opt">(쉼표로 구분 · 예: 감사, 은혜, 가정)</span></label>' +
        '<input class="form-input" id="f-pi-tags" type="text" name="tags" maxlength="120" placeholder="감사, 은혜, 가정" value="' + esc(it ? (it.tags || []).join(', ') : '') + '"></div>' +
      '<div class="form-row"><label class="form-label" for="f-pi-source">출처 <span class="opt">(선택)</span></label>' +
        '<input class="form-input" id="f-pi-source" type="text" name="source" maxlength="80" placeholder="예) 어느 책 · 설교 · 직접 경험" value="' + esc(it ? (it.source || '') : '') + '"></div>' +
      '<div class="form-row"><label class="form-label" for="f-pi-content">내용 (필수)</label>' +
        '<textarea class="form-textarea" id="f-pi-content" name="content" maxlength="4000" rows="6" placeholder="예화나 묵상 내용을 적어 보세요.">' + esc(it ? (it.content || '') : '') + '</textarea></div>' +
      '<p class="form-help">🔒 예화·묵상 창고는 <b>나만 보기</b> — 이 기기에만 저장되고 다른 사람에게 보이지 않아요.</p>';
  }

  /* ===========================================================================
     5-d. v0.3.0 — 역할별 도구함 (🎶 성가대·찬양단 · 🏫 교회학교 교사 · 🤝 봉사부)
          + 📋 이번 주 예배 순서표 + 🤝 모임 · 선교회 + 하단 SNS 바로가기 아이콘 바
          · 평소에는 모두 꺼져 있어 홈과 하단 탭(5개)은 그대로 깔끔합니다.
          · ⚙ 설정에서 켜면 홈에 도구함 카드 + 💻 PC 사이드바 바로가기가 보여요.
     =========================================================================== */

  var CHOIR_SERVICES = ['주일 1부', '주일 2부', '주일 오후', '수요', '금요', '특별'];
  var CHOIR_SEASONS = ['일반', '부활절', '맥추감사', '추수감사', '성탄절', '특별'];
  var CHOIR_TABS = [
    { key: 'week', label: '🎵 이번 주 찬양 & 파트 연습' },
    { key: 'archive', label: '📅 연간 · 절기별 선곡 기록' }
  ];
  var CHOIR_PARTS = [
    { key: 'soprano', label: '소프라노', emoji: '🎤' },
    { key: 'alto', label: '알토', emoji: '🎵' },
    { key: 'tenor', label: '테너', emoji: '🎶' },
    { key: 'bass', label: '베이스', emoji: '🎼' },
    { key: 'choir', label: '합창', emoji: '👥' }
  ];

  var SCHOOL_DEPT_PRESETS = [
    { name: '유아부', age: '0~3세' },
    { name: '유치부', age: '4~7세' },
    { name: '초등부', age: '8~13세' },
    { name: '유년부', age: '8~10세' },
    { name: '중등부', age: '14~16세' },
    { name: '고등부', age: '17~19세' },
    { name: '대학부', age: '20~24세' },
    { name: '청년1부(25세↓)', age: '25세 이하' },
    { name: '청년2부', age: '26세 이상' }
  ];
  var SCHOOL_PRIVACY = '학생·반 기록은 이 기기 안에만 저장돼요. 외부 서버로 전송되지 않아요.';
  var SCHOOL_ATT = [
    { key: 'attend', label: '⭕ 출석' },
    { key: 'absent', label: '결석' },
    { key: 'new', label: '새친구' }
  ];
  var SCHOOL_TABS = [
    { key: 'attend', label: '🗒️ 반 · 학생 출석부' },
    { key: 'notices', label: '📢 부서 소식 · 준비물 · 기도' }
  ];
  var SCHOOL_PREP_DEFAULTS = ['간식', '교재', '준비물'];

  var SERVICE_DEPT_PRESETS = ['식사·주방', '청소', '주차', '안내', '차량', '방송/음향', '꽃꽂이', '기타'];
  var ROTATION_GROUP_PRESETS = ['사랑목장', '은혜목장', '1남선교회', '2여선교회'];
  var SERVICE_TABS = [
    { key: 'roster', label: '📆 주간 당번표' },
    { key: 'checklist', label: '✅ 준비물 · 인계 체크' }
  ];

  var FELLOWSHIP_TYPES = ['목장', '구역', '셀', '남선교회', '여선교회', '남전도회', '여전도회', '기타'];
  var ORDER_SERVICES = ['주일 오전 예배', '주일 오후 예배', '주일 저녁 예배', '수요 예배', '금요 기도회', '새벽기도회', '특별 예배'];

  var HOME_SNS_HINT = '⚙ 설정에서 교회 유튜브·카카오톡 바로가기를 추가해 보세요';
  var SNS_ITEMS = [
    { key: 'youtube', label: '유튜브', icon: '▶', cls: 'sns-yt', ph: 'https://youtube.com/@우리교회' },
    { key: 'kakao', label: '카카오톡', icon: '💬', cls: 'sns-kakao', ph: 'https://pf.kakao.com/_우리교회 · https://open.kakao.com/o/...' },
    { key: 'band', label: '밴드', icon: '🎵', cls: 'sns-band', ph: 'https://band.us/band/...' },
    { key: 'facebook', label: '페이스북', icon: '📘', cls: 'sns-fb', ph: 'https://facebook.com/...' }
  ];

  function choirModeOn() { return !!(Prefs.data && Prefs.data.choir_mode); }
  function schoolModeOn() { return !!(Prefs.data && Prefs.data.school_mode); }
  function serviceModeOn() { return !!(Prefs.data && Prefs.data.service_mode); }

  // 월요일 시작 · 이번 주(월~일)와 다음 주(월~일) 날짜 범위
  function thisWeekRange() {
    var ws = startOfWeek(new Date());
    var we = new Date(ws.getFullYear(), ws.getMonth(), ws.getDate() + 6, 12);
    return { start: ymd(ws), end: ymd(we) };
  }
  function nextWeekRange() {
    var ws = startOfWeek(new Date());
    var ns = new Date(ws.getFullYear(), ws.getMonth(), ws.getDate() + 7, 12);
    var ne = new Date(ws.getFullYear(), ws.getMonth(), ws.getDate() + 13, 12);
    return { start: ymd(ns), end: ymd(ne) };
  }

  // 이번 주 주일 (오늘이 주일이면 오늘) — 교회학교 출석 날짜 · 예배 순서 날짜 기본값
  function nearestSundayYmd() {
    var t = today();
    var dow = parseYmd(t).getDay();
    return dow === 0 ? t : dateAdd(t, 7 - dow);
  }

  // "2027년 3월 28일" (요일 없이)
  function dateYmdKo(s) {
    if (!s) return '';
    var d = parseYmd(s);
    return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일';
  }

  // 글 복사 · 공유 도우미 (카톡·밴드에 붙여넣을 글)
  function copyPlainText(text, okMsg) {
    var str = String(text || '');
    function done() { toast(okMsg || '📋 복사했어요. 카톡·밴드에 붙여넣어 보세요.'); }
    function fallback() {
      try {
        var ta = document.createElement('textarea');
        ta.value = str; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        done();
      } catch (e) {
        toast('복사가 안 되면 글을 길게 눌러 복사해 주세요.');
      }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(str).then(done, fallback);
    } else fallback();
  }

  function shareFormattedText(text, okMsg, emptyMsg) {
    var str = String(text || '');
    if (!str) { toast(emptyMsg || '공유할 내용이 없어요.'); return; }
    if (navigator.share) {
      try {
        var p = navigator.share({ title: APP_CONFIG.appName, text: str });
        if (p && typeof p.then === 'function') {
          p.then(function () { toast('📤 공유 창을 열었어요.'); }, function (err) {
            if (err && err.name === 'AbortError') return;
            copyPlainText(str, okMsg);
          });
          return;
        }
      } catch (e) { /* 공유를 못 하면 아래에서 복사 */ }
    }
    copyPlainText(str, okMsg);
  }

  function shareTextForKind(kind) {
    if (kind === 'choir-week') return choirWeekShareText();
    if (kind === 'service-roster') return serviceRosterShareText();
    if (kind === 'worship-order') return worshipOrderShareText();
    return '';
  }
  function shareToastForKind(kind) {
    if (kind === 'choir-week') return '📋 이번 주 찬양 순서를 복사했어요. 카톡·밴드에 붙여넣어 보세요.';
    if (kind === 'service-roster') return '📋 당번표를 복사했어요. 카톡·밴드에 붙여넣어 보세요.';
    if (kind === 'worship-order') return '📋 주보 순서를 복사했어요. 카톡·밴드에 붙여넣어 보세요.';
    return '📋 복사했어요.';
  }
  function shareEmptyForKind(kind) {
    if (kind === 'choir-week') return '이번 주 찬양 선곡이 없어요. 먼저 찬양을 추가해 주세요.';
    if (kind === 'service-roster') return '공유할 당번표가 없어요. 먼저 당번을 배정해 주세요.';
    if (kind === 'worship-order') return '공유할 예배 순서가 없어요. 먼저 예배 순서를 추가해 주세요.';
    return '공유할 내용이 없어요.';
  }

  /* ---------------------------------------------------------------------------
     1) 🎶 성가대 · 찬양단 도구함
     --------------------------------------------------------------------------- */

  function myChoirSongs() {
    return (S.choir_songs || []).filter(function (x) { return x.user_id === myId(); });
  }
  function findChoirSong(id) {
    var arr = S.choir_songs || [];
    for (var i = 0; i < arr.length; i++) { if (arr[i].id === id) return arr[i]; }
    return null;
  }
  function choirServiceIdx(s) {
    var i = CHOIR_SERVICES.indexOf(s);
    return i < 0 ? 99 : i;
  }
  function choirSort(a, b) {
    return String(a.worship_date || '').localeCompare(String(b.worship_date || '')) ||
      (choirServiceIdx(a.service_type) - choirServiceIdx(b.service_type)) ||
      String(a.created_at || '').localeCompare(String(b.created_at || ''));
  }
  function choirSeason(s) {
    return CHOIR_SEASONS.indexOf(s.season) >= 0 ? s.season : CHOIR_SEASONS[0];
  }
  function choirWeekSongs() {
    var r = thisWeekRange();
    return myChoirSongs().filter(function (s) { return s.worship_date >= r.start && s.worship_date <= r.end; }).sort(choirSort);
  }
  function choirHay(s) {
    var parts = [s.title, s.conductor_note, s.rehearsal_note, s.service_type, choirSeason(s), s.worship_date, dateYmdKo(s.worship_date)];
    CHOIR_PARTS.forEach(function (p) { if (s['link_' + p.key]) parts.push(p.label); });
    return parts.join(' ').toLowerCase();
  }
  // 유튜브 링크 정리: https://youtu.be/... · youtube.com/... 만 받아요. 빈칸은 '', 잘못된 주소는 null
  function cleanYoutubeLink(input) {
    var u = String(input == null ? '' : input).trim();
    if (!u) return '';
    if (!/^[a-z][a-z0-9+.-]*:/i.test(u)) u = 'https://' + u;
    if (!/^https?:\/\//i.test(u)) return null;
    try {
      var url = new URL(u);
      var host = String(url.hostname || '').toLowerCase().replace(/^www\./, '').replace(/^m\./, '');
      if (host === 'youtu.be' || host === 'youtube.com' || host === 'music.youtube.com') return u;
    } catch (e) { /* 주소가 아니면 아래에서 null */ }
    return null;
  }
  function choirPartLinkHtml(s, p) {
    var url = s['link_' + p.key];
    if (!url) return '';
    return '<a class="part-link part-' + p.key + '" data-part="' + p.key + '" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + p.emoji + ' ' + p.label + ' 연습 ↗</a>';
  }
  function choirSongCardHtml(s, mode) {
    var season = choirSeason(s);
    var notes = '';
    if (s.conductor_note) notes += '<p class="choir-note">🎼 <b>지휘 메모</b> · ' + esc(s.conductor_note) + '</p>';
    if (s.rehearsal_note) notes += '<p class="choir-note">🕘 <b>연습</b> · ' + esc(s.rehearsal_note) + '</p>';
    var parts = CHOIR_PARTS.filter(function (p) { return !!s['link_' + p.key]; });
    var partsHtml = parts.length
      ? '<div class="choir-parts" role="group" aria-label="파트 연습 링크">' + parts.map(function (p) { return choirPartLinkHtml(s, p); }).join('') + '</div>'
      : (mode === 'week' ? '<p class="choir-noparts muted-small">파트 연습 링크는 아직 없어요 — 고치기에서 소프라노·알토·테너·베이스·합창 링크를 넣어 보세요.</p>' : '');
    var badge = '<span class="choir-season-badge' + (season === '일반' ? '' : ' is-season') + '">' + esc(season) + '</span>';
    var acts = '<div class="choir-acts">' +
      '<button type="button" class="mini-btn" data-action="choir-edit" data-id="' + esc(s.id) + '">고치기</button>' +
      '<button type="button" class="mini-btn is-danger" data-action="del" data-collection="choir_songs" data-id="' + esc(s.id) + '">삭제</button>' +
    '</div>';
    if (mode === 'archive') {
      return '<article class="card choir-song is-archive" data-choir-id="' + esc(s.id) + '" data-search="' + esc(choirHay(s)) + '">' +
        '<p class="choir-arch-line">' + esc(dateYmdKo(s.worship_date) + ' · ' + season + ' · ' + (s.title || '제목 없는 찬양')) + '</p>' +
        '<div class="choir-meta">' + badge + '<span class="choir-service">' + esc(s.service_type || '') + '</span></div>' +
        notes + partsHtml + acts +
      '</article>';
    }
    return '<article class="card choir-song" data-choir-id="' + esc(s.id) + '" data-search="' + esc(choirHay(s)) + '">' +
      '<div class="choir-top"><span class="choir-date">📅 ' + esc(fmtDateKo(s.worship_date)) + '</span><span class="choir-service">' + esc(s.service_type || '') + '</span>' + badge + '</div>' +
      '<h3 class="choir-title">🎵 ' + esc(s.title || '제목 없는 찬양') + '</h3>' +
      notes + partsHtml + acts +
    '</article>';
  }

  function choirToolCard() {
    if (!choirModeOn()) return '';
    var all = myChoirSongs();
    var week = choirWeekSongs().length;
    var yr = today().slice(0, 4);
    var yrCount = all.filter(function (s) { return String(s.worship_date || '').slice(0, 4) === yr; }).length;
    var lead = '이번 주 찬양 ' + week + '곡 · 올해 선곡 ' + yrCount + '곡 — 이번 주 찬양과 파트별 연습 링크, 절기별 선곡 기록을 한곳에 모아 두었어요.';
    return '<section class="card toolbox-card choir-card role-toolbox" id="choir-card">' +
      '<div class="card-head"><h2>🎶 성가대 · 찬양단 도구함</h2></div>' +
      '<p class="toolbox-lead">' + esc(lead) + '</p>' +
      '<div class="subchips toolbox-tabs choir-tabs" role="tablist" aria-label="성가대 · 찬양단 갈래">' +
        '<button type="button" role="tab" aria-selected="false" class="chip choir-tab" data-action="choir-open" data-ctab="week">🎵 이번 주 찬양 &amp; 파트 연습</button>' +
        '<button type="button" role="tab" aria-selected="false" class="chip choir-tab" data-action="choir-open" data-ctab="archive">📅 연간 · 절기별 선곡 기록</button>' +
      '</div>' +
    '</section>';
  }

  function choirView() {
    var tab = ui.choirTab === 'archive' ? 'archive' : 'week';
    var html = subviewHead('🎶 성가대 · 찬양단 도구함');
    html += '<p class="subview-sub">찬양은 공식 유튜브 링크로만 연결해요. 앱이 음원 파일을 보관하지 않아요.</p>';
    html += '<div class="subchips toolbox-tabs choir-tabs" role="tablist" aria-label="성가대 · 찬양단 갈래">' + CHOIR_TABS.map(function (t) {
      var on = t.key === tab;
      return '<button type="button" role="tab" aria-selected="' + (on ? 'true' : 'false') + '" class="chip choir-tab' + (on ? ' is-active' : '') + '" data-action="choir-tab" data-ctab="' + t.key + '">' + t.label + '</button>';
    }).join('') + '</div>';
    html += tab === 'archive' ? choirArchiveView() : choirWeekView();
    return html;
  }

  function choirWeekView() {
    var list = choirWeekSongs();
    var r = thisWeekRange();
    var html = '<div class="toolbox-tools">' +
      '<p class="toolbox-range" id="choir-week-range">📅 이번 주 · ' + esc(fmtDateKo(r.start)) + ' ~ ' + esc(fmtDateKo(r.end)) + '</p>' +
      '<div class="btn-row">' +
        '<button type="button" class="btn btn-primary btn-small" data-action="open-sheet" data-sheet="choir_song" id="choir-add-btn">＋ 이번 주 찬양 추가</button>' +
        '<button type="button" class="btn btn-secondary btn-small" data-action="share-text" data-share-kind="choir-week" id="choir-week-share">📤 이번 주 찬양 공유</button>' +
      '</div>' +
    '</div>';
    html += '<p class="note-count muted-small" id="choir-week-count">이번 주 찬양 ' + list.length + '곡</p>';
    if (!list.length) {
      html += emptyBox('🎶', '이번 주 찬양 선곡이 없어요', '‘＋ 이번 주 찬양 추가’를 눌러 이번 주 예배에서 부를 찬양과 파트별 연습 링크를 적어 보세요.');
    } else {
      html += '<div class="choir-list" id="choir-week-list">' + list.map(function (s) { return choirSongCardHtml(s, 'week'); }).join('') + '</div>';
    }
    return html;
  }

  function choirArchiveView() {
    var curY = parseInt(ui.choirYear || today().slice(0, 4), 10) || new Date().getFullYear();
    var seasonF = ui.choirSeason || 'all';
    if (seasonF !== 'all' && CHOIR_SEASONS.indexOf(seasonF) < 0) seasonF = 'all';
    var all = myChoirSongs();
    var inYear = all.filter(function (s) { return String(s.worship_date || '').slice(0, 4) === String(curY); });
    var list = inYear.filter(function (s) { return seasonF === 'all' || choirSeason(s) === seasonF; });
    list.sort(function (a, b) { return String(b.worship_date || '').localeCompare(String(a.worship_date || '')); });
    var q = String(ui.choirQuery || '').trim();
    var sfTxt = seasonF !== 'all' ? ' · ' + seasonF : '';
    var html = '<div class="toolbox-tools">' +
      '<div class="year-stepper" role="group" aria-label="연도 고르기">' +
        '<button type="button" class="mini-btn year-arrow" data-action="choir-year" data-delta="-1" aria-label="이전 해">◀</button>' +
        '<strong id="choir-year-label" class="year-label">' + curY + '년</strong>' +
        '<button type="button" class="mini-btn year-arrow" data-action="choir-year" data-delta="1" aria-label="다음 해">▶</button>' +
      '</div>' +
      '<div class="subchips choir-season-chips" id="choir-season-chips" role="tablist" aria-label="절기로 거르기">' +
        [{ key: 'all', label: '전체' }].concat(CHOIR_SEASONS.map(function (x) { return { key: x, label: x }; })).map(function (c) {
          var on = c.key === seasonF;
          return '<button type="button" role="tab" aria-selected="' + (on ? 'true' : 'false') + '" class="chip choir-season-chip' + (on ? ' is-active' : '') + '" data-action="choir-season" data-season="' + esc(c.key) + '">' + esc(c.label) + '</button>';
        }).join('') +
      '</div>' +
      '<div class="pastor-filter-row">' +
        '<input class="form-input pastor-search" id="choir-search" type="search" autocomplete="off" placeholder="🔍 찬양 검색 (곡 제목 · 지휘 메모 · 연습 메모)" aria-label="찬양 검색" value="' + esc(ui.choirQuery || '') + '">' +
        '<button type="button" class="btn btn-primary btn-small" data-action="open-sheet" data-sheet="choir_song">＋ 선곡 추가</button>' +
      '</div>' +
    '</div>';
    html += '<p class="note-count muted-small" id="choir-archive-count">' + curY + '년 선곡 ' + list.length + '곡' + esc(sfTxt) + (q ? ' · 검색 결과' : '') + '</p>';
    html += '<div class="choir-list" id="choir-archive-list">' + list.map(function (s) { return choirSongCardHtml(s, 'archive'); }).join('') + '</div>';
    html += '<div class="empty pastor-search-empty" id="choir-archive-empty" style="display:' + (list.length ? 'none' : '') + '"><span class="empty-emoji" aria-hidden="true">🔍</span><strong>찾는 선곡이 없어요</strong><span>다른 해·절기·낱말로 찾아보세요. 해마다 같은 절기에 지난 선곡을 겹치지 않게 확인해 보세요.</span></div>';
    return html;
  }

  function filterChoirArchive() {
    var box = document.getElementById('choir-archive-list');
    if (!box) return;
    var q = String(ui.choirQuery || '').trim().toLowerCase();
    var cards = box.querySelectorAll('.choir-song');
    var shown = 0;
    for (var i = 0; i < cards.length; i++) {
      var hay = String(cards[i].getAttribute('data-search') || '');
      var ok = !q || hay.indexOf(q) >= 0;
      cards[i].style.display = ok ? '' : 'none';
      if (ok) shown++;
    }
    var empty = document.getElementById('choir-archive-empty');
    if (empty) empty.style.display = shown ? 'none' : '';
    var cnt = document.getElementById('choir-archive-count');
    if (cnt) {
      var y = parseInt(ui.choirYear || today().slice(0, 4), 10) || new Date().getFullYear();
      var sf = ui.choirSeason && ui.choirSeason !== 'all' ? ' · ' + ui.choirSeason : '';
      cnt.textContent = y + '년 선곡 ' + shown + '곡' + sf + (q ? ' · 검색 결과' : '');
    }
  }

  function choirWeekShareText() {
    var list = choirWeekSongs();
    if (!list.length) return '';
    var r = thisWeekRange();
    var lines = ['🎶 이번 주 찬양 (' + fmtDateKo(r.start) + ' ~ ' + fmtDateKo(r.end) + ')'];
    list.forEach(function (s) {
      var sea = choirSeason(s);
      lines.push('');
      lines.push('[' + fmtDateKo(s.worship_date) + ' · ' + (s.service_type || '') + (sea !== '일반' ? ' · ' + sea : '') + ']');
      lines.push('🎵 ' + (s.title || ''));
      if (s.conductor_note) lines.push('🎼 지휘 메모: ' + s.conductor_note);
      if (s.rehearsal_note) lines.push('🕘 연습: ' + s.rehearsal_note);
      CHOIR_PARTS.forEach(function (p) { if (s['link_' + p.key]) lines.push('- ' + p.label + ' 연습: ' + s['link_' + p.key]); });
    });
    lines.push('');
    lines.push('— ' + APP_CONFIG.appName);
    return lines.join('\n');
  }

  /* ---------------------------------------------------------------------------
     2) 🏫 교회학교 교사 도구함 (🔒 학생·반 기록은 이 기기 안에만 저장)
     --------------------------------------------------------------------------- */

  function mySchoolDepts() {
    return (S.school_departments || []).filter(function (x) { return x.user_id === myId(); });
  }
  function findSchoolDept(id) {
    var arr = S.school_departments || [];
    for (var i = 0; i < arr.length; i++) { if (arr[i].id === id) return arr[i]; }
    return null;
  }
  function selectedSchoolDept() {
    var depts = mySchoolDepts();
    if (!depts.length) { ui.schoolDept = ''; return null; }
    var cur = ui.schoolDept ? findSchoolDept(ui.schoolDept) : null;
    if (!cur || cur.user_id !== myId()) { cur = depts[0]; ui.schoolDept = cur.id; ui.schoolClass = 'all'; }
    return cur;
  }
  function deptClasses(deptId) {
    return (S.school_classes || []).filter(function (c) { return c.user_id === myId() && c.department_id === deptId; }).sort(byCreatedAsc);
  }
  function findSchoolClass(id) {
    var arr = S.school_classes || [];
    for (var i = 0; i < arr.length; i++) { if (arr[i].id === id) return arr[i]; }
    return null;
  }
  function deptStudents(deptId, classId) {
    return (S.school_students || []).filter(function (st) {
      return st.user_id === myId() && st.department_id === deptId && (!classId || st.class_id === classId);
    }).sort(byCreatedAsc);
  }
  function findSchoolStudent(id) {
    var arr = S.school_students || [];
    for (var i = 0; i < arr.length; i++) { if (arr[i].id === id) return arr[i]; }
    return null;
  }
  function studentAttendance(studentId, date) {
    var arr = S.school_attendance || [];
    for (var i = 0; i < arr.length; i++) {
      if (arr[i].user_id === myId() && arr[i].student_id === studentId && arr[i].attend_date === date) return arr[i];
    }
    return null;
  }
  function deptAttendanceSummary(deptId, date) {
    var studs = deptStudents(deptId, '');
    var a = 0, b = 0, n = 0;
    studs.forEach(function (st) {
      var r = studentAttendance(st.id, date);
      if (!r) return;
      if (r.status === 'attend') a++;
      else if (r.status === 'absent') b++;
      else if (r.status === 'new') n++;
    });
    var total = studs.length;
    return { attend: a, absent: b, newc: n, total: total, pct: total ? Math.round(a / total * 100) : 0 };
  }
  function deptPrepRows(deptId) {
    return (S.school_prep || []).filter(function (x) { return x.user_id === myId() && x.department_id === deptId; }).sort(byCreatedAsc);
  }
  function findSchoolPrep(id) {
    var arr = S.school_prep || [];
    for (var i = 0; i < arr.length; i++) { if (arr[i].id === id) return arr[i]; }
    return null;
  }
  function deptNotices(deptId, kind) {
    return (S.school_notices || []).filter(function (x) { return x.user_id === myId() && x.department_id === deptId && x.kind === kind; }).sort(byCreatedDesc);
  }
  function findSchoolNotice(id) {
    var arr = S.school_notices || [];
    for (var i = 0; i < arr.length; i++) { if (arr[i].id === id) return arr[i]; }
    return null;
  }
  function schoolNoticeKindOf(ctx) {
    var kind = (ctx && ctx.kind) || 'notice';
    if (ctx && ctx.id) { var rec = findSchoolNotice(ctx.id); if (rec) kind = rec.kind; }
    return kind === 'prayer' ? 'prayer' : 'notice';
  }

  async function quickAddSchoolDept(name, age) {
    var nm = String(name || '').trim();
    if (!nm) return;
    if (mySchoolDepts().some(function (d) { return d.name === nm; })) { toast('‘' + nm + '’ 부서가 이미 있어요.'); return; }
    var nowIso = new Date().toISOString();
    var saved = await dbAdd('school_departments', { id: uid('sdp'), user_id: myId(), name: nm, age_label: String(age || '').slice(0, 30), created_at: nowIso, updated_at: nowIso });
    for (var i = 0; i < SCHOOL_PREP_DEFAULTS.length; i++) {
      await dbAdd('school_prep', { id: uid('spr'), user_id: myId(), department_id: saved.id, label: SCHOOL_PREP_DEFAULTS[i], is_done: false, created_at: nowIso, updated_at: nowIso });
    }
    ui.tab = 'today'; ui.todaySub = 'school'; ui.schoolTab = 'attend'; ui.schoolDept = saved.id; ui.schoolClass = 'all';
    render();
    toast('🏫 ‘' + nm + '’ 부서를 추가했어요.');
  }

  async function toggleSchoolAttend(studentId, status) {
    var st = findSchoolStudent(studentId);
    if (!st) return;
    if (status !== 'attend' && status !== 'absent' && status !== 'new') return;
    var date = ui.schoolDate || nearestSundayYmd();
    var existing = studentAttendance(studentId, date);
    var nowIso = new Date().toISOString();
    if (existing && existing.status === status) {
      await dbRemove('school_attendance', existing.id);
      render();
      toast('출석 표시를 지웠어요.');
      return;
    }
    if (existing) {
      await dbUpdate('school_attendance', existing.id, { status: status, updated_at: nowIso });
    } else {
      await dbAdd('school_attendance', {
        id: uid('sat'), user_id: myId(), department_id: st.department_id, class_id: st.class_id || '',
        student_id: studentId, attend_date: date, status: status, created_at: nowIso, updated_at: nowIso
      });
    }
    render();
    var lbl = status === 'attend' ? '⭕ 출석' : (status === 'absent' ? '결석' : '새친구');
    toast(st.name + ' · ' + lbl + '으로 표시했어요.');
  }

  async function toggleSchoolPrep(id) {
    var it = findSchoolPrep(id);
    if (!it) return;
    await dbUpdate('school_prep', id, { is_done: !it.is_done, updated_at: new Date().toISOString() });
    render();
    toast(!it.is_done ? '🎒 ‘' + it.label + '’ 준비 완료로 체크했어요.' : '‘' + it.label + '’ 체크를 풀었어요.');
  }

  function schoolToolCard() {
    if (!schoolModeOn()) return '';
    var depts = mySchoolDepts();
    var stuCount = (S.school_students || []).filter(function (x) { return x.user_id === myId(); }).length;
    var lead = depts.length
      ? '부서 ' + depts.length + '개 · 학생 ' + stuCount + '명 — 반·학생 출석과 부서 소식, 준비물, 기도 제목을 한곳에 모아 두었어요.'
      : '부서와 반을 만들고 아이들 출석과 준비물을 챙겨 보세요. 🔒 학생·반 기록은 이 기기 안에만 저장돼요.';
    return '<section class="card toolbox-card school-card role-toolbox" id="school-card">' +
      '<div class="card-head"><h2>🏫 교회학교 교사 도구함</h2></div>' +
      '<p class="privacy-banner" id="school-privacy-card"><span aria-hidden="true">🔒</span> ' + esc(SCHOOL_PRIVACY) + '</p>' +
      '<p class="toolbox-lead">' + esc(lead) + '</p>' +
      '<div class="subchips toolbox-tabs school-tabs" role="tablist" aria-label="교회학교 교사 갈래">' +
        '<button type="button" role="tab" aria-selected="false" class="chip school-tab" data-action="school-open" data-stab="attend">🗒️ 반 · 학생 출석부</button>' +
        '<button type="button" role="tab" aria-selected="false" class="chip school-tab" data-action="school-open" data-stab="notices">📢 부서 소식 · 준비물 · 기도</button>' +
      '</div>' +
    '</section>';
  }

  function schoolDeptBarHtml() {
    var depts = mySchoolDepts();
    var cur = selectedSchoolDept();
    var html = '<div class="dept-bar" id="school-dept-bar" role="group" aria-label="교회학교 부서 고르기">';
    html += depts.map(function (d) {
      var on = !!(cur && cur.id === d.id);
      var n = (S.school_students || []).filter(function (x) { return x.user_id === myId() && x.department_id === d.id; }).length;
      return '<button type="button" class="dept-chip school-dept-chip' + (on ? ' is-active' : '') + '" aria-pressed="' + (on ? 'true' : 'false') + '" data-action="school-dept" data-id="' + esc(d.id) + '">' + esc(d.name) + (n ? ' <small>' + n + '명</small>' : '') + '</button>';
    }).join('');
    html += '<button type="button" class="dept-chip dept-add" data-action="open-sheet" data-sheet="school_dept" id="school-dept-add">＋ 부서 추가</button>';
    html += '</div>';
    return html;
  }

  function schoolDeptEmptyHtml() {
    return '<section class="card toolbox-empty" id="school-dept-empty">' +
      '<h3 class="toolbox-empty-title">먼저 부서를 만들어 주세요</h3>' +
      '<p class="muted-small">자주 쓰는 부서 이름을 누르면 바로 추가돼요. 나만의 부서 이름과 연령을 직접 적어도 돼요.</p>' +
      '<div class="preset-chips" id="school-dept-presets">' + SCHOOL_DEPT_PRESETS.map(function (p) {
        return '<button type="button" class="preset-chip dept-preset" data-action="school-dept-quick" data-name="' + esc(p.name) + '" data-age="' + esc(p.age) + '">' + esc(p.name) + '</button>';
      }).join('') + '</div>' +
      '<button type="button" class="btn btn-primary btn-block" data-action="open-sheet" data-sheet="school_dept">＋ 부서 직접 만들기</button>' +
    '</section>';
  }

  function studentAttendRowHtml(st) {
    var date = ui.schoolDate || nearestSundayYmd();
    var row = studentAttendance(st.id, date);
    var cur = row ? row.status : '';
    var cls = st.class_id ? findSchoolClass(st.class_id) : null;
    return '<article class="student-row" data-student-id="' + esc(st.id) + '">' +
      '<div class="student-main">' +
        '<strong class="student-name">' + esc(st.name) + '</strong>' +
        '<span class="student-class">' + esc(cls ? cls.name : '반 미정') + '</span>' +
        '<span class="student-acts">' +
          '<button type="button" class="mini-btn" data-action="school-student-edit" data-id="' + esc(st.id) + '">고치기</button>' +
          '<button type="button" class="mini-btn is-danger" data-action="del" data-collection="school_students" data-id="' + esc(st.id) + '">삭제</button>' +
        '</span>' +
      '</div>' +
      '<div class="attend-chips" role="group" aria-label="' + esc(st.name) + ' 출석 표시">' +
        SCHOOL_ATT.map(function (a) {
          var on = cur === a.key;
          return '<button type="button" class="attend-chip att-' + a.key + (on ? ' is-active' : '') + '" aria-pressed="' + (on ? 'true' : 'false') + '" data-action="school-attend" data-id="' + esc(st.id) + '" data-status="' + a.key + '">' + a.label + '</button>';
        }).join('') +
      '</div>' +
    '</article>';
  }

  function schoolAttendHtml(dept) {
    var date = ui.schoolDate || nearestSundayYmd();
    ui.schoolDate = date;
    var classes = deptClasses(dept.id);
    var clsF = ui.schoolClass || 'all';
    if (clsF !== 'all' && !classes.some(function (c) { return c.id === clsF; })) { clsF = 'all'; ui.schoolClass = 'all'; }
    var students = deptStudents(dept.id, clsF === 'all' ? '' : clsF);
    var sum = deptAttendanceSummary(dept.id, date);
    var html = '<section class="card school-dept-card" id="school-dept-info">' +
      '<div class="card-head"><h2>🏫 ' + esc(dept.name) + '</h2>' +
        '<span class="mini-acts">' +
          '<button type="button" class="mini-btn" data-action="school-dept-edit" data-id="' + esc(dept.id) + '">이름 바꾸기</button>' +
          '<button type="button" class="mini-btn is-danger" data-action="del" data-collection="school_departments" data-id="' + esc(dept.id) + '">부서 삭제</button>' +
        '</span>' +
      '</div>' +
      (dept.age_label ? '<p class="school-age">👶 ' + esc(dept.age_label) + '</p>' : '') +
      '<div class="school-date-row">' +
        '<label class="form-label" for="school-date">출석 날짜</label>' +
        '<input class="form-input" id="school-date" type="date" value="' + esc(date) + '">' +
        '<span class="school-date-hint">기본은 이번 주 주일이에요</span>' +
      '</div>' +
      '<div class="attend-summary" id="school-attend-summary" aria-live="polite">출석 ' + sum.attend + '명 · 결석 ' + sum.absent + '명 · 새친구 ' + sum.newc + '명 · ' + sum.pct + '%</div>' +
    '</section>';
    html += '<div class="dept-bar class-bar" id="school-class-bar" role="group" aria-label="반 고르기">' +
      '<button type="button" class="dept-chip class-chip' + (clsF === 'all' ? ' is-active' : '') + '" data-action="school-class" data-id="all">전체 반</button>' +
      classes.map(function (c) {
        var on = clsF === c.id;
        return '<button type="button" class="dept-chip class-chip' + (on ? ' is-active' : '') + '" aria-pressed="' + (on ? 'true' : 'false') + '" data-action="school-class" data-id="' + esc(c.id) + '">' + esc(c.name) + '</button>';
      }).join('') +
      '<button type="button" class="dept-chip dept-add" data-action="open-sheet" data-sheet="school_class" id="school-class-add">＋ 반 추가</button>' +
    '</div>';
    if (clsF !== 'all') {
      var selCls = findSchoolClass(clsF);
      if (selCls) {
        html += '<div class="class-manage-row">' +
          '<button type="button" class="mini-btn" data-action="school-class-edit" data-id="' + esc(selCls.id) + '">✏️ 반 이름 바꾸기</button>' +
          '<button type="button" class="mini-btn is-danger" data-action="del" data-collection="school_classes" data-id="' + esc(selCls.id) + '">반 삭제</button>' +
        '</div>';
      }
    }
    html += '<div class="btn-row">' +
      '<button type="button" class="btn btn-primary btn-small" data-action="open-sheet" data-sheet="school_student" id="school-student-add">＋ 학생 추가</button>' +
    '</div>';
    if (!students.length) {
      html += emptyBox('🧑‍🎓', '아직 학생이 없어요', '‘＋ 학생 추가’를 눌러 반과 학생 이름을 적어 보세요. 이름은 이 기기 안에만 저장돼요.');
    } else {
      html += '<div class="student-list" id="school-student-list">' + students.map(studentAttendRowHtml).join('') + '</div>';
    }
    return html;
  }

  function schoolPrepRowHtml(it) {
    return '<div class="prep-row' + (it.is_done ? ' is-done' : '') + '" data-prep-id="' + esc(it.id) + '">' +
      '<button type="button" class="prep-chip' + (it.is_done ? ' is-done' : '') + '" aria-pressed="' + (it.is_done ? 'true' : 'false') + '" data-action="school-prep" data-id="' + esc(it.id) + '">' +
        '<span class="prep-box" aria-hidden="true">' + (it.is_done ? '✓' : '') + '</span>' + esc(it.label) +
      '</button>' +
      '<button type="button" class="icon-del prep-del" aria-label="' + esc(it.label) + ' 준비물 삭제" data-action="del" data-collection="school_prep" data-id="' + esc(it.id) + '">✕</button>' +
    '</div>';
  }

  function noticeRowHtml(it) {
    var isPrayer = it.kind === 'prayer';
    return '<article class="notice-row" data-notice-id="' + esc(it.id) + '">' +
      '<div class="notice-head">' +
        '<span class="notice-kind">' + (isPrayer ? '🙏 기도 제목' : '📢 소식') + '</span>' +
        (it.title ? '<strong class="notice-title">' + esc(it.title) + '</strong>' : '') +
        (it.event_date ? '<span class="notice-date">📅 ' + esc(fmtDateKo(it.event_date)) + '</span>' : '') +
      '</div>' +
      (it.body ? '<p class="notice-body">' + esc(it.body) + '</p>' : '') +
      '<div class="notice-acts">' +
        '<button type="button" class="mini-btn" data-action="school-notice-edit" data-id="' + esc(it.id) + '">고치기</button>' +
        '<button type="button" class="mini-btn is-danger" data-action="del" data-collection="school_notices" data-id="' + esc(it.id) + '">삭제</button>' +
      '</div>' +
    '</article>';
  }

  function schoolNoticesHtml(dept) {
    var notices = deptNotices(dept.id, 'notice');
    var prayers = deptNotices(dept.id, 'prayer');
    var prep = deptPrepRows(dept.id);
    var html = '<section class="card school-block" id="school-notice-block">' +
      '<div class="card-head"><h3>📢 부서 소식 · 행사</h3>' +
        '<span class="mini-acts"><button type="button" class="btn btn-secondary btn-small" data-action="open-sheet" data-sheet="school_notice" data-kind="notice" id="school-notice-add">＋ 소식 추가</button></span></div>' +
      (notices.length ? '<div class="notice-list" id="school-notice-list">' + notices.map(noticeRowHtml).join('') + '</div>'
        : '<p class="muted-small">아직 부서 소식이 없어요. 행사·모임·알림을 짧게 적어 두세요.</p>') +
    '</section>';
    html += '<section class="card school-block" id="school-prep-block">' +
      '<div class="card-head"><h3>🎒 준비물 체크</h3>' +
        '<span class="mini-acts"><button type="button" class="btn btn-secondary btn-small" data-action="open-sheet" data-sheet="school_prep" id="school-prep-add">＋ 준비물 추가</button></span></div>' +
      '<div class="prep-list" id="school-prep-list" role="group" aria-label="준비물 체크">' + prep.map(schoolPrepRowHtml).join('') + '</div>' +
      '<p class="muted-small">누르면 체크/해제돼요. 간식 · 교재 · 준비물은 부서마다 기본으로 들어 있어요.</p>' +
    '</section>';
    html += '<section class="card school-block" id="school-prayer-block">' +
      '<div class="card-head"><h3>🙏 부서 기도 제목</h3>' +
        '<span class="mini-acts"><button type="button" class="btn btn-secondary btn-small" data-action="open-sheet" data-sheet="school_notice" data-kind="prayer" id="school-prayer-add">＋ 기도 제목 추가</button></span></div>' +
      (prayers.length ? '<div class="notice-list" id="school-prayer-list">' + prayers.map(noticeRowHtml).join('') + '</div>'
        : '<p class="muted-small">아직 기도 제목이 없어요. 아이들과 부서를 위해 기도할 제목을 적어 보세요.</p>') +
    '</section>';
    return html;
  }

  function schoolView() {
    var tab = ui.schoolTab === 'notices' ? 'notices' : 'attend';
    var html = subviewHead('🏫 교회학교 교사 도구함');
    html += '<p class="privacy-banner" id="school-privacy"><span aria-hidden="true">🔒</span> ' + esc(SCHOOL_PRIVACY) + '</p>';
    html += '<div class="subchips toolbox-tabs school-tabs" role="tablist" aria-label="교회학교 교사 갈래">' + SCHOOL_TABS.map(function (t) {
      var on = t.key === tab;
      return '<button type="button" role="tab" aria-selected="' + (on ? 'true' : 'false') + '" class="chip school-tab' + (on ? ' is-active' : '') + '" data-action="school-tab" data-stab="' + t.key + '">' + t.label + '</button>';
    }).join('') + '</div>';
    html += schoolDeptBarHtml();
    var dept = selectedSchoolDept();
    if (!dept) {
      html += schoolDeptEmptyHtml();
      return html;
    }
    if (tab === 'notices') html += schoolNoticesHtml(dept);
    else html += schoolAttendHtml(dept);
    return html;
  }

  /* ---------------------------------------------------------------------------
     3) 🤝 봉사부 도구함 (주간 당번표 · 준비물·인계 체크)
     --------------------------------------------------------------------------- */

  function myServiceDepts() {
    return (S.service_departments || []).filter(function (x) { return x.user_id === myId(); });
  }
  function findServiceDept(id) {
    var arr = S.service_departments || [];
    for (var i = 0; i < arr.length; i++) { if (arr[i].id === id) return arr[i]; }
    return null;
  }
  function selectedServiceDept() {
    var depts = myServiceDepts();
    if (!depts.length) { ui.serviceDept = ''; return null; }
    var cur = ui.serviceDept ? findServiceDept(ui.serviceDept) : null;
    if (!cur || cur.user_id !== myId()) { cur = depts[0]; ui.serviceDept = cur.id; }
    return cur;
  }
  function deptRotations(deptId) {
    return (S.service_rotations || []).filter(function (x) { return x.user_id === myId() && x.department_id === deptId; });
  }
  function findServiceRotation(id) {
    var arr = S.service_rotations || [];
    for (var i = 0; i < arr.length; i++) { if (arr[i].id === id) return arr[i]; }
    return null;
  }
  function deptChecklist(deptId) {
    return (S.service_checklists || []).filter(function (x) { return x.user_id === myId() && x.department_id === deptId; }).sort(byCreatedAsc);
  }
  function findServiceCheck(id) {
    var arr = S.service_checklists || [];
    for (var i = 0; i < arr.length; i++) { if (arr[i].id === id) return arr[i]; }
    return null;
  }
  function rosterGroupNames() {
    var names = [];
    function add(n) { n = String(n || '').trim(); if (n && names.indexOf(n) < 0) names.push(n); }
    myFellowships().forEach(function (g) { add(g.name); });
    var mk = myMokjang();
    if (mk && !mk.is_demo && !mk.is_sample) add(mk.name);
    ROTATION_GROUP_PRESETS.forEach(add);
    return names;
  }
  function rotationsInRange(deptId, r) {
    return deptRotations(deptId).filter(function (x) { return x.duty_date >= r.start && x.duty_date <= r.end; })
      .sort(function (a, b) { return String(a.duty_date || '').localeCompare(String(b.duty_date || '')); });
  }
  function rotationGroupSummary(list) {
    if (!list.length) return '아직 정해지지 않았어요';
    var seen = [];
    list.forEach(function (x) { if (seen.indexOf(x.group_name) < 0) seen.push(x.group_name); });
    return seen.join(' · ');
  }

  async function quickAddServiceDept(name) {
    var nm = String(name || '').trim();
    if (!nm) return;
    if (myServiceDepts().some(function (d) { return d.name === nm; })) { toast('‘' + nm + '’ 봉사 부서가 이미 있어요.'); return; }
    var nowIso = new Date().toISOString();
    var saved = await dbAdd('service_departments', { id: uid('svd'), user_id: myId(), name: nm, created_at: nowIso, updated_at: nowIso });
    ui.tab = 'today'; ui.todaySub = 'service'; ui.serviceTab = 'roster'; ui.serviceDept = saved.id;
    render();
    toast('🤝 ‘' + nm + '’ 봉사 부서를 추가했어요.');
  }

  async function toggleServiceCheck(id) {
    var it = findServiceCheck(id);
    if (!it) return;
    await dbUpdate('service_checklists', id, { is_done: !it.is_done, updated_at: new Date().toISOString() });
    render();
    toast(!it.is_done ? '✅ ‘' + it.label + '’ 완료로 체크했어요.' : '‘' + it.label + '’ 체크를 풀었어요.');
  }

  function serviceToolCard() {
    if (!serviceModeOn()) return '';
    var depts = myServiceDepts();
    var lead;
    if (!depts.length) {
      lead = '봉사 부서를 만들고 주간 당번표와 준비물 체크를 챙겨 보세요. 목장 · 남선교회 · 여선교회 로테이션으로 돌릴 수 있어요.';
    } else {
      var dept = selectedServiceDept();
      var thisList = dept ? rotationsInRange(dept.id, thisWeekRange()) : [];
      lead = '봉사 부서 ' + depts.length + '개 · 이번 주 담당 ' + rotationGroupSummary(thisList) + ' — 주간 당번표와 준비물·인계 체크를 한곳에 모아 두었어요.';
    }
    return '<section class="card toolbox-card service-card role-toolbox" id="service-card">' +
      '<div class="card-head"><h2>🤝 봉사부 도구함</h2></div>' +
      '<p class="toolbox-lead">' + esc(lead) + '</p>' +
      '<div class="subchips toolbox-tabs service-tabs" role="tablist" aria-label="봉사부 갈래">' +
        '<button type="button" role="tab" aria-selected="false" class="chip service-tab" data-action="service-open" data-stab="roster">📆 주간 당번표</button>' +
        '<button type="button" role="tab" aria-selected="false" class="chip service-tab" data-action="service-open" data-stab="checklist">✅ 준비물 · 인계 체크</button>' +
      '</div>' +
    '</section>';
  }

  function serviceDeptBarHtml() {
    var depts = myServiceDepts();
    var cur = selectedServiceDept();
    var html = '<div class="dept-bar" id="service-dept-bar" role="group" aria-label="봉사 부서 고르기">';
    html += depts.map(function (d) {
      var on = !!(cur && cur.id === d.id);
      return '<button type="button" class="dept-chip service-dept-chip' + (on ? ' is-active' : '') + '" aria-pressed="' + (on ? 'true' : 'false') + '" data-action="service-dept" data-id="' + esc(d.id) + '">' + esc(d.name) + '</button>';
    }).join('');
    html += '<button type="button" class="dept-chip dept-add" data-action="open-sheet" data-sheet="service_dept" id="service-dept-add">＋ 부서 추가</button>';
    html += '</div>';
    return html;
  }

  function serviceDeptEmptyHtml() {
    return '<section class="card toolbox-empty" id="service-dept-empty">' +
      '<h3 class="toolbox-empty-title">먼저 봉사 부서를 만들어 주세요</h3>' +
      '<p class="muted-small">자주 쓰는 봉사 부서 이름을 누르면 바로 추가돼요. 우리 교회에 맞는 부서를 직접 적어도 돼요.</p>' +
      '<div class="preset-chips" id="service-dept-presets">' + SERVICE_DEPT_PRESETS.map(function (nm) {
        return '<button type="button" class="preset-chip dept-preset" data-action="service-dept-quick" data-name="' + esc(nm) + '">' + esc(nm) + '</button>';
      }).join('') + '</div>' +
      '<button type="button" class="btn btn-primary btn-block" data-action="open-sheet" data-sheet="service_dept">＋ 부서 직접 만들기</button>' +
    '</section>';
  }

  function rotationRowHtml(x) {
    var r = thisWeekRange(), n = nextWeekRange();
    var tag = '';
    if (x.duty_date >= r.start && x.duty_date <= r.end) tag = '<span class="rotation-tag is-this">이번 주</span>';
    else if (x.duty_date >= n.start && x.duty_date <= n.end) tag = '<span class="rotation-tag is-next">다음 주</span>';
    return '<article class="rotation-row" data-rot-id="' + esc(x.id) + '">' +
      '<div class="rotation-top"><span class="rotation-date">📅 ' + esc(fmtDateKo(x.duty_date)) + '</span>' + tag + '</div>' +
      '<strong class="rotation-group">' + esc(x.group_name) + '</strong>' +
      (x.memo ? '<p class="rotation-memo">🔁 <b>대타 · 교대 메모</b> · ' + esc(x.memo) + '</p>' : '') +
      '<div class="rotation-acts">' +
        '<button type="button" class="mini-btn" data-action="service-rotation-edit" data-id="' + esc(x.id) + '">고치기</button>' +
        '<button type="button" class="mini-btn is-danger" data-action="del" data-collection="service_rotations" data-id="' + esc(x.id) + '">삭제</button>' +
      '</div>' +
    '</article>';
  }

  function serviceRosterHtml(dept) {
    var rThis = thisWeekRange(), rNext = nextWeekRange();
    var all = deptRotations(dept.id).slice().sort(function (a, b) {
      return String(a.duty_date || '').localeCompare(String(b.duty_date || '')) || String(a.created_at || '').localeCompare(String(b.created_at || ''));
    });
    var thisList = rotationsInRange(dept.id, rThis);
    var nextList = rotationsInRange(dept.id, rNext);
    var html = '<section class="card roster-now" id="service-roster-now">' +
      '<div class="roster-week-box" id="service-this-week">' +
        '<span class="roster-cap">이번 주 담당</span>' +
        '<strong class="roster-name">' + esc(rotationGroupSummary(thisList)) + '</strong>' +
        '<span class="roster-range">' + esc(fmtDateKo(rThis.start)) + ' ~ ' + esc(fmtDateKo(rThis.end)) + '</span>' +
      '</div>' +
      '<div class="roster-week-box is-next" id="service-next-week">' +
        '<span class="roster-cap">다음 주 담당</span>' +
        '<strong class="roster-name">' + esc(rotationGroupSummary(nextList)) + '</strong>' +
        '<span class="roster-range">' + esc(fmtDateKo(rNext.start)) + ' ~ ' + esc(fmtDateKo(rNext.end)) + '</span>' +
      '</div>' +
    '</section>';
    html += '<div class="btn-row">' +
      '<button type="button" class="btn btn-primary btn-small" data-action="open-sheet" data-sheet="service_rotation" id="service-rotation-add">＋ 당번 배정</button>' +
      '<button type="button" class="btn btn-secondary btn-small" data-action="share-text" data-share-kind="service-roster" id="service-roster-share">📤 당번표 공유</button>' +
    '</div>';
    html += '<p class="note-count muted-small" id="service-rotation-count">' + esc(dept.name) + ' 당번 ' + all.length + '건</p>';
    if (!all.length) {
      html += emptyBox('📆', '아직 배정한 당번이 없어요', '‘＋ 당번 배정’을 눌러 날짜와 담당 목장 · 남선교회 · 여선교회(또는 직접 만든 팀)를 골라 보세요.');
    } else {
      html += '<div class="rotation-list" id="service-rotation-list">' + all.map(rotationRowHtml).join('') + '</div>';
    }
    return html;
  }

  function serviceChecklistHtml(dept) {
    var items = deptChecklist(dept.id);
    var html = '<section class="card school-block" id="service-check-block">' +
      '<div class="card-head"><h3>✅ ' + esc(dept.name) + ' 준비물 · 인계 체크</h3>' +
        '<span class="mini-acts"><button type="button" class="btn btn-secondary btn-small" data-action="open-sheet" data-sheet="service_check" id="service-check-add">＋ 항목 추가</button></span></div>';
    if (!items.length) {
      html += emptyBox('✅', '아직 준비물 · 인계 항목이 없어요', '‘＋ 항목 추가’를 눌러 예) 식기 준비 · 청소도구 · 주차 안내판 · 열쇠 인계 같은 항목을 적어 보세요.');
    } else {
      html += '<div class="prep-list" id="service-check-list" role="group" aria-label="준비물 · 인계 체크">' + items.map(function (it) {
        return '<div class="prep-row' + (it.is_done ? ' is-done' : '') + '" data-check-id="' + esc(it.id) + '">' +
          '<button type="button" class="prep-chip' + (it.is_done ? ' is-done' : '') + '" aria-pressed="' + (it.is_done ? 'true' : 'false') + '" data-action="service-check" data-id="' + esc(it.id) + '">' +
            '<span class="prep-box" aria-hidden="true">' + (it.is_done ? '✓' : '') + '</span>' + esc(it.label) +
          '</button>' +
          '<button type="button" class="icon-del prep-del" aria-label="' + esc(it.label) + ' 항목 삭제" data-action="del" data-collection="service_checklists" data-id="' + esc(it.id) + '">✕</button>' +
        '</div>';
      }).join('') + '</div>';
    }
    html += '<p class="muted-small">누르면 체크/해제돼요. 대타·교대 메모는 [주간 당번표]의 배정 고치기에서 남길 수 있어요.</p>' +
    '</section>';
    return html;
  }

  function serviceView() {
    var tab = ui.serviceTab === 'checklist' ? 'checklist' : 'roster';
    var html = subviewHead('🤝 봉사부 도구함');
    html += '<p class="subview-sub">봉사 부서와 주간 당번표, 준비물·인계 체크를 한곳에 모아 두었어요. 목장 · 남선교회 · 여선교회 로테이션으로 돌려 보세요.</p>';
    html += '<div class="subchips toolbox-tabs service-tabs" role="tablist" aria-label="봉사부 갈래">' + SERVICE_TABS.map(function (t) {
      var on = t.key === tab;
      return '<button type="button" role="tab" aria-selected="' + (on ? 'true' : 'false') + '" class="chip service-tab' + (on ? ' is-active' : '') + '" data-action="service-tab" data-stab="' + t.key + '">' + t.label + '</button>';
    }).join('') + '</div>';
    html += serviceDeptBarHtml();
    var dept = selectedServiceDept();
    if (!dept) {
      html += serviceDeptEmptyHtml();
      return html;
    }
    html += '<div class="class-manage-row service-dept-manage" id="service-dept-manage">' +
      '<button type="button" class="mini-btn" data-action="service-dept-edit" data-id="' + esc(dept.id) + '">✏️ 부서 이름 바꾸기</button>' +
      '<button type="button" class="mini-btn is-danger" data-action="del" data-collection="service_departments" data-id="' + esc(dept.id) + '">부서 삭제</button>' +
    '</div>';
    if (tab === 'checklist') html += serviceChecklistHtml(dept);
    else html += serviceRosterHtml(dept);
    return html;
  }

  function serviceRosterShareText() {
    var dept = selectedServiceDept();
    if (!dept) return '';
    var all = deptRotations(dept.id).slice().sort(function (a, b) { return String(a.duty_date || '').localeCompare(String(b.duty_date || '')); });
    if (!all.length) return '';
    var rThis = thisWeekRange(), rNext = nextWeekRange();
    var lines = ['🤝 ' + dept.name + ' 봉사 당번표'];
    lines.push('· 이번 주 (' + fmtDateKo(rThis.start) + ' ~ ' + fmtDateKo(rThis.end) + '): ' + rotationGroupSummary(rotationsInRange(dept.id, rThis)));
    lines.push('· 다음 주 (' + fmtDateKo(rNext.start) + ' ~ ' + fmtDateKo(rNext.end) + '): ' + rotationGroupSummary(rotationsInRange(dept.id, rNext)));
    lines.push('');
    lines.push('📆 전체 일정');
    all.forEach(function (x) {
      lines.push('· ' + fmtDateKo(x.duty_date) + ' — ' + x.group_name + (x.memo ? ' (' + x.memo + ')' : ''));
    });
    lines.push('');
    lines.push('— ' + APP_CONFIG.appName);
    return lines.join('\n');
  }

  /* ---------------------------------------------------------------------------
     4) 📋 이번 주 예배 순서표 (모든 성도님께 보여요)
     --------------------------------------------------------------------------- */

  function myWorshipOrders() {
    return (S.worship_orders || []).filter(function (x) { return x.user_id === myId(); });
  }
  function findWorshipOrder(id) {
    var arr = S.worship_orders || [];
    for (var i = 0; i < arr.length; i++) { if (arr[i].id === id) return arr[i]; }
    return null;
  }
  function orderSortAsc(a, b) {
    return String(a.service_date || '').localeCompare(String(b.service_date || '')) ||
      String(a.created_at || '').localeCompare(String(b.created_at || ''));
  }
  function orderSortDesc(a, b) { return orderSortAsc(b, a); }

  function orderRowHtml(label, val, extra) {
    return '<div class="order-row"><dt>' + esc(label) + '</dt><dd>' + (val ? esc(val) + (extra || '') : '—' + (extra || '')) + '</dd></div>';
  }

  function orderCardHtml(o) {
    var vUrl = o.scripture ? verseLinkFromRef(o.scripture) : '';
    var sermonBits = [];
    if (o.preacher) sermonBits.push('<strong>' + esc(o.preacher) + '</strong>');
    if (o.scripture) sermonBits.push('<b class="order-scripture">' + esc(o.scripture) + '</b> ' + verseLinkHtml(vUrl));
    var sermonHtml = sermonBits.length ? sermonBits.join(' · ') : '—';
    return '<article class="card order-card" data-order-id="' + esc(o.id) + '">' +
      '<div class="order-head">' +
        '<span class="order-date">📅 ' + esc(fmtDateKo(o.service_date)) + '</span>' +
        '<h3 class="order-name">⛪ ' + esc(o.service_name || '예배') + '</h3>' +
      '</div>' +
      '<dl class="order-rows">' +
        orderRowHtml('사회 · 인도', o.presider) +
        orderRowHtml('대표기도', o.prayer) +
        '<div class="order-row"><dt>설교</dt><dd>' + sermonHtml + '</dd></div>' +
        orderRowHtml('성가대 찬양', o.choir) +
        orderRowHtml('반주 (피아노 · 오르간)', o.pianist) +
        orderRowHtml('방송 · 음향', o.media) +
        '<div class="order-row' + (o.notes ? ' order-notes' : '') + '"><dt>광고 · 특송 · 메모</dt><dd>' + (o.notes ? esc(o.notes) : '—') + '</dd></div>' +
      '</dl>' +
      '<div class="order-acts">' +
        '<button type="button" class="mini-btn" data-action="order-edit" data-id="' + esc(o.id) + '">고치기</button>' +
        '<button type="button" class="mini-btn is-danger" data-action="del" data-collection="worship_orders" data-id="' + esc(o.id) + '">삭제</button>' +
      '</div>' +
    '</article>';
  }

  function worshipOrderShortcutCard() {
    var r = thisWeekRange();
    var list = myWorshipOrders().filter(function (o) { return o.service_date >= r.start && o.service_date <= r.end; }).sort(orderSortAsc);
    var summary;
    if (list.length) {
      var o = list[0];
      summary = dateYmdKo(o.service_date) + ' · ' + (o.service_name || '예배') + (o.preacher ? ' · 설교 ' + o.preacher : '') + (o.scripture ? ' (' + o.scripture + ')' : '');
    } else {
      summary = '이번 주 주보 순서를 적어 두면 여기에 한눈에 보여요';
    }
    return '<section class="card order-shortcut-card" id="worship-order-shortcut">' +
      '<button type="button" class="dayhub-btn dh-gold order-shortcut-btn" data-action="today-sub" data-sub="order" id="home-order-link">' +
        '<span class="dh-ico" aria-hidden="true">📋</span>' +
        '<span class="dh-text"><strong>이번 주 예배 순서표</strong><span>' + esc(summary) + '</span></span>' +
        '<span class="dh-go" aria-hidden="true">›</span>' +
      '</button>' +
    '</section>';
  }

  function worshipOrderBody() {
    var all = myWorshipOrders();
    var r = thisWeekRange();
    var weekList = all.filter(function (o) { return o.service_date >= r.start && o.service_date <= r.end; }).sort(orderSortAsc);
    var otherList = all.filter(function (o) { return !(o.service_date >= r.start && o.service_date <= r.end); }).sort(orderSortDesc);
    var html = '<div class="toolbox-tools">' +
      '<div class="btn-row">' +
        '<button type="button" class="btn btn-primary btn-small" data-action="open-sheet" data-sheet="worship_order" id="order-add-btn">＋ 예배 순서 추가</button>' +
        '<button type="button" class="btn btn-secondary btn-small" data-action="share-text" data-share-kind="worship-order" id="order-share-btn">📤 주보 순서 공유</button>' +
      '</div>' +
      '<p class="toolbox-range" id="order-week-range">📅 이번 주 · ' + esc(fmtDateKo(r.start)) + ' ~ ' + esc(fmtDateKo(r.end)) + '</p>' +
    '</div>';
    if (weekList.length) {
      html += '<div class="order-list" id="order-week-list">' + weekList.map(orderCardHtml).join('') + '</div>';
    } else {
      html += '<div class="empty" id="order-week-empty"><span class="empty-emoji" aria-hidden="true">📋</span><strong>이번 주 예배 순서가 아직 없어요</strong><span>‘＋ 예배 순서 추가’를 눌러 이번 주 주보 순서를 적어 보세요.</span></div>';
    }
    if (otherList.length) {
      html += '<h3 class="section-subtitle">📅 다른 주 예배 순서</h3><div class="order-list" id="order-other-list">' + otherList.map(orderCardHtml).join('') + '</div>';
    }
    html += '<p class="muted-small">📋 예배 순서표는 공동체 모두 함께 보는 주보예요. 개인 사연이나 연락처는 적지 마세요. 성경 본문은 대한성서공회 공식 페이지(개역개정 ↗)로만 연결해요.</p>';
    return html;
  }

  function worshipOrderView() {
    return subviewHead('📋 이번 주 예배 순서표') + worshipOrderBody();
  }

  function orderOneText(o) {
    var lines = [];
    lines.push('📋 [' + dateYmdKo(o.service_date) + ' · ' + (o.service_name || '예배') + ']');
    lines.push('· 사회 · 인도: ' + (o.presider || '—'));
    lines.push('· 대표기도: ' + (o.prayer || '—'));
    var sermon = [];
    if (o.preacher) sermon.push(o.preacher);
    if (o.scripture) sermon.push(o.scripture + (verseLinkFromRef(o.scripture) ? ' (개역개정: ' + verseLinkFromRef(o.scripture) + ')' : ''));
    lines.push('· 설교: ' + (sermon.length ? sermon.join(' · ') : '—'));
    lines.push('· 성가대 찬양: ' + (o.choir || '—'));
    lines.push('· 반주 (피아노 · 오르간): ' + (o.pianist || '—'));
    lines.push('· 방송 · 음향: ' + (o.media || '—'));
    lines.push('· 광고 · 특송 · 메모: ' + (o.notes || '—'));
    return lines.join('\n');
  }

  function worshipOrderShareText() {
    var all = myWorshipOrders();
    if (!all.length) return '';
    var r = thisWeekRange();
    var weekList = all.filter(function (o) { return o.service_date >= r.start && o.service_date <= r.end; }).sort(orderSortAsc);
    var pick = weekList;
    if (!pick.length) {
      var t = today();
      var byNear = all.slice().sort(function (a, b) {
        function dist(x) { return Math.abs(Math.round((parseYmd(x.service_date).getTime() - parseYmd(t).getTime()) / 86400000)); }
        return dist(a) - dist(b);
      });
      pick = [byNear[0]];
    }
    var blocks = pick.map(orderOneText);
    blocks.push('— ' + APP_CONFIG.appName);
    return blocks.join('\n\n');
  }

  /* ---------------------------------------------------------------------------
     5) 🤝 모임 · 선교회 (목장 탭 안)
     --------------------------------------------------------------------------- */

  function myFellowships() {
    return (S.fellowship_groups || []).filter(function (x) { return x.user_id === myId(); }).sort(byCreatedAsc);
  }
  function findFellowship(id) {
    var arr = S.fellowship_groups || [];
    for (var i = 0; i < arr.length; i++) { if (arr[i].id === id) return arr[i]; }
    return null;
  }
  function fellowshipMeetText(g) {
    var parts = [];
    if (g.meeting_date) parts.push(fmtDateKo(g.meeting_date));
    if (g.meeting_note) parts.push(g.meeting_note);
    return parts.join(' · ');
  }
  function fellowshipItemHtml(g) {
    var meet = fellowshipMeetText(g);
    return '<article class="fellowship-item" data-fellowship-id="' + esc(g.id) + '">' +
      '<div class="fellowship-top"><span class="fellowship-type">' + esc(g.group_type || '모임') + '</span><strong class="fellowship-name">' + esc(g.name) + '</strong></div>' +
      (meet ? '<p class="fellowship-meet">📅 ' + esc(meet) + '</p>' : '') +
      (g.memo ? '<p class="fellowship-memo">' + esc(g.memo) + '</p>' : '') +
      '<div class="fellowship-acts">' +
        '<button type="button" class="mini-btn" data-action="fellowship-edit" data-id="' + esc(g.id) + '">고치기</button>' +
        '<button type="button" class="mini-btn is-danger" data-action="del" data-collection="fellowship_groups" data-id="' + esc(g.id) + '">삭제</button>' +
      '</div>' +
    '</article>';
  }
  function fellowshipSectionHtml() {
    var list = myFellowships();
    var html = '<section class="card fellowship-card" id="fellowship-section">' +
      '<div class="card-head"><h2>🤝 모임 · 선교회</h2><span class="muted-small">' + list.length + '개 모임</span></div>' +
      '<p class="fellowship-lead">목장·구역·셀과 함께 남선교회·여선교회 같은 모임을 자유롭게 추가해요. 여기서 만든 모임은 봉사부 당번표 담당 고르기에도 자동으로 보여요.</p>' +
      '<button type="button" class="btn btn-primary btn-block" data-action="open-sheet" data-sheet="fellowship_group" id="fellowship-add-btn">＋ 모임 · 선교회 추가</button>';
    if (!list.length) {
      html += emptyBox('🤝', '아직 모임 · 선교회가 없어요', '‘＋ 모임 · 선교회 추가’를 눌러 1남선교회 · 2여선교회 · 사랑목장 같은 모임을 만들어 보세요.');
    } else {
      html += '<div class="fellowship-list" id="fellowship-list">' + list.map(fellowshipItemHtml).join('') + '</div>';
    }
    html += '<p class="muted-small">📌 모임 기록은 이 기기에 저장돼요. 모임을 지워도 이미 만든 당번표의 담당 이름은 그대로 남아요.</p>' +
    '</section>';
    return html;
  }

  /* ---------------------------------------------------------------------------
     6) 🔗 우리 교회 SNS 바로가기 (⚙ 설정에서 넣은 주소만 · 없으면 안내 한 줄)
     --------------------------------------------------------------------------- */

  function churchSns() {
    var d = (Prefs.data && Prefs.data.church_sns) || {};
    var out = {};
    SNS_ITEMS.forEach(function (it) {
      var v = String(d[it.key] || '').trim();
      out[it.key] = isHttpUrl(v) ? v : '';
    });
    return out;
  }
  function snsConfigured(sns) {
    return SNS_ITEMS.some(function (it) { return !!sns[it.key]; });
  }
  function snsBarHtml() {
    var sns = churchSns();
    if (!snsConfigured(sns)) {
      return '<div class="sns-hint" id="home-sns-hint">' +
        '<button type="button" class="sns-hint-btn" data-action="open-sheet" data-sheet="settings">' + esc(HOME_SNS_HINT) + '</button>' +
      '</div>';
    }
    return '<nav class="sns-bar" id="home-sns-bar" aria-label="우리 교회 SNS 바로가기">' +
      '<span class="sns-cap">우리 교회 SNS</span>' +
      '<div class="sns-pills">' + SNS_ITEMS.filter(function (it) { return !!sns[it.key]; }).map(function (it) {
        return '<a class="sns-pill ' + it.cls + '" data-sns="' + it.key + '" href="' + esc(sns[it.key]) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(it.label) + ' 바로가기">' + it.icon + ' ' + esc(it.label) + '</a>';
      }).join('') +
      '<button type="button" class="sns-edit" data-action="open-sheet" data-sheet="settings" aria-label="SNS 바로가기 설정">⚙</button></div>' +
    '</nav>';
  }
  function syncSideSns() {
    var box = document.getElementById('side-sns');
    if (!box) return;
    var sns = churchSns();
    if (!snsConfigured(sns)) { box.innerHTML = ''; box.style.display = 'none'; return; }
    box.style.display = '';
    box.innerHTML = '<span class="side-sns-cap">우리 교회 SNS</span><div class="side-sns-row">' + SNS_ITEMS.filter(function (it) { return !!sns[it.key]; }).map(function (it) {
      return '<a class="sns-pill sns-pill-sm ' + it.cls + '" data-sns="' + it.key + '" href="' + esc(sns[it.key]) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(it.label) + ' 바로가기" title="' + esc(it.label) + '">' + it.icon + '</a>';
    }).join('') + '</div>';
  }

  // 💻 PC 사이드바 ‘바로가기’ — 켠 모드의 도구함만 조용히 끼워 넣고, 끄면 뺍니다.
  var V30_SIDE_LINKS = [
    { id: 'side-choir-link', sub: 'choir', icon: '🎶', label: '성가대·찬양단', on: choirModeOn },
    { id: 'side-school-link', sub: 'school', icon: '🏫', label: '교회학교 교사', on: schoolModeOn },
    { id: 'side-service-link', sub: 'service', icon: '🤝', label: '봉사부', on: serviceModeOn }
  ];
  function syncRoleSideLinks() {
    var nav = document.querySelector('#side-nav .side-group[aria-label="바로가기"]');
    if (!nav) return;
    V30_SIDE_LINKS.forEach(function (d) {
      var ex = document.getElementById(d.id);
      if (!d.on()) {
        if (ex && ex.parentNode) ex.parentNode.removeChild(ex);
        return;
      }
      if (ex) return;
      var b = document.createElement('button');
      b.type = 'button';
      b.id = d.id;
      b.className = 'side-item side-short';
      b.setAttribute('data-action', 'today-sub');
      b.setAttribute('data-sub', d.sub);
      b.setAttribute('data-side-sub', d.sub);
      b.innerHTML = '<span class="side-ico" aria-hidden="true">' + d.icon + '</span>' + d.label;
      nav.appendChild(b);
    });
  }

  /* ---------------------------------------------------------------------------
     7) v0.3.0 입력 시트 필드
     --------------------------------------------------------------------------- */

  function choirSongFields(ctx) {
    var s = ctx.id ? findChoirSong(ctx.id) : null;
    var svc = s ? (s.service_type || CHOIR_SERVICES[0]) : CHOIR_SERVICES[0];
    if (CHOIR_SERVICES.indexOf(svc) < 0) svc = CHOIR_SERVICES[0];
    var sea = s ? choirSeason(s) : CHOIR_SEASONS[0];
    var svcOpts = CHOIR_SERVICES.map(function (x) { return '<option value="' + esc(x) + '"' + (x === svc ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join('');
    var seaOpts = CHOIR_SEASONS.map(function (x) { return '<option value="' + esc(x) + '"' + (x === sea ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join('');
    var links = CHOIR_PARTS.map(function (p) {
      return '<div class="form-row"><label class="form-label" for="f-cs-' + p.key + '">' + p.emoji + ' ' + p.label + ' 연습 링크 <span class="opt">(선택)</span></label>' +
        '<input class="form-input" id="f-cs-' + p.key + '" type="url" inputmode="url" name="link_' + p.key + '" maxlength="300" placeholder="https://youtu.be/... (선택)" autocomplete="off" value="' + esc(s ? (s['link_' + p.key] || '') : '') + '"></div>';
    }).join('');
    return '<div class="form-grid-2">' +
        '<div class="form-row is-half"><label class="form-label" for="f-cs-date">예배 날짜 (필수)</label>' +
          '<input class="form-input" id="f-cs-date" type="date" name="worship_date" value="' + esc(s ? (s.worship_date || today()) : nearestSundayYmd()) + '"></div>' +
        '<div class="form-row is-half"><label class="form-label" for="f-cs-service">예배 구분</label>' +
          '<select class="form-select" id="f-cs-service" name="service_type">' + svcOpts + '</select></div>' +
      '</div>' +
      '<div class="form-row"><label class="form-label" for="f-cs-season">절기 태그</label>' +
        '<select class="form-select" id="f-cs-season" name="season">' + seaOpts + '</select>' +
        '<p class="form-help">부활절·추수감사·성탄절 같은 절기를 골라 두면 해마다 같은 절기에 지난 선곡을 겹치지 않게 찾아볼 수 있어요.</p></div>' +
      '<div class="form-row"><label class="form-label" for="f-cs-title">찬양 제목 (필수)</label>' +
        '<input class="form-input" id="f-cs-title" type="text" name="title" maxlength="80" placeholder="예) 주 은혜임을" value="' + esc(s ? (s.title || '') : '') + '"></div>' +
      '<div class="form-row"><label class="form-label" for="f-cs-conductor">지휘 메모 <span class="opt">(선택)</span></label>' +
        '<textarea class="form-textarea" id="f-cs-conductor" name="conductor_note" maxlength="300" rows="2" placeholder="예) 2절부터 여리게 · 후렴에서 서로 눈 마주치기">' + esc(s ? (s.conductor_note || '') : '') + '</textarea></div>' +
      '<div class="form-row"><label class="form-label" for="f-cs-rehearsal">연습 시간 · 메모 <span class="opt">(선택)</span></label>' +
        '<input class="form-input" id="f-cs-rehearsal" type="text" name="rehearsal_note" maxlength="120" placeholder="예) 수요 저녁 8시 성가대 연습실 · 30분" value="' + esc(s ? (s.rehearsal_note || '') : '') + '"></div>' +
      links +
      '<p class="form-help">🎧 파트 연습 링크(소프라노·알토·테너·베이스·합창)는 모두 선택이에요. https://youtu.be/... 또는 https://youtube.com/... 유튜브 공식 영상 주소만 받고, 누르면 새 창으로 안전하게 열려요.</p>';
  }

  function schoolDeptFields(ctx) {
    var d = ctx.id ? findSchoolDept(ctx.id) : null;
    var presets = SCHOOL_DEPT_PRESETS.map(function (p) {
      return '<button type="button" class="preset-chip dept-preset" data-action="school-dept-preset" data-name="' + esc(p.name) + '" data-age="' + esc(p.age) + '">' + esc(p.name) + '</button>';
    }).join('');
    return '<div class="form-row"><span class="form-label">자주 쓰는 부서 이름 <span class="opt">(누르면 아래 칸에 채워져요)</span></span>' +
        '<div class="preset-chips" id="school-dept-preset-chips">' + presets + '</div></div>' +
      '<div class="form-row"><label class="form-label" for="f-sd-name">부서 이름 (필수)</label>' +
        '<input class="form-input" id="f-sd-name" type="text" name="name" maxlength="30" placeholder="예) 청년1부(25세↓) · 유아부 · 초등부" value="' + esc(d ? d.name : '') + '"></div>' +
      '<div class="form-row"><label class="form-label" for="f-sd-age">연령 · 안내 <span class="opt">(선택)</span></label>' +
        '<input class="form-input" id="f-sd-age" type="text" name="age_label" maxlength="30" placeholder="예) 8~13세 · 초등 1~6학년" value="' + esc(d ? (d.age_label || '') : '') + '"></div>' +
      '<p class="form-help">🔒 ' + esc(SCHOOL_PRIVACY) + ' 부서 이름은 나중에 언제든 바꾸거나 지울 수 있어요.</p>';
  }

  function schoolClassFields(ctx) {
    var c = ctx.id ? findSchoolClass(ctx.id) : null;
    return '<div class="form-row"><label class="form-label" for="f-scl-name">반 이름 (필수)</label>' +
        '<input class="form-input" id="f-scl-name" type="text" name="name" maxlength="20" placeholder="예) 초등 1반 · 믿음반 · 꿈나무반" value="' + esc(c ? c.name : '') + '"></div>' +
      '<p class="form-help">반은 부서 안에서 자유롭게 추가·이름 바꾸기·삭제할 수 있어요. 반을 지워도 학생은 ‘반 미정’으로 남아요.</p>';
  }

  function schoolStudentFields(ctx) {
    var st = ctx.id ? findSchoolStudent(ctx.id) : null;
    var dept = selectedSchoolDept();
    var classes = dept ? deptClasses(dept.id) : [];
    var curCls = st ? (st.class_id || '') : '';
    var opts = '<option value="">반 미정</option>' + classes.map(function (c) {
      return '<option value="' + esc(c.id) + '"' + (c.id === curCls ? ' selected' : '') + '>' + esc(c.name) + '</option>';
    }).join('');
    return '<div class="form-row"><label class="form-label" for="f-ss-name">학생 이름 (필수)</label>' +
        '<input class="form-input" id="f-ss-name" type="text" name="name" maxlength="20" placeholder="예) 김은혜" value="' + esc(st ? st.name : '') + '"></div>' +
      '<div class="form-row"><label class="form-label" for="f-ss-class">반</label>' +
        '<select class="form-select" id="f-ss-class" name="class_id">' + opts + '</select>' +
        '<p class="form-help">반은 [반 · 학생 출석부]의 ‘＋ 반 추가’에서 먼저 만들 수 있어요. 반이 없으면 ‘반 미정’으로 저장돼요.</p></div>' +
      '<p class="form-help">🔒 ' + esc(SCHOOL_PRIVACY) + '</p>';
  }

  function schoolNoticeFields(ctx) {
    var it = ctx.id ? findSchoolNotice(ctx.id) : null;
    var isPrayer = schoolNoticeKindOf(ctx) === 'prayer';
    return '<input type="hidden" name="kind" value="' + (isPrayer ? 'prayer' : 'notice') + '">' +
      '<div class="form-row"><label class="form-label" for="f-sn-title">' + (isPrayer ? '기도 제목' : '소식 제목') + ' <span class="opt">(선택)</span></label>' +
        '<input class="form-input" id="f-sn-title" type="text" name="title" maxlength="60" placeholder="' + (isPrayer ? '예) 겨울 방학을 안전하게' : '예) 1월 둘째 주일 예배 후 간식 나눔') + '" value="' + esc(it ? (it.title || '') : '') + '"></div>' +
      (isPrayer ? '' : '<div class="form-row"><label class="form-label" for="f-sn-date">행사 날짜 <span class="opt">(선택)</span></label>' +
        '<input class="form-input" id="f-sn-date" type="date" name="event_date" value="' + esc(it ? (it.event_date || '') : '') + '"></div>') +
      '<div class="form-row"><label class="form-label" for="f-sn-body">' + (isPrayer ? '기도 제목 내용 (필수)' : '소식 내용') + '</label>' +
        '<textarea class="form-textarea" id="f-sn-body" name="body" maxlength="400" rows="3" placeholder="' + (isPrayer ? '아이들과 부서를 위해 기도할 제목을 적어 보세요.' : '행사 · 모임 · 알림을 짧게 적어 보세요.') + '">' + esc(it ? (it.body || '') : '') + '</textarea></div>' +
      '<p class="form-help">🔒 ' + esc(SCHOOL_PRIVACY) + '</p>';
  }

  function schoolPrepFields() {
    return '<div class="form-row"><label class="form-label" for="f-sp-label">준비물 · 확인 항목 (필수)</label>' +
        '<input class="form-input" id="f-sp-label" type="text" name="label" maxlength="30" placeholder="예) 이름표 · 색연필 · 간식 상자"></div>' +
      '<p class="form-help">간식 · 교재 · 준비물은 부서마다 기본으로 들어 있어요. 필요한 항목을 더해 체크리스트로 써 보세요.</p>';
  }

  function serviceDeptFields(ctx) {
    var d = ctx.id ? findServiceDept(ctx.id) : null;
    var presets = SERVICE_DEPT_PRESETS.map(function (nm) {
      return '<button type="button" class="preset-chip dept-preset" data-action="service-dept-preset" data-name="' + esc(nm) + '">' + esc(nm) + '</button>';
    }).join('');
    return '<div class="form-row"><span class="form-label">자주 쓰는 봉사 부서 <span class="opt">(누르면 아래 칸에 채워져요)</span></span>' +
        '<div class="preset-chips" id="service-dept-preset-chips">' + presets + '</div></div>' +
      '<div class="form-row"><label class="form-label" for="f-svd-name">봉사 부서 이름 (필수)</label>' +
        '<input class="form-input" id="f-svd-name" type="text" name="name" maxlength="30" placeholder="예) 식사·주방 · 주차 · 안내" value="' + esc(d ? d.name : '') + '"></div>' +
      '<p class="form-help">우리 교회 형편에 맞게 부서를 자유롭게 만들고 이름을 바꿀 수 있어요.</p>';
  }

  function serviceRotationFields(ctx) {
    var r = ctx.id ? findServiceRotation(ctx.id) : null;
    var depts = myServiceDepts();
    var curDept = (r && r.department_id) || ui.serviceDept || (depts[0] ? depts[0].id : '');
    var deptOpts = depts.map(function (d) {
      return '<option value="' + esc(d.id) + '"' + (d.id === curDept ? ' selected' : '') + '>' + esc(d.name) + '</option>';
    }).join('');
    var names = rosterGroupNames();
    var curGroup = r ? (names.indexOf(r.group_name) >= 0 ? r.group_name : '__custom__') : (names[0] || '__custom__');
    var groupOpts = names.map(function (nm) {
      return '<option value="' + esc(nm) + '"' + (nm === curGroup ? ' selected' : '') + '>' + esc(nm) + '</option>';
    }).join('') + '<option value="__custom__"' + (curGroup === '__custom__' ? ' selected' : '') + '>✏️ 직접 입력 (팀 이름)</option>';
    var defDate = r ? (r.duty_date || '') : thisWeekRange().end;
    return '<div class="form-grid-2">' +
        '<div class="form-row is-half"><label class="form-label" for="f-sr-dept">봉사 부서</label>' +
          '<select class="form-select" id="f-sr-dept" name="department_id">' + deptOpts + '</select></div>' +
        '<div class="form-row is-half"><label class="form-label" for="f-sr-date">담당 날짜 (필수)</label>' +
          '<input class="form-input" id="f-sr-date" type="date" name="duty_date" value="' + esc(defDate) + '"></div>' +
      '</div>' +
      '<div class="form-row"><label class="form-label" for="f-sr-group">담당 모임 · 팀</label>' +
        '<select class="form-select" id="f-sr-group" name="group_name">' + groupOpts + '</select>' +
        '<input class="form-input" id="f-sr-custom" type="text" name="custom_group" maxlength="30" placeholder="직접 입력 — 예) 3조 · 청년팀" value="' + esc(r && curGroup === '__custom__' ? r.group_name : '') + '">' +
        '<p class="form-help">목장·남선교회·여선교회 같은 모임은 [목장] 탭의 🤝 모임 · 선교회에서 추가하면 여기에 자동으로 보여요. ‘직접 입력’을 골랐을 때만 아래 칸에 팀 이름을 적어 주세요.</p></div>' +
      '<div class="form-row"><label class="form-label" for="f-sr-memo">대타 · 교대 메모 <span class="opt">(선택)</span></label>' +
        '<textarea class="form-textarea" id="f-sr-memo" name="memo" maxlength="200" rows="2" placeholder="예) 2/8 사랑목장 → 은혜목장 대타 · 열쇠는 안내실에 인계">' + esc(r ? (r.memo || '') : '') + '</textarea></div>';
  }

  function serviceCheckFields() {
    return '<div class="form-row"><label class="form-label" for="f-sch-label">준비물 · 인계 항목 (필수)</label>' +
        '<input class="form-input" id="f-sch-label" type="text" name="label" maxlength="30" placeholder="예) 식기 준비 · 청소도구 · 주차 안내판 · 열쇠 인계"></div>' +
      '<p class="form-help">항목을 누르면 체크/해제돼요. 부서마다 따로 관리해요.</p>';
  }

  function worshipOrderFields(ctx) {
    var o = ctx.id ? findWorshipOrder(ctx.id) : null;
    woRefUsed = !!(o && o.scripture);
    ref3Touched['f-wo'] = woRefUsed;
    var svcList = ORDER_SERVICES.map(function (x) { return '<option value="' + esc(x) + '"></option>'; }).join('');
    return '<div class="form-grid-2">' +
        '<div class="form-row is-half"><label class="form-label" for="f-wo-date">예배 날짜 (필수)</label>' +
          '<input class="form-input" id="f-wo-date" type="date" name="service_date" value="' + esc(o ? (o.service_date || today()) : nearestSundayYmd()) + '"></div>' +
        '<div class="form-row is-half"><label class="form-label" for="f-wo-name">예배 이름</label>' +
          '<input class="form-input" id="f-wo-name" type="text" name="service_name" list="wo-service-list" maxlength="40" placeholder="예) 주일 오전 예배" value="' + esc(o ? (o.service_name || '주일 오전 예배') : '주일 오전 예배') + '">' +
          '<datalist id="wo-service-list">' + svcList + '</datalist></div>' +
      '</div>' +
      '<div class="form-grid-2">' +
        '<div class="form-row is-half"><label class="form-label" for="f-wo-presider">사회 · 인도 <span class="opt">(선택)</span></label>' +
          '<input class="form-input" id="f-wo-presider" type="text" name="presider" maxlength="40" placeholder="예) 이은혜 장로" value="' + esc(o ? (o.presider || '') : '') + '"></div>' +
        '<div class="form-row is-half"><label class="form-label" for="f-wo-prayer">대표기도 <span class="opt">(선택)</span></label>' +
          '<input class="form-input" id="f-wo-prayer" type="text" name="prayer" maxlength="40" placeholder="예) 김믿음 안수집사" value="' + esc(o ? (o.prayer || '') : '') + '"></div>' +
      '</div>' +
      '<div class="form-row"><label class="form-label" for="f-wo-preacher">설교자 <span class="opt">(선택)</span></label>' +
        '<input class="form-input" id="f-wo-preacher" type="text" name="preacher" maxlength="40" placeholder="예) 박은총 목사" value="' + esc(o ? (o.preacher || '') : '') + '"></div>' +
      '<div class="form-row"><span class="form-label" id="f-wo-ref-label">설교 본문 <span class="opt">(책 · 장 · 절)</span></span>' +
        ref3Html('f-wo') +
        '<p class="range-preview" id="wo-ref-preview" aria-live="polite">📖 ' + esc(o && o.scripture ? o.scripture : verseSpanText(normalizeVerseSpan({}))) + '</p>' +
        '<p class="form-help">책을 고르면 그 책의 장 수만큼 장 선택지가 바뀌어요. <b>절</b>을 비워 두면 그 장 전체로 적히고, 적으면 <b>개역개정 ↗</b> 링크가 그 절에서 열려요.</p></div>' +
      '<div class="form-grid-2">' +
        '<div class="form-row is-half"><label class="form-label" for="f-wo-choir">성가대 찬양 <span class="opt">(선택)</span></label>' +
          '<input class="form-input" id="f-wo-choir" type="text" name="choir" maxlength="80" placeholder="예) 성가대 — 주 은혜임을" value="' + esc(o ? (o.choir || '') : '') + '"></div>' +
        '<div class="form-row is-half"><label class="form-label" for="f-wo-pianist">반주 (피아노 · 오르간) <span class="opt">(선택)</span></label>' +
          '<input class="form-input" id="f-wo-pianist" type="text" name="pianist" maxlength="80" placeholder="예) 피아노 김소망 · 오르간 이은혜" value="' + esc(o ? (o.pianist || '') : '') + '"></div>' +
      '</div>' +
      '<div class="form-row"><label class="form-label" for="f-wo-media">방송 · 음향 <span class="opt">(선택)</span></label>' +
        '<input class="form-input" id="f-wo-media" type="text" name="media" maxlength="80" placeholder="예) 음향 박평안 · 방송 송출 김기쁨" value="' + esc(o ? (o.media || '') : '') + '"></div>' +
      '<div class="form-row"><label class="form-label" for="f-wo-notes">광고 · 특송 · 메모 <span class="opt">(선택)</span></label>' +
        '<textarea class="form-textarea" id="f-wo-notes" name="notes" maxlength="500" rows="2" placeholder="예) 다음 주 광고 · 특송 유치부 · 오후 모임 안내">' + esc(o ? (o.notes || '') : '') + '</textarea></div>' +
      '<p class="form-help">📋 예배 순서표는 공동체 모두 함께 보는 주보예요. 개인 사연·연락처는 적지 마세요. 성경 본문은 대한성서공회 공식 페이지로만 연결해요.</p>';
  }

  function fellowshipGroupFields(ctx) {
    var g = ctx.id ? findFellowship(ctx.id) : null;
    var tp = g ? (g.group_type || FELLOWSHIP_TYPES[0]) : FELLOWSHIP_TYPES[0];
    if (FELLOWSHIP_TYPES.indexOf(tp) < 0) tp = FELLOWSHIP_TYPES[0];
    return '<div class="form-row"><span class="form-label">모임 종류</span>' + radioChips('group_type', FELLOWSHIP_TYPES, tp) + '</div>' +
      '<div class="form-row"><label class="form-label" for="f-fg-name">모임 이름 (필수)</label>' +
        '<input class="form-input" id="f-fg-name" type="text" name="name" maxlength="30" placeholder="예) 1남선교회 · 2여선교회 · 사랑목장" value="' + esc(g ? g.name : '') + '"></div>' +
      '<div class="form-grid-2">' +
        '<div class="form-row is-half"><label class="form-label" for="f-fg-date">다음 모임 날짜 <span class="opt">(선택)</span></label>' +
          '<input class="form-input" id="f-fg-date" type="date" name="meeting_date" value="' + esc(g ? (g.meeting_date || '') : '') + '"></div>' +
        '<div class="form-row is-half"><label class="form-label" for="f-fg-note">정기 모임 안내 <span class="opt">(선택)</span></label>' +
          '<input class="form-input" id="f-fg-note" type="text" name="meeting_note" maxlength="60" placeholder="예) 매월 둘째 주일 오후 1시" value="' + esc(g ? (g.meeting_note || '') : '') + '"></div>' +
      '</div>' +
      '<div class="form-row"><label class="form-label" for="f-fg-memo">모임 메모 · 나눔 <span class="opt">(선택)</span></label>' +
        '<textarea class="form-textarea" id="f-fg-memo" name="memo" maxlength="400" rows="2" placeholder="예) 이번 달 봉사 당번 · 나눔 주제 · 기도 제목">' + esc(g ? (g.memo || '') : '') + '</textarea></div>' +
      '<p class="form-help">모임 이름은 봉사부 당번표 담당 고르기에도 자동으로 보여요.</p>';
  }

  /* ===========================================================================
     v0.3.1: 🔑 카카오 · 구글 로그인 (체험 모드 ↔ 연결 모드)
     - supabase-config.js 의 supabaseUrl · supabaseAnonKey 가 비어 있으면 ‘체험 모드’예요:
       버튼 모양은 그대로 보이지만 누르면 오류 대신 솔직한 안내만 보여 주고, 네트워크 요청은 하지 않아요.
     - 값을 채우면 ‘연결 모드’가 되어 카카오 · 구글 로그인 버튼이 바로 열려요.
     - 로그인은 선택이에요 — 로그인 없이도 이 기기에서 모든 기능을 그대로 쓸 수 있어요.
     =========================================================================== */

  var KAKAO_ICON_SVG = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="#191919" d="M12 3C6.9 3 2.8 6.2 2.8 10.1c0 2.5 1.7 4.7 4.2 5.9l-1 3.5c-.1.4.3.7.7.5l4.1-2.5c.4.1.8.1 1.2.1 5.1 0 9.2-3.2 9.2-7.1S17.1 3 12 3z"/></svg>';
  var GOOGLE_ICON_SVG = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="#4285F4" d="M21.8 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.5c-.2 1.3-1 2.4-2.1 3.1v2.5h3.4c2-1.8 3-4.5 3-7.5z"/><path fill="#34A853" d="M12 22c2.8 0 5.2-.9 6.9-2.5l-3.4-2.5c-.9.6-2.1 1-3.5 1-2.7 0-5-1.8-5.8-4.3H2.7v2.6C4.4 19.6 8 22 12 22z"/><path fill="#FBBC05" d="M6.2 13.7c-.2-.6-.3-1.2-.3-1.7s.1-1.2.3-1.7V7.7H2.7C2 9 1.6 10.5 1.6 12s.4 3 1.1 4.3l3.5-2.6z"/><path fill="#EA4335" d="M12 5.9c1.5 0 2.9.5 3.9 1.5l2.9-2.9C17.1 2.9 14.8 2 12 2 8 2 4.4 4.4 2.7 7.7l3.5 2.6C7 7.8 9.3 5.9 12 5.9z"/></svg>';

  function authApi() {
    return (typeof window !== 'undefined' && window.MokjangAuth) ? window.MokjangAuth : null;
  }

  // 지금 로그인 상태 (체험 모드에서는 언제나 configured:false · user:null · 익명 게스트 세션은 로그인으로 치지 않아요)
  function authState() {
    var A = authApi();
    var configured = !!(A && A.configured);
    var session = null;
    if (A) { try { session = A.loginSession ? A.loginSession() : A.getSession(); } catch (e) { session = null; } }
    var user = (session && session.user) ? session.user : null;
    var provider = '';
    if (A && session) { try { provider = A.providerOf(session) || ''; } catch (e1) { provider = ''; } }
    return { configured: configured, user: user, session: session, provider: provider, demo: !configured };
  }

  function authProviderLabel(p) {
    var k = String(p || '').toLowerCase();
    if (k === 'kakao') return '카카오';
    if (k === 'google') return '구글';
    return '계정';
  }

  function authNickname(user) {
    var A = authApi();
    if (!A || !user) return '';
    try { return A.displayName(user) || ''; } catch (e) { return ''; }
  }

  function authEmail(user) {
    var A = authApi();
    if (!A || !user) return '';
    try { return A.email(user) || ''; } catch (e) { return ''; }
  }

  // 로그인 시트 — 체험 모드에서도 버튼 모양은 그대로 보여 주고, 누르면 솔직한 안내만 보여요
  function loginSheetHtml() {
    return '<div class="sheet-backdrop" data-action="backdrop">' +
      '<div class="sheet login-sheet" role="dialog" aria-modal="true" aria-labelledby="login-sheet-title">' +
        '<div class="sheet-handle" aria-hidden="true"></div>' +
        '<div class="sheet-head"><h2 class="sheet-title" id="login-sheet-title">🔑 로그인 · 내 계정 동기화</h2>' +
          '<button type="button" class="sheet-close" data-action="close-sheet" aria-label="닫기">✕</button></div>' +
        '<div class="sheet-body login-body">' + loginSheetBody() + '</div>' +
      '</div>' +
    '</div>';
  }

  function loginSheetBody() {
    var st = authState();
    if (st.user) {
      var nm = authNickname(st.user) || '성도';
      var em = authEmail(st.user);
      var pv = authProviderLabel(st.provider);
      var plogo = st.provider === 'google' ? GOOGLE_ICON_SVG : (st.provider === 'kakao' ? KAKAO_ICON_SVG : '🔑');
      return '' +
        '<div class="account-card is-on" id="login-account">' +
          '<span class="account-avatar account-avatar-' + esc(st.provider || 'user') + '" aria-hidden="true">' + plogo + '</span>' +
          '<div class="account-info">' +
            '<span class="badge badge-sage account-badge" id="login-account-badge">✓ 로그인됨 · ' + esc(pv) + '</span>' +
            '<strong class="account-name" id="login-account-name">' + esc(nm) + '님</strong>' +
            (em ? '<span class="account-email" id="login-account-email">' + esc(em) + '</span>' : '') +
          '</div>' +
        '</div>' +
        '<p class="form-help">이제 이 계정으로 여러 기기에서 이어서 쓸 수 있어요. 로그아웃해도 이 기기에 저장된 기록은 그대로 남아요.</p>' +
        '<button type="button" class="btn btn-ghost btn-block" id="btn-auth-signout" data-action="auth-signout">로그아웃</button>' +
        '<p class="muted-small login-note">🔒 로그인한 계정의 닉네임·이메일만 앱 안내에 보여요. 비밀번호는 앱이 보거나 저장하지 않아요.</p>';
    }
    var A = authApi();
    var kakaoOn = st.demo || !!(A && A.providerEnabled('kakao'));
    var googleOn = st.demo || !!(A && A.providerEnabled('google'));
    var html = '';
    if (serverUnreachable) {
      // 연결 모드지만 서버에 닿지 않을 때(오프라인 · 준비 덜 됨) — 오류 대신 솔직한 안내
      html += '<div class="login-status is-offline" id="login-status" role="status"><span class="login-status-ico" aria-hidden="true">📡</span><p><strong>지금은 서버에 연결이 어려워요.</strong> 인터넷이 연결되면 카카오·구글 로그인을 다시 시도할 수 있어요. 그동안에도 이 기기에서 모든 기능을 그대로 써요.</p></div>';
    } else if (st.configured) {
      html += '<div class="login-status is-live" id="login-status" role="status"><span class="login-status-ico" aria-hidden="true">🔑</span><p><strong>지금 로그인할 수 있어요.</strong> 카카오·구글 계정으로 시작하면 여러 기기에서 이어서 쓸 수 있어요.</p></div>';
    } else {
      html += '<div class="login-status is-demo" id="login-status" role="status"><span class="login-status-ico" aria-hidden="true">🌱</span><p><strong>현재 체험 모드예요.</strong> 실시간 공유·카카오 로그인 연결 준비가 끝나면 이 버튼이 바로 열려요!</p></div>';
    }
    var btnState = st.demo ? 'demo' : (serverUnreachable ? 'offline' : 'ready');
    if (kakaoOn) {
      html += '<button type="button" class="btn-oauth btn-kakao' + (st.demo ? ' is-idle' : '') + '" id="btn-login-kakao" data-action="auth-signin" data-provider="kakao" data-auth-state="' + btnState + '" aria-describedby="login-status">' +
        '<span class="oauth-ico" aria-hidden="true">' + KAKAO_ICON_SVG + '</span><span>카카오로 1초 시작</span></button>';
    }
    if (googleOn) {
      html += '<button type="button" class="btn-oauth btn-google' + (st.demo ? ' is-idle' : '') + '" id="btn-login-google" data-action="auth-signin" data-provider="google" data-auth-state="' + btnState + '" aria-describedby="login-status">' +
        '<span class="oauth-ico" aria-hidden="true">' + GOOGLE_ICON_SVG + '</span><span>구글로 시작</span></button>';
    }
    if (!kakaoOn && !googleOn) {
      html += '<p class="muted-small login-note">지금은 로그인 연결이 잠시 꺼져 있어요. 로그인 없이도 모든 기능을 그대로 쓸 수 있어요.</p>';
    }
    html += '<div class="login-or"><span>또는</span></div>';
    html += '<button type="button" class="btn btn-ghost btn-block btn-login-guest" id="btn-login-guest" data-action="auth-guest">로그인 없이 이 기기에서만 계속 쓰기</button>';
    html += '<p class="login-msg" id="login-msg" role="status" aria-live="polite"></p>';
    html += '<p class="muted-small login-note">🔒 로그인은 꼭 필요할 때만 하셔도 돼요. 로그인 없이도 지금 있는 기능을 모두 쓸 수 있고, 기록은 이 기기에만 저장돼요.</p>';
    return html;
  }

  // ⚙ 설정 맨 위 — 지금 로그인 상태를 한눈에 (체험 모드 / 연결 모드 / 로그인됨)
  function accountBoxHtml() {
    var st = authState();
    if (st.user) {
      var nm = authNickname(st.user) || authEmail(st.user) || '성도';
      var em = authEmail(st.user);
      return '<div class="account-box is-on" id="settings-account">' +
        '<div class="account-box-main">' +
          '<span class="account-box-cap">🔑 로그인 · 내 계정 동기화</span>' +
          '<strong class="account-box-name" id="settings-account-name">' + esc(nm) + '님 · ' + esc(authProviderLabel(st.provider)) + ' 연결됨</strong>' +
          (em ? '<span class="account-box-sub" id="settings-account-email">' + esc(em) + '</span>' : '') +
        '</div>' +
        '<button type="button" class="btn btn-secondary btn-small" data-action="open-sheet" data-sheet="login">내 계정</button>' +
      '</div>';
    }
    return '<div class="account-box' + (st.configured ? (serverUnreachable ? ' is-offline' : ' is-live') : ' is-demo') + '" id="settings-account">' +
      '<div class="account-box-main">' +
        '<span class="account-box-cap">🔑 로그인 · 내 계정 동기화</span>' +
        '<span class="account-box-sub" id="settings-account-sub">' + (st.configured ? (serverUnreachable ? '지금은 서버에 연결이 어려워 이 기기에만 저장하고 있어요.' : '카카오·구글 계정으로 로그인할 수 있어요.') : '지금은 체험 모드예요 — 이 기기에만 저장돼요.') + '</span>' +
      '</div>' +
      '<button type="button" class="btn btn-secondary btn-small" data-action="open-sheet" data-sheet="login">로그인</button>' +
    '</div>';
  }

  // 웰컴 시트 · 공동체(목장) 소개 화면에 조용히 놓는 ‘로그인 (선택)’ 알약
  function loginPillHtml(from) {
    var st = authState();
    var main = st.user
      ? ('✓ ' + esc(authProviderLabel(st.provider)) + ' 계정 연결됨')
      : '🔑 카카오·구글 로그인';
    return '<button type="button" class="login-pill" data-action="open-sheet" data-sheet="login"' + (from ? ' data-from="' + esc(from) + '"' : '') + '>' +
      '<span class="login-pill-main">' + main + ' <em>(선택)</em></span>' +
      '<span class="login-pill-sub">여러 기기에서 이어 쓰기 · 로그인 없이도 모든 기능을 써요</span>' +
    '</button>';
  }

  function authLoginMessage(msg) {
    var el = document.getElementById('login-msg');
    if (el) { el.textContent = msg || ''; el.classList.toggle('is-shown', !!msg); return; }
    if (msg) toast(msg);
  }

  function handleAuthSignIn(provider) {
    var p = String(provider || '').toLowerCase() === 'google' ? 'google' : 'kakao';
    var A = authApi();
    if (!A || !A.configured) {
      // 체험 모드: 오류가 아니라 솔직한 안내만 (네트워크 요청 없음)
      var stEl = document.getElementById('login-status');
      if (stEl) { stEl.classList.remove('is-pulse'); void stEl.offsetWidth; stEl.classList.add('is-pulse'); }
      toast('🌱 지금은 체험 모드예요. 실시간 공유·카카오 로그인 연결 준비가 끝나면 이 버튼이 바로 열려요!');
      return;
    }
    if (!A.providerEnabled(p)) {
      authLoginMessage('지금은 ‘' + authProviderLabel(p) + '’ 로그인이 꺼져 있어요. 다른 방법으로 시작해 주세요.');
      return;
    }
    if (serverUnreachable) {
      // 서버에 닿지 않을 때: 브라우저를 오류 페이지로 보내지 않고 조용히 안내만 해요
      authLoginMessage('지금은 서버에 연결이 어려워요. 인터넷 연결을 확인한 뒤 다시 눌러 주세요.');
      return;
    }
    Promise.resolve().then(function () { return A.signIn(p); }).then(function (r) {
      if (r && r.ok) return;   // 브라우저가 카카오·구글 로그인 화면으로 이동해요
      if (r && r.reason === 'demo') {
        toast('🌱 지금은 체험 모드예요. 실시간 공유·카카오 로그인 연결 준비가 끝나면 이 버튼이 바로 열려요!');
      } else if (r && r.reason === 'disabled') {
        authLoginMessage('지금은 ‘' + authProviderLabel(p) + '’ 로그인이 꺼져 있어요.');
      }
    }).catch(function () {
      authLoginMessage('로그인 화면을 열지 못했어요. 인터넷 연결을 확인한 뒤 다시 눌러 주세요.');
    });
  }

  async function signOutAccount() {
    var A = authApi();
    if (A) { try { await A.signOut(); } catch (e1) { /* 인터넷이 끊겨도 이 기기에서는 로그아웃 */ } }
    try { S = await Storage.loadAll(); } catch (e2) { /* ignore */ }
    closeSheet();
    render();
    toast('👋 로그아웃했어요. 이 기기에서는 로그인 없이 계속 쓸 수 있어요.');
  }

  /* ===========================================================================
     6. 바텀 시트(입력 폼)
     =========================================================================== */

  function sheetTitle(type) {
    var g = grp();
    if (type === 'bible') return '📖 오늘 읽은 말씀 기록';
    if (type === 'listen') return '🎧 오늘 들은 말씀 기록';
    if (type === 'transcription') return '✍️ 오늘의 필사 기록';
    if (type === 'prayer') return '🙏 기도 제목 올리기';
    if (type === 'join') return '🏡 초대코드로 ' + g + ' 참여';
    if (type === 'create_mokjang') return '🏡 새 ' + g + ' 만들기';
    if (type === 'study_link') return '📺 라이브 · 모임 링크 추가';
    if (type === 'mission') return '🌍 선교 소식 올리기';
    if (type === 'worship') return '🎵 유튜브 찬양 링크 나누기';
    if (type === 'settings') return '⚙️ 내 정보 · 공동체 설정';
    // ── Phase 2 ──
    if (type === 'promise') return '📜 주님과의 약속 담기';
    if (type === 'answered') return '✨ 응답됐어요!';
    if (type === 'together') return '🕊️ 함께 기도하는 약속 시간';
    // ── v0.2.4 ──
    if (type === 'worship_config') return '⚙ 예배 구성하기';
    if (type === 'worship_item') return (ui.sheetCtx && ui.sheetCtx.id) ? '✝️ 예배 고치기' : '✝️ 예배 직접 추가';
    if (type === 'church_event') return (ui.sheetCtx && ui.sheetCtx.id) ? '📅 일정 고치기' : '📅 일정 추가';
    if (type === 'personal_todo') return (ui.sheetCtx && ui.sheetCtx.id) ? '✅ 할 일 고치기' : '✅ 할 일 추가';
    if (type === 'personal_note') return (ui.sheetCtx && ui.sheetCtx.id) ? '📝 메모 고치기' : '📝 새 메모';
    // ── v0.2.8 ──
    if (type === 'personal_calendar') return (ui.sheetCtx && ui.sheetCtx.id) ? '🗓️ 일정표 이름·색 바꾸기' : '🗓️ 새 일정표 추가';
    if (type === 'personal_event') return (ui.sheetCtx && ui.sheetCtx.id) ? '🗓️ 일정 고치기' : '🗓️ 일정 추가';
    // ── v0.2.9 ──
    if (type === 'pastor_sermon') return (ui.sheetCtx && ui.sheetCtx.id) ? '📖 설교 고치기' : '📖 새 설교';
    if (type === 'pastor_visit') return (ui.sheetCtx && ui.sheetCtx.id) ? '🏠 심방 일지 고치기' : '🏠 새 심방 일지';
    if (type === 'pastor_illustration') return (ui.sheetCtx && ui.sheetCtx.id) ? '💡 예화·묵상 고치기' : '💡 새 예화·묵상';
    if (type === 'sermon_print') return '🖨️ 인쇄용 보기';
    // ── v0.3.0 ──
    if (type === 'choir_song') return (ui.sheetCtx && ui.sheetCtx.id) ? '🎶 찬양 선곡 고치기' : '🎶 찬양 선곡 추가';
    if (type === 'school_dept') return (ui.sheetCtx && ui.sheetCtx.id) ? '🏫 부서 이름 바꾸기' : '🏫 부서 추가';
    if (type === 'school_class') return (ui.sheetCtx && ui.sheetCtx.id) ? '🗒️ 반 이름 바꾸기' : '🗒️ 반 추가';
    if (type === 'school_student') return (ui.sheetCtx && ui.sheetCtx.id) ? '🧑‍🎓 학생 고치기' : '🧑‍🎓 학생 추가';
    if (type === 'school_notice') {
      var snKindT = schoolNoticeKindOf(ui.sheetCtx || {});
      if (ui.sheetCtx && ui.sheetCtx.id) return snKindT === 'prayer' ? '🙏 기도 제목 고치기' : '📢 부서 소식 고치기';
      return snKindT === 'prayer' ? '🙏 부서 기도 제목 추가' : '📢 부서 소식 · 행사 추가';
    }
    if (type === 'school_prep') return '🎒 준비물 추가';
    if (type === 'service_dept') return (ui.sheetCtx && ui.sheetCtx.id) ? '🤝 봉사 부서 이름 바꾸기' : '🤝 봉사 부서 추가';
    if (type === 'service_rotation') return (ui.sheetCtx && ui.sheetCtx.id) ? '📆 당번 배정 고치기' : '📆 당번 배정';
    if (type === 'service_check') return '✅ 준비물 · 인계 항목 추가';
    if (type === 'worship_order') return (ui.sheetCtx && ui.sheetCtx.id) ? '📋 예배 순서 고치기' : '📋 예배 순서 추가';
    if (type === 'fellowship_group') return (ui.sheetCtx && ui.sheetCtx.id) ? '🤝 모임 · 선교회 고치기' : '🤝 모임 · 선교회 추가';
    // ── v0.2.5 ──
    if (type === 'community_post') return (ui.sheetCtx && ui.sheetCtx.id) ? '💬 글 고치기' : '💬 글 쓰기';
    if (type === 'community') {
      if (ui.sheetCtx && ui.sheetCtx.mode === 'join') return '⛪ 공동체 초대코드로 참여';
      return (ui.sheetCtx && ui.sheetCtx.welcome) ? '🙌 반가워요! 우리 교회 · 공동체를 알려 주세요' : '⛪ 우리 교회 · 공동체 설정';
    }
    return '입력';
  }

  function sheetSubmitLabel(type) {
    if (type === 'bible') return '기록 저장';
    if (type === 'listen') return '듣기 저장';
    if (type === 'transcription') return '필사 저장';
    if (type === 'prayer') return '올리기';
    if (type === 'join') return '참여하기';
    if (type === 'create_mokjang') return grp() + ' 만들기';
    if (type === 'study_link') return '추가하기';
    if (type === 'mission') return '소식 올리기';
    if (type === 'worship') return '나누기';
    if (type === 'settings') return '저장';
    if (type === 'promise') return '내 홈에 담기';
    if (type === 'answered') return '응답 저장';
    if (type === 'together') return '저장';
    if (type === 'worship_config') return '저장';
    if (type === 'worship_item') return '예배 저장';
    if (type === 'church_event') return (ui.sheetCtx && ui.sheetCtx.id) ? '고치기 저장' : '일정 추가';
    if (type === 'personal_todo') return (ui.sheetCtx && ui.sheetCtx.id) ? '고치기 저장' : '할 일 추가';
    if (type === 'personal_note') return '메모 저장';
    // ── v0.2.8 ──
    if (type === 'personal_calendar') return (ui.sheetCtx && ui.sheetCtx.id) ? '바꾸기 저장' : '일정표 추가';
    if (type === 'personal_event') return (ui.sheetCtx && ui.sheetCtx.id) ? '고치기 저장' : '일정 추가';
    // ── v0.2.9 ──
    if (type === 'pastor_sermon') return (ui.sheetCtx && ui.sheetCtx.id) ? '고치기 저장' : '설교 저장';
    if (type === 'pastor_visit') return (ui.sheetCtx && ui.sheetCtx.id) ? '고치기 저장' : '심방 저장';
    if (type === 'pastor_illustration') return (ui.sheetCtx && ui.sheetCtx.id) ? '고치기 저장' : '예화 저장';
    // ── v0.3.0 ──
    if (type === 'choir_song') return (ui.sheetCtx && ui.sheetCtx.id) ? '고치기 저장' : '찬양 저장';
    if (type === 'school_dept') return (ui.sheetCtx && ui.sheetCtx.id) ? '고치기 저장' : '부서 추가';
    if (type === 'school_class') return (ui.sheetCtx && ui.sheetCtx.id) ? '고치기 저장' : '반 추가';
    if (type === 'school_student') return (ui.sheetCtx && ui.sheetCtx.id) ? '고치기 저장' : '학생 추가';
    if (type === 'school_notice') {
      if (ui.sheetCtx && ui.sheetCtx.id) return '고치기 저장';
      return schoolNoticeKindOf(ui.sheetCtx || {}) === 'prayer' ? '기도 제목 저장' : '소식 저장';
    }
    if (type === 'school_prep') return '준비물 추가';
    if (type === 'service_dept') return (ui.sheetCtx && ui.sheetCtx.id) ? '고치기 저장' : '부서 추가';
    if (type === 'service_rotation') return (ui.sheetCtx && ui.sheetCtx.id) ? '고치기 저장' : '당번 배정 저장';
    if (type === 'service_check') return '항목 추가';
    if (type === 'worship_order') return (ui.sheetCtx && ui.sheetCtx.id) ? '고치기 저장' : '예배 순서 저장';
    if (type === 'fellowship_group') return (ui.sheetCtx && ui.sheetCtx.id) ? '고치기 저장' : '모임 추가';
    // ── v0.2.5 ──
    if (type === 'community_post') return (ui.sheetCtx && ui.sheetCtx.id) ? '고치기 저장' : '올리기';
    if (type === 'community') {
      if (ui.sheetCtx && ui.sheetCtx.mode === 'join') return '참여하기';
      return (ui.sheetCtx && ui.sheetCtx.welcome) ? '시작하기' : '저장';
    }
    return '저장';
  }

  function openSheet(type, ctx) {
    ui.sheet = type;
    ui.sheetCtx = ctx || {};
    renderSheet();
    // v0.2.9: 설교 고치기 — 저장해 둔 본문 구절(책·장·절)을 선택기에 채웁니다
    if (type === 'pastor_sermon' && ctx && ctx.id) {
      var smRec = findSermon(ctx.id);
      if (smRec && smRec.book && BIBLE_CHAPTER_COUNTS[smRec.book]) {
        ref3Set('f-sm', {
          book: smRec.book, chapter: smRec.chapter || 1, verse: smRec.verse || 0,
          bookEnd: smRec.book_end || smRec.book, chapterEnd: smRec.chapter_end || smRec.chapter || 1, verseEnd: smRec.verse_end || 0
        });
      }
    }
    // v0.3.0: 예배 순서표 고치기 — 저장해 둔 설교 본문(책·장·절)을 선택기에 채웁니다
    if (type === 'worship_order' && ctx && ctx.id) {
      var woRec = findWorshipOrder(ctx.id);
      if (woRec && woRec.book && BIBLE_CHAPTER_COUNTS[woRec.book]) {
        ref3Set('f-wo', {
          book: woRec.book, chapter: woRec.chapter || 1, verse: woRec.verse || 0,
          bookEnd: woRec.book_end || woRec.book, chapterEnd: woRec.chapter_end || woRec.chapter || 1, verseEnd: woRec.verse_end || 0
        });
      }
    }
    document.body.style.overflow = 'hidden';
    document.body.classList.add('has-sheet');
    try {
      if (window.matchMedia && window.matchMedia('(pointer: fine)').matches) {
        var first = document.querySelector('#sheet-root input:not([type=hidden]):not([disabled]), #sheet-root select, #sheet-root textarea');
        if (first) first.focus({ preventScroll: true });
      }
    } catch (e) { /* 초점 이동은 선택사항 */ }
  }

  function closeSheet() {
    // 웰컴(첫 설정) 시트를 그냥 닫아도 다시 안 나오게
    if (ui.sheet === 'community' && ui.sheetCtx && ui.sheetCtx.welcome) {
      Prefs.data.welcome_done = true;
      Prefs.save();
    }
    // v0.3.1: 웰컴 시트에서 ‘🔑 로그인(선택)’으로 열었던 로그인 시트를 닫으면 웰컴 시트로 돌아와요
    var backToWelcome = (ui.sheet === 'login' && ui.sheetCtx && ui.sheetCtx.from === 'welcome' && !community() && !authState().user);
    ui.sheet = null;
    ui.sheetCtx = {};
    renderSheet();
    document.body.style.overflow = '';
    document.body.classList.remove('has-sheet');
    if (backToWelcome) openSheet('community', { mode: 'setup', welcome: '1' });
  }

  function renderSheet() {
    var root = document.getElementById('sheet-root');
    if (!root) return;
    if (!ui.sheet) { root.innerHTML = ''; return; }
    var type = ui.sheet;
    if (type === 'album') { root.innerHTML = albumSheetHtml(); return; }
    if (type === 'sermon_print') { root.innerHTML = sermonPrintHtml(ui.sheetCtx && ui.sheetCtx.id); return; }
    if (type === 'login') { root.innerHTML = loginSheetHtml(); return; }
    var isWelcome = (type === 'community' && ui.sheetCtx && ui.sheetCtx.welcome);
    root.innerHTML = '<div class="sheet-backdrop" data-action="backdrop">' +
      '<form class="sheet" data-form="' + type + '" novalidate>' +
        '<div class="sheet-handle" aria-hidden="true"></div>' +
        '<div class="sheet-head"><h2 class="sheet-title">' + esc(sheetTitle(type)) + '</h2>' +
          '<button type="button" class="sheet-close" data-action="close-sheet" aria-label="닫기">✕</button></div>' +
        '<div class="sheet-body">' + sheetFields(type, ui.sheetCtx || {}) + '<p class="form-error" id="sheet-error" role="alert"></p></div>' +
        '<div class="sheet-foot">' +
          '<button type="button" class="btn btn-ghost" data-action="close-sheet">' + (isWelcome ? '나중에 할게요' : '취소') + '</button>' +
          '<button type="submit" class="btn btn-primary">' + esc(sheetSubmitLabel(type)) + '</button>' +
        '</div>' +
      '</form>' +
    '</div>';
  }

  function radioChips(name, options, current) {
    return '<div class="radio-chips" role="radiogroup">' + options.map(function (o) {
      var on = (o === current);
      return '<label class="radio-chip"><input type="radio" name="' + name + '" value="' + esc(o) + '"' + (on ? ' checked' : '') + '><span>' + esc(o) + '</span></label>';
    }).join('') + '</div>';
  }

  function bookOptions() {
    function opts(arr) {
      return arr.map(function (b) { return '<option value="' + esc(b) + '">' + esc(b) + '</option>'; }).join('');
    }
    return '<optgroup label="구약 39권">' + opts(BIBLE_BOOKS.old) + '</optgroup>' +
      '<optgroup label="신약 27권">' + opts(BIBLE_BOOKS.new) + '</optgroup>';
  }

  /* ---------- 성경 읽기 시트: 시작 책·장 ~ 끝 책·장 드롭다운 (v0.2.2) ----------
     두 줄로 깔끔하게:  [시작 책 ▾][시작 장 ▾]  /  [끝 책 ▾][끝 장 ▾]
     · 책을 고르면 그 책의 장 수만큼(베드로후서 → 1·2·3장) 장 선택지가 채워집니다.
     · ‘끝 책’ 선택지는 ‘시작 책’부터 뒤로만 보여서 뒤로 가는 범위는 아예 고를 수 없습니다.
     · 시작 책을 바꿔 ‘끝 책’이 시작 책보다 앞이 되거나(또는 같은 책에서 끝 장 < 시작 장),
       ‘끝’을 시작에 맞춰 자동으로 올립니다. */

  function chapterOptionsHtml(max, from) {
    var out = '';
    for (var i = (from || 1); i <= max; i++) {
      out += '<option value="' + i + '">' + i + '장</option>';
    }
    return out;
  }

  // ‘끝 책’ 선택지: 시작 책부터 요한계시록까지 (성경 66권 순서 그대로)
  function endBookOptionsHtml(startBook) {
    var si = bibleBookIndex(startBook);
    if (si < 0) si = 0;
    var out = '';
    for (var i = si; i < ALL_BOOKS.length; i++) {
      var b = bibleBookAt(i);
      out += '<option value="' + esc(b) + '">' + esc(b) + '</option>';
    }
    return out;
  }

  // 시작 책·장·절 · 끝 책·장·절을 서로 맞춰 다시 채우고, 아래 미리보기 문구를 고칩니다. (v0.2.3)
  // changed = 방금 바뀐 칸: book · chapter · verse · book-end · chapter-end · verse-end

  var ref3Touched = { f: false, 'f-tr': false, 'f-ls': false, 'f-sm': false, 'f-wo': false };

  function ref3Html(p) {
    var defBook = BIBLE_BOOKS.old[0];
    var max = bibleChapterMax(defBook);
    var id = function (x) { return p + '-' + x; };
    var verseBox = function (suffix, name, aria) {
      return '<input class="form-input ref3-verse" id="' + id(suffix) + '" name="' + name + '" type="number" inputmode="numeric" min="1" max="' + REF3_VERSE_MAX + '" step="1" placeholder="절" autocomplete="off" aria-label="' + aria + '">';
    };
    return '' +
      '<div class="ref3" role="group" aria-labelledby="' + id('ref-label') + '">' +
        '<div class="ref3-row">' +
          '<span class="ref3-tag" aria-hidden="true">시작</span>' +
          '<select class="form-select ref3-book" id="' + id('book') + '" name="book" aria-label="시작 책">' + bookOptions() + '</select>' +
          '<select class="form-select ref3-chap" id="' + id('chapter') + '" name="chapter" aria-label="시작 장">' + chapterOptionsHtml(max, 1) + '</select>' +
          verseBox('verse', 'verse', '시작 절 (선택)') +
        '</div>' +
        '<div class="ref3-row">' +
          '<span class="ref3-tag" aria-hidden="true">끝</span>' +
          '<select class="form-select ref3-book" id="' + id('book-end') + '" name="book_end" aria-label="끝 책">' + endBookOptionsHtml(defBook) + '</select>' +
          '<select class="form-select ref3-chap" id="' + id('chapter-end') + '" name="chapter_end" aria-label="끝 장">' + chapterOptionsHtml(max, 1) + '</select>' +
          verseBox('verse-end', 'verse_end', '끝 절 (선택)') +
        '</div>' +
      '</div>';
  }

  function ref3PreviewId(p) { return p === 'f-tr' ? 'tr-ref-preview' : (p === 'f-ls' ? 'listen-range-preview' : (p === 'f-sm' ? 'sermon-ref-preview' : (p === 'f-wo' ? 'wo-ref-preview' : 'bible-range-preview'))); }

  // 폼에 지금 적힌 책·장·절을 읽어 다듬습니다.
  function ref3Read(p) {
    var q = function (x) { var el = document.getElementById(p + '-' + x); return el ? String(el.value || '') : ''; };
    return normalizeVerseSpan({
      book: q('book'), chapter: q('chapter'), verse: q('verse'),
      bookEnd: q('book-end'), chapterEnd: q('chapter-end'), verseEnd: q('verse-end')
    });
  }

  // 미리보기 글: 성경 읽기 ‘📖 베드로후서 1:1 ~ 요한일서 2:10 (5장)’ · 필사 ‘✍️ 시편 119:1–16’ · 성경 듣기 ‘🎧 시편 23장’
  function ref3PreviewText(p, r) {
    if (p === 'f-tr') return '✍️ ' + verseSpanText(r);
    if (p === 'f-wo') return '📖 ' + verseSpanText(r);
    if (p === 'f-ls') {
      if (!r.verse) return '🎧 ' + bibleRangeText(r.book, r.chapter, r.chapterEnd, r.bookEnd);
      var lTotal = bibleRangeChapters(r.book, r.chapter, r.bookEnd, r.chapterEnd);
      return '🎧 ' + verseSpanText(r) + (lTotal > 1 ? ' (' + lTotal + '장)' : '');
    }
    if (!r.verse) return '📖 ' + bibleRangeText(r.book, r.chapter, r.chapterEnd, r.bookEnd);
    var total = bibleRangeChapters(r.book, r.chapter, r.bookEnd, r.chapterEnd);
    return '📖 ' + verseSpanText(r) + (total > 1 ? ' (' + total + '장)' : '');
  }

  function ref3UpdatePreview(p) {
    var pv = document.getElementById(ref3PreviewId(p));
    if (pv) pv.textContent = ref3PreviewText(p, ref3Read(p));
  }

  // ‘끝’을 따로 고르지 않았으면 시작과 똑같이 따라가고, 시작이 끝보다 뒤로 가면 끝을 시작에 맞춰요.
  function ref3Sync(p, changed) {
    var g = function (x) { return document.getElementById(p + '-' + x); };
    var bookSel = g('book'), chapSel = g('chapter'), verseIn = g('verse');
    var bookEndSel = g('book-end'), chapEndSel = g('chapter-end'), verseEndIn = g('verse-end');
    if (!bookSel || !chapSel || !bookEndSel || !chapEndSel) return;
    if (p === 'f-sm') smRefUsed = true;   // v0.2.9: 설교 본문 구절을 직접 고르면 본문 있음으로 저장
    if (p === 'f-wo') woRefUsed = true;   // v0.3.0: 예배 순서표 설교 본문을 직접 고르면 본문 있음으로 저장

    if (changed === 'book-end' || changed === 'chapter-end' || changed === 'verse-end') ref3Touched[p] = true;

    var curBook = BIBLE_CHAPTER_COUNTS[bookSel.value] ? bookSel.value : BIBLE_BOOKS.old[0];
    var curChap = parseInt(chapSel.value, 10) || 1;
    var curBookEnd = bookEndSel.value;
    var curChapEnd = parseInt(chapEndSel.value, 10) || 1;

    // 1) 시작 책 → 시작 장 선택지를 그 책의 장 수만큼
    var sMax = bibleChapterMax(curBook);
    var s = (changed === 'book') ? 1 : curChap;
    if (s < 1) s = 1;
    if (s > sMax) s = sMax;
    bookSel.value = curBook;
    chapSel.innerHTML = chapterOptionsHtml(sMax, 1);
    chapSel.value = String(s);

    // 2) 끝 책: 시작 책부터 뒤로만 · 아직 ‘끝’을 따로 고르지 않았으면 시작과 똑같이
    var eb = curBookEnd;
    if (!BIBLE_CHAPTER_COUNTS[eb] || bibleBookIndex(eb) < bibleBookIndex(curBook)) eb = curBook;
    if (!ref3Touched[p]) eb = curBook;
    bookEndSel.innerHTML = endBookOptionsHtml(curBook);
    bookEndSel.value = eb;

    var sameBook = (eb === curBook);
    var eMax = bibleChapterMax(eb);
    var e;
    if (changed === 'book-end') e = sameBook ? s : 1;
    else if (changed === 'book' && !ref3Touched[p]) e = 1;
    else e = curChapEnd;
    if (sameBook) { if (e < s) e = s; } else if (e < 1) e = 1;
    if (e > eMax) e = eMax;
    chapEndSel.innerHTML = chapterOptionsHtml(eMax, sameBook ? s : 1);
    chapEndSel.value = String(e);

    // 3) 절(선택) — 숫자만 1~999, 비워 두면 그 장 전체
    var sv = cleanVerseNum(verseIn ? verseIn.value : '');
    if (verseIn && verseIn.value !== sv) verseIn.value = sv;
    var ev = cleanVerseNum(verseEndIn ? verseEndIn.value : '');
    if (!ref3Touched[p]) ev = sv;
    if (sameBook && e === s && sv && ev && parseInt(ev, 10) < parseInt(sv, 10)) ev = sv;
    if (verseEndIn && verseEndIn.value !== ev) verseEndIn.value = ev;

    ref3UpdatePreview(p);
  }

  // change · input 이벤트가 3칸 선택기의 어느 칸인지 알아냅니다. → [prefix, 칸이름] 또는 null
  function ref3EventMatch(t, evType) {
    if (!t || !t.id || !ui.sheet) return null;
    if (ui.sheet !== 'bible' && ui.sheet !== 'transcription' && ui.sheet !== 'listen' && ui.sheet !== 'pastor_sermon' && ui.sheet !== 'worship_order') return null;
    var m = /^(f(?:-tr|-ls|-sm|-wo)?)-(book|chapter|verse|book-end|chapter-end|verse-end)$/.exec(t.id);
    if (!m) return null;
    if (m[1] === 'f' && ui.sheet !== 'bible') return null;
    if (m[1] === 'f-tr' && ui.sheet !== 'transcription') return null;
    if (m[1] === 'f-ls' && ui.sheet !== 'listen') return null;
    if (m[1] === 'f-sm' && ui.sheet !== 'pastor_sermon') return null;
    if (m[1] === 'f-wo' && ui.sheet !== 'worship_order') return null;
    if (evType === 'input' && m[2] !== 'verse' && m[2] !== 'verse-end') return null;
    return [m[1], m[2]];
  }

  // v0.2.9: 저장해 둔 책·장·절 값을 3칸 선택기에 채웁니다 (설교 고치기 시트에서 사용)
  function ref3Set(p, r) {
    var g = function (x) { return document.getElementById(p + '-' + x); };
    var bookSel = g('book'), chapSel = g('chapter'), verseIn = g('verse');
    var bookEndSel = g('book-end'), chapEndSel = g('chapter-end'), verseEndIn = g('verse-end');
    if (!bookSel || !chapSel || !bookEndSel || !chapEndSel) return;
    var nb = (r && r.book && BIBLE_CHAPTER_COUNTS[r.book]) ? r.book : BIBLE_BOOKS.old[0];
    var nc = parseInt(r && r.chapter, 10) || 1;
    if (nc < 1) nc = 1;
    if (nc > bibleChapterMax(nb)) nc = bibleChapterMax(nb);
    bookSel.value = nb;
    chapSel.innerHTML = chapterOptionsHtml(bibleChapterMax(nb), 1);
    chapSel.value = String(nc);
    if (verseIn) verseIn.value = (r && r.verse) ? String(r.verse) : '';
    var ne = (r && r.bookEnd && BIBLE_CHAPTER_COUNTS[r.bookEnd] && bibleBookIndex(r.bookEnd) >= bibleBookIndex(nb)) ? r.bookEnd : nb;
    var nce = parseInt(r && r.chapterEnd, 10) || nc;
    if (ne === nb && nce < nc) nce = nc;
    if (nce < 1) nce = 1;
    if (nce > bibleChapterMax(ne)) nce = bibleChapterMax(ne);
    ref3Touched[p] = true;
    bookEndSel.innerHTML = endBookOptionsHtml(nb);
    bookEndSel.value = ne;
    chapEndSel.innerHTML = chapterOptionsHtml(bibleChapterMax(ne), ne === nb ? nc : 1);
    chapEndSel.value = String(nce);
    if (verseEndIn) verseEndIn.value = (r && r.verseEnd) ? String(r.verseEnd) : '';
    ref3UpdatePreview(p);
  }

  /* ---------- v0.2.4 시트 필드 ---------- */

  // ⚙ 예배 구성하기 — 우리 교회에 있는 예배만 켜고 끄기 · 새벽기도 요일 · 직접 추가한 예배 고치기/삭제
  function worshipConfigFields() {
    var all = worshipItemsAll();
    var presets = all.filter(function (w) { return w.is_preset; });
    var customs = all.filter(function (w) { return w.is_custom; });
    var dawn = presets.filter(function (p) { return p.preset_key === 'dawn'; })[0];
    var dawnCur = dawn ? dawnChoiceFor(dawn.days) : 'monfri';
    var html = '<p class="form-help">우리 교회에 있는 예배만 체크해 두세요. 체크를 끄면 홈의 ‘이번 주 나의 예배 생활’에서 조용히 빠집니다.</p>' +
      '<div class="wcfg-list">' + presets.map(function (p) {
        return '<label class="wcfg-row"><input type="checkbox" name="en_' + p.preset_key + '" value="1"' + (p.is_enabled ? ' checked' : '') + '>' +
          '<span class="wcfg-ico" aria-hidden="true">' + p.icon + '</span>' +
          '<span class="wcfg-main"><strong>' + esc(p.name) + '</strong><span>' + esc(weekdayText(p.days)) + (p.time ? ' · ' + esc(p.time) : '') + '</span></span></label>';
      }).join('') + '</div>' +
      '<div class="form-row"><label class="form-label" for="f-wcfg-dawn">새벽기도 요일</label>' +
        '<select class="form-select" id="f-wcfg-dawn" name="dawn_days">' +
          DAWN_DAY_OPTIONS.map(function (o) {
            return '<option value="' + o.key + '"' + (o.key === dawnCur ? ' selected' : '') + '>' + esc(o.label) + '</option>';
          }).join('') +
        '</select>' +
        '<p class="form-help">새벽기도는 ‘월~금 · 월~토 · 매일’ 중에서 고를 수 있어요.</p></div>' +
      '<div class="form-row"><span class="form-label">✝️ 직접 추가한 예배</span>' +
        (customs.length ? '<div class="wcfg-customs">' + customs.map(function (c) {
          return '<div class="wcfg-custom">' +
            '<span class="wcfg-main"><strong>' + esc(c.name) + '</strong><span>' + esc(weekdayText(c.days)) + (c.time ? ' · ' + esc(c.time) : '') + '</span></span>' +
            '<button type="button" class="mini-btn" data-action="open-sheet" data-sheet="worship_item" data-id="' + esc(c.id) + '" data-from="config">고치기</button>' +
            '<button type="button" class="mini-btn is-danger" data-action="del" data-collection="worship_items" data-id="' + esc(c.id) + '">삭제</button>' +
          '</div>';
        }).join('') + '</div>' : '<p class="muted-small">아직 직접 추가한 예배가 없어요. 아래 버튼으로 더해 보세요.</p>') +
      '</div>' +
      '<button type="button" class="btn btn-secondary btn-block" data-action="open-sheet" data-sheet="worship_item" data-from="config">＋ 예배 직접 추가</button>';
    return html;
  }

  // ✝️ 예배 직접 추가 / 고치기
  function worshipItemFields(ctx) {
    var item = ctx.id ? findWorshipItem(ctx.id) : null;
    var days = item ? item.days : [0];
    return '<div class="form-row"><label class="form-label" for="f-wi-name">예배 이름 (필수)</label>' +
        '<input class="form-input" id="f-wi-name" type="text" name="name" maxlength="30" placeholder="예) 청년부 수요 예배 · 토요 기도회" value="' + esc(item ? item.name : '') + '"></div>' +
      '<div class="form-row"><span class="form-label">예배하는 요일 <span class="opt">(하나 이상)</span></span>' +
        '<div class="weekday-chips" role="group" aria-label="예배 요일">' +
        WEEKDAY_CHOICES.map(function (w) {
          var on = days.indexOf(w.v) >= 0;
          return '<label class="wd-chip"><input type="checkbox" name="days" value="' + w.v + '"' + (on ? ' checked' : '') + '><span>' + w.label + '</span></label>';
        }).join('') + '</div></div>' +
      '<div class="form-row"><label class="form-label" for="f-wi-time">시간 <span class="opt">(선택)</span></label>' +
        '<input class="form-input" id="f-wi-time" type="time" name="time" value="' + esc(item ? (item.time || '') : '') + '">' +
        '<p class="form-help">시간을 비워 두어도 괜찮아요.</p></div>';
  }

  // 📅 일정 추가 / 고치기
  function churchEventFields(ctx) {
    var ev = ctx.id ? findChurchEvent(ctx.id) : null;
    var defDate = ev ? ev.event_date : (ui.calSelectedDay || today());
    var scope = ev ? ev.scope : 'church';
    var hasMk = !!myMokjang();
    return '<div class="form-row"><label class="form-label" for="f-ce-date">날짜 (필수)</label>' +
        '<input class="form-input" id="f-ce-date" type="date" name="event_date" value="' + esc(defDate) + '"></div>' +
      '<div class="form-row"><label class="form-label" for="f-ce-time">시간 <span class="opt">(선택)</span></label>' +
        '<input class="form-input" id="f-ce-time" type="time" name="event_time" value="' + esc(ev ? (ev.event_time || '') : '') + '"></div>' +
      '<div class="form-row"><label class="form-label" for="f-ce-title">일정 제목 (필수)</label>' +
        '<input class="form-input" id="f-ce-title" type="text" name="title" maxlength="60" placeholder="예) 신년 특별 새벽기도회 · 금요 목장 모임" value="' + esc(ev ? ev.title : '') + '"></div>' +
      '<div class="form-row"><label class="form-label" for="f-ce-scope">누구와 함께 보나요?</label>' +
        '<select class="form-select" id="f-ce-scope" name="scope">' +
          '<option value="church"' + (scope === 'church' ? ' selected' : '') + '>⛪ 우리 교회 전체</option>' +
          '<option value="mokjang"' + (scope === 'mokjang' ? ' selected' : '') + (hasMk ? '' : ' disabled') + '>🏡 우리 ' + grpEsc() + (hasMk ? '' : ' (' + grpEsc() + ' 참여 후)') + '</option>' +
        '</select></div>' +
      '<div class="form-row"><label class="form-label" for="f-ce-memo">메모 · 장소 <span class="opt">(선택)</span></label>' +
        '<textarea class="form-textarea" id="f-ce-memo" name="memo" maxlength="200" placeholder="예) 본당 · 준비물: 성경책">' + esc(ev ? (ev.memo || '') : '') + '</textarea></div>' +
      '<p class="form-help">🛡️ 계좌번호·헌금 안내 문구는 일정에 적을 수 없어요. 날짜와 장소만 알려 주세요.</p>';
  }

  // 🗓️ v0.2.8: 내 일정표 추가 / 이름·색 바꾸기 (🔒 나만 보기)
  function personalCalendarFields(ctx) {
    var c = ctx.id ? findPersonalCal(ctx.id) : null;
    var curColor = c ? pcalColor(c.color).key : 'sky';
    var presets = PCAL_PRESETS.map(function (p) {
      return '<button type="button" class="pcal-preset-chip" data-action="pcal-preset" data-name="' + esc(p.name) + '" data-color="' + esc(p.color) + '">' + esc(p.name) + '</button>';
    }).join('');
    var colors = PCAL_COLORS.map(function (col) {
      return '<label class="pcal-swatch" aria-label="' + esc(col.label) + '"><input type="radio" name="color" value="' + esc(col.key) + '"' + (col.key === curColor ? ' checked' : '') + '><span style="background:' + col.hex + '"></span></label>';
    }).join('');
    return '<div class="form-row"><span class="form-label">빠른 선택 <span class="opt">(이름과 색이 함께 채워져요)</span></span>' +
        '<div class="pcal-preset-row" role="group" aria-label="일정표 빠른 선택">' + presets + '</div></div>' +
      '<div class="form-row"><label class="form-label" for="f-pc-name">일정표 이름 (필수)</label>' +
        '<input class="form-input" id="f-pc-name" type="text" name="name" maxlength="20" placeholder="예) 직장 · 학교 · 동아리" value="' + esc(c ? c.name : '') + '"></div>' +
      '<div class="form-row"><span class="form-label">색깔</span>' +
        '<div class="pcal-swatches" role="radiogroup" aria-label="일정표 색깔">' + colors + '</div></div>' +
      '<p class="form-help">🔒 내 일정표는 모두 <b>나만 보기</b>예요. 이 기기에만 저장되고 다른 사람은 볼 수 없어요.</p>';
  }

  // 🗓️ v0.2.8: 내 일정표의 일정 추가 / 고치기 (🔒 나만 보기)
  function personalEventFields(ctx) {
    var ev = ctx.id ? findPersonalEvent(ctx.id) : null;
    var cal = findPersonalCal(ev ? ev.calendar_id : (ctx.calId || ui.calKind));
    var defDate = ev ? ev.event_date : (ui.calSelectedDay || today());
    var col = cal ? pcalColor(cal.color) : pcalColor('sky');
    return (cal ? '<p class="pcal-ev-cal"><span class="cal-tab-dot" style="background:' + col.hex + '" aria-hidden="true"></span> <b>' + esc(cal.name) + '</b> · 🔒 나만 보기</p>' : '') +
      '<div class="form-row"><label class="form-label" for="f-pe-date">날짜 (필수)</label>' +
        '<input class="form-input" id="f-pe-date" type="date" name="event_date" value="' + esc(defDate) + '"></div>' +
      '<div class="form-row"><label class="form-label" for="f-pe-time">시간 <span class="opt">(선택)</span></label>' +
        '<input class="form-input" id="f-pe-time" type="time" name="event_time" value="' + esc(ev ? (ev.event_time || '') : '') + '"></div>' +
      '<div class="form-row"><label class="form-label" for="f-pe-title">일정 제목 (필수)</label>' +
        '<input class="form-input" id="f-pe-title" type="text" name="title" maxlength="60" placeholder="예) 월요 회의 · 과제 마감 · 가족 모임" value="' + esc(ev ? ev.title : '') + '"></div>' +
      '<div class="form-row"><label class="form-label" for="f-pe-memo">메모 · 장소 <span class="opt">(선택)</span></label>' +
        '<textarea class="form-textarea" id="f-pe-memo" name="memo" maxlength="200" placeholder="예) 3층 회의실 · 준비물 챙기기">' + esc(ev ? (ev.memo || '') : '') + '</textarea></div>' +
      '<p class="form-help">🔒 이 일정은 ‘' + esc(cal ? cal.name : '내 일정표') + '’에만 저장돼요. 다른 사람에게는 보이지 않아요.</p>';
  }

  // ✅ 할 일 추가 / 고치기 (🔒 나만 보기)
  function personalTodoFields(ctx) {
    var td = ctx.id ? findTodo(ctx.id) : null;
    var defDate = td ? td.todo_date : (ctx.date || today());
    var notifyOn = !!(td && td.notify);
    var before = td ? Number(td.notify_before) || 0 : 0;
    if (TODO_NOTIFY_MINS.indexOf(before) < 0) before = 0;
    var beforeLabel = TODO_NOTIFY_LABELS[TODO_NOTIFY_MINS.indexOf(before)];
    return '<div class="form-row"><label class="form-label" for="f-td-date">날짜</label>' +
        '<input class="form-input" id="f-td-date" type="date" name="todo_date" value="' + esc(defDate) + '"></div>' +
      '<div class="form-row"><label class="form-label" for="f-td-time">시간 <span class="opt">(선택)</span></label>' +
        '<input class="form-input" id="f-td-time" type="time" name="todo_time" value="' + esc(td ? (td.todo_time || '') : '') + '"></div>' +
      '<div class="form-row"><label class="form-label" for="f-td-title">할 일 (필수)</label>' +
        '<input class="form-input" id="f-td-title" type="text" name="title" maxlength="80" placeholder="예) 출근 · 은행 방문 · 거래처 미팅" value="' + esc(td ? td.title : '') + '"></div>' +
      '<div class="form-row"><label class="form-label" for="f-td-memo">짧은 메모 <span class="opt">(선택)</span></label>' +
        '<input class="form-input" id="f-td-memo" type="text" name="memo" maxlength="200" placeholder="예) 3시까지 · 준비물 챙기기" value="' + esc(td ? (td.memo || '') : '') + '"></div>' +
      '<div class="form-row todo-nrow">' +
        '<span class="form-label">🔔 알림</span>' +
        '<label class="todo-nswitch" for="f-td-notify">' +
          '<input type="checkbox" id="f-td-notify" name="notify" value="1"' + (notifyOn ? ' checked' : '') + '>' +
          '<span class="tns-track" aria-hidden="true"></span>' +
          '<span class="tns-text">🔔 알림 켜기 / 끄기</span>' +
        '</label>' +
        '<p class="todo-notify-empty' + (notifyOn ? '' : ' is-hidden') + '" id="td-notify-empty" role="status">알림을 받으려면 시간을 먼저 골라 주세요.</p>' +
        '<div class="todo-notify-when' + (notifyOn ? '' : ' is-hidden') + '" id="td-notify-when">' +
          '<span class="form-label">언제 알릴까요?</span>' +
          radioChips('notify_before', TODO_NOTIFY_LABELS, beforeLabel) +
        '</div>' +
        '<p class="form-help todo-notify-help">※ 이 앱이 열려 있을 때 정한 시간에 알림이 울려요. 휴대폰이 잠겨 있어도 꼭 받아야 할 일정은 [캘린더에 담기]를 눌러 주세요.</p>' +
      '</div>' +
      '<p class="form-help">🔒 이 할 일은 <b>나만 보기</b> — 나만 볼 수 있고 이 기기에만 저장돼요.</p>';
  }

  // 📝 새 메모 / 메모 고치기 (🔒 나만 보기)
  function personalNoteFields(ctx) {
    var pn = ctx.id ? findNote(ctx.id) : null;
    return '<div class="form-row"><label class="form-label" for="f-pn-title">제목 <span class="opt">(선택)</span></label>' +
        '<input class="form-input" id="f-pn-title" type="text" name="title" maxlength="60" placeholder="예) 주일 설교 메모 · 기도 제목" value="' + esc(pn ? (pn.title || '') : '') + '"></div>' +
      '<div class="form-row"><label class="form-label" for="f-pn-body">내용 (필수)</label>' +
        '<textarea class="form-textarea" id="f-pn-body" name="body" maxlength="2000" rows="6" placeholder="자유롭게 적어 보세요.">' + esc(pn ? (pn.body || '') : '') + '</textarea></div>' +
      '<p class="form-help">🔒 이 메모는 <b>나만 보기</b> — 나만 볼 수 있고 이 기기에만 저장돼요.</p>';
  }

  // 💬 v0.2.5: 글 쓰기 / 글 고치기 — 공개 범위 · 갈래(태그) · 제목(선택) · 나눌 글(필수)
  function communityPostFields(ctx) {
    var p = ctx.id ? findCommunityPost(ctx.id) : null;
    var mk = myMokjang();
    var g = grpEsc();
    var defVis = p ? p.visibility : 'public';
    if (defVis !== 'public' && defVis !== 'mokjang' && defVis !== 'private') defVis = 'public';
    if (defVis === 'mokjang' && !mk) defVis = 'public';
    var defCat = (p && COMMUNITY_CATS.indexOf(p.category) >= 0) ? p.category : COMMUNITY_CATS[0];
    return '' +
      '<div class="form-row"><label class="form-label" for="f-cp-vis">누가 볼 수 있나요?</label>' +
        '<select class="form-select" id="f-cp-vis" name="visibility">' +
          '<option value="public"' + (defVis === 'public' ? ' selected' : '') + '>🌏 전체 공개 (누구나 볼 수 있어요)</option>' +
          '<option value="mokjang"' + (defVis === 'mokjang' ? ' selected' : '') + (mk ? '' : ' disabled') + '>🏡 우리 ' + g + (mk ? ' (우리 ' + g + ' 식구만)' : ' (' + g + ' 참여 후)') + '</option>' +
          '<option value="private"' + (defVis === 'private' ? ' selected' : '') + '>🔒 나만 보기 (나만 볼 수 있어요)</option>' +
        '</select>' +
        '<p class="form-help">' + (mk
          ? '‘전체 공개’는 공동체 누구나, ‘우리 ' + g + '’은 같은 ' + g + ' 식구끼리만, ‘나만 보기’는 나만 볼 수 있어요.'
          : '지금은 ' + g + '에 참여하기 전이라 ‘우리 ' + g + '’은 고를 수 없어요. ' + g + '에 참여하면 함께 보는 글이 켜져요.') + '</p></div>' +
      '<div class="form-row"><span class="form-label">어떤 나눔인가요? <span class="opt">(선택)</span></span>' +
        radioChips('category', COMMUNITY_CATS, defCat) +
        '<div class="free-share-notice' + (defCat === FREE_SHARE_CAT ? '' : ' is-hidden') + '" id="free-share-notice" role="note">' + esc(FREE_SHARE_NOTICE) + '</div>' +
      '</div>' +
      '<div class="form-row"><label class="form-label" for="f-cp-title">제목 <span class="opt">(선택)</span></label>' +
        '<input class="form-input" id="f-cp-title" type="text" name="title" maxlength="60" placeholder="예) 오늘 말씀에서 받은 은혜" value="' + esc(p ? p.title : '') + '"></div>' +
      '<div class="form-row"><label class="form-label" for="f-cp-body">나눌 글 (필수)</label>' +
        '<textarea class="form-textarea" id="f-cp-body" name="body" maxlength="1000" placeholder="은혜 받은 말씀, 오늘의 일상과 안부를 편안히 나눠 주세요.">' + esc(p ? p.body : '') + '</textarea></div>' +
      '<p class="form-help">🛡️ 계좌번호·헌금(후원) 안내 문구는 글에 적을 수 없어요. 서로를 세워 주는 말만 나눠 주세요.</p>';
  }

  function sheetFields(type, ctx) {
    // ── Phase 2 시트 ──
    if (type === 'promise') return promiseFields(ctx || {});

    if (type === 'answered') {
      var prAns = findPrayer(ctx.id) || {};
      var prTitle = prAns.title || prAns.body || '';
      return '' +
        '<p class="form-help">기도 제목: <b>' + esc(prTitle.slice(0, 60)) + '</b></p>' +
        '<div class="form-row"><label class="form-label" for="f-ans-date">응답 날짜</label>' +
          '<input class="form-input" id="f-ans-date" type="date" name="answered_at" value="' + esc(prAns.answered_at || today()) + '" max="' + today() + '">' +
          '<p class="form-help">기도가 응답된 날짜를 골라 주세요. 기본은 오늘이에요.</p></div>' +
        '<div class="form-row"><label class="form-label" for="f-ans-note">짧은 감사 한마디 <span class="opt">(선택 · 160자)</span></label>' +
          '<textarea class="form-textarea" id="f-ans-note" name="answered_note" maxlength="160" placeholder="예) 기다리던 좋은 소식을 주셔서 감사합니다.">' + esc(prAns.answered_note || '') + '</textarea></div>' +
        '<p class="form-help">🔒 응답 날짜와 감사 한마디도 <b>원래 기도 제목의 공개 범위 그대로</b> 보여요. ‘나만 보기’ 기도는 응답도 나만 봐요. 응답까지 며칠이 걸렸는지(N일 기다림)도 함께 보여 드려요.</p>';
    }

    if (type === 'together') {
      return '' +
        '<div class="form-row"><label class="form-label" for="f-tg-time">우리 모임 약속 시간</label>' +
          '<input class="form-input" id="f-tg-time" type="text" name="together_time" maxlength="40" value="' + esc(Prefs.data.together_time || '밤 9시 5분 기도') + '" placeholder="예) 밤 9시 5분 기도"></div>' +
        '<p class="form-help">예) ‘밤 9시 5분 기도’, ‘수요일 저녁 8시’. 우리 모임이 함께 기도하기로 정한 시간을 적어 두세요. 이 기기에만 저장돼요.</p>';
    }

    // ── v0.2.4 시트 ──
    if (type === 'worship_config') return worshipConfigFields();
    if (type === 'worship_item') return worshipItemFields(ctx || {});
    if (type === 'church_event') return churchEventFields(ctx || {});
    if (type === 'personal_todo') return personalTodoFields(ctx || {});
    if (type === 'personal_note') return personalNoteFields(ctx || {});
    // ── v0.2.8 ──
    if (type === 'personal_calendar') return personalCalendarFields(ctx || {});
    if (type === 'personal_event') return personalEventFields(ctx || {});
    // ── v0.2.9 ──
    if (type === 'pastor_sermon') return pastorSermonFields(ctx || {});
    if (type === 'pastor_visit') return pastorVisitFields(ctx || {});
    if (type === 'pastor_illustration') return pastorIllustrationFields(ctx || {});
    // ── v0.3.0 ──
    if (type === 'choir_song') return choirSongFields(ctx || {});
    if (type === 'school_dept') return schoolDeptFields(ctx || {});
    if (type === 'school_class') return schoolClassFields(ctx || {});
    if (type === 'school_student') return schoolStudentFields(ctx || {});
    if (type === 'school_notice') return schoolNoticeFields(ctx || {});
    if (type === 'school_prep') return schoolPrepFields(ctx || {});
    if (type === 'service_dept') return serviceDeptFields(ctx || {});
    if (type === 'service_rotation') return serviceRotationFields(ctx || {});
    if (type === 'service_check') return serviceCheckFields(ctx || {});
    if (type === 'worship_order') return worshipOrderFields(ctx || {});
    if (type === 'fellowship_group') return fellowshipGroupFields(ctx || {});
    // ── v0.2.5 시트 ──
    if (type === 'community_post') return communityPostFields(ctx || {});

    if (type === 'bible') {
      ref3Touched['f'] = false;
      return '' +
        '<div class="form-row"><label class="form-label" for="f-log-date">날짜</label>' +
          '<input class="form-input" id="f-log-date" type="date" name="log_date" value="' + today() + '" max="' + today() + '"></div>' +
        '<div class="form-row"><span class="form-label" id="f-ref-label">말씀 구절 <span class="opt">(책 · 장 · 절)</span></span>' +
          ref3Html('f') +
          '<p class="range-preview" id="bible-range-preview" aria-live="polite">📖 ' + esc(bibleRangeText(BIBLE_BOOKS.old[0], 1, 1, BIBLE_BOOKS.old[0])) + '</p>' +
          '<p class="form-help">한 장만 읽으셨으면 <b>끝</b>은 그대로 두세요. 베드로후서 다음에 요한일서처럼 <b>책이 바뀌어 이어 읽으셨다면 끝 책</b>을 바꿔 주세요. <b>절</b>은 비워 두어도 되고, 적으면 <b>개역개정 ↗</b> 링크가 그 절에서 열려요.</p>' +
        '</div>' +
        '<label class="form-check"><input type="checkbox" name="completed" value="1" checked><span>오늘 분량 끝까지 읽었어요</span></label>' +
        '<div class="form-row"><label class="form-label" for="f-reflection">마음에 남은 한 줄 <span class="opt">(선택)</span></label>' +
          '<textarea class="form-textarea" id="f-reflection" name="reflection" maxlength="500" placeholder="오늘 읽은 말씀에서 마음에 남은 것을 자유롭게 적어 보세요."></textarea></div>' +
        '<p class="form-help">성경 본문은 앱에 저장되지 않아요. 읽으신 책·장·절과 나만의 메모만 기록합니다.</p>';
    }

    if (type === 'transcription') {
      ref3Touched['f-tr'] = false;
      var mk = myMokjang();
      var shareChecked = (ctx.share === '1' || ctx.share === true) && !!mk;
      return '' +
        '<div class="form-row"><label class="form-label" for="f-tr-date">날짜</label>' +
          '<input class="form-input" id="f-tr-date" type="date" name="log_date" value="' + today() + '" max="' + today() + '"></div>' +
        '<div class="form-row"><span class="form-label" id="f-tr-ref-label">말씀 구절 <span class="opt">(책 · 장 · 절)</span></span>' +
          ref3Html('f-tr') +
          '<p class="range-preview" id="tr-ref-preview" aria-live="polite">✍️ ' + esc(verseSpanText(normalizeVerseSpan({}))) + '</p>' +
          '<p class="form-help">한 절만 필사하면 <b>끝</b>은 그대로 두세요. <b>절</b>을 비우면 그 장 전체로 적혀요. 예) 시편 119장 1–16절 → <b>시편 119:1–16</b> · 책을 넘어 이어 쓰면 <b>베드로후서 3:18 ~ 요한일서 1:4</b></p>' +
        '</div>' +
        '<div class="form-row"><label class="form-label" for="f-tr-memo">필사 메모 · 소감 <span class="opt">(선택)</span></label>' +
          '<textarea class="form-textarea" id="f-tr-memo" name="memo" maxlength="1000" placeholder="오늘 필사한 말씀과 마음에 남은 생각을 적어 보세요."></textarea></div>' +
        '<div class="form-row"><span class="form-label">사진 첨부 <span class="opt">(선택)</span></span>' +
          '<label class="file-btn">📷 필사 사진 고르기<input type="file" id="f-tr-photo" accept="image/*" name="photo"></label>' +
          '<div class="photo-preview" id="photo-preview"><img alt="첨부한 사진 미리보기"></div>' +
          '<p class="form-help">사진은 이 기기에서만 미리보기로 보여요. 실제 사진 보관·공유는 Phase 2(Supabase 연결)에서 켜집니다 — 지금은 파일 이름만 기록돼요.</p></div>' +
        (mk
          ? '<label class="form-check"><input type="checkbox" name="share" value="1"' + (shareChecked ? ' checked' : '') + '><span>우리 ' + grpEsc() + ' 나눔 피드에 함께 나누기</span></label>'
          : '<label class="form-check is-off"><input type="checkbox" name="share" value="1" disabled><span>우리 ' + grpEsc() + ' 나눔 피드에 함께 나누기 — ' + grpEsc() + '에 참여하면 켜져요</span></label>');
    }

    if (type === 'listen') {
      ref3Touched['f-ls'] = false;
      return '' +
        '<div class="form-row"><label class="form-label" for="f-ls-date">날짜</label>' +
          '<input class="form-input" id="f-ls-date" type="date" name="log_date" value="' + today() + '" max="' + today() + '"></div>' +
        '<div class="form-row"><span class="form-label" id="f-ls-ref-label">들은 말씀 구절 <span class="opt">(책 · 장 · 절)</span></span>' +
          ref3Html('f-ls') +
          '<p class="range-preview" id="listen-range-preview" aria-live="polite">🎧 ' + esc(bibleRangeText(BIBLE_BOOKS.old[0], 1, 1, BIBLE_BOOKS.old[0])) + '</p>' +
          '<p class="form-help">한 장만 들으셨으면 <b>끝</b>은 그대로 두세요. 베드로후서 다음에 요한일서처럼 <b>책이 바뀌어 이어 들으셨다면 끝 책</b>을 바꿔 주세요. 듣는 장수로 셉니다. <b>절</b>은 비워 두어도 돼요.</p>' +
        '</div>' +
        '<div class="form-row"><label class="form-label" for="f-ls-memo">짧은 메모 <span class="opt">(선택)</span></label>' +
          '<textarea class="form-textarea" id="f-ls-memo" name="memo" maxlength="300" placeholder="들으시며 마음에 남은 것을 짧게 적어 보세요."></textarea></div>' +
        '<p class="form-help">🎧 앱은 음원·성경 본문을 저장하지 않아요. 들으신 책·장·절과 나만의 메모만 기록합니다.</p>';
    }

    if (type === 'prayer') {
      var mk2 = myMokjang();
      var def = ctx.scope || ui.prayerScope || 'private';
      if (def !== 'private' && def !== 'mokjang' && def !== 'public') def = 'private';
      if (def === 'mokjang' && !mk2) def = 'private';
      return '' +
        '<div class="form-row"><label class="form-label" for="f-pr-vis">누가 볼 수 있나요?</label>' +
          '<select class="form-select" id="f-pr-vis" name="visibility">' +
            '<option value="private"' + (def === 'private' ? ' selected' : '') + '>🔒 나만 보기 (비공개)</option>' +
            '<option value="mokjang"' + (def === 'mokjang' ? ' selected' : '') + (mk2 ? '' : ' disabled') + '>🏡 우리 ' + grpEsc() + (mk2 ? '' : ' (' + grpEsc() + ' 참여 후)') + '</option>' +
            '<option value="public"' + (def === 'public' ? ' selected' : '') + '>🌏 함께 기도 (공개)</option>' +
          '</select></div>' +
        '<div class="form-row"><label class="form-label" for="f-pr-title">제목 <span class="opt">(선택)</span></label>' +
          '<input class="form-input" id="f-pr-title" type="text" name="title" maxlength="60" placeholder="예) 이번 주 가족 건강"></div>' +
        '<div class="form-row"><label class="form-label" for="f-pr-verse">붙든 말씀 구절 <span class="opt">(선택)</span></label>' +
          '<input class="form-input" id="f-pr-verse" type="text" name="verse_ref" maxlength="40" placeholder="예) 시편 23:1 · 빌립보서 4:6" autocomplete="off">' +
          '<p class="form-help">📖 ‘개역개정 ↗’ 버튼이 대한성서공회 공식 페이지로 연결해 드려요. 앱은 성경 본문을 저장하지 않아요.</p></div>' +
        '<div class="form-row"><label class="form-label" for="f-pr-body">기도 제목 (필수)</label>' +
          '<textarea class="form-textarea" id="f-pr-body" name="body" maxlength="600" placeholder="기도 제목을 적어 주세요."></textarea></div>' +
        '<p class="form-help">‘나만 보기’는 이 기기에만 저장돼요. ‘우리 ' + grpEsc() + '’은 같은 ' + grpEsc() + ' 식구끼리만, ‘함께 기도’는 ' + esc(communityName() || '공동체') + ' 식구 누구나 볼 수 있어요.</p>';
    }

    if (type === 'join') {
      return '' +
        '<div class="form-row"><label class="form-label" for="f-join-code">초대코드</label>' +
          '<input class="form-input" id="f-join-code" type="text" name="invite_code" maxlength="24" placeholder="예) ' + esc(APP_CONFIG.demoInviteCode) + '" autocomplete="off" autocapitalize="characters" spellcheck="false" style="text-transform:uppercase;letter-spacing:.06em;font-weight:800"></div>' +
        '<p class="form-help">' + grpEsc() + ' ' + esc(grpLeaderWord()) + '에게 받은 초대코드를 입력하세요. 데모 모드에서는 <b>' + esc(APP_CONFIG.demoInviteCode) + '</b> 로 예시 공동체의 ‘' + esc(demoMokjangName()) + '’에 참여할 수 있어요. 다른 ' + grpEsc() + '의 초대코드는 Supabase 연결 후 사용할 수 있습니다.</p>';
    }

    if (type === 'create_mokjang') {
      var gName = grpEsc();
      return '' +
        '<div class="form-row"><label class="form-label" for="f-mj-name">' + gName + ' 이름 (필수)</label>' +
          '<input class="form-input" id="f-mj-name" type="text" name="name" maxlength="30" placeholder="예) 1번방, 청년부, 수요반"></div>' +
        '<div class="form-row"><label class="form-label" for="f-mj-desc">한 줄 소개 <span class="opt">(선택)</span></label>' +
          '<textarea class="form-textarea" id="f-mj-desc" name="description" maxlength="200" placeholder="어떤 ' + gName + '인지 한 줄로 소개해 주세요."></textarea></div>' +
        '<p class="form-help">만들면 나만의 <b>초대코드</b>가 생겨요. ' + gName + ' 식구들에게 그 코드를 알려 주면 함께 들어올 수 있어요.</p>';
    }

    if (type === 'study_link') {
      var mk3 = myMokjang();
      var sc = (ctx.scope === 'mokjang' && mk3) ? 'mokjang' : 'church';
      return '' +
        '<p class="form-help">등록 위치: <b>' + (sc === 'mokjang' ? '🏡 ' + esc(mk3.name) : '⛪ ' + esc(communityName() || '공동체 전체')) + '</b></p>' +
        '<div class="form-row"><label class="form-label" for="f-sl-title">제목 (필수)</label>' +
          '<input class="form-input" id="f-sl-title" type="text" name="title" maxlength="60" placeholder="예) 주일 예배 유튜브 생중계"></div>' +
        '<div class="form-row"><label class="form-label" for="f-sl-url">링크 주소 (필수)</label>' +
          '<input class="form-input" id="f-sl-url" type="url" name="url" inputmode="url" placeholder="https://www.youtube.com/watch?v=..." autocomplete="off"></div>' +
        '<div class="form-row"><label class="form-label" for="f-sl-note">일정 · 안내 <span class="opt">(선택)</span></label>' +
          '<input class="form-input" id="f-sl-note" type="text" name="schedule_note" maxlength="80" placeholder="예) 주일 오전 10시 · 유튜브 채널"></div>';
    }

    if (type === 'mission') {
      return '' +
        '<div class="form-grid-2">' +
          '<div class="form-row is-half"><label class="form-label" for="f-mu-field">선교지 <span class="opt">(선택)</span></label>' +
            '<input class="form-input" id="f-mu-field" type="text" name="field_name" maxlength="40" placeholder="예) 태국 치앙마이"></div>' +
          '<div class="form-row is-half"><label class="form-label" for="f-mu-who">선교사 · 팀 <span class="opt">(선택)</span></label>' +
            '<input class="form-input" id="f-mu-who" type="text" name="missionary_name" maxlength="40" placeholder="예) ○○선교팀"></div>' +
        '</div>' +
        '<div class="form-row"><label class="form-label" for="f-mu-title">제목 (필수)</label>' +
          '<input class="form-input" id="f-mu-title" type="text" name="title" maxlength="80" placeholder="예) 새 학기를 앞둔 아이들을 위해"></div>' +
        '<div class="form-row"><label class="form-label" for="f-mu-body">소식 · 기도 제목 (필수)</label>' +
          '<textarea class="form-textarea" id="f-mu-body" name="body" maxlength="1000" placeholder="선교지의 소식과 기도 제목을 적어 주세요."></textarea></div>' +
        '<div class="form-row"><label class="form-label" for="f-mu-date">소식 날짜</label>' +
          '<input class="form-input" id="f-mu-date" type="date" name="update_date" value="' + today() + '"></div>' +
        '<div class="form-row"><label class="form-label" for="f-mu-url">공식 안내 페이지 <span class="opt">(선택)</span></label>' +
          '<input class="form-input" id="f-mu-url" type="url" name="official_url" inputmode="url" placeholder="https://... (비워 두어도 돼요)" autocomplete="off"></div>' +
        '<p class="form-help">🛡️ <b>후원 계좌번호·입금 안내는 올릴 수 없어요.</b> 후원은 교회·선교단체의 공식 안내 페이지 링크로만 연결합니다. 공식 안내 페이지 링크는 <b>선택</b>이라 없으면 비워 두고 올려도 돼요.</p>';
    }

    if (type === 'worship') {
      return '' +
        '<div class="form-row"><label class="form-label" for="f-wl-title">제목 (필수)</label>' +
          '<input class="form-input" id="f-wl-title" type="text" name="title" maxlength="80" placeholder="예) 주 은혜임을 (마커스워십)"></div>' +
        '<div class="form-grid-2">' +
          '<div class="form-row is-half"><label class="form-label" for="f-wl-cat">종류</label>' +
            '<select class="form-select" id="f-wl-cat" name="category">' +
              '<option value="찬양">🎵 찬양</option><option value="힐링보이스">🎧 힐링보이스</option><option value="설교">📖 설교 · 말씀</option>' +
            '</select></div>' +
          '<div class="form-row is-half"><label class="form-label" for="f-wl-ch">채널 <span class="opt">(선택)</span></label>' +
            '<input class="form-input" id="f-wl-ch" type="text" name="channel_name" maxlength="40" placeholder="예) MARKERS WORSHIP"></div>' +
        '</div>' +
        '<div class="form-row"><label class="form-label" for="f-wl-url">유튜브 주소 (필수)</label>' +
          '<input class="form-input" id="f-wl-url" type="url" name="url" inputmode="url" placeholder="https://www.youtube.com/watch?v=..." autocomplete="off"></div>' +
        '<div class="form-row"><label class="form-label" for="f-wl-note">한 줄 소개 <span class="opt">(선택)</span></label>' +
          '<input class="form-input" id="f-wl-note" type="text" name="note" maxlength="80" placeholder="예) 새벽에 듣기 좋은 찬양"></div>' +
        '<p class="form-help">유튜브 <b>공식 영상</b> 링크만 등록해요. 음원 파일(MP3)이나 직접 받은 영상은 올리지 않습니다.</p>';
    }

    if (type === 'community') {
      if (ctx.mode === 'join') {
        return '' +
          '<div class="form-row"><label class="form-label" for="f-cm-code">공동체 초대코드</label>' +
            '<input class="form-input" id="f-cm-code" type="text" name="community_code" maxlength="24" placeholder="예) CM-AB12" autocomplete="off" autocapitalize="characters" spellcheck="false" style="text-transform:uppercase;letter-spacing:.06em;font-weight:800"></div>' +
          '<p class="form-help">교회·공동체 관리자(목회자·간사)에게 받은 초대코드를 입력하세요. 데모 모드에서는 <b>' + esc(APP_CONFIG.demoInviteCode) + '</b> 로 ‘예시 공동체 (데모)’에 참여할 수 있어요.</p>';
      }
      var curCm = community();
      var welcome = !!ctx.welcome;
      return '' +
        (welcome ? '<p class="form-help">반가워요! 우리 교회·공동체 이름과 작은 모임을 부르는 이름을 알려 주세요. 입력한 이름이 앱 곳곳에 그대로 보여요. 나중에 ⚙ 설정에서 언제든 바꿀 수 있어요.</p>' : '') +
        '<div class="form-row"><label class="form-label" for="f-cm-name">우리 교회 · 공동체 이름 (필수)</label>' +
          '<input class="form-input" id="f-cm-name" type="text" name="community_name" maxlength="30" placeholder="예: 주원교회, 은혜선교회, 청년부 모임" value="' + esc(curCm ? curCm.name : '') + '"></div>' +
        '<div class="form-row"><span class="form-label">작은 모임 부르는 이름</span>' + radioChips('group_label', GROUP_LABELS, grp()) +
          '<p class="form-help">‘구역’을 고르면 앱 곳곳이 ‘우리 구역’, ‘구역원’, ‘구역장’처럼 바뀌어요.</p></div>' +
        (welcome ? '<div class="form-row"><label class="form-label" for="f-cm-me">내 이름 <span class="opt">(선택)</span></label>' +
          '<input class="form-input" id="f-cm-me" type="text" name="my_name" maxlength="20" placeholder="예) 김은혜"></div>' : '') +
        '<div class="form-row"><label class="form-label" for="f-cm-yt">우리 교회 유튜브 주소 <span class="opt">(선택)</span></label>' +
          '<input class="form-input" id="f-cm-yt" type="url" name="church_youtube_url" inputmode="url" maxlength="300" placeholder="https://www.youtube.com/@우리교회" value="' + esc(curCm ? (curCm.church_youtube_url || '') : '') + '">' +
          '<span class="form-help">홈(오늘) 탭의 ‘📺 이번 주 설교 말씀’ 카드가 이 주소로 연결돼요.</span></div>' +
        '<div class="form-row"><label class="form-label" for="f-cm-web">우리 교회 홈페이지 주소 <span class="opt">(선택)</span></label>' +
          '<input class="form-input" id="f-cm-web" type="url" name="church_website_url" inputmode="url" maxlength="300" placeholder="https://www.우리교회.kr" value="' + esc(curCm ? (curCm.church_website_url || '') : '') + '">' +
          '<span class="form-help">https:// 또는 http:// 로 시작하는 주소만 저장돼요.</span></div>' +
        '<p class="form-help">🛡️ 후원 계좌번호가 아니라 교회 공식 유튜브·홈페이지 주소만 넣어 주세요.</p>' +
        (welcome ? loginPillHtml('welcome') : '');
    }

    if (type === 'settings') {
      var goal = Prefs.data.prayer_goal_min || 10;
      var goalOpts = [5, 10, 15, 20, 30].map(function (m) {
        return '<option value="' + m + '"' + (goal === m ? ' selected' : '') + '>' + m + '분</option>';
      }).join('');
      var cm0 = community();
      var g0 = grpEsc();
      return '' +
        accountBoxHtml() +
        '<div class="form-row"><label class="form-label" for="f-se-name">내 이름</label>' +
          '<input class="form-input" id="f-se-name" type="text" name="display_name" maxlength="20" placeholder="예) 김은혜" value="' + esc(S.profile.display_name || '') + '">' +
          '<p class="form-help">' + g0 + '·기도 나눔에 이 이름이 보여요.</p></div>' +
        '<div class="form-row"><label class="form-label" for="f-se-cname">우리 교회 · 공동체 이름</label>' +
          '<input class="form-input" id="f-se-cname" type="text" name="community_name" maxlength="30" placeholder="예: 주원교회, 은혜선교회, 청년부 모임" value="' + esc(cm0 ? cm0.name : '') + '">' +
          '<p class="form-help">비워 두면 ‘' + esc(APP_CONFIG.brandSubtitle) + '’ 기본 문구가 보여요.</p></div>' +
        '<div class="form-row"><span class="form-label">작은 모임 부르는 이름</span>' + radioChips('group_label', GROUP_LABELS, grp()) +
          '<p class="form-help">‘구역’을 고르면 앱 곳곳이 ‘우리 구역’, ‘구역원’, ‘구역장’처럼 바뀌어요.</p></div>' +
        '<div class="form-row"><label class="form-label" for="f-se-yt">우리 교회 유튜브 주소 <span class="opt">(선택)</span></label>' +
          '<input class="form-input" id="f-se-yt" type="url" name="church_youtube_url" inputmode="url" maxlength="300" placeholder="https://www.youtube.com/@우리교회" value="' + esc(cm0 ? (cm0.church_youtube_url || '') : '') + '">' +
          '<p class="form-help">홈(오늘) 탭의 ‘📺 이번 주 설교 말씀’ 카드가 이 주소로 연결돼요.</p></div>' +
        '<div class="form-row"><label class="form-label" for="f-se-web">우리 교회 홈페이지 주소 <span class="opt">(선택)</span></label>' +
          '<input class="form-input" id="f-se-web" type="url" name="church_website_url" inputmode="url" maxlength="300" placeholder="https://www.우리교회.kr" value="' + esc(cm0 ? (cm0.church_website_url || '') : '') + '">' +
          '<p class="form-help">https:// 또는 http:// 로 시작하는 주소만 저장돼요.</p></div>' +
        (cm0 ? '<div class="invite-row"><div><span>공동체 초대코드</span><strong class="invite-code">' + esc(cm0.invite_code) + '</strong></div>' +
          '<button type="button" class="btn btn-secondary btn-small" data-action="copy-invite" data-code="' + esc(cm0.invite_code) + '">복사</button></div>' : '') +
        '<button type="button" class="btn btn-ghost btn-small btn-block" data-action="open-sheet" data-sheet="community" data-mode="join">⛪ 공동체 초대코드로 참여</button>' +
        '<div class="form-row"><label class="form-label" for="f-se-goal">하루 기도 목표</label>' +
          '<select class="form-select" id="f-se-goal" name="prayer_goal_min">' + goalOpts + '</select></div>' +
        '<label class="form-check"><input type="checkbox" name="large_text" id="f-se-large" value="1"' + (Prefs.data.large_text ? ' checked' : '') + '><span>🔠 어르신 큰 글씨 모드 — 글씨와 버튼을 크게 보여 드려요 (홈 화면에서도 켜고 끌 수 있어요)</span></label>' +
        '<div class="form-row pastor-mode-row" id="settings-pastor-row">' +
          '<span class="form-label">📚 목사님 전용 도구함 · 목회자 모드</span>' +
          '<label class="form-check pastor-mode-check"><input type="checkbox" name="pastor_mode" id="f-se-pastor" value="1"' + (Prefs.data.pastor_mode ? ' checked' : '') + '><span>목회자 모드 켜기 — 📖 설교 준비·보관함 · 📊 본문별 설교 통계 · 🏠 심방 일지 · 💡 예화·묵상 창고</span></label>' +
          '<p class="form-help" id="pastor-mode-help">목사님·전도사님 전용 도구함(설교 준비·본문 통계·심방 일지·예화 창고)을 보여 줘요. 모든 기록은 🔒 나만 보기(이 기기 전용)로 안전하게 저장돼요.</p>' +
          '<p class="form-help">끔 상태(기본)에서는 일반 성도님 화면 그대로예요 — 홈과 PC 사이드바에 도구함이 보이지 않아요.</p>' +
        '</div>' +
        '<div class="form-row role-mode-row" id="settings-choir-row">' +
          '<span class="form-label">🎶 성가대 · 찬양단 도구함 · 성가대·찬양단 모드</span>' +
          '<label class="form-check pastor-mode-check"><input type="checkbox" name="choir_mode" id="f-se-choir" value="1"' + (Prefs.data.choir_mode ? ' checked' : '') + '><span>성가대·찬양단 모드 켜기 — 🎵 이번 주 찬양 &amp; 파트 연습 · 📅 연간·절기별 선곡 기록</span></label>' +
          '<p class="form-help" id="choir-mode-help">성가대·찬양단 지휘자와 단원을 위한 도구함이에요. 파트별 연습 링크는 유튜브 공식 영상 주소만 받아요. 기본은 꺼짐이에요.</p>' +
        '</div>' +
        '<div class="form-row role-mode-row" id="settings-school-row">' +
          '<span class="form-label">🏫 교회학교 교사 도구함 · 교회학교 교사 모드</span>' +
          '<label class="form-check pastor-mode-check"><input type="checkbox" name="school_mode" id="f-se-school" value="1"' + (Prefs.data.school_mode ? ' checked' : '') + '><span>교회학교 교사 모드 켜기 — 🗒️ 반·학생 출석부 · 📢 부서 소식·준비물·기도</span></label>' +
          '<p class="form-help" id="school-mode-help">부서·반·학생 출석과 준비물 체크를 한곳에 모아요. 🔒 학생·반 기록은 이 기기 안에만 저장되고 외부 서버로 전송되지 않아요. 기본은 꺼짐이에요.</p>' +
        '</div>' +
        '<div class="form-row role-mode-row" id="settings-service-row">' +
          '<span class="form-label">🤝 봉사부 도구함 · 봉사부 모드</span>' +
          '<label class="form-check pastor-mode-check"><input type="checkbox" name="service_mode" id="f-se-service" value="1"' + (Prefs.data.service_mode ? ' checked' : '') + '><span>봉사부 모드 켜기 — 📆 주간 당번표 · ✅ 준비물·인계 체크</span></label>' +
          '<p class="form-help" id="service-mode-help">식사·주방·청소·주차·안내 같은 봉사 부서와 목장·남선교회·여선교회 로테이션 당번표를 관리해요. 기본은 꺼짐이에요.</p>' +
        '</div>' +
        '<div class="form-row sns-settings-row" id="settings-sns-row">' +
          '<span class="form-label">🔗 우리 교회 SNS 바로가기 <span class="opt">(선택 · 비워 두면 숨김)</span></span>' +
          SNS_ITEMS.map(function (it) {
            var snsCur = churchSns();
            return '<input class="form-input sns-url-input" id="f-se-sns-' + it.key + '" type="url" inputmode="url" name="sns_' + it.key + '" maxlength="300" placeholder="' + esc(it.ph) + '" aria-label="우리 교회 ' + esc(it.label) + ' 주소" value="' + esc(snsCur[it.key] || '') + '">';
          }).join('') +
          '<p class="form-help">주소를 넣은 SNS만 홈 맨 아래 아이콘 바로가기 바와 PC 사이드바 아래에 보여요. 비워 두면 아무것도 보이지 않아요. (유튜브 · 카카오톡 채널/오픈채팅 · 네이버 밴드 · 페이스북)</p>' +
        '</div>' +
        '<div class="share-block" id="settings-share"><h3 class="share-head">📤 ' + esc(APP_CONFIG.appName) + ' 초대하기</h3>' +
          '<p class="form-help">카톡·문자·밴드·페북으로 이 앱을 바로 나눠 드려요. 링크만 누르면 설치 없이 열립니다.</p>' +
          shareCardHtml({ key: 'app-settings', text: '매일 말씀·기도·나눔을 함께하는 무료 신앙 웹앱 ‘' + APP_CONFIG.appName + '’을 함께해요. 링크만 누르면 바로 열려요.' }) +
        '</div>' +
        '<div class="scope-help"><span>앱 이름 <b>' + esc(APP_CONFIG.appName) + '</b> · ' + esc(APP_CONFIG.appTagline) + ' · 버전 ' + esc(APP_CONFIG.version) + ' (' + esc(APP_CONFIG.phaseLabel) + ')<br>저장 방식: <b>' + esc(Storage.driverLabel || Storage.name) + '</b></span></div>' +
        '<button type="button" class="btn btn-danger btn-block" data-action="reset-demo">🔄 데모 데이터 처음으로 되돌리기</button>' +
        '<p class="form-help">‘되돌리기’는 이 기기에 저장된 앱 데이터를 모두 지우고 예시 상태로 다시 시작합니다.</p>';
    }

    return '';
  }

  function showSheetError(msg) {
    var el = document.getElementById('sheet-error');
    if (!el) { toast(msg); return; }
    el.textContent = msg;
    el.classList.add('is-shown');
    try { el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* ignore */ }
  }

  function clearSheetError() {
    var el = document.getElementById('sheet-error');
    if (el) { el.classList.remove('is-shown'); el.textContent = ''; }
  }

  /* ---------- 저장소 호출 도우미 (화면 캐시 S 도 함께 갱신) ---------- */

  async function dbAdd(collection, row) {
    var saved = await Storage.add(collection, row);
    if (!S[collection]) S[collection] = [];
    S[collection].push(saved);
    return saved;
  }

  async function dbUpdate(collection, id, patch) {
    var saved = await Storage.update(collection, id, patch);
    var arr = S[collection] || [];
    for (var i = 0; i < arr.length; i++) {
      if (arr[i].id === id) arr[i] = Object.assign({}, arr[i], saved || patch);
    }
    return saved;
  }

  async function dbRemove(collection, id) {
    await Storage.remove(collection, id);
    S[collection] = (S[collection] || []).filter(function (r) { return r.id !== id; });
  }

  async function dbSaveProfile(patch) {
    var saved = await Storage.saveProfile(patch);
    S.profile = Object.assign({}, S.profile, saved || patch, { id: S.profile.id });
    return S.profile;
  }

  /* ---------- 시트 제출 처리 ---------- */

  async function submitSheet(type, form) {
    var fd = new FormData(form);
    function val(name) { return String(fd.get(name) == null ? '' : fd.get(name)).trim(); }
    var i;

    if (type === 'bible') {
      var br = ref3Read('f');
      var book = br.book, bookEnd = br.bookEnd;
      if (!book || ALL_BOOKS.indexOf(book) < 0) throw new Error('시작 책을 골라 주세요.');
      if (ALL_BOOKS.indexOf(bookEnd) < 0) bookEnd = book;
      var chapter = br.chapter, chapterEnd = br.chapterEnd;
      var totalChapters = bibleRangeChapters(book, chapter, bookEnd, chapterEnd);
      var testament = BIBLE_BOOKS.new.indexOf(book) >= 0 ? 'new' : 'old';
      // v0.2.3: 절까지 적었으면 그 절 범위를 글로 담아요 (예: 시편 119:1–16 · 베드로후서 3:18 ~ 요한일서 1:4).
      //        절을 비우면 예전처럼 빈 글 → 카드에는 ‘베드로후서 1장 ~ 요한일서 2장 (5장)’처럼 장으로 보입니다.
      var verseSpan = br.verse ? verseSpanText(br) : '';
      var blRow = {
        id: uid('bl'), user_id: myId(), log_date: val('log_date') || today(), testament: testament,
        book: book, chapter: chapter, book_end: bookEnd, chapter_end: chapterEnd,
        verse_range: verseSpan, completed: fd.get('completed') === '1',
        reflection: val('reflection'), is_sample: false, created_at: new Date().toISOString()
      };
      if (Storage.name === 'local') {
        // 절 입력을 기기에만 따로도 저장해 둡니다 (Supabase 표에는 verse_range 글로 들어갑니다)
        blRow.verse = br.verse || 0;
        blRow.verse_end = br.verseEnd || 0;
      }
      await dbAdd('bible_logs', blRow);
      closeSheet(); render();
      toast('📖 ' + (verseSpan ? (verseSpan + (totalChapters > 1 ? ' (' + totalChapters + '장)' : '')) : bibleRangeText(book, chapter, chapterEnd, bookEnd)) + ' 기록을 저장했어요.');
      return;
    }

    if (type === 'listen') {
      var lr = ref3Read('f-ls');
      var lbook = lr.book, lbookEnd = lr.bookEnd;
      if (!lbook || ALL_BOOKS.indexOf(lbook) < 0) throw new Error('시작 책을 골라 주세요.');
      if (ALL_BOOKS.indexOf(lbookEnd) < 0) lbookEnd = lbook;
      var lchap = lr.chapter, lchapEnd = lr.chapterEnd;
      var ltotal = bibleRangeChapters(lbook, lchap, lbookEnd, lchapEnd);
      var ltest = BIBLE_BOOKS.new.indexOf(lbook) >= 0 ? 'new' : 'old';
      var lspan = lr.verse ? verseSpanText(lr) : '';
      await dbAdd('bible_listen_logs', {
        id: uid('ll'), user_id: myId(), log_date: val('log_date') || today(), testament: ltest,
        book: lbook, chapter: lchap, book_end: lbookEnd, chapter_end: lchapEnd,
        verse_range: lspan, completed: true, memo: val('memo'),
        is_sample: false, created_at: new Date().toISOString()
      });
      closeSheet(); render();
      toast('🎧 ' + (lspan ? (lspan + (ltotal > 1 ? ' (' + ltotal + '장)' : '')) : bibleRangeText(lbook, lchap, lchapEnd, lbookEnd)) + ' 들은 말씀을 기록했어요.');
      return;
    }

    if (type === 'transcription') {
      var tr = ref3Read('f-tr');
      var ref = verseSpanText(tr);
      if (!ref) throw new Error('말씀 구절을 골라 주세요. 예) 시편 119:1–16');
      var mk = myMokjang();
      var share = fd.get('share') === '1' && !!mk;
      var fileInput = form.querySelector('#f-tr-photo');
      var file = (fileInput && fileInput.files && fileInput.files[0]) ? fileInput.files[0] : null;
      var trRow = {
        id: uid('tr'), user_id: myId(), author_name: myName(), log_date: val('log_date') || today(),
        verse_ref: ref, memo: val('memo'), photo_name: file ? file.name : '', photo_url: '',
        share_to_mokjang: share, mokjang_id: share ? mk.id : null, is_sample: false, created_at: new Date().toISOString()
      };
      if (Storage.name === 'local') {
        // v0.2.3: 책·장·절을 기기에만 따로도 저장해 둡니다 (화면·링크는 verse_ref 글로 그대로 동작)
        trRow.book = tr.book; trRow.chapter = tr.chapter; trRow.verse = tr.verse || 0;
        trRow.book_end = tr.bookEnd; trRow.chapter_end = tr.chapterEnd; trRow.verse_end = tr.verseEnd || 0;
      }
      await dbAdd('transcription_logs', trRow);
      closeSheet(); render();
      toast(share ? '✍️ 필사를 저장하고 우리 ' + grp() + '에 나눴어요.' : '✍️ 필사 기록을 저장했어요.');
      return;
    }

    if (type === 'prayer') {
      var body = val('body');
      if (!body) throw new Error('기도 제목을 적어 주세요.');
      var vis = val('visibility');
      if (vis !== 'private' && vis !== 'mokjang' && vis !== 'public') vis = 'private';
      var mk2 = myMokjang();
      if (vis === 'mokjang' && !mk2) vis = 'private';
      await dbAdd('prayer_requests', {
        id: uid('pr'), user_id: myId(), author_name: vis === 'private' ? '' : myName(),
        mokjang_id: vis === 'mokjang' ? mk2.id : null, visibility: vis, title: val('title'), body: body,
        verse_ref: val('verse_ref').slice(0, 40),
        is_answered: false, answered_at: '', answered_note: '', is_sample: false, created_at: new Date().toISOString()
      });
      ui.prayerScope = vis;
      closeSheet(); render();
      toast(vis === 'private' ? '🔒 나만 보기 기도 제목으로 저장했어요.' : (vis === 'mokjang' ? '🏡 우리 목장에 기도 제목을 올렸어요.' : '🌏 함께 기도에 올렸어요. 함께 기도할게요.'));
      return;
    }

    if (type === 'join') {
      var code = val('invite_code').toUpperCase();
      if (!code) throw new Error('초대코드를 입력해 주세요. (데모: ' + APP_CONFIG.demoInviteCode + ')');
      var joined;
      try {
        joined = await Storage.joinByCode(code);
      } catch (errJoin) {
        throw new Error('그 초대코드의 ' + grp() + josa(grp(), 'eul') + ' 찾지 못했어요. 데모 모드에서는 ' + APP_CONFIG.demoInviteCode + ' 을 입력해 보세요. 이미 다른 공동체에 속해 있다면 그 공동체의 ' + grp() + '에는 들어갈 수 없어요. (다른 ' + grp() + '의 초대코드는 Supabase 연결 후 사용할 수 있어요)');
      }
      S = await Storage.loadAll();
      closeSheet();
      ui.tab = 'mokjang'; ui.mokjangSub = 'prayers';
      render(); window.scrollTo(0, 0);
      toast('🏡 ‘' + joined.name + '’에 참여했어요.');
      return;
    }

    if (type === 'create_mokjang') {
      var mjName = val('name');
      if (!mjName) throw new Error(grp() + ' 이름을 적어 주세요.');
      var created = await Storage.createMokjang(mjName, val('description'));
      S = await Storage.loadAll();
      closeSheet();
      ui.tab = 'mokjang'; ui.mokjangSub = 'prayers';
      render(); window.scrollTo(0, 0);
      toast('🏡 ' + grpEul() + ' 만들었어요! 초대코드 ' + created.invite_code);
      return;
    }

    if (type === 'study_link') {
      var sTitle = val('title');
      var sUrl = val('url');
      if (!sTitle) throw new Error('제목을 적어 주세요.');
      if (!/^https?:\/\//i.test(sUrl)) throw new Error('http:// 또는 https:// 로 시작하는 링크 주소를 넣어 주세요.');
      var scopeMk = (ui.sheetCtx.scope === 'mokjang') && myMokjang();
      await dbAdd('study_links', {
        id: uid('sl'), mokjang_id: scopeMk ? myMokjang().id : null, title: sTitle, url: sUrl,
        schedule_note: val('schedule_note'), is_sample: false, user_id: myId(), created_at: new Date().toISOString()
      });
      closeSheet(); render();
      toast('📺 링크를 추가했어요.');
      return;
    }

    if (type === 'mission') {
      var mTitle = val('title');
      var mBody = val('body');
      var mUrl = val('official_url');
      if (!mTitle) throw new Error('제목을 적어 주세요.');
      if (!mBody) throw new Error('선교 소식과 기도 제목을 적어 주세요.');
      // v0.2.2: 공식 안내 페이지는 ‘선택’ — 비워 두면 링크 없이 저장, 적었을 때만 http(s) 주소인지 확인
      if (mUrl && !isHttpUrl(mUrl)) throw new Error('공식 안내 페이지 주소는 https:// 또는 http:// 로 시작해야 해요. 비워 두고 올려도 된답니다.');
      // 안전 규칙: 계좌번호·입금 문구는 제목·본문·선교지·선교사·주소 어디에도 올릴 수 없어요.
      if (looksLikeMoneyRequest([val('field_name'), val('missionary_name'), mTitle, mBody, mUrl].join(' '))) {
        throw new Error('계좌번호·후원금 안내 문구는 올릴 수 없어요. 교회·선교단체의 공식 안내 페이지 링크만 등록해 주세요.');
      }
      await dbAdd('mission_updates', {
        id: uid('mu'), user_id: myId(), title: mTitle, field_name: val('field_name'), missionary_name: val('missionary_name'),
        body: mBody, update_date: val('update_date') || today(), official_url: mUrl, is_sample: false, created_at: new Date().toISOString()
      });
      closeSheet(); render();
      toast('🌍 선교 소식을 올렸어요.');
      return;
    }

    if (type === 'worship') {
      var wTitle = val('title');
      var wUrl = val('url');
      if (!wTitle) throw new Error('제목을 적어 주세요.');
      var yid = parseYoutubeId(wUrl);
      if (!yid) throw new Error('유튜브 영상 주소를 붙여넣어 주세요. 예) https://www.youtube.com/watch?v=...');
      await dbAdd('worship_links', {
        id: uid('wl'), user_id: myId(), title: wTitle, category: val('category') || '찬양',
        youtube_id: yid, youtube_url: 'https://www.youtube.com/watch?v=' + yid,
        channel_name: val('channel_name'), note: val('note'), is_sample: false, created_at: new Date().toISOString()
      });
      ui.missionSub = 'worship';
      closeSheet(); render();
      toast('🎵 찬양 링크를 나눴어요.');
      return;
    }

    if (type === 'promise') {
      var pCatKey = val('category');
      if (!promiseCat(pCatKey)) throw new Error('카테고리를 골라 주세요.');
      var preset = val('item_preset');
      var pLabel = preset === '__custom__' ? val('label_custom') : preset;
      pLabel = String(pLabel || '').trim();
      if (!pLabel) throw new Error('담을 약속을 골라 주시거나 ‘직접 입력’에 이름을 적어 주세요.');
      if (pLabel.length > 60) throw new Error('약속 이름은 60자 이내로 적어 주세요.');
      var pPeriod = val('period_type');
      if (['day', 'week', 'month', 'year'].indexOf(pPeriod) < 0) pPeriod = 'year';
      var wds = fd.getAll('weekdays').map(function (x) { return Number(x); }).filter(function (x) { return !isNaN(x) && x >= 0 && x <= 6; });
      wds = wds.filter(function (x, i, a) { return a.indexOf(x) === i; });
      var rng = periodRange(pPeriod);
      await dbAdd('promise_items', {
        id: uid('pm'), user_id: myId(), community_id: (S.profile.community_id || null),
        category: pCatKey, label: pLabel, period_type: pPeriod,
        start_date: rng.start, end_date: rng.end, weekdays: wds,
        is_active: true, is_paused: false, is_sample: false, created_at: new Date().toISOString()
      });
      closeSheet(); render();
      toast('내 홈에 담았어요! 오늘부터 한 칸씩 채워 볼까요?');
      return;
    }

    if (type === 'answered') {
      var ansPid = ui.sheetCtx.id;
      var ansPr = findPrayer(ansPid);
      if (!ansPr) throw new Error('기도 제목을 찾지 못했어요.');
      if (!isMyPrayer(ansPr)) throw new Error('응답은 기도 제목을 쓴 사람만 적을 수 있어요.');
      var aDate = val('answered_at') || today();
      if (!/^\d{4}-\d{2}-\d{2}$/.test(aDate)) throw new Error('응답 날짜를 골라 주세요.');
      if (aDate > today()) throw new Error('응답 날짜는 오늘까지만 고를 수 있어요.');
      var aNote = val('answered_note').slice(0, 160);
      await dbUpdate('prayer_requests', ansPid, { is_answered: true, answered_at: aDate, answered_note: aNote });
      closeSheet(); render();
      toast('응답을 기록했어요. 감사합니다 🙏');
      return;
    }

    if (type === 'together') {
      var tgTime = val('together_time').slice(0, 40) || '밤 9시 5분 기도';
      Prefs.data.together_time = tgTime;
      Prefs.save();
      closeSheet(); render();
      toast('🕊️ 함께 기도하는 약속 시간을 저장했어요.');
      return;
    }

    if (type === 'settings') {
      var dname = val('display_name');
      if (dname.length > 20) throw new Error('이름은 20자 이내로 적어 주세요.');
      var gMin = parseInt(val('prayer_goal_min'), 10);
      if (!gMin) gMin = 10;
      var cName = val('community_name');
      var gLabel = val('group_label') || grp();
      if (GROUP_LABELS.indexOf(gLabel) < 0) gLabel = APP_CONFIG.defaultGroupLabel;
      var yt = val('church_youtube_url');
      var web = val('church_website_url');
      if (yt && !isHttpUrl(yt)) throw new Error('유튜브 주소는 https:// 또는 http:// 로 시작해야 해요.');
      if (web && !isHttpUrl(web)) throw new Error('홈페이지 주소는 https:// 또는 http:// 로 시작해야 해요.');
      if (!cName && !communityName() && (yt || web)) throw new Error('링크를 저장하려면 ‘우리 교회 · 공동체 이름’도 함께 적어 주세요.');
      // v0.3.0: 우리 교회 SNS 바로가기 주소 (비워 둔 것은 숨김 · http/https 주소만)
      var snsNext = {};
      for (var sni = 0; sni < SNS_ITEMS.length; sni++) {
        var snIt = SNS_ITEMS[sni];
        var snVal = String(val('sns_' + snIt.key) || '').trim();
        if (snVal && !isHttpUrl(snVal)) throw new Error(snIt.label + ' 주소는 https:// 또는 http:// 로 시작해야 해요.');
        snsNext[snIt.key] = snVal;
      }
      Prefs.data.prayer_goal_min = gMin;
      Prefs.data.large_text = (fd.get('large_text') === '1');
      var pmWas = pastorModeOn();
      var cmWas = choirModeOn();
      var smWas = schoolModeOn();
      var svWas = serviceModeOn();
      Prefs.data.pastor_mode = (fd.get('pastor_mode') === '1');
      Prefs.data.choir_mode = (fd.get('choir_mode') === '1');
      Prefs.data.school_mode = (fd.get('school_mode') === '1');
      Prefs.data.service_mode = (fd.get('service_mode') === '1');
      Prefs.data.church_sns = snsNext;
      Prefs.save();
      await dbSaveProfile({ display_name: dname });
      if (cName) {
        await Storage.saveCommunity(cName, gLabel, yt, web);
      } else if (communityName()) {
        await Storage.saveCommunity(communityName(), gLabel, yt, web);
      }
      S = await Storage.loadAll();
      S.pastor_mode = pastorModeOn();
      if (!timer.running && timer.accumulatedMs === 0) timer.targetSec = gMin * 60;
      timerSave();
      closeSheet(); render();
      var turnedOn = [], turnedOff = [];
      if (!pmWas && pastorModeOn()) turnedOn.push('📚 목사님 전용 도구함');
      if (pmWas && !pastorModeOn()) turnedOff.push('📚 목사님 전용 도구함');
      if (!cmWas && choirModeOn()) turnedOn.push('🎶 성가대·찬양단 도구함');
      if (cmWas && !choirModeOn()) turnedOff.push('🎶 성가대·찬양단 도구함');
      if (!smWas && schoolModeOn()) turnedOn.push('🏫 교회학교 교사 도구함');
      if (smWas && !schoolModeOn()) turnedOff.push('🏫 교회학교 교사 도구함');
      if (!svWas && serviceModeOn()) turnedOn.push('🤝 봉사부 도구함');
      if (svWas && !serviceModeOn()) turnedOff.push('🤝 봉사부 도구함');
      if (turnedOn.length) toast('✅ ' + turnedOn.join(' · ') + ' 켰어요. 홈 아래에 도구함 카드가 보여요.');
      else if (turnedOff.length) toast(turnedOff.join(' · ') + ' 껐어요. 일반 성도님 화면으로 돌아왔어요.');
      else toast('설정을 저장했어요.');
      return;
    }


    if (type === 'community') {
      if (ui.sheetCtx.mode === 'join') {
        var ccode = val('community_code').toUpperCase();
        if (!ccode) throw new Error('공동체 초대코드를 입력해 주세요.');
        var joinedC;
        try { joinedC = await Storage.joinCommunityByCode(ccode); }
        catch (e1) { throw new Error('그 초대코드의 공동체를 찾지 못했어요. 받은 코드를 다시 확인해 주세요. (데모: ' + APP_CONFIG.demoInviteCode + ')'); }
        S = await Storage.loadAll();
        Prefs.data.welcome_done = true;
        Prefs.save();
        closeSheet(); render();
        toast('⛪ ‘' + joinedC.name + '’ 공동체에 참여했어요.');
        return;
      }
      var ccName = val('community_name');
      if (!ccName) throw new Error('공동체 이름을 적어 주세요. 예) 주원교회, 은혜선교회');
      var gl = val('group_label') || APP_CONFIG.defaultGroupLabel;
      if (GROUP_LABELS.indexOf(gl) < 0) gl = APP_CONFIG.defaultGroupLabel;
      var yt2 = val('church_youtube_url');
      var web2 = val('church_website_url');
      if (yt2 && !isHttpUrl(yt2)) throw new Error('유튜브 주소는 https:// 또는 http:// 로 시작해야 해요.');
      if (web2 && !isHttpUrl(web2)) throw new Error('홈페이지 주소는 https:// 또는 http:// 로 시작해야 해요.');
      var savedCm = await Storage.saveCommunity(ccName, gl, yt2, web2);
      var mynm = val('my_name');
      if (mynm) await dbSaveProfile({ display_name: mynm });
      S = await Storage.loadAll();
      Prefs.data.welcome_done = true;
      Prefs.save();
      closeSheet(); render();
      toast('🙌 ‘' + savedCm.name + '’ · 우리 ' + gl + ' 설정을 저장했어요.');
      return;
    }

    // ── v0.2.4 제출 처리 ──
    if (type === 'worship_config') {
      var wNow = new Date().toISOString();
      var dawnDays = [1, 2, 3, 4, 5];
      var dawnVal = val('dawn_days');
      for (var dci = 0; dci < DAWN_DAY_OPTIONS.length; dci++) {
        if (DAWN_DAY_OPTIONS[dci].key === dawnVal) dawnDays = DAWN_DAY_OPTIONS[dci].days.slice();
      }
      for (var wpi = 0; wpi < WORSHIP_PRESETS.length; wpi++) {
        var pdef = WORSHIP_PRESETS[wpi];
        var wEn = fd.get('en_' + pdef.key) === '1';
        var wDays = pdef.key === 'dawn' ? dawnDays : pdef.days.slice();
        var wEx = null;
        var wMine = (S.worship_items || []).filter(function (w) { return w.user_id === myId() && w.is_preset && w.preset_key === pdef.key; });
        if (wMine.length) wEx = wMine[0];
        if (wEx) {
          var wOldDays = (wEx.days || []).map(Number).slice().sort(function (a, b) { return a - b; });
          var wNewDays = wDays.slice().sort(function (a, b) { return a - b; });
          if ((wEx.is_enabled !== false) !== wEn || JSON.stringify(wOldDays) !== JSON.stringify(wNewDays)) {
            await dbUpdate('worship_items', wEx.id, { is_enabled: wEn, days: wDays, updated_at: wNow });
          }
        } else {
          await dbAdd('worship_items', {
            id: uid('wi'), user_id: myId(), preset_key: pdef.key, name: pdef.name, days: wDays, time: '',
            is_preset: true, is_enabled: wEn, is_custom: false, is_sample: false, created_at: wNow, updated_at: wNow
          });
        }
      }
      closeSheet(); render();
      toast('⚙ 예배 구성을 저장했어요. 이번 주 예배 생활에 바로 보여요.');
      return;
    }

    if (type === 'worship_item') {
      var wiName = val('name');
      if (!wiName) throw new Error('예배 이름을 적어 주세요. 예) 청년부 수요 예배');
      if (wiName.length > 30) throw new Error('예배 이름은 30자 이내로 적어 주세요.');
      var wiDays = fd.getAll('days').map(function (x) { return Number(x); }).filter(function (x) { return !isNaN(x) && x >= 0 && x <= 6; });
      wiDays = wiDays.filter(function (x, i, a) { return a.indexOf(x) === i; }).sort(function (a, b) { return a - b; });
      if (!wiDays.length) throw new Error('예배하는 요일을 하나 이상 골라 주세요.');
      var wiTime = val('time');
      if (wiTime && !/^\d{2}:\d{2}$/.test(wiTime)) wiTime = '';
      var wiCtx = ui.sheetCtx || {};
      var wiNow = new Date().toISOString();
      if (wiCtx.id) {
        var wiRow = findWorshipItem(wiCtx.id);
        if (!wiRow || !wiRow.is_custom) throw new Error('이 예배는 고칠 수 없어요.');
        await dbUpdate('worship_items', wiRow.id, { name: wiName, days: wiDays, time: wiTime, updated_at: wiNow });
        closeSheet();
        if (wiCtx.from === 'config') openSheet('worship_config', {});
        render();
        toast('✝️ 예배를 고쳤어요.');
        return;
      }
      await dbAdd('worship_items', {
        id: uid('wi'), user_id: myId(), preset_key: '', name: wiName, days: wiDays, time: wiTime,
        is_preset: false, is_enabled: true, is_custom: true, is_sample: false, created_at: wiNow, updated_at: wiNow
      });
      closeSheet();
      if (wiCtx.from === 'config') openSheet('worship_config', {});
      render();
      toast('✝️ ‘' + wiName + '’ 예배를 추가했어요.');
      return;
    }

    if (type === 'church_event') {
      var ceDate = val('event_date');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(ceDate)) throw new Error('날짜를 골라 주세요.');
      var ceTitle = val('title');
      if (!ceTitle) throw new Error('일정 제목을 적어 주세요. 예) 신년 특별 새벽기도회');
      if (ceTitle.length > 60) throw new Error('일정 제목은 60자 이내로 적어 주세요.');
      var ceTime = val('event_time');
      if (ceTime && !/^\d{2}:\d{2}$/.test(ceTime)) ceTime = '';
      var ceMk = myMokjang();
      var ceScope = val('scope') === 'mokjang' ? (ceMk ? 'mokjang' : 'church') : 'church';
      var ceMemo = val('memo').slice(0, 200);
      if (looksLikeMoneyRequest([ceTitle, ceMemo].join(' '))) {
        throw new Error('계좌번호·헌금 안내 문구는 일정에 적을 수 없어요. 날짜와 장소만 알려 주세요.');
      }
      var ceNow = new Date().toISOString();
      var ceCtx = ui.sheetCtx || {};
      if (ceCtx.id) {
        var ceRow = findChurchEvent(ceCtx.id);
        if (!ceRow) throw new Error('일정을 찾지 못했어요.');
        if (!(ceRow.user_id === myId() || ceRow.is_sample)) throw new Error('내가 올린 일정만 고칠 수 있어요.');
        await dbUpdate('church_events', ceRow.id, {
          event_date: ceDate, event_time: ceTime, title: ceTitle, scope: ceScope,
          mokjang_id: ceScope === 'mokjang' ? ceMk.id : null, memo: ceMemo, updated_at: ceNow
        });
        ui.calMonth = ceDate.slice(0, 7);
        ui.calSelectedDay = ceDate;
        closeSheet(); render();
        toast('📅 일정을 고쳤어요.');
        return;
      }
      await dbAdd('church_events', {
        id: uid('ce'), user_id: myId(), community_id: (S.profile.community_id || null),
        mokjang_id: ceScope === 'mokjang' ? ceMk.id : null, scope: ceScope,
        event_date: ceDate, event_time: ceTime, title: ceTitle, memo: ceMemo,
        is_sample: false, created_at: ceNow, updated_at: ceNow
      });
      ui.calMonth = ceDate.slice(0, 7);
      ui.calSelectedDay = ceDate;
      closeSheet(); render();
      toast('📅 ‘' + ceTitle + '’ 일정을 추가했어요.');
      return;
    }

    if (type === 'personal_calendar') {
      var pcName = val('name');
      if (!pcName) throw new Error('일정표 이름을 적어 주세요. 예) 직장 · 학교 · 동아리');
      if (pcName.length > 20) throw new Error('일정표 이름은 20자 이내로 적어 주세요.');
      var pcColor = pcalColor(val('color')).key;
      var pcCtx = ui.sheetCtx || {};
      var pcNow = new Date().toISOString();
      if (pcCtx.id) {
        var pcRow = findPersonalCal(pcCtx.id);
        if (!pcRow || pcRow.user_id !== myId()) throw new Error('내가 만든 일정표만 바꿀 수 있어요.');
        await dbUpdate('personal_calendars', pcRow.id, { name: pcName, color: pcColor, updated_at: pcNow });
        ui.calKind = pcRow.id;
        ui.todaySub = 'mycal';
        closeSheet(); render();
        toast('🗓️ 일정표 이름을 바꿨어요: ‘' + pcName + '’');
        return;
      }
      var pcDup = myCalendars().filter(function (c) { return c.name === pcName; })[0];
      if (pcDup) throw new Error('같은 이름의 일정표가 이미 있어요. 다른 이름으로 지어 주세요.');
      var pcSaved = await dbAdd('personal_calendars', {
        id: uid('pcl'), user_id: myId(), name: pcName, color: pcColor,
        is_sample: false, created_at: pcNow, updated_at: pcNow
      });
      ui.calKind = pcSaved.id;
      ui.todaySub = 'mycal';
      if (!ui.calMonth) ui.calMonth = monthKey(today());
      if (!ui.calSelectedDay) ui.calSelectedDay = today();
      closeSheet(); render();
      toast('🗓️ ‘' + pcName + '’ 일정표를 추가했어요. 🔒 나만 보기로 저장돼요.');
      return;
    }

    if (type === 'personal_event') {
      var peDate = val('event_date');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(peDate)) throw new Error('날짜를 골라 주세요.');
      var peTitle = val('title');
      if (!peTitle) throw new Error('일정 제목을 적어 주세요. 예) 월요 회의 · 과제 마감');
      if (peTitle.length > 60) throw new Error('일정 제목은 60자 이내로 적어 주세요.');
      var peTime = val('event_time');
      if (peTime && !/^\d{2}:\d{2}$/.test(peTime)) peTime = '';
      var peMemo = val('memo').slice(0, 200);
      var peCtx = ui.sheetCtx || {};
      var peNow = new Date().toISOString();
      if (peCtx.id) {
        var peRow = findPersonalEvent(peCtx.id);
        if (!peRow || peRow.user_id !== myId()) throw new Error('내가 적은 일정만 고칠 수 있어요.');
        await dbUpdate('personal_events', peRow.id, {
          event_date: peDate, event_time: peTime, title: peTitle, memo: peMemo, updated_at: peNow
        });
        ui.calMonth = peDate.slice(0, 7);
        ui.calSelectedDay = peDate;
        closeSheet(); render();
        toast('🗓️ 일정을 고쳤어요.');
        return;
      }
      var peCal = findPersonalCal(peCtx.calId || ui.calKind);
      if (!peCal || peCal.user_id !== myId()) throw new Error('일정을 넣을 내 일정표를 먼저 골라 주세요.');
      await dbAdd('personal_events', {
        id: uid('pce'), user_id: myId(), calendar_id: peCal.id,
        event_date: peDate, event_time: peTime, title: peTitle, memo: peMemo,
        is_sample: false, created_at: peNow, updated_at: peNow
      });
      ui.calMonth = peDate.slice(0, 7);
      ui.calSelectedDay = peDate;
      ui.calKind = peCal.id;
      ui.todaySub = 'mycal';
      closeSheet(); render();
      toast('🗓️ ‘' + peTitle + '’ 일정을 추가했어요.');
      return;
    }

    if (type === 'personal_todo') {
      var tdDate = val('todo_date');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(tdDate)) throw new Error('날짜를 골라 주세요.');
      var tdTitle = val('title');
      if (!tdTitle) throw new Error('할 일을 적어 주세요. 예) 출근 · 은행 방문 · 거래처 미팅');
      if (tdTitle.length > 80) throw new Error('할 일은 80자 이내로 적어 주세요.');
      var tdTime = val('todo_time');
      if (tdTime && !/^\d{2}:\d{2}$/.test(tdTime)) tdTime = '';
      var tdMemo = val('memo').slice(0, 200);
      // v0.2.7: 🔔 알림 켜기 / 끄기 · 언제 알릴까요(정각 · 10분 전 · 30분 전)
      var tdNotify = fd.get('notify') === '1' || fd.get('notify') === 'on';
      var tdBeforeIdx = TODO_NOTIFY_LABELS.indexOf(val('notify_before'));
      var tdBefore = tdBeforeIdx >= 0 ? TODO_NOTIFY_MINS[tdBeforeIdx] : 0;
      if (tdNotify && !tdTime) throw new Error('알림을 받으려면 시간을 먼저 골라 주세요.');
      if (tdNotify) requestNotifyPermission();
      var tdNow = new Date().toISOString();
      var tdCtx = ui.sheetCtx || {};
      if (tdCtx.id) {
        var tdRow = findTodo(tdCtx.id);
        if (!tdRow) throw new Error('할 일을 찾지 못했어요.');
        if (tdRow.user_id !== myId()) throw new Error('내가 적은 할 일만 고칠 수 있어요.');
        var tdBecameOn = tdNotify && !tdRow.notify;
        var tdKeyChanged = (tdRow.todo_date !== tdDate || (tdRow.todo_time || '') !== tdTime || tdBecameOn || (Number(tdRow.notify_before) || 0) !== tdBefore);
        await dbUpdate('personal_todos', tdRow.id, {
          todo_date: tdDate, todo_time: tdTime, title: tdTitle, memo: tdMemo,
          notify: tdNotify, notify_before: tdBefore, notified_key: tdKeyChanged ? '' : (tdRow.notified_key || ''), updated_at: tdNow
        });
        ui.todoFilter = tdRow.is_done ? 'done' : (tdDate > today() ? 'upcoming' : 'today');
        closeSheet(); render();
        toast('✅ 할 일을 고쳤어요.' + (tdNotify ? ' 🔔 알림도 함께 켜졌어요.' : ''));
        setTimeout(function () { checkTodoReminders(); }, 400);
        return;
      }
      await dbAdd('personal_todos', {
        id: uid('td'), user_id: myId(), todo_date: tdDate, todo_time: tdTime, title: tdTitle, memo: tdMemo,
        notify: tdNotify, notify_before: tdBefore, notified_key: '',
        is_done: false, done_at: null, is_sample: false, created_at: tdNow, updated_at: tdNow
      });
      ui.todoFilter = tdDate > today() ? 'upcoming' : 'today';
      closeSheet(); render();
      toast('✅ 할 일을 추가했어요. 이 할 일은 나만 볼 수 있어요.');
      setTimeout(function () { checkTodoReminders(); }, 400);
      return;
    }

    if (type === 'personal_note') {
      var pnBody = val('body');
      if (!pnBody) throw new Error('메모 내용을 적어 주세요.');
      if (pnBody.length > 2000) pnBody = pnBody.slice(0, 2000);
      var pnTitle = val('title').slice(0, 60);
      var pnNow = new Date().toISOString();
      var pnCtx = ui.sheetCtx || {};
      ui.noteQuery = '';
      if (pnCtx.id) {
        var pnRow = findNote(pnCtx.id);
        if (!pnRow) throw new Error('메모를 찾지 못했어요.');
        if (pnRow.user_id !== myId()) throw new Error('내가 적은 메모만 고칠 수 있어요.');
        await dbUpdate('personal_notes', pnRow.id, { title: pnTitle, body: pnBody, updated_at: pnNow });
        closeSheet(); render();
        toast('📝 메모를 고쳤어요.');
        return;
      }
      await dbAdd('personal_notes', {
        id: uid('pn'), user_id: myId(), title: pnTitle, body: pnBody,
        is_sample: false, created_at: pnNow, updated_at: pnNow
      });
      closeSheet(); render();
      toast('📝 새 메모를 저장했어요. 이 메모는 나만 볼 수 있어요.');
      return;
    }

    // ── v0.2.5: 💬 나눔 · 커뮤니티 글 쓰기 / 고치기 ──
    if (type === 'community_post') {
      var cpTitle = val('title').slice(0, 60);
      var cpBody = val('body');
      if (!cpBody) throw new Error('나눌 글을 적어 주세요. 예) 오늘 말씀에서 받은 은혜');
      if (cpBody.length > 1000) cpBody = cpBody.slice(0, 1000);
      var cpCat = val('category');
      if (COMMUNITY_CATS.indexOf(cpCat) < 0) cpCat = COMMUNITY_CATS[0];
      var cpVis = val('visibility');
      if (cpVis !== 'public' && cpVis !== 'mokjang' && cpVis !== 'private') cpVis = 'public';
      var cpMk = myMokjang();
      if (cpVis === 'mokjang' && !cpMk) {
        throw new Error('우리 ' + grp() + '에 참여한 뒤에 ‘우리 ' + grp() + '’ 범위로 올릴 수 있어요.');
      }
      if (looksLikeMoneyRequest([cpTitle, cpBody].join(' '))) {
        throw new Error('계좌번호·헌금 안내 문구는 나눔 글에 적을 수 없어요. 은혜와 일상만 편안히 나눠 주세요.');
      }
      // v0.2.6: 🎁 무료 나눔 글에는 판매·가격 흥정·배송비/송금 요구를 적을 수 없어요
      if (cpCat === FREE_SHARE_CAT && looksLikeSaleRequest([cpTitle, cpBody].join(' '))) {
        throw new Error('🎁 무료 나눔에는 판매·가격 흥정·배송비/송금 요구를 적을 수 없어요. 순수한 나눔만 올려 주세요.');
      }
      var cpNow = new Date().toISOString();
      var cpCtx = ui.sheetCtx || {};
      if (cpCtx.id) {
        var cpRow = findCommunityPost(cpCtx.id);
        if (!cpRow) throw new Error('글을 찾지 못했어요.');
        if (!(cpRow.user_id === myId() || cpRow.is_sample)) throw new Error('내가 올린 글만 고칠 수 있어요.');
        await dbUpdate('community_posts', cpRow.id, {
          title: cpTitle, body: cpBody, category: cpCat, visibility: cpVis,
          mokjang_id: cpVis === 'mokjang' ? (cpMk ? cpMk.id : cpRow.mokjang_id) : null, updated_at: cpNow
        });
        ui.communityScope = cpVis === 'private' ? 'mine' : cpVis;
        ui.communityCat = 'all';
        closeSheet(); render();
        toast('💬 글을 고쳤어요.');
        return;
      }
      await dbAdd('community_posts', {
        id: uid('cp'), user_id: myId(), author_name: cpVis === 'private' ? '' : myName(),
        community_id: (S.profile.community_id || null), mokjang_id: cpVis === 'mokjang' ? cpMk.id : null,
        visibility: cpVis, category: cpCat, title: cpTitle, body: cpBody,
        is_sample: false, created_at: cpNow, updated_at: cpNow
      });
      ui.communityScope = cpVis === 'private' ? 'mine' : cpVis;
      ui.communityCat = 'all';
      closeSheet(); render();
      toast(cpVis === 'private' ? '🔒 나만 보기 글로 저장했어요.' : (cpVis === 'mokjang' ? '🏡 우리 ' + grp() + '에 글을 올렸어요.' : '🌏 전체 공개로 글을 올렸어요.'));
      return;
    }

    // ── v0.2.9: 📚 목사님 전용 도구함 ──
    if (type === 'pastor_sermon') {
      var smTitle = val('title');
      if (!smTitle) throw new Error('설교 제목을 적어 주세요.');
      if (smTitle.length > 80) throw new Error('설교 제목은 80자 이내로 적어 주세요.');
      var smDate = val('sermon_date');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(smDate)) throw new Error('설교 날짜를 골라 주세요.');
      var smWorship = val('worship_type');
      if (SERMON_WORSHIPS.indexOf(smWorship) < 0) smWorship = SERMON_WORSHIPS[0];
      var smStatus = val('status');
      if (!SERMON_STATUSES.some(function (x) { return x.key === smStatus; })) smStatus = 'planned';
      var smSeries = val('series').slice(0, 60);
      var smNow = new Date().toISOString();
      var smCtx = ui.sheetCtx || {};
      var smEx = smCtx.id ? findSermon(smCtx.id) : null;
      if (smCtx.id && (!smEx || smEx.user_id !== myId())) throw new Error('내가 적은 설교만 고칠 수 있어요.');
      var smRef = ref3Read('f-sm');
      var smHasRef = smRefUsed || !!(smEx && smEx.scripture);
      var smScripture = '', smBook = '', smChap = 0, smVerse = 0, smBookEnd = '', smChapEnd = 0, smVerseEnd = 0;
      if (smHasRef) {
        smScripture = verseSpanText(smRef);
        smBook = smRef.book; smChap = smRef.chapter; smVerse = smRef.verse || 0;
        smBookEnd = smRef.bookEnd; smChapEnd = smRef.chapterEnd; smVerseEnd = smRef.verseEnd || 0;
      }
      var smRow = {
        title: smTitle, sermon_date: smDate, worship_type: smWorship, status: smStatus, series: smSeries,
        book: smBook, chapter: smChap, verse: smVerse, book_end: smBookEnd, chapter_end: smChapEnd, verse_end: smVerseEnd,
        scripture: smScripture,
        message: val('message').slice(0, 500), outline: val('outline').slice(0, 3000),
        illustration: val('illustration').slice(0, 4000), manuscript: val('manuscript').slice(0, 20000),
        updated_at: smNow
      };
      if (smCtx.id) {
        await dbUpdate('pastor_sermons', smEx.id, smRow);
        closeSheet(); render();
        toast('📖 설교를 고쳤어요.');
        return;
      }
      smRow.id = uid('psm'); smRow.user_id = myId(); smRow.is_sample = false; smRow.created_at = smNow;
      await dbAdd('pastor_sermons', smRow);
      ui.tab = 'today'; ui.todaySub = 'pastor'; ui.pastorTab = 'sermons';
      ui.pastorStatus = 'all'; ui.pastorWorship = 'all'; ui.pastorQuery = '';
      closeSheet(); render();
      toast('📖 ‘' + smTitle + '’ 설교를 저장했어요. 🔒 나만 보기로 보관해요.');
      return;
    }

    if (type === 'pastor_visit') {
      var pvDate = val('visit_date');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(pvDate)) throw new Error('심방 날짜를 골라 주세요.');
      var pvPerson = val('person');
      if (!pvPerson) throw new Error('성도 · 가정 이름을 적어 주세요.');
      if (pvPerson.length > 40) throw new Error('성도 · 가정 이름은 40자 이내로 적어 주세요.');
      var pvType = val('visit_type');
      if (VISIT_TYPES.indexOf(pvType) < 0) pvType = '가정';
      var pvFollow = val('follow_date');
      if (pvFollow && !/^\d{4}-\d{2}-\d{2}$/.test(pvFollow)) pvFollow = '';
      var pvNotes = val('notes').slice(0, 2000);
      var pvNow = new Date().toISOString();
      var pvCtx = ui.sheetCtx || {};
      if (pvCtx.id) {
        var pvEx = findVisitation(pvCtx.id);
        if (!pvEx || pvEx.user_id !== myId()) throw new Error('내가 적은 심방 기록만 고칠 수 있어요.');
        var pvDone = !!(pvEx.follow_done && pvFollow && pvFollow === (pvEx.follow_date || ''));
        await dbUpdate('pastor_visitations', pvEx.id, {
          visit_date: pvDate, person: pvPerson, visit_type: pvType, notes: pvNotes,
          follow_date: pvFollow, follow_done: pvDone, updated_at: pvNow
        });
        closeSheet(); render();
        toast('🏠 심방 일지를 고쳤어요.');
        return;
      }
      await dbAdd('pastor_visitations', {
        id: uid('pvs'), user_id: myId(), visit_date: pvDate, person: pvPerson, visit_type: pvType,
        notes: pvNotes, follow_date: pvFollow, follow_done: false,
        is_sample: false, created_at: pvNow, updated_at: pvNow
      });
      ui.tab = 'today'; ui.todaySub = 'pastor'; ui.pastorTab = 'visit'; ui.pastorVisitQuery = '';
      closeSheet(); render();
      toast('🏠 ‘' + pvPerson + '’ 심방 일지를 저장했어요. 🔒 나만 보기로 보관해요.');
      return;
    }

    if (type === 'pastor_illustration') {
      var piTitle = val('title');
      if (!piTitle) throw new Error('예화·묵상 제목을 적어 주세요.');
      if (piTitle.length > 80) throw new Error('제목은 80자 이내로 적어 주세요.');
      var piContent = val('content');
      if (!piContent) throw new Error('예화·묵상 내용을 적어 주세요.');
      var piTags = parseTags(val('tags'));
      var piSource = val('source').slice(0, 80);
      var piNow = new Date().toISOString();
      var piCtx = ui.sheetCtx || {};
      if (piCtx.id) {
        var piEx = findIllustration(piCtx.id);
        if (!piEx || piEx.user_id !== myId()) throw new Error('내가 적은 예화만 고칠 수 있어요.');
        await dbUpdate('pastor_illustrations', piEx.id, { title: piTitle, tags: piTags, source: piSource, content: piContent.slice(0, 4000), updated_at: piNow });
        closeSheet(); render();
        toast('💡 예화·묵상을 고쳤어요.');
        return;
      }
      await dbAdd('pastor_illustrations', {
        id: uid('pil'), user_id: myId(), title: piTitle, tags: piTags, source: piSource,
        content: piContent.slice(0, 4000), is_sample: false, created_at: piNow, updated_at: piNow
      });
      ui.tab = 'today'; ui.todaySub = 'pastor'; ui.pastorTab = 'illus'; ui.pastorTag = ''; ui.pastorIllusQuery = '';
      closeSheet(); render();
      toast('💡 ‘' + piTitle + '’ 예화를 저장했어요. 🔒 나만 보기로 보관해요.');
      return;
    }

    // ── v0.3.0: 🎶 성가대 · 찬양단 도구함 ──
    if (type === 'choir_song') {
      var csDate = val('worship_date');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(csDate)) throw new Error('예배 날짜를 골라 주세요.');
      var csTitle = val('title');
      if (!csTitle) throw new Error('찬양 제목을 적어 주세요. 예) 주 은혜임을');
      if (csTitle.length > 80) throw new Error('찬양 제목은 80자 이내로 적어 주세요.');
      var csService = val('service_type');
      if (CHOIR_SERVICES.indexOf(csService) < 0) csService = CHOIR_SERVICES[0];
      var csSeason = val('season');
      if (CHOIR_SEASONS.indexOf(csSeason) < 0) csSeason = CHOIR_SEASONS[0];
      var csLinks = {};
      for (var csi = 0; csi < CHOIR_PARTS.length; csi++) {
        var csp = CHOIR_PARTS[csi];
        var csClean = cleanYoutubeLink(val('link_' + csp.key));
        if (csClean === null) throw new Error(csp.label + ' 연습 링크는 https://youtu.be/... 또는 https://youtube.com/... 유튜브 주소로 넣어 주세요.');
        csLinks['link_' + csp.key] = csClean;
      }
      var csNow = new Date().toISOString();
      var csCtx = ui.sheetCtx || {};
      var csPayload = Object.assign({
        worship_date: csDate, service_type: csService, season: csSeason, title: csTitle,
        conductor_note: val('conductor_note').slice(0, 300), rehearsal_note: val('rehearsal_note').slice(0, 120), updated_at: csNow
      }, csLinks);
      if (csCtx.id) {
        var csEx = findChoirSong(csCtx.id);
        if (!csEx || csEx.user_id !== myId()) throw new Error('내가 적은 찬양 선곡만 고칠 수 있어요.');
        await dbUpdate('choir_songs', csEx.id, csPayload);
        ui.choirYear = csDate.slice(0, 4);
        closeSheet(); render();
        toast('🎶 찬양 선곡을 고쳤어요.');
        return;
      }
      csPayload.id = uid('chs'); csPayload.user_id = myId(); csPayload.is_sample = false; csPayload.created_at = csNow;
      await dbAdd('choir_songs', csPayload);
      ui.tab = 'today'; ui.todaySub = 'choir';
      ui.choirYear = csDate.slice(0, 4);
      var csRange = thisWeekRange();
      ui.choirTab = (csDate >= csRange.start && csDate <= csRange.end) ? 'week' : 'archive';
      if (ui.choirTab === 'archive') ui.choirSeason = 'all';
      closeSheet(); render();
      toast('🎶 ‘' + csTitle + '’ 찬양을 저장했어요.');
      return;
    }

    // ── v0.3.0: 🏫 교회학교 교사 도구함 ──
    if (type === 'school_dept') {
      var sdName = val('name');
      if (!sdName) throw new Error('부서 이름을 적어 주세요. 예) 청년1부(25세↓)');
      if (sdName.length > 30) throw new Error('부서 이름은 30자 이내로 적어 주세요.');
      var sdAge = val('age_label').slice(0, 30);
      var sdNow = new Date().toISOString();
      var sdCtx = ui.sheetCtx || {};
      if (sdCtx.id) {
        var sdEx = findSchoolDept(sdCtx.id);
        if (!sdEx || sdEx.user_id !== myId()) throw new Error('내가 만든 부서만 바꿀 수 있어요.');
        await dbUpdate('school_departments', sdEx.id, { name: sdName, age_label: sdAge, updated_at: sdNow });
        ui.schoolDept = sdEx.id;
        closeSheet(); render();
        toast('🏫 부서 이름을 바꿨어요: ‘' + sdName + '’');
        return;
      }
      if (mySchoolDepts().some(function (d) { return d.name === sdName; })) throw new Error('같은 이름의 부서가 이미 있어요.');
      var sdSaved = await dbAdd('school_departments', { id: uid('sdp'), user_id: myId(), name: sdName, age_label: sdAge, created_at: sdNow, updated_at: sdNow });
      for (var sdi = 0; sdi < SCHOOL_PREP_DEFAULTS.length; sdi++) {
        await dbAdd('school_prep', { id: uid('spr'), user_id: myId(), department_id: sdSaved.id, label: SCHOOL_PREP_DEFAULTS[sdi], is_done: false, created_at: sdNow, updated_at: sdNow });
      }
      ui.tab = 'today'; ui.todaySub = 'school'; ui.schoolTab = 'attend'; ui.schoolDept = sdSaved.id; ui.schoolClass = 'all';
      closeSheet(); render();
      toast('🏫 ‘' + sdName + '’ 부서를 추가했어요.');
      return;
    }

    if (type === 'school_class') {
      var sclName = val('name');
      if (!sclName) throw new Error('반 이름을 적어 주세요. 예) 초등 1반');
      if (sclName.length > 20) throw new Error('반 이름은 20자 이내로 적어 주세요.');
      var sclDept = selectedSchoolDept();
      if (!sclDept) throw new Error('먼저 부서를 만들어 주세요.');
      var sclNow = new Date().toISOString();
      var sclCtx = ui.sheetCtx || {};
      if (sclCtx.id) {
        var sclEx = findSchoolClass(sclCtx.id);
        if (!sclEx || sclEx.user_id !== myId()) throw new Error('내가 만든 반만 바꿀 수 있어요.');
        await dbUpdate('school_classes', sclEx.id, { name: sclName, updated_at: sclNow });
        ui.schoolClass = sclEx.id;
        closeSheet(); render();
        toast('🗒️ 반 이름을 바꿨어요: ‘' + sclName + '’');
        return;
      }
      if (deptClasses(sclDept.id).some(function (c) { return c.name === sclName; })) throw new Error('같은 이름의 반이 이미 있어요.');
      var sclSaved = await dbAdd('school_classes', { id: uid('scl'), user_id: myId(), department_id: sclDept.id, name: sclName, created_at: sclNow, updated_at: sclNow });
      ui.schoolClass = sclSaved.id;
      closeSheet(); render();
      toast('🗒️ ‘' + sclName + '’ 반을 추가했어요.');
      return;
    }

    if (type === 'school_student') {
      var ssName = val('name');
      if (!ssName) throw new Error('학생 이름을 적어 주세요.');
      if (ssName.length > 20) throw new Error('학생 이름은 20자 이내로 적어 주세요.');
      var ssDept = selectedSchoolDept();
      if (!ssDept) throw new Error('먼저 부서를 만들어 주세요.');
      var ssClass = val('class_id');
      if (ssClass) { var ssCls = findSchoolClass(ssClass); if (!ssCls || ssCls.department_id !== ssDept.id || ssCls.user_id !== myId()) ssClass = ''; }
      var ssNow = new Date().toISOString();
      var ssCtx = ui.sheetCtx || {};
      if (ssCtx.id) {
        var ssEx = findSchoolStudent(ssCtx.id);
        if (!ssEx || ssEx.user_id !== myId()) throw new Error('내가 적은 학생만 고칠 수 있어요.');
        await dbUpdate('school_students', ssEx.id, { name: ssName, class_id: ssClass, updated_at: ssNow });
        closeSheet(); render();
        toast('🧑‍🎓 학생 정보를 고쳤어요.');
        return;
      }
      await dbAdd('school_students', { id: uid('sst'), user_id: myId(), department_id: ssDept.id, class_id: ssClass, name: ssName, created_at: ssNow, updated_at: ssNow });
      closeSheet(); render();
      toast('🧑‍🎓 ‘' + ssName + '’ 학생을 추가했어요. 🔒 이 기기에만 저장돼요.');
      return;
    }

    if (type === 'school_notice') {
      var snKind = val('kind') === 'prayer' ? 'prayer' : 'notice';
      var snTitle = val('title').slice(0, 60);
      var snBody = val('body').slice(0, 400);
      if (!snTitle && !snBody) throw new Error(snKind === 'prayer' ? '기도 제목을 적어 주세요.' : '소식 제목이나 내용을 적어 주세요.');
      if (snKind === 'prayer' && !snBody) throw new Error('기도 제목 내용을 적어 주세요.');
      var snDept = selectedSchoolDept();
      if (!snDept) throw new Error('먼저 부서를 만들어 주세요.');
      var snDate = val('event_date');
      if (snDate && !/^\d{4}-\d{2}-\d{2}$/.test(snDate)) snDate = '';
      if (snKind === 'prayer') snDate = '';
      var snNow = new Date().toISOString();
      var snCtx = ui.sheetCtx || {};
      if (snCtx.id) {
        var snEx = findSchoolNotice(snCtx.id);
        if (!snEx || snEx.user_id !== myId()) throw new Error('내가 적은 기록만 고칠 수 있어요.');
        await dbUpdate('school_notices', snEx.id, { title: snTitle, body: snBody, event_date: snDate, updated_at: snNow });
        closeSheet(); render();
        toast('📢 부서 기록을 고쳤어요.');
        return;
      }
      await dbAdd('school_notices', { id: uid('snt'), user_id: myId(), department_id: snDept.id, kind: snKind, title: snTitle, body: snBody, event_date: snDate, created_at: snNow, updated_at: snNow });
      ui.todaySub = 'school'; ui.schoolTab = 'notices';
      closeSheet(); render();
      toast(snKind === 'prayer' ? '🙏 부서 기도 제목을 저장했어요.' : '📢 부서 소식을 저장했어요.');
      return;
    }

    if (type === 'school_prep') {
      var spLabel = val('label');
      if (!spLabel) throw new Error('준비물 · 확인 항목을 적어 주세요.');
      if (spLabel.length > 30) throw new Error('항목은 30자 이내로 적어 주세요.');
      var spDept = selectedSchoolDept();
      if (!spDept) throw new Error('먼저 부서를 만들어 주세요.');
      if (deptPrepRows(spDept.id).some(function (x) { return x.label === spLabel; })) throw new Error('같은 준비물 항목이 이미 있어요.');
      var spNow = new Date().toISOString();
      await dbAdd('school_prep', { id: uid('spr'), user_id: myId(), department_id: spDept.id, label: spLabel, is_done: false, created_at: spNow, updated_at: spNow });
      ui.todaySub = 'school'; ui.schoolTab = 'notices';
      closeSheet(); render();
      toast('🎒 ‘' + spLabel + '’ 준비물 항목을 추가했어요.');
      return;
    }

    // ── v0.3.0: 🤝 봉사부 도구함 ──
    if (type === 'service_dept') {
      var svName = val('name');
      if (!svName) throw new Error('봉사 부서 이름을 적어 주세요. 예) 식사·주방');
      if (svName.length > 30) throw new Error('봉사 부서 이름은 30자 이내로 적어 주세요.');
      var svNow = new Date().toISOString();
      var svCtx = ui.sheetCtx || {};
      if (svCtx.id) {
        var svEx = findServiceDept(svCtx.id);
        if (!svEx || svEx.user_id !== myId()) throw new Error('내가 만든 봉사 부서만 바꿀 수 있어요.');
        await dbUpdate('service_departments', svEx.id, { name: svName, updated_at: svNow });
        ui.serviceDept = svEx.id;
        closeSheet(); render();
        toast('🤝 봉사 부서 이름을 바꿨어요: ‘' + svName + '’');
        return;
      }
      if (myServiceDepts().some(function (d) { return d.name === svName; })) throw new Error('같은 이름의 봉사 부서가 이미 있어요.');
      var svSaved = await dbAdd('service_departments', { id: uid('svd'), user_id: myId(), name: svName, created_at: svNow, updated_at: svNow });
      ui.tab = 'today'; ui.todaySub = 'service'; ui.serviceTab = 'roster'; ui.serviceDept = svSaved.id;
      closeSheet(); render();
      toast('🤝 ‘' + svName + '’ 봉사 부서를 추가했어요.');
      return;
    }

    if (type === 'service_rotation') {
      var srDate = val('duty_date');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(srDate)) throw new Error('담당 날짜를 골라 주세요.');
      var srDept = findServiceDept(val('department_id'));
      if (!srDept || srDept.user_id !== myId()) throw new Error('봉사 부서를 골라 주세요.');
      var srGroup = val('group_name');
      if (srGroup === '__custom__') srGroup = val('custom_group');
      srGroup = String(srGroup || '').trim().slice(0, 30);
      if (!srGroup) throw new Error('담당 모임 · 팀을 골라 주시거나 ‘직접 입력’에 팀 이름을 적어 주세요.');
      var srMemo = val('memo').slice(0, 200);
      var srNow = new Date().toISOString();
      var srCtx = ui.sheetCtx || {};
      if (srCtx.id) {
        var srEx = findServiceRotation(srCtx.id);
        if (!srEx || srEx.user_id !== myId()) throw new Error('내가 적은 당번만 고칠 수 있어요.');
        await dbUpdate('service_rotations', srEx.id, { department_id: srDept.id, duty_date: srDate, group_name: srGroup, memo: srMemo, updated_at: srNow });
        ui.serviceDept = srDept.id; ui.serviceTab = 'roster';
        closeSheet(); render();
        toast('📆 당번 배정을 고쳤어요.');
        return;
      }
      await dbAdd('service_rotations', { id: uid('srt'), user_id: myId(), department_id: srDept.id, duty_date: srDate, group_name: srGroup, memo: srMemo, created_at: srNow, updated_at: srNow });
      ui.tab = 'today'; ui.todaySub = 'service'; ui.serviceTab = 'roster'; ui.serviceDept = srDept.id;
      closeSheet(); render();
      toast('📆 ' + fmtDateKo(srDate) + ' · ' + srDept.name + ' 당번을 ‘' + srGroup + '’으로 배정했어요.');
      return;
    }

    if (type === 'service_check') {
      var scLabel = val('label');
      if (!scLabel) throw new Error('준비물 · 인계 항목을 적어 주세요.');
      if (scLabel.length > 30) throw new Error('항목은 30자 이내로 적어 주세요.');
      var scDept = selectedServiceDept();
      if (!scDept) throw new Error('먼저 봉사 부서를 만들어 주세요.');
      if (deptChecklist(scDept.id).some(function (x) { return x.label === scLabel; })) throw new Error('같은 항목이 이미 있어요.');
      var scNow = new Date().toISOString();
      await dbAdd('service_checklists', { id: uid('sch'), user_id: myId(), department_id: scDept.id, label: scLabel, is_done: false, created_at: scNow, updated_at: scNow });
      ui.todaySub = 'service'; ui.serviceTab = 'checklist';
      closeSheet(); render();
      toast('✅ ‘' + scLabel + '’ 항목을 추가했어요.');
      return;
    }

    // ── v0.3.0: 📋 예배 순서표 ──
    if (type === 'worship_order') {
      var woDate = val('service_date');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(woDate)) throw new Error('예배 날짜를 골라 주세요.');
      var woName = val('service_name').slice(0, 40) || '주일 오전 예배';
      var woCtx = ui.sheetCtx || {};
      var woEx = woCtx.id ? findWorshipOrder(woCtx.id) : null;
      if (woCtx.id && (!woEx || woEx.user_id !== myId())) throw new Error('내가 적은 예배 순서만 고칠 수 있어요.');
      var woRef = ref3Read('f-wo');
      var woHasRef = woRefUsed || !!(woEx && woEx.scripture);
      var woScripture = '', woBook = '', woChap = 0, woVerse = 0, woBookEnd = '', woChapEnd = 0, woVerseEnd = 0;
      if (woHasRef) {
        woScripture = verseSpanText(woRef);
        woBook = woRef.book; woChap = woRef.chapter; woVerse = woRef.verse || 0;
        woBookEnd = woRef.bookEnd; woChapEnd = woRef.chapterEnd; woVerseEnd = woRef.verseEnd || 0;
      }
      var woNow = new Date().toISOString();
      var woFields = {
        service_date: woDate, service_name: woName, presider: val('presider').slice(0, 40), prayer: val('prayer').slice(0, 40),
        preacher: val('preacher').slice(0, 40), book: woBook, chapter: woChap, verse: woVerse,
        book_end: woBookEnd, chapter_end: woChapEnd, verse_end: woVerseEnd, scripture: woScripture,
        choir: val('choir').slice(0, 80), pianist: val('pianist').slice(0, 80), media: val('media').slice(0, 80),
        notes: val('notes').slice(0, 500), updated_at: woNow
      };
      if (woCtx.id) {
        await dbUpdate('worship_orders', woEx.id, woFields);
        closeSheet(); render();
        toast('📋 예배 순서를 고쳤어요.');
        return;
      }
      await dbAdd('worship_orders', Object.assign({ id: uid('wo'), user_id: myId(), is_sample: false, created_at: woNow }, woFields));
      ui.tab = 'today'; ui.todaySub = 'order';
      closeSheet(); render();
      toast('📋 ' + fmtDateKo(woDate) + ' ' + woName + ' 순서를 저장했어요.');
      return;
    }

    // ── v0.3.0: 🤝 모임 · 선교회 ──
    if (type === 'fellowship_group') {
      var fgName = val('name');
      if (!fgName) throw new Error('모임 이름을 적어 주세요. 예) 1남선교회');
      if (fgName.length > 30) throw new Error('모임 이름은 30자 이내로 적어 주세요.');
      var fgType = val('group_type');
      if (FELLOWSHIP_TYPES.indexOf(fgType) < 0) fgType = FELLOWSHIP_TYPES[0];
      var fgDate = val('meeting_date');
      if (fgDate && !/^\d{4}-\d{2}-\d{2}$/.test(fgDate)) fgDate = '';
      var fgNote = val('meeting_note').slice(0, 60);
      var fgMemo = val('memo').slice(0, 400);
      var fgNow = new Date().toISOString();
      var fgCtx = ui.sheetCtx || {};
      if (fgCtx.id) {
        var fgEx = findFellowship(fgCtx.id);
        if (!fgEx || fgEx.user_id !== myId()) throw new Error('내가 만든 모임만 고칠 수 있어요.');
        if (myFellowships().some(function (g) { return g.name === fgName && g.id !== fgEx.id; })) throw new Error('같은 이름의 모임이 이미 있어요.');
        await dbUpdate('fellowship_groups', fgEx.id, { name: fgName, group_type: fgType, meeting_date: fgDate, meeting_note: fgNote, memo: fgMemo, updated_at: fgNow });
        closeSheet(); render();
        toast('🤝 모임 정보를 고쳤어요: ‘' + fgName + '’');
        return;
      }
      if (myFellowships().some(function (g) { return g.name === fgName; })) throw new Error('같은 이름의 모임이 이미 있어요.');
      await dbAdd('fellowship_groups', { id: uid('fg'), user_id: myId(), name: fgName, group_type: fgType, meeting_date: fgDate, meeting_note: fgNote, memo: fgMemo, created_at: fgNow, updated_at: fgNow });
      ui.tab = 'mokjang'; ui.mokjangSub = 'fellowship';
      closeSheet(); render();
      toast('🤝 ‘' + fgName + '’ 모임을 추가했어요. 봉사부 당번표 담당 고르기에도 보여요.');
      return;
    }

    throw new Error('알 수 없는 입력이에요.');
  }

  async function submitReply(form) {
    var pid = form.getAttribute('data-id');
    var input = form.querySelector('input[name="body"]');
    var body = input ? String(input.value || '').trim() : '';
    if (!body) { if (input) input.focus(); return; }
    await dbAdd('prayer_replies', {
      id: uid('rp'), prayer_id: pid, user_id: myId(), author_name: myName(), body: body,
      is_sample: false, created_at: new Date().toISOString()
    });
    ui.openReplies[pid] = true;
    render();
    toast('💌 위로 한마디를 남겼어요.');
  }

  /* ===========================================================================
     7. 동작(액션) · 기도 타이머 · 시작
     =========================================================================== */

  function run(fn) {
    Promise.resolve().then(fn).catch(function (err) {
      toast((err && err.message) ? err.message : '처리하지 못했어요. 잠시 후 다시 시도해 주세요.');
    });
  }

  function setTab(tab) {
    if (['today', 'word', 'prayer', 'mokjang', 'mission'].indexOf(tab) < 0) return;
    ui.tab = tab;
    ui.todaySub = 'main';    // 탭을 옮기면 ‘오늘’은 언제나 홈부터
    try { sessionStorage.setItem(TAB_KEY, tab); } catch (e) { /* ignore */ }
    render();
    window.scrollTo(0, 0);
  }

  function handleQuick(q) {
    if (q === 'bible') { ui.tab = 'word'; ui.wordSub = 'bible'; render(); window.scrollTo(0, 0); openSheet('bible', {}); }
    else if (q === 'transcription') { ui.tab = 'word'; ui.wordSub = 'transcribe'; render(); window.scrollTo(0, 0); openSheet('transcription', {}); }
    else if (q === 'prayer') { setTab('prayer'); if (!timer.running) timerToggle(); }
    else if (q === 'mokjang') { setTab('mokjang'); }
  }

  async function toggleAmen(pid) {
    var existing = S.prayer_amens.filter(function (a) { return a.prayer_id === pid && a.user_id === myId(); })[0];
    if (existing) {
      await dbRemove('prayer_amens', existing.id);
      render();
      return;
    }
    await dbAdd('prayer_amens', { id: uid('pa'), prayer_id: pid, user_id: myId(), created_at: new Date().toISOString() });
    render();
    toast('🙏 아멘! 함께 기도했어요.');
  }

  async function toggleMissionPray(mid) {
    var existing = S.mission_prayers.filter(function (a) { return a.mission_id === mid && a.user_id === myId(); })[0];
    if (existing) {
      await dbRemove('mission_prayers', existing.id);
      render();
      return;
    }
    await dbAdd('mission_prayers', { id: uid('mp'), mission_id: mid, user_id: myId(), created_at: new Date().toISOString() });
    render();
    toast('🙏 이 선교지를 위해 함께 기도할게요. (돈이 드는 후원이 아니에요)');
  }

  // 🤍 저도 그랬어요 · 같이 기도해요 (공감 한 마디) — 한 기도 제목에 사용자당 1번
  async function toggleEmpathy(pid) {
    var mine = (S.prayer_empathy || []).filter(function (e) { return e.prayer_id === pid && e.user_id === myId(); });
    if (mine.length) {
      for (var i = 0; i < mine.length; i++) await dbRemove('prayer_empathy', mine[i].id);
      render();
      toast('공감을 취소했어요.');
      return;
    }
    await dbAdd('prayer_empathy', {
      id: uid('pe'), prayer_id: pid, user_id: myId(), kind: 'me_too', is_sample: false, created_at: new Date().toISOString()
    });
    render();
    toast('🤍 저도 그랬어요. 함께 기도할게요.');
  }

  // ✨ 응답 취소 — 기도 제목은 그대로 두고 응답 기록만 되돌립니다 (본인만)
  async function cancelAnswer(pid) {
    var p = findPrayer(pid);
    if (!p) return;
    if (!isMyPrayer(p)) { toast('응답은 기도 제목을 쓴 사람만 바꿀 수 있어요.'); return; }
    await dbUpdate('prayer_requests', pid, { is_answered: false, answered_at: null, answered_note: '' });
    render();
    toast('응답 기록을 취소했어요. 기도 제목은 그대로 남아 있어요.');
  }

  // 🔠 어르신 큰 글씨 모드
  function toggleLargeText() {
    Prefs.data.large_text = !Prefs.data.large_text;
    Prefs.save();
    applyPrefs();
    render();
    toast(Prefs.data.large_text ? '🔠 큰 글씨 모드예요. 글씨와 버튼을 크게 보여 드려요.' : '보통 글씨 모드로 돌아왔어요.');
  }

  async function deleteRow(collection, id) {
    var labels = {
      bible_logs: '이 말씀 읽기 기록', bible_listen_logs: '이 말씀 듣기 기록', transcription_logs: '이 필사 기록', prayer_requests: '이 기도 제목',
      study_links: '이 링크', mission_updates: '이 선교 소식', worship_links: '이 찬양 링크',
      promise_items: '이 주님과의 약속', gratitude_notes: '이 감사 한 줄', encouragement_notes: '이 응원 쪽지', stamp_logs: '이 도장',
      worship_items: '이 예배', church_events: '이 일정', personal_todos: '이 할 일', personal_notes: '이 메모',
      personal_calendars: '이 일정표', personal_events: '이 일정',
      pastor_sermons: '이 설교', pastor_visitations: '이 심방 기록', pastor_illustrations: '이 예화·묵상',
      choir_songs: '이 찬양 선곡', school_departments: '이 교회학교 부서', school_classes: '이 반', school_students: '이 학생',
      school_notices: '이 부서 기록', school_prep: '이 준비물 항목', service_departments: '이 봉사 부서', service_rotations: '이 당번 배정',
      service_checklists: '이 준비물 · 인계 항목', worship_orders: '이 예배 순서', fellowship_groups: '이 모임 · 선교회',
      community_posts: '이 나눔 글', community_comments: '이 댓글', community_likes: '이 공감', community_reports: '이 신고'
    };
    var calm = {
      worship_items: '이 예배를 지울까요? 이 예배에 찍은 ⭕ 표시도 함께 지워져요.',
      church_events: '이 일정을 지울까요?',
      personal_todos: '이 할 일을 지울까요?',
      personal_notes: '이 메모를 지울까요? 지운 메모는 되돌릴 수 없어요.',
      personal_calendars: '이 일정표와 안에 있는 일정을 모두 지울까요? 지운 일정은 되돌릴 수 없어요.',
      personal_events: '이 일정을 지울까요? 지운 일정은 되돌릴 수 없어요.',
      pastor_sermons: '이 설교를 지울까요? 지운 설교는 되돌릴 수 없어요.',
      pastor_visitations: '이 심방 기록을 지울까요? 지운 기록은 되돌릴 수 없어요.',
      pastor_illustrations: '이 예화·묵상을 지울까요? 지운 내용은 되돌릴 수 없어요.',
      choir_songs: '이 찬양 선곡을 지울까요? 지운 선곡은 되돌릴 수 없어요.',
      school_departments: '이 부서와 안에 있는 반·학생·출석·소식·준비물을 모두 지울까요? 지운 기록은 되돌릴 수 없어요.',
      school_classes: '이 반을 지울까요? 반의 학생들은 ‘반 미정’으로 남아요.',
      school_students: '이 학생과 그 학생의 출석 기록을 지울까요? 지운 기록은 되돌릴 수 없어요.',
      service_departments: '이 봉사 부서와 안에 있는 당번표·체크리스트를 모두 지울까요? 지운 기록은 되돌릴 수 없어요.',
      service_rotations: '이 당번 배정을 지울까요?',
      worship_orders: '이 예배 순서를 지울까요? 지운 순서는 되돌릴 수 없어요.',
      fellowship_groups: '이 모임 · 선교회를 지울까요? 이미 만든 당번표의 담당 이름은 그대로 남아요.',
      community_posts: '이 글을 지울까요? 달린 댓글과 공감도 함께 지워져요.',
      community_comments: '이 댓글을 지울까요? 지운 댓글은 되돌릴 수 없어요.'
    };
    var label = labels[collection] || '이 항목';
    if (!window.confirm(calm[collection] || (label + '을(를) 삭제할까요?'))) return;
    await dbRemove(collection, id);

    // 로컬 저장소에는 외래키 자동삭제가 없으므로 딸린 아멘·댓글을 함께 정리
    var i;
    if (collection === 'prayer_requests') {
      var amens = S.prayer_amens.filter(function (a) { return a.prayer_id === id; });
      for (i = 0; i < amens.length; i++) await dbRemove('prayer_amens', amens[i].id);
      var reps = S.prayer_replies.filter(function (r) { return r.prayer_id === id; });
      for (i = 0; i < reps.length; i++) await dbRemove('prayer_replies', reps[i].id);
      var emps = (S.prayer_empathy || []).filter(function (e) { return e.prayer_id === id; });
      for (i = 0; i < emps.length; i++) await dbRemove('prayer_empathy', emps[i].id);
    }
    if (collection === 'mission_updates') {
      var mps = S.mission_prayers.filter(function (a) { return a.mission_id === id; });
      for (i = 0; i < mps.length; i++) await dbRemove('mission_prayers', mps[i].id);
    }
    if (collection === 'promise_items') {
      var sts = (S.stamp_logs || []).filter(function (s) { return s.item_id === id; });
      for (i = 0; i < sts.length; i++) await dbRemove('stamp_logs', sts[i].id);
    }
    if (collection === 'worship_items') {
      var wls = (S.worship_logs || []).filter(function (l) { return l.item_id === id; });
      for (i = 0; i < wls.length; i++) await dbRemove('worship_logs', wls[i].id);
    }
    // v0.2.8: 일정표를 지우면 그 안의 일정도 함께 정리
    if (collection === 'personal_calendars') {
      var pces = (S.personal_events || []).filter(function (e) { return e.calendar_id === id; });
      for (i = 0; i < pces.length; i++) await dbRemove('personal_events', pces[i].id);
      if (ui.calKind === id) ui.calKind = '';
    }
    if (collection === 'community_posts') {
      var ccs = (S.community_comments || []).filter(function (c) { return c.post_id === id; });
      for (i = 0; i < ccs.length; i++) await dbRemove('community_comments', ccs[i].id);
      var cls = (S.community_likes || []).filter(function (l) { return l.post_id === id; });
      for (i = 0; i < cls.length; i++) await dbRemove('community_likes', cls[i].id);
      var crs = (S.community_reports || []).filter(function (r) { return r.post_id === id; });
      for (i = 0; i < crs.length; i++) await dbRemove('community_reports', crs[i].id);
    }
    // v0.3.0: 교회학교 · 봉사부 부서를 지우면 안에 있는 기록도 함께 정리
    if (collection === 'school_departments') {
      var scls = (S.school_classes || []).filter(function (c) { return c.department_id === id; });
      for (i = 0; i < scls.length; i++) await dbRemove('school_classes', scls[i].id);
      var ssts = (S.school_students || []).filter(function (st) { return st.department_id === id; });
      for (i = 0; i < ssts.length; i++) await dbRemove('school_students', ssts[i].id);
      var sats = (S.school_attendance || []).filter(function (a) { return a.department_id === id; });
      for (i = 0; i < sats.length; i++) await dbRemove('school_attendance', sats[i].id);
      var snts = (S.school_notices || []).filter(function (n) { return n.department_id === id; });
      for (i = 0; i < snts.length; i++) await dbRemove('school_notices', snts[i].id);
      var sprs = (S.school_prep || []).filter(function (p) { return p.department_id === id; });
      for (i = 0; i < sprs.length; i++) await dbRemove('school_prep', sprs[i].id);
      if (ui.schoolDept === id) { ui.schoolDept = ''; ui.schoolClass = 'all'; }
    }
    if (collection === 'school_classes') {
      var sclSts = (S.school_students || []).filter(function (st) { return st.class_id === id; });
      for (i = 0; i < sclSts.length; i++) await dbUpdate('school_students', sclSts[i].id, { class_id: '' });
      if (ui.schoolClass === id) ui.schoolClass = 'all';
    }
    if (collection === 'school_students') {
      var satSt = (S.school_attendance || []).filter(function (a) { return a.student_id === id; });
      for (i = 0; i < satSt.length; i++) await dbRemove('school_attendance', satSt[i].id);
    }
    if (collection === 'service_departments') {
      var srts = (S.service_rotations || []).filter(function (r) { return r.department_id === id; });
      for (i = 0; i < srts.length; i++) await dbRemove('service_rotations', srts[i].id);
      var svcs = (S.service_checklists || []).filter(function (c) { return c.department_id === id; });
      for (i = 0; i < svcs.length; i++) await dbRemove('service_checklists', svcs[i].id);
      if (ui.serviceDept === id) ui.serviceDept = '';
    }
    render();
    if (ui.sheet === 'worship_config') renderSheet();
    toast('삭제했어요.');
  }

  async function leaveMokjang() {
    var mk = myMokjang();
    if (!mk) return;
    if (!window.confirm('‘' + mk.name + '’에서 나갈까요? 내가 올린 기도 제목과 나눔 글은 그대로 남아요.')) return;
    var mine = S.mokjang_members.filter(function (x) { return x.mokjang_id === mk.id && x.user_id === myId(); });
    for (var i = 0; i < mine.length; i++) await dbRemove('mokjang_members', mine[i].id);
    await dbSaveProfile({ mokjang_id: null });
    render();
    toast(grp() + '에서 나왔어요. 초대코드로 언제든 다시 참여할 수 있어요.');
  }

  /* ---------- 📤 v0.2.6: 간편 공유 바 (카톡·문자 · 밴드 · 페북 · URL 복사 — 0원, API 키 없음) ----------
     · 휴대폰처럼 Web Share API(navigator.share)가 있는 기기에는 ‘📤 공유하기 (카톡·문자 등)’ 큰 버튼을,
       언제나 쓰는 대체 버튼(밴드 · 페북 · URL 복사)을 한 줄에 함께 보여 줍니다.
     · 🔒 나만 보기(private) 기도 제목에는 공유 바를 만들지 않습니다. */

  function appShareUrl() {
    try {
      if (/^https?:$/.test(location.protocol)) return location.href.split('#')[0];
    } catch (e) { /* ignore */ }
    return APP_CONFIG.publicUrl || '';
  }

  function shareItem(o) {
    o = o || {};
    var url = o.url || appShareUrl();
    var text = String(o.text || (APP_CONFIG.appName + ' — ' + APP_CONFIG.appTagline)).slice(0, 400);
    return { title: o.title || APP_CONFIG.appName, text: text, url: url };
  }

  function shareBandHref(text, url) {
    return 'https://band.us/plugin/share?body=' + encodeURIComponent(text + '\n' + url) + '&route=' + encodeURIComponent(url);
  }

  function shareFacebookHref(url) {
    return 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url);
  }

  function shareCardHtml(o) {
    o = o || {};
    var d = shareItem(o);
    var native = !!(navigator.share);
    var key = o.key || 'app';
    var compact = !!o.compact;
    var html = '<div class="share-bar' + (compact ? ' is-compact' : '') + '" data-share-key="' + esc(key) + '">';
    if (native) {
      html += '<button type="button" class="share-native" data-action="share-native" data-share-title="' + esc(d.title) + '" data-share-text="' + esc(d.text) + '" data-share-url="' + esc(d.url) + '">📤 공유하기 (카톡·문자 등)</button>';
    }
    html += '<div class="share-row">' +
      '<a class="share-btn share-band" href="' + esc(shareBandHref(d.text, d.url)) + '" target="_blank" rel="noopener noreferrer" aria-label="밴드로 공유">밴드</a>' +
      '<a class="share-btn share-fb" href="' + esc(shareFacebookHref(d.url)) + '" target="_blank" rel="noopener noreferrer" aria-label="페이스북으로 공유">페북</a>' +
      '<button type="button" class="share-btn share-copy" data-action="share-copy" data-share-url="' + esc(d.url) + '">URL 복사</button>' +
    '</div>' +
    '</div>';
    return html;
  }

  function copyShareUrl(text) {
    var url = String(text || appShareUrl());
    function done() { toast('링크를 복사했어요! 카톡방에 붙여넣기 하세요'); }
    function fallback() {
      try {
        var ta = document.createElement('textarea');
        ta.value = url; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        done();
      } catch (e) {
        toast('복사가 안 되면 주소를 길게 눌러 복사해 주세요: ' + url);
      }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(done, fallback);
    } else fallback();
  }

  function copyText(text) {
    function done() { toast('초대코드 ‘' + text + '’를 복사했어요.'); }
    function fallback() {
      try {
        var ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        done();
      } catch (e) {
        toast('복사가 안 되면 초대코드를 길게 눌러 복사해 주세요: ' + text);
      }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else fallback();
  }

  function resetDemo() {
    if (!window.confirm('이 기기에 저장된 앱 데이터를 모두 지우고 처음 예시 상태로 되돌릴까요?')) return;
    run(async function () {
      await Storage.reset();
      try { sessionStorage.removeItem(TAB_KEY); } catch (e) { /* ignore */ }
      location.reload();
    });
  }

  function doInstall() {
    if (!deferredPrompt) { toast('브라우저 메뉴(⋮ 또는 공유)에서 ‘홈 화면에 추가’를 눌러 주세요.'); return; }
    deferredPrompt.prompt();
    var p = deferredPrompt;
    deferredPrompt = null;
    p.userChoice.then(function () { render(); }, function () { render(); });
  }

  /* ---------- 기도 타이머 ---------- */

  var timer = { running: false, accumulatedMs: 0, startedAt: null, targetSec: 600, notified: false };
  var lastPersistAt = 0;

  function timerSave() {
    try { localStorage.setItem(LS_TIMER_KEY, JSON.stringify(timer)); } catch (e) { /* ignore */ }
  }

  function timerLoad() {
    timer.targetSec = (Prefs.data.prayer_goal_min || 10) * 60;
    try {
      var raw = localStorage.getItem(LS_TIMER_KEY);
      if (raw) {
        var o = JSON.parse(raw);
        if (o && typeof o.accumulatedMs === 'number') {
          timer.accumulatedMs = Math.max(0, o.accumulatedMs || 0);
          timer.targetSec = (typeof o.targetSec === 'number') ? o.targetSec : timer.targetSec;
          timer.startedAt = o.startedAt || null;
          timer.running = !!o.running;
          timer.notified = !!o.notified;
        }
      }
    } catch (e) { /* ignore */ }
    // 탭을 아주 오래(4시간 넘게) 켜 둔 채였으면 잠든 시간을 과하게 적립하지 않도록 정리
    if (timer.running && timer.startedAt && (Date.now() - timer.startedAt) > 4 * 3600000) {
      timer.accumulatedMs += 4 * 3600000;
      timer.running = false;
      timer.startedAt = null;
      timerSave();
    }
    if (timer.running && !timer.startedAt) { timer.running = false; }
  }

  function elapsedMs() {
    return timer.accumulatedMs + ((timer.running && timer.startedAt) ? (Date.now() - timer.startedAt) : 0);
  }

  function elapsedSec() { return Math.floor(elapsedMs() / 1000); }

  function paintTimer() {
    var disp = document.getElementById('timer-display');
    if (!disp) return; // 기도 탭이 열려 있을 때만 화면에 반영
    var sec = elapsedSec();
    disp.textContent = fmtClock(sec);

    var done = timer.targetSec > 0 && sec >= timer.targetSec;
    var st = document.getElementById('timer-state');
    if (st) {
      st.textContent = timer.running ? (done ? '목표를 채웠어요 🎉' : '기도 중…') : (sec > 0 ? '잠시 멈춤' : '준비됨');
      st.className = 'timer-state' + (timer.running ? (done ? ' is-done' : ' is-live') : '');
    }
    var tt = document.getElementById('timer-target');
    if (tt) tt.textContent = timer.targetSec > 0 ? ('목표 ' + Math.round(timer.targetSec / 60) + '분') : '목표: 자유롭게';
    var bar = document.getElementById('timer-bar-fill');
    if (bar) bar.style.width = (timer.targetSec > 0 ? Math.min(100, sec / timer.targetSec * 100) : ((sec % 300) / 300 * 100)).toFixed(1) + '%';
    var btn = document.getElementById('timer-toggle-btn');
    if (btn) btn.textContent = timer.running ? '⏸ 잠시 멈춤' : (sec > 0 ? '▶ 이어서 기도' : '▶ 기도 시작');
    var sbtn = document.getElementById('timer-save-btn');
    if (sbtn) {
      if (sec < 5) sbtn.setAttribute('disabled', '');
      else sbtn.removeAttribute('disabled');
    }
    var presets = document.querySelectorAll('.preset');
    for (var i = 0; i < presets.length; i++) {
      var m = Number(presets[i].getAttribute('data-min')) || 0;
      presets[i].classList.toggle('is-active', m * 60 === timer.targetSec);
    }
  }

  function timerToggle() {
    if (timer.running) {
      timer.accumulatedMs = elapsedMs();
      timer.running = false;
      timer.startedAt = null;
      timerSave();
      paintTimer();
      toast('잠시 멈췄어요. ‘이어서 기도’로 다시 시작할 수 있어요.');
    } else {
      timer.startedAt = Date.now();
      timer.running = true;
      timer.notified = timer.targetSec > 0 && elapsedSec() >= timer.targetSec;
      timerSave();
      paintTimer();
    }
  }

  function setPreset(min) {
    timer.targetSec = Math.max(0, min) * 60;
    timer.notified = timer.targetSec > 0 && elapsedSec() >= timer.targetSec;
    timerSave();
    paintTimer();
  }

  function resetTimer() {
    var sec = elapsedSec();
    if (sec > 30 && !window.confirm('지금까지 잰 ' + fmtDuration(sec) + '을(를) 비울까요? (저장하지 않아요)')) return;
    timer.running = false;
    timer.startedAt = null;
    timer.accumulatedMs = 0;
    timer.notified = false;
    timerSave();
    paintTimer();
    toast('타이머를 비웠어요.');
  }

  async function saveTimer() {
    var sec = elapsedSec();
    if (sec < 5) { toast('5초 이상 기도한 뒤에 저장할 수 있어요.'); return; }
    var goal = timer.targetSec;
    timer.running = false;
    timer.startedAt = null;
    timer.accumulatedMs = 0;
    timer.notified = false;
    timerSave();
    await dbAdd('prayer_sessions', {
      id: uid('ps'), user_id: myId(), session_date: today(), seconds: sec, goal_seconds: goal,
      created_at: new Date().toISOString()
    });
    render();
    toast('🙏 ' + fmtDuration(sec) + ' 기도를 저장했어요.');
  }

  /* ---------- 🎙️ v0.2.8: 기도 음성 녹음 (🔒 나만 보기 · 0원 · 휴대폰 안에서만) ----------
     · 브라우저의 MediaRecorder 로 녹음하고, 녹음 파일(Blob)은 IndexedDB 에 보관합니다.
       (localStorage 는 5MB 라서 소리가 금방 넘칩니다 — IndexedDB 는 용량이 넓어요)
     · 서버로 보내지 않습니다(전송 0%). 마이크를 거부하거나 받지 못해도 오류 없이 안내만 보여 줍니다. */

  var VOICE_DB_NAME = 'mokjang_app_voice_v1';
  var VOICE_STORE = 'voice_recordings';

  var voice = {
    state: 'idle',        // idle | recording | paused | finishing | review
    startedAt: 0, accMs: 0, timerId: null,
    recorder: null, stream: null, chunks: [], mime: '',
    blob: null, draftUrl: '', draftTitle: '', draftMemo: '', draftDur: 0,
    error: '', list: [], listLoaded: false, urls: {}
  };

  function voiceDefaultTitle() {
    var d = new Date();
    var h = d.getHours();
    var ap = h < 12 ? '오전' : '오후';
    var hh = h % 12; if (hh === 0) hh = 12;
    return '기도 녹음 (' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일 ' + ap + ' ' + hh + ':' + pad2(d.getMinutes()) + ')';
  }

  function fmtVoiceWhen(iso) {
    try {
      var d = new Date(iso);
      if (isNaN(d.getTime())) return '';
      var h = d.getHours();
      var ap = h < 12 ? '오전' : '오후';
      var hh = h % 12; if (hh === 0) hh = 12;
      return (d.getMonth() + 1) + '월 ' + d.getDate() + '일 ' + ap + ' ' + hh + ':' + pad2(d.getMinutes());
    } catch (e) { return ''; }
  }

  function voiceExt(mime) {
    var m = String(mime || '').toLowerCase();
    if (m.indexOf('mp4') >= 0) return 'm4a';
    if (m.indexOf('ogg') >= 0) return 'ogg';
    if (m.indexOf('mpeg') >= 0 || m.indexOf('mp3') >= 0) return 'mp3';
    if (m.indexOf('wav') >= 0) return 'wav';
    return 'webm';
  }

  function voiceSizeTxt(n) {
    n = Number(n) || 0;
    if (n >= 1048576) return (n / 1048576).toFixed(1) + 'MB';
    if (n >= 1024) return Math.round(n / 1024) + 'KB';
    return n + 'B';
  }

  function voiceElapsedMs() {
    return voice.accMs + ((voice.state === 'recording' && voice.startedAt) ? (Date.now() - voice.startedAt) : 0);
  }

  function voiceDbAvailable() { return typeof indexedDB !== 'undefined' && !!indexedDB; }

  function voiceDbOpen() {
    return new Promise(function (resolve, reject) {
      if (!voiceDbAvailable()) { reject(new Error('NO_IDB')); return; }
      var req;
      try { req = indexedDB.open(VOICE_DB_NAME, 1); } catch (e) { reject(e); return; }
      req.onupgradeneeded = function () {
        var db = req.result;
        if (!db.objectStoreNames.contains(VOICE_STORE)) db.createObjectStore(VOICE_STORE, { keyPath: 'id' });
      };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { reject(req.error || new Error('IDB_OPEN')); };
      req.onblocked = function () { reject(new Error('IDB_BLOCKED')); };
    });
  }

  function voiceDbPut(rec) {
    return voiceDbOpen().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx;
        try { tx = db.transaction(VOICE_STORE, 'readwrite'); } catch (e) { try { db.close(); } catch (e0) {} reject(e); return; }
        tx.objectStore(VOICE_STORE).put(rec);
        tx.oncomplete = function () { try { db.close(); } catch (e) {} resolve(true); };
        tx.onerror = function () { try { db.close(); } catch (e) {} reject(tx.error || new Error('IDB_PUT')); };
        tx.onabort = function () { try { db.close(); } catch (e) {} reject(tx.error || new Error('IDB_ABORT')); };
      });
    });
  }

  function voiceDbAll() {
    return voiceDbOpen().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx;
        try { tx = db.transaction(VOICE_STORE, 'readonly'); } catch (e) { try { db.close(); } catch (e0) {} reject(e); return; }
        var out = [];
        var req = tx.objectStore(VOICE_STORE).openCursor();
        req.onsuccess = function () {
          var cur = req.result;
          if (cur) { out.push(cur.value); cur.continue(); }
          else { try { db.close(); } catch (e) {} resolve(out); }
        };
        req.onerror = function () { try { db.close(); } catch (e) {} reject(req.error || new Error('IDB_READ')); };
      });
    });
  }

  function voiceDbDelete(id) {
    return voiceDbOpen().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx;
        try { tx = db.transaction(VOICE_STORE, 'readwrite'); } catch (e) { try { db.close(); } catch (e0) {} reject(e); return; }
        tx.objectStore(VOICE_STORE).delete(id);
        tx.oncomplete = function () { try { db.close(); } catch (e) {} resolve(true); };
        tx.onerror = function () { try { db.close(); } catch (e) {} reject(tx.error || new Error('IDB_DEL')); };
        tx.onabort = function () { try { db.close(); } catch (e) {} reject(tx.error || new Error('IDB_ABORT')); };
      });
    });
  }

  function voiceRevokeUrls() {
    Object.keys(voice.urls).forEach(function (k) {
      try { URL.revokeObjectURL(voice.urls[k]); } catch (e) { /* ignore */ }
    });
    voice.urls = {};
  }

  function voiceLoadList() {
    if (!voiceDbAvailable()) { voice.listLoaded = true; voice.list = []; return Promise.resolve(); }
    return voiceDbAll().then(function (rows) {
      voiceRevokeUrls();
      voice.list = rows.slice().sort(function (a, b) { return String(b.created_at || '').localeCompare(String(a.created_at || '')); });
      voice.list.forEach(function (r) {
        try { if (r && r.blob) voice.urls[r.id] = URL.createObjectURL(r.blob); } catch (e) { /* ignore */ }
      });
      voice.listLoaded = true;
      paintVoice();
    }).catch(function () {
      voice.listLoaded = true;
      voice.list = [];
      paintVoice();
    });
  }

  function voiceListHtml() {
    if (!voice.listLoaded) return '<p class="voice-list-empty muted-small">녹음한 기도를 불러오는 중이에요…</p>';
    if (!voice.list.length) return '<p class="voice-list-empty muted-small">아직 저장한 녹음이 없어요. ‘● 녹음 시작’을 눌러 오늘의 기도를 담아 보세요.</p>';
    var rows = voice.list.map(function (r) {
      var url = voice.urls[r.id] || '';
      return '<article class="voice-item" data-voice-id="' + esc(r.id) + '">' +
        '<div class="voice-item-head"><h3 class="voice-item-title">' + esc(r.title || '기도 녹음') + '</h3>' +
          '<span class="voice-item-meta">' + esc(fmtVoiceWhen(r.created_at)) + ' · ' + esc(fmtClock(r.duration_sec || 0)) + ' · ' + esc(voiceSizeTxt(r.size)) + '</span></div>' +
        (r.memo ? '<p class="voice-item-memo">' + esc(r.memo) + '</p>' : '') +
        '<audio class="voice-audio" controls preload="none" src="' + esc(url) + '"></audio>' +
        '<div class="voice-item-acts">' +
          '<button type="button" class="mini-btn" data-action="voice-download" data-id="' + esc(r.id) + '">⬇ 파일 저장</button>' +
          '<button type="button" class="mini-btn is-danger" data-action="voice-del" data-id="' + esc(r.id) + '">삭제</button>' +
        '</div>' +
      '</article>';
    }).join('');
    return '<div class="voice-list" id="voice-list"><h3 class="voice-list-title">🎧 저장한 기도 녹음 <small>' + voice.list.length + '개</small></h3>' + rows + '</div>';
  }

  function voiceReviewHtml() {
    return '<div class="voice-review" id="voice-review">' +
      '<p class="voice-review-lead">🎧 방금 녹음한 기도예요. 제목과 메모를 적고 <b>저장</b>을 눌러 주세요.</p>' +
      (voice.draftUrl ? '<audio class="voice-audio" controls src="' + esc(voice.draftUrl) + '"></audio>' : '') +
      '<div class="form-row"><label class="form-label" for="voice-title">제목 <span class="opt">(선택)</span></label>' +
        '<input class="form-input" id="voice-title" type="text" maxlength="60" placeholder="예) 새벽 기도 · 가족을 위한 기도" value="' + esc(voice.draftTitle) + '"></div>' +
      '<div class="form-row"><label class="form-label" for="voice-memo">짧은 메모 <span class="opt">(선택)</span></label>' +
        '<input class="form-input" id="voice-memo" type="text" maxlength="120" placeholder="예) 마음이 평안해진 기도" value="' + esc(voice.draftMemo) + '"></div>' +
      '<div class="voice-controls">' +
        '<button type="button" class="btn btn-primary" id="voice-save-btn" data-action="voice-save">💾 저장</button>' +
        '<button type="button" class="btn btn-ghost" data-action="voice-download-draft">⬇ 파일 저장</button>' +
        '<button type="button" class="btn btn-ghost" data-action="voice-discard">버리기</button>' +
      '</div>' +
    '</div>';
  }

  function prayerVoiceCard() {
    var st = voice.state;
    var clock = fmtClock(Math.floor(voiceElapsedMs() / 1000));
    var stateTxt = st === 'recording' ? '녹음 중…' : st === 'paused' ? '잠깐 멈춤' : st === 'review' ? '녹음 끝 · 저장해 주세요' : st === 'finishing' ? '녹음 마무리 중…' : '준비됨';
    var dotCls = 'voice-dot' + (st === 'recording' ? ' is-on' : st === 'paused' ? ' is-paused' : '');
    var busy = (st === 'recording' || st === 'paused');
    return '<section class="card voice-card" id="voice-card">' +
      '<div class="card-head"><h2>🎙️ 기도 음성 녹음</h2><span>🔒 나만 보기</span></div>' +
      '<p class="voice-note">' + esc(VOICE_NOTE) + '</p>' +
      '<div class="voice-live">' +
        '<span class="' + dotCls + '" aria-hidden="true"></span>' +
        '<span class="voice-clock" id="voice-clock">' + clock + '</span>' +
        '<span class="voice-state" id="voice-state">' + stateTxt + '</span>' +
      '</div>' +
      '<div class="voice-controls">' +
        '<button type="button" class="btn btn-primary" id="voice-toggle-btn" data-action="voice-toggle"' + (st === 'review' || st === 'finishing' ? ' disabled' : '') + '>' + (st === 'recording' ? '⏸ 잠깐 멈춤' : st === 'paused' ? '▶ 계속 녹음' : '● 녹음 시작') + '</button>' +
        '<button type="button" class="btn btn-ghost" id="voice-stop-btn" data-action="voice-stop"' + (busy ? '' : ' disabled') + '>■ 녹음 끝내기</button>' +
      '</div>' +
      (voice.error ? '<p class="voice-error" id="voice-error" role="alert">' + esc(voice.error) + '</p>' : '') +
      (st === 'review' && voice.blob ? voiceReviewHtml() : '') +
      voiceListHtml() +
    '</section>';
  }

  function paintVoice() {
    var clock = document.getElementById('voice-clock');
    if (!clock) return;
    clock.textContent = fmtClock(Math.floor(voiceElapsedMs() / 1000));
    var card = document.getElementById('voice-card');
    var dot = card ? card.querySelector('.voice-dot') : null;
    if (dot) {
      dot.classList.toggle('is-on', voice.state === 'recording');
      dot.classList.toggle('is-paused', voice.state === 'paused');
    }
  }

  function voiceStartTicker() {
    if (voice.timerId) return;
    voice.timerId = setInterval(paintVoice, 250);
  }

  function voiceStopTicker() {
    if (voice.timerId) { clearInterval(voice.timerId); voice.timerId = null; }
  }

  function voiceStopStream() {
    try {
      if (voice.stream && voice.stream.getTracks) {
        voice.stream.getTracks().forEach(function (t) { try { t.stop(); } catch (e) { /* ignore */ } });
      }
    } catch (e) { /* ignore */ }
    voice.stream = null;
  }

  function voicePickMime() {
    var cands = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/m4a', 'audio/aac', 'audio/ogg;codecs=opus'];
    try {
      if (typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported) {
        for (var i = 0; i < cands.length; i++) {
          if (MediaRecorder.isTypeSupported(cands[i])) return cands[i];
        }
      }
    } catch (e) { /* ignore */ }
    return '';
  }

  function voiceStart() {
    voice.error = '';
    var hasGum = !!(navigator && navigator.mediaDevices && typeof navigator.mediaDevices.getUserMedia === 'function');
    if (!hasGum || typeof MediaRecorder === 'undefined') {
      voice.error = '🎙️ 이 브라우저(또는 기기)에서는 녹음을 쓸 수 없어요. 크롬·엣지·사파리의 최신 버전에서 열어 주세요. 마이크가 없어도 기도 타이머와 글 기록은 그대로 쓸 수 있어요.';
      render();
      return;
    }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      voice.stream = stream;
      var mime = voicePickMime();
      var rec = null;
      try {
        rec = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
      } catch (e1) {
        try { rec = new MediaRecorder(stream); } catch (e2) { rec = null; }
      }
      if (!rec) {
        voiceStopStream();
        voice.error = '🎙️ 이 기기에서는 녹음을 시작할 수 없어요. 잠시 뒤 다시 시도해 주세요.';
        render();
        return;
      }
      voice.recorder = rec;
      voice.chunks = [];
      voice.mime = rec.mimeType || mime || 'audio/webm';
      rec.ondataavailable = function (ev) { if (ev && ev.data && ev.data.size) voice.chunks.push(ev.data); };
      rec.onerror = function () {
        voice.error = '🎙️ 녹음 중에 문제가 생겼어요. 다시 시도해 주세요.';
        voiceStopNow();
      };
      rec.onstop = function () { voiceFinishRecording(); };
      try {
        rec.start();
      } catch (e3) {
        voice.recorder = null;
        voiceStopStream();
        voice.error = '🎙️ 녹음을 시작하지 못했어요. 잠시 뒤 다시 시도해 주세요.';
        render();
        return;
      }
      voice.state = 'recording';
      voice.startedAt = Date.now();
      voice.accMs = 0;
      voiceStartTicker();
      render();
    }).catch(function (err) {
      var nm = (err && err.name) || '';
      if (nm === 'NotAllowedError' || nm === 'SecurityError' || nm === 'PermissionDeniedError') {
        voice.error = '🎙️ 마이크 사용을 허락하지 않으셨어요. 주소창 옆의 마이크 허용을 켜고 다시 눌러 주세요. 허락하지 않으셔도 기도 타이머와 글 기록은 그대로 쓸 수 있어요.';
      } else if (nm === 'NotFoundError' || nm === 'DevicesNotFoundError') {
        voice.error = '🎙️ 이 기기에서 마이크를 찾지 못했어요. 마이크가 연결돼 있는지 확인해 주세요.';
      } else {
        voice.error = '🎙️ 마이크를 켜지 못했어요. 잠시 뒤 다시 시도해 주세요. (녹음 없이도 기도 타이머는 그대로 쓸 수 있어요)';
      }
      render();
    });
  }

  function voiceToggle() {
    if (voice.state === 'idle') { voiceStart(); return; }
    if (voice.state === 'recording' && voice.recorder) {
      try { voice.recorder.pause(); } catch (e) { /* ignore */ }
      voice.accMs = voiceElapsedMs();
      voice.startedAt = 0;
      voice.state = 'paused';
      render();
      return;
    }
    if (voice.state === 'paused' && voice.recorder) {
      try { voice.recorder.resume(); } catch (e) { /* ignore */ }
      voice.startedAt = Date.now();
      voice.state = 'recording';
      render();
    }
  }

  function voiceStop() {
    if (voice.state !== 'recording' && voice.state !== 'paused') return;
    voice.accMs = voiceElapsedMs();
    voice.startedAt = 0;
    voice.state = 'finishing';
    render();
    voiceStopNow();
  }

  function voiceStopNow() {
    voiceStopTicker();
    if (voice.recorder && voice.recorder.state !== 'inactive') {
      try { voice.recorder.stop(); return; } catch (e) { /* fall through */ }
    }
    voiceFinishRecording();
  }

  function voiceFinishRecording() {
    voiceStopTicker();
    voiceStopStream();
    var chunks = voice.chunks || [];
    voice.chunks = [];
    voice.recorder = null;
    if (!chunks.length) {
      voice.state = 'idle';
      voice.blob = null;
      voice.accMs = 0;
      voice.error = '녹음된 소리가 없어요. 마이크 가까이에서 다시 한 번 시도해 주세요.';
      render();
      return;
    }
    var blob = new Blob(chunks, { type: voice.mime || 'audio/webm' });
    if (voice.draftUrl) { try { URL.revokeObjectURL(voice.draftUrl); } catch (e) { /* ignore */ } }
    voice.blob = blob;
    voice.draftDur = Math.max(1, Math.round(voice.accMs / 1000));
    try { voice.draftUrl = URL.createObjectURL(blob); } catch (e) { voice.draftUrl = ''; }
    voice.draftTitle = voiceDefaultTitle();
    voice.draftMemo = '';
    voice.state = 'review';
    render();
  }

  async function voiceSave() {
    if (voice.state !== 'review' || !voice.blob) return;
    var tEl = document.getElementById('voice-title');
    var mEl = document.getElementById('voice-memo');
    var title = tEl ? String(tEl.value || '').trim() : '';
    var memo = mEl ? String(mEl.value || '').trim().slice(0, 120) : '';
    if (!title) title = voice.draftTitle || voiceDefaultTitle();
    var rec = {
      id: uid('vr'), title: title, memo: memo,
      mime: voice.blob.type || voice.mime || 'audio/webm',
      size: voice.blob.size, duration_sec: voice.draftDur || 1,
      created_at: new Date().toISOString(), blob: voice.blob
    };
    try {
      await voiceDbPut(rec);
    } catch (e) {
      voice.error = '이 브라우저에는 녹음을 보관할 수 없어요(저장 공간 사용 불가). [⬇ 파일 저장]으로 파일을 내려받아 보관해 주세요.';
      render();
      return;
    }
    if (voice.draftUrl) { try { URL.revokeObjectURL(voice.draftUrl); } catch (e) { /* ignore */ } }
    voice.draftUrl = '';
    voice.blob = null;
    voice.state = 'idle';
    voice.accMs = 0;
    voice.error = '';
    await voiceLoadList();
    render();
    toast('🎙️ 기도 녹음을 저장했어요. 이 휴대폰 안에만 보관돼요.');
  }

  function voiceDiscard() {
    if (voice.state !== 'review') return;
    if (voice.draftUrl) { try { URL.revokeObjectURL(voice.draftUrl); } catch (e) { /* ignore */ } }
    voice.draftUrl = '';
    voice.blob = null;
    voice.state = 'idle';
    voice.accMs = 0;
    voice.error = '';
    render();
    toast('녹음을 버렸어요. 다시 녹음할 수 있어요.');
  }

  function voiceFileName(rec) {
    var base = String(rec.title || '기도녹음').replace(/[\\/:*?"<>|;,\s]+/g, '_').slice(0, 30) || '기도녹음';
    return '믿음한걸음_기도녹음_' + base + '.' + voiceExt(rec.mime || (rec.blob && rec.blob.type));
  }

  function voiceTriggerDownload(blob, fname) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = fname;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { try { document.body.removeChild(a); URL.revokeObjectURL(url); } catch (e) { /* ignore */ } }, 600);
  }

  function voiceDownload(id) {
    var rec = null;
    for (var i = 0; i < voice.list.length; i++) { if (voice.list[i].id === id) rec = voice.list[i]; }
    if (!rec || !rec.blob) { toast('녹음을 찾지 못했어요.'); return; }
    try {
      voiceTriggerDownload(rec.blob, voiceFileName(rec));
      toast('⬇ 녹음 파일을 저장했어요.');
    } catch (e) {
      toast('녹음 파일을 저장하지 못했어요. 다시 시도해 주세요.');
    }
  }

  function voiceDownloadDraft() {
    if (!voice.blob) return;
    try {
      voiceTriggerDownload(voice.blob, voiceFileName({ title: voice.draftTitle, mime: voice.blob.type || voice.mime, blob: voice.blob }));
      toast('⬇ 녹음 파일을 저장했어요.');
    } catch (e) {
      toast('녹음 파일을 저장하지 못했어요. 다시 시도해 주세요.');
    }
  }

  async function voiceDelete(id) {
    var rec = null;
    for (var i = 0; i < voice.list.length; i++) { if (voice.list[i].id === id) rec = voice.list[i]; }
    if (!rec) return;
    if (!window.confirm('‘' + (rec.title || '기도 녹음') + '’ 녹음을 지울까요? 지운 녹음은 되돌릴 수 없어요.')) return;
    try {
      await voiceDbDelete(id);
    } catch (e) {
      toast('녹음을 지우지 못했어요. 다시 시도해 주세요.');
      return;
    }
    if (voice.urls[id]) { try { URL.revokeObjectURL(voice.urls[id]); } catch (e) { /* ignore */ } delete voice.urls[id]; }
    voice.list = voice.list.filter(function (r) { return r.id !== id; });
    render();
    toast('녹음을 지웠어요.');
  }

  function chime() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      var ctx = new AC();
      var now = ctx.currentTime;
      [660, 880].forEach(function (freq, idx) {
        var o = ctx.createOscillator();
        var g = ctx.createGain();
        o.type = 'sine';
        o.frequency.value = freq;
        var t0 = now + idx * 0.28;
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(0.16, t0 + 0.04);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.9);
        o.connect(g);
        g.connect(ctx.destination);
        o.start(t0);
        o.stop(t0 + 1.0);
      });
      setTimeout(function () { try { ctx.close(); } catch (e) { /* ignore */ } }, 2200);
    } catch (e) { /* 소리가 안 나도 타이머는 계속 동작 */ }
  }

  var tickerStarted = false;
  function startTicker() {
    if (tickerStarted) return;
    tickerStarted = true;
    setInterval(function () {
      if (!timer.running) return;
      paintTimer();
      var sec = elapsedSec();
      if (timer.targetSec > 0 && !timer.notified && sec >= timer.targetSec) {
        timer.notified = true;
        chime();
        if (navigator.vibrate) { try { navigator.vibrate([120, 80, 120]); } catch (e) { /* ignore */ } }
        toast('🙏 기도 목표 시간(' + Math.round(timer.targetSec / 60) + '분)을 채웠어요. 천천히 이어서 기도하세요.');
        paintTimer();
      }
      if (Date.now() - lastPersistAt > 5000) { lastPersistAt = Date.now(); timerSave(); }
    }, 250);
  }

  /* ---------- 화면 렌더 ---------- */

  function setBrand() {
    var bn = document.getElementById('brand-name');
    if (bn) bn.textContent = APP_CONFIG.appName;
    var bt = document.getElementById('brand-tagline');
    if (bt) bt.textContent = APP_CONFIG.appTagline;
    var bc = document.getElementById('brand-church');
    if (bc) bc.textContent = brandSubtitle();
    document.title = communityName() ? (APP_CONFIG.appName + ' · ' + communityName()) : APP_CONFIG.appName;
    var tl = document.getElementById('tab-label-mokjang');
    if (tl) tl.textContent = grp();
    var sl = document.getElementById('side-label-mokjang');
    if (sl) sl.textContent = grp();
    var sbn = document.getElementById('side-brand-name');
    if (sbn) sbn.textContent = APP_CONFIG.appName;
    var sbt = document.getElementById('side-brand-tagline');
    if (sbt) sbt.textContent = APP_CONFIG.appTagline;
    var sbc = document.getElementById('side-church');
    if (sbc) sbc.textContent = brandSubtitle();
    var mjDesc = document.querySelector('meta[name="description"]');
    if (mjDesc) mjDesc.setAttribute('content', APP_CONFIG.appName + ' — ' + APP_CONFIG.appTagline + ' · 성경 읽기·필사·기도·' + grp() + ' 나눔·선교·찬양');
  }

  // v0.2.7: ⛪ 주간 예배 매트릭스의 월~일 머리즐이 상단 헤더 바로 아래에 sticky 로 붙을 수 있게
  //        지금 헤더 높이를 CSS 변수(--ws-sticky-top)에 넣어 둡니다 (PC에서는 헤더가 없어 0).
  function syncStickyTop() {
    try {
      var ah = document.getElementById('app-header');
      var h = (ah && ah.getClientRects().length) ? Math.ceil(ah.getBoundingClientRect().height) : 0;
      document.documentElement.style.setProperty('--ws-sticky-top', h + 'px');
    } catch (e) { /* 기기에서 못 해도 붙임은 기본값으로 */ }
  }

  function watchHeaderHeight() {
    try {
      syncStickyTop();
      var ah = document.getElementById('app-header');
      if (ah && typeof ResizeObserver !== 'undefined') {
        var ro = new ResizeObserver(function () { syncStickyTop(); });
        ro.observe(ah);
      }
      window.addEventListener('resize', syncStickyTop);
    } catch (e) { /* 선택사항 */ }
  }

  function render() {
    var view = document.getElementById('view');
    if (!view || !S) return;
    applyPrefs();
    setBrand();
    // v0.2.9: 📚 목사님 전용 도구함 — 켰을 때만 PC 사이드바에 바로가기를 끼워 넣어요
    syncPastorSideLink();
    // v0.3.0: 🎶 성가대·찬양단 · 🏫 교회학교 교사 · 🤝 봉사부 — 켠 모드만 사이드바에 끼워 넣고, SNS 바도 그려요
    syncRoleSideLinks();
    syncSideSns();
    var html;
    if (ui.tab === 'today') html = (ui.todaySub && ui.todaySub !== 'main') ? viewTodaySub() : viewToday();
    else if (ui.tab === 'word') html = viewWord();
    else if (ui.tab === 'prayer') html = viewPrayer();
    else if (ui.tab === 'mokjang') html = viewMokjang();
    else html = viewMission();
    view.innerHTML = '<div class="tab-panel">' + html + '</div>';

    var tabs = document.querySelectorAll('#tabbar .tab');
    for (var i = 0; i < tabs.length; i++) {
      var on = tabs[i].getAttribute('data-tab') === ui.tab;
      tabs[i].classList.toggle('is-active', on);
      if (on) tabs[i].setAttribute('aria-current', 'page'); else tabs[i].removeAttribute('aria-current');
    }
    // v0.2.6: PC 왼쪽 메뉴바 — 지금 보고 있는 탭·바로가기를 환하게 표시
    var sideTabs = document.querySelectorAll('#side-nav [data-side-tab]');
    for (var si = 0; si < sideTabs.length; si++) {
      var sOn = sideTabs[si].getAttribute('data-side-tab') === ui.tab;
      sideTabs[si].classList.toggle('is-active', sOn);
      if (sOn) sideTabs[si].setAttribute('aria-current', 'page'); else sideTabs[si].removeAttribute('aria-current');
    }
    var sideSubs = document.querySelectorAll('#side-nav [data-side-sub]');
    for (var sj = 0; sj < sideSubs.length; sj++) {
      var subOn = (ui.tab === 'today') && ((ui.todaySub && ui.todaySub !== 'main') ? ui.todaySub : '') === sideSubs[sj].getAttribute('data-side-sub');
      sideSubs[sj].classList.toggle('is-active', subOn);
      if (subOn) sideSubs[sj].setAttribute('aria-current', 'page'); else sideSubs[sj].removeAttribute('aria-current');
    }
    var sideLarge = document.getElementById('side-large-btn');
    if (sideLarge) sideLarge.setAttribute('aria-pressed', Prefs.data.large_text ? 'true' : 'false');
    if (ui.tab === 'prayer') { paintTimer(); paintVoice(); }
    if (ui.tab === 'today' && ui.todaySub === 'notes') filterNoteList();
    if (ui.tab === 'today' && ui.todaySub === 'pastor') {
      var pTab = ui.pastorTab || 'sermons';
      if (pTab === 'sermons') filterSermonList();
      else if (pTab === 'visit') filterVisitList();
      else if (pTab === 'illus') filterIllusList();
    }
    // v0.3.0: 성가대·찬양단 연간 선곡 검색어를 치는 동안 바로 걸러 보여 줌
    if (ui.tab === 'today' && ui.todaySub === 'choir' && ui.choirTab === 'archive') filterChoirArchive();
    syncStickyTop();
  }

  function toast(msg) {
    var root = document.getElementById('toast-root');
    if (!root) return;
    while (root.children.length >= 2) root.removeChild(root.firstChild);
    var el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    root.appendChild(el);
    setTimeout(function () {
      el.classList.add('is-out');
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 280);
    }, 2700);
  }

  /* ---------- 전역 이벤트 연결 ---------- */

  function bindGlobal() {
    document.addEventListener('click', function (e) {
      var el = (e.target && e.target.closest) ? e.target.closest('[data-action]') : null;
      if (!el) return;
      var action = el.getAttribute('data-action');

      if (action === 'backdrop') { if (e.target === el) closeSheet(); return; }
      if (action === 'close-sheet') { closeSheet(); return; }
      if (action === 'tab') { e.preventDefault(); setTab(el.getAttribute('data-tab')); return; }
      if (action === 'side-tab') { e.preventDefault(); setTab(el.getAttribute('data-tab')); return; }
      if (action === 'open-sheet') {
        e.preventDefault();
        openSheet(el.getAttribute('data-sheet'), {
          scope: el.getAttribute('data-scope') || undefined,
          share: el.getAttribute('data-share') || undefined,
          mode: el.getAttribute('data-mode') || undefined,
          welcome: el.getAttribute('data-welcome') || undefined,
          id: el.getAttribute('data-id') || undefined,
          from: el.getAttribute('data-from') || undefined,
          calId: el.getAttribute('data-cal') || undefined,
          kind: el.getAttribute('data-kind') || undefined
        });
        return;
      }
      if (action === 'quick') { e.preventDefault(); handleQuick(el.getAttribute('data-quick')); return; }
      if (action === 'word-sub') { ui.wordSub = el.getAttribute('data-sub'); render(); return; }
      if (action === 'mission-sub') { ui.missionSub = el.getAttribute('data-sub'); render(); return; }
      if (action === 'mokjang-sub') { ui.mokjangSub = el.getAttribute('data-sub'); render(); return; }
      if (action === 'prayer-scope') { ui.prayerScope = el.getAttribute('data-scope'); render(); return; }
      if (action === 'worship-filter') { ui.worshipFilter = el.getAttribute('data-cat'); render(); return; }
      if (action === 'toggle-replies') {
        var rid = el.getAttribute('data-id');
        ui.openReplies[rid] = !ui.openReplies[rid];
        render();
        var inp = document.querySelector('.reply-form[data-id="' + rid + '"] input');
        if (inp) inp.focus();
        return;
      }
      if (action === 'timer-toggle') { timerToggle(); return; }
      if (action === 'timer-preset') { setPreset(Number(el.getAttribute('data-min')) || 0); return; }
      if (action === 'timer-save') { run(saveTimer); return; }
      if (action === 'timer-reset') { resetTimer(); return; }
      if (action === 'amen') { run(function () { return toggleAmen(el.getAttribute('data-id')); }); return; }
      if (action === 'mission-pray') { run(function () { return toggleMissionPray(el.getAttribute('data-id')); }); return; }
      // ── Phase 2 동작 ──
      if (action === 'toggle-large-text') { toggleLargeText(); return; }
      if (action === 'daily-word-edit') {
        ui.dailyWordEdit = true; render();
        var dwEl = document.getElementById('f-dw-text');
        if (dwEl) { try { dwEl.focus(); dwEl.setSelectionRange(dwEl.value.length, dwEl.value.length); } catch (e1) { /* 초점 이동은 선택사항 */ } }
        return;
      }
      if (action === 'daily-word-clear') { setDailyWord(today(), ''); ui.dailyWordEdit = false; render(); toast('오늘의 한마디를 비웠어요.'); return; }
      if (action === 'stamp') { run(function () { return toggleStamp(el.getAttribute('data-id'), today()); }); return; }
      if (action === 'promise-stamp-day') { run(function () { return toggleStamp(el.getAttribute('data-item'), el.getAttribute('data-date')); }); return; }
      if (action === 'promise-cal') { var calId = el.getAttribute('data-id'); ui.openCal[calId] = !ui.openCal[calId]; render(); return; }
      if (action === 'promise-pause') { run(function () { return togglePromisePause(el.getAttribute('data-id')); }); return; }
      if (action === 'promise-again') {
        var pit = findPromise(el.getAttribute('data-id'));
        if (pit) openSheet('promise', { category: pit.category, preset: pit.label, period: pit.period_type, weekdays: pit.weekdays || [] });
        return;
      }
      if (action === 'open-album') { e.preventDefault(); openSheet('album', {}); return; }
      if (action === 'album-save') { saveAlbumImage(); return; }
      if (action === 'empathy') { run(function () { return toggleEmpathy(el.getAttribute('data-id')); }); return; }
      // ── v0.2.4 동작 ──
      if (action === 'today-sub') {
        ui.tab = 'today';
        ui.todaySub = el.getAttribute('data-sub') || 'main';
        if (ui.todaySub === 'calendar') prepCal();
        render();
        window.scrollTo(0, 0);
        return;
      }
      if (action === 'worship-stamp') { run(function () { return toggleWorshipStamp(el.getAttribute('data-id'), el.getAttribute('data-date')); }); return; }
      // ── v0.2.7: 예배 생활 보기 (이번 주 · 이번 달 · 올해) ──
      if (action === 'ws-view') {
        var wsV = el.getAttribute('data-view') || 'week';
        ui.wsView = (wsV === 'month' || wsV === 'year') ? wsV : 'week';
        var wsT = today();
        if (ui.wsView === 'month') { ui.wsMonth = monthKey(wsT); ui.wsSelDay = ''; }
        if (ui.wsView === 'year') { ui.wsYear = wsT.slice(0, 4); }
        render();
        return;
      }
      if (action === 'ws-month-nav') {
        var wmk = wsMonthStart();
        var wY = parseInt(wmk.slice(0, 4), 10), wM = parseInt(wmk.slice(5, 7), 10);
        var wNext = new Date(wY, wM - 1 + (Number(el.getAttribute('data-delta')) || 0), 1);
        ui.wsMonth = wNext.getFullYear() + '-' + pad2(wNext.getMonth() + 1);
        ui.wsSelDay = '';
        render();
        return;
      }
      if (action === 'ws-month-today') {
        ui.wsMonth = monthKey(today());
        ui.wsSelDay = '';
        ui.wsView = 'month';
        render();
        return;
      }
      if (action === 'ws-day') {
        var wds = el.getAttribute('data-date') || '';
        ui.wsSelDay = (ui.wsSelDay === wds) ? '' : wds;
        render();
        if (ui.wsSelDay) {
          try {
            var wdb = document.getElementById('ws-daybox');
            if (wdb && wdb.scrollIntoView) wdb.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
          } catch (e1) { /* 스크롤은 선택사항 */ }
        }
        return;
      }
      if (action === 'ws-year-nav') {
        var wYy = parseInt(wsYearStart(), 10) + (Number(el.getAttribute('data-delta')) || 0);
        ui.wsYear = String(wYy);
        ui.wsView = 'year';
        render();
        return;
      }
      if (action === 'ws-year-today') {
        ui.wsYear = today().slice(0, 4);
        ui.wsView = 'year';
        render();
        return;
      }
      if (action === 'ws-year-month') {
        var wmk2 = el.getAttribute('data-month') || monthKey(today());
        if (!/^\d{4}-\d{2}$/.test(wmk2)) wmk2 = monthKey(today());
        ui.wsMonth = wmk2;
        ui.wsView = 'month';
        ui.wsSelDay = (wmk2 === monthKey(today())) ? today() : '';
        render();
        return;
      }
      if (action === 'cal-nav') { calNav(Number(el.getAttribute('data-delta')) || 0); return; }
      if (action === 'cal-day') { ui.calSelectedDay = el.getAttribute('data-date'); render(); return; }
      if (action === 'cal-today') { ui.calMonth = monthKey(today()); ui.calSelectedDay = today(); render(); return; }
      if (action === 'church-event-edit') { openSheet('church_event', { id: el.getAttribute('data-id') }); return; }
      // ── v0.2.8: 🗓️ 내 일정표 ──
      if (action === 'pcal-kind') {
        var pkKind = el.getAttribute('data-kind') || 'church';
        ui.calKind = pkKind;
        ui.todaySub = (pkKind === 'church') ? 'calendar' : 'mycal';
        if (pkKind !== 'church') prepCal();
        render();
        window.scrollTo(0, 0);
        return;
      }
      if (action === 'pcal-edit') { openSheet('personal_calendar', { id: el.getAttribute('data-id') }); return; }
      if (action === 'pcal-event-edit') { openSheet('personal_event', { id: el.getAttribute('data-id') }); return; }
      if (action === 'pcal-ics') { e.preventDefault(); exportPersonalCalIcs(el.getAttribute('data-id')); return; }
      if (action === 'pcal-preset') {
        var pkName = el.getAttribute('data-name') || '';
        var pkColor = el.getAttribute('data-color') || 'sky';
        var pkInput = document.getElementById('f-pc-name');
        if (pkInput) pkInput.value = pkName;
        var pkRadios = document.querySelectorAll('#sheet-root input[name="color"]');
        for (var pkR = 0; pkR < pkRadios.length; pkR++) pkRadios[pkR].checked = (pkRadios[pkR].value === pkColor);
        return;
      }
      // ── v0.2.8: 🎙️ 기도 음성 녹음 ──
      if (action === 'voice-toggle') { e.preventDefault(); voiceToggle(); return; }
      if (action === 'voice-stop') { e.preventDefault(); voiceStop(); return; }
      if (action === 'voice-save') { e.preventDefault(); run(voiceSave); return; }
      if (action === 'voice-discard') { e.preventDefault(); voiceDiscard(); return; }
      if (action === 'voice-download') { e.preventDefault(); voiceDownload(el.getAttribute('data-id')); return; }
      if (action === 'voice-download-draft') { e.preventDefault(); voiceDownloadDraft(); return; }
      if (action === 'voice-del') { e.preventDefault(); run(function () { return voiceDelete(el.getAttribute('data-id')); }); return; }
      // ── v0.2.9: 📚 목사님 전용 도구함 ──
      if (action === 'pastor-open') {
        ui.tab = 'today';
        ui.todaySub = 'pastor';
        ui.pastorTab = el.getAttribute('data-ptab') || 'sermons';
        render();
        window.scrollTo(0, 0);
        return;
      }
      if (action === 'pastor-tab') {
        ui.pastorTab = el.getAttribute('data-ptab') || 'sermons';
        render();
        window.scrollTo(0, 0);
        return;
      }
      if (action === 'pastor-year') {
        var pyNow = parseInt(ui.pastorYear || today().slice(0, 4), 10) || parseInt(today().slice(0, 4), 10);
        var pyNext = pyNow + (Number(el.getAttribute('data-delta')) || 0);
        if (pyNext < 1900) pyNext = 1900;
        if (pyNext > 2200) pyNext = 2200;
        ui.pastorYear = String(pyNext);
        render();
        return;
      }
      if (action === 'sermon-status') { ui.pastorStatus = el.getAttribute('data-status') || 'all'; render(); return; }
      if (action === 'sermon-edit') { openSheet('pastor_sermon', { id: el.getAttribute('data-id') }); return; }
      if (action === 'sermon-cycle') { run(function () { return cycleSermonStatus(el.getAttribute('data-id')); }); return; }
      if (action === 'sermon-txt') { e.preventDefault(); downloadSermonTxt(el.getAttribute('data-id')); return; }
      if (action === 'sermon-print') { openSheet('sermon_print', { id: el.getAttribute('data-id') }); return; }
      if (action === 'sermon-do-print') { e.preventDefault(); try { window.print(); } catch (errP) { /* 인쇄는 브라우저 몫 */ } return; }
      if (action === 'visit-edit') { openSheet('pastor_visit', { id: el.getAttribute('data-id') }); return; }
      if (action === 'visit-follow') { run(function () { return toggleVisitFollow(el.getAttribute('data-id')); }); return; }
      if (action === 'illus-edit') { openSheet('pastor_illustration', { id: el.getAttribute('data-id') }); return; }
      if (action === 'pastor-tag') { ui.pastorTag = el.getAttribute('data-tag') || ''; render(); return; }
      // ── v0.3.0: 🎶 성가대·찬양단 · 🏫 교회학교 교사 · 🤝 봉사부 · 📋 예배 순서표 · 🤝 모임·선교회 ──
      if (action === 'choir-open') {
        ui.tab = 'today'; ui.todaySub = 'choir';
        ui.choirTab = el.getAttribute('data-ctab') === 'archive' ? 'archive' : 'week';
        render(); window.scrollTo(0, 0);
        return;
      }
      if (action === 'choir-tab') {
        ui.choirTab = el.getAttribute('data-ctab') === 'archive' ? 'archive' : 'week';
        render(); window.scrollTo(0, 0);
        return;
      }
      if (action === 'choir-year') {
        var chy = parseInt(ui.choirYear || today().slice(0, 4), 10) || new Date().getFullYear();
        var chyNext = chy + (Number(el.getAttribute('data-delta')) || 0);
        if (chyNext < 1900) chyNext = 1900;
        if (chyNext > 2200) chyNext = 2200;
        ui.choirYear = String(chyNext);
        ui.choirTab = 'archive';
        render();
        return;
      }
      if (action === 'choir-season') {
        ui.choirSeason = el.getAttribute('data-season') || 'all';
        ui.choirTab = 'archive';
        render();
        return;
      }
      if (action === 'choir-edit') { openSheet('choir_song', { id: el.getAttribute('data-id') }); return; }
      if (action === 'school-open') {
        ui.tab = 'today'; ui.todaySub = 'school';
        ui.schoolTab = el.getAttribute('data-stab') === 'notices' ? 'notices' : 'attend';
        render(); window.scrollTo(0, 0);
        return;
      }
      if (action === 'school-tab') {
        ui.schoolTab = el.getAttribute('data-stab') === 'notices' ? 'notices' : 'attend';
        render(); window.scrollTo(0, 0);
        return;
      }
      if (action === 'school-dept') {
        ui.schoolDept = el.getAttribute('data-id') || '';
        ui.schoolClass = 'all';
        render();
        return;
      }
      if (action === 'school-dept-quick') {
        run(function () { return quickAddSchoolDept(el.getAttribute('data-name'), el.getAttribute('data-age')); });
        return;
      }
      if (action === 'school-dept-edit') { openSheet('school_dept', { id: el.getAttribute('data-id') }); return; }
      if (action === 'school-dept-preset') {
        var sdpName = document.getElementById('f-sd-name');
        var sdpAge = document.getElementById('f-sd-age');
        if (sdpName) sdpName.value = el.getAttribute('data-name') || '';
        if (sdpAge) sdpAge.value = el.getAttribute('data-age') || '';
        return;
      }
      if (action === 'school-class') {
        ui.schoolClass = el.getAttribute('data-id') || 'all';
        render();
        return;
      }
      if (action === 'school-class-edit') { openSheet('school_class', { id: el.getAttribute('data-id') }); return; }
      if (action === 'school-student-edit') { openSheet('school_student', { id: el.getAttribute('data-id') }); return; }
      if (action === 'school-attend') {
        run(function () { return toggleSchoolAttend(el.getAttribute('data-id'), el.getAttribute('data-status')); });
        return;
      }
      if (action === 'school-prep') {
        run(function () { return toggleSchoolPrep(el.getAttribute('data-id')); });
        return;
      }
      if (action === 'school-notice-edit') { openSheet('school_notice', { id: el.getAttribute('data-id') }); return; }
      if (action === 'service-open') {
        ui.tab = 'today'; ui.todaySub = 'service';
        ui.serviceTab = el.getAttribute('data-stab') === 'checklist' ? 'checklist' : 'roster';
        render(); window.scrollTo(0, 0);
        return;
      }
      if (action === 'service-tab') {
        ui.serviceTab = el.getAttribute('data-stab') === 'checklist' ? 'checklist' : 'roster';
        render(); window.scrollTo(0, 0);
        return;
      }
      if (action === 'service-dept') {
        ui.serviceDept = el.getAttribute('data-id') || '';
        render();
        return;
      }
      if (action === 'service-dept-quick') {
        run(function () { return quickAddServiceDept(el.getAttribute('data-name')); });
        return;
      }
      if (action === 'service-dept-edit') { openSheet('service_dept', { id: el.getAttribute('data-id') }); return; }
      if (action === 'service-dept-preset') {
        var svdName = document.getElementById('f-svd-name');
        if (svdName) svdName.value = el.getAttribute('data-name') || '';
        return;
      }
      if (action === 'service-rotation-edit') { openSheet('service_rotation', { id: el.getAttribute('data-id') }); return; }
      if (action === 'service-check') {
        run(function () { return toggleServiceCheck(el.getAttribute('data-id')); });
        return;
      }
      if (action === 'order-edit') { openSheet('worship_order', { id: el.getAttribute('data-id') }); return; }
      if (action === 'fellowship-edit') { openSheet('fellowship_group', { id: el.getAttribute('data-id') }); return; }
      if (action === 'share-text') {
        e.preventDefault();
        var shKind = el.getAttribute('data-share-kind') || '';
        shareFormattedText(shareTextForKind(shKind), shareToastForKind(shKind), shareEmptyForKind(shKind));
        return;
      }
      if (action === 'todo-filter') { ui.todoFilter = el.getAttribute('data-f') || 'today'; render(); return; }
      if (action === 'todo-toggle') { run(function () { return toggleTodo(el.getAttribute('data-id')); }); return; }
      if (action === 'todo-edit') { openSheet('personal_todo', { id: el.getAttribute('data-id') }); return; }
      // ── v0.2.7: 🔔 할 일 알림 · 📅 캘린더에 담기(.ics) ──
      if (action === 'todo-notify') { run(function () { return toggleTodoNotify(el.getAttribute('data-id')); }); return; }
      if (action === 'todo-ics') { e.preventDefault(); downloadTodoIcs(findTodo(el.getAttribute('data-id'))); return; }
      if (action === 'todo-remind-done') {
        var trdId = el.getAttribute('data-id');
        removeTodoReminder(trdId);
        var trd = findTodo(trdId);
        if (trd && !trd.is_done) run(function () { return toggleTodo(trdId); });
        return;
      }
      if (action === 'todo-remind-close') { removeTodoReminder(el.getAttribute('data-id')); return; }
      if (action === 'note-edit') { openSheet('personal_note', { id: el.getAttribute('data-id') }); return; }
      // ── v0.2.5 동작 ──
      if (action === 'community-scope') { ui.communityScope = el.getAttribute('data-f') || 'public'; render(); return; }
      // ── v0.2.6 동작 ──
      if (action === 'community-cat') {
        var newCat = el.getAttribute('data-c') || 'all';
        ui.communityCat = (newCat === FREE_SHARE_CAT) ? FREE_SHARE_CAT : 'all';
        render();
        return;
      }
      if (action === 'share-copy') { copyShareUrl(el.getAttribute('data-share-url') || appShareUrl()); return; }
      if (action === 'share-native') {
        var shUrl = el.getAttribute('data-share-url') || appShareUrl();
        if (navigator.share) {
          run(function () {
            return navigator.share({
              title: el.getAttribute('data-share-title') || APP_CONFIG.appName,
              text: el.getAttribute('data-share-text') || '',
              url: shUrl
            }).catch(function (err) {
              if (err && err.name === 'AbortError') return;
              copyShareUrl(shUrl);
            });
          });
        } else {
          copyShareUrl(shUrl);
        }
        return;
      }
      if (action === 'cpost-like') { run(function () { return toggleCommunityLike(el.getAttribute('data-id')); }); return; }
      if (action === 'cpost-thread') {
        var thId = el.getAttribute('data-id');
        ui.openThreads[thId] = !ui.openThreads[thId];
        render();
        var thInp = document.querySelector('.ccomment-form[data-id="' + thId + '"] input');
        if (thInp) { try { thInp.focus({ preventScroll: true }); } catch (eFocus) { /* 초점 이동은 선택사항 */ } }
        return;
      }
      if (action === 'cpost-edit') { openSheet('community_post', { id: el.getAttribute('data-id') }); return; }
      if (action === 'cpost-report') { run(function () { return reportCommunityPost(el.getAttribute('data-id')); }); return; }
      if (action === 'answer-cancel') { run(function () { return cancelAnswer(el.getAttribute('data-id')); }); return; }
      if (action === 'together-toggle') { toggleTogether(); return; }
      if (action === 'encourage') { run(function () { return sendEncouragement(el.getAttribute('data-to-user'), el.getAttribute('data-to-name'), el.getAttribute('data-mokjang')); }); return; }
      if (action === 'del') { run(function () { return deleteRow(el.getAttribute('data-collection'), el.getAttribute('data-id')); }); return; }
      if (action === 'copy-invite') { copyText(el.getAttribute('data-code') || ''); return; }
      if (action === 'leave-mokjang') { run(leaveMokjang); return; }
      if (action === 'reset-demo') { resetDemo(); return; }
      if (action === 'install') { doInstall(); return; }
      if (action === 'dismiss-install') { Prefs.data.install_dismissed = true; Prefs.save(); render(); return; }
      // ── v0.3.1: 🔑 카카오 · 구글 로그인 ──
      if (action === 'auth-signin') { e.preventDefault(); handleAuthSignIn(el.getAttribute('data-provider')); return; }
      if (action === 'auth-guest') { e.preventDefault(); closeSheet(); return; }
      if (action === 'auth-signout') { e.preventDefault(); run(signOutAccount); return; }
    });

    document.addEventListener('submit', function (e) {
      var form = (e.target && e.target.closest) ? e.target.closest('form[data-form]') : null;
      if (!form) return;
      e.preventDefault();
      var type = form.getAttribute('data-form');
      if (type === 'reply') {
        run(function () { return submitReply(form); });
        return;
      }
      if (type === 'gratitude') {
        run(function () { return submitGratitude(form); });
        return;
      }
      if (type === 'daily-word') {
        submitDailyWord(form);
        return;
      }
      if (type === 'community_comment') {
        run(function () { return submitCommunityComment(form); });
        return;
      }
      clearSheetError();
      submitSheet(type, form).catch(function (err) {
        showSheetError((err && err.message) ? err.message : '저장하지 못했어요. 다시 시도해 주세요.');
      });
    });

    document.addEventListener('change', function (e) {
      var t = e.target;
      // v0.2.7: 🔔 할 일 알림 — 켜면 ‘언제 알릴까요?’가 보이고, 시간이 비어 있으면 안내를 띄웁니다
      if (t && t.id === 'f-td-notify') {
        var tnOn = !!t.checked;
        var tnWhen = document.getElementById('td-notify-when');
        if (tnWhen) tnWhen.classList.toggle('is-hidden', !tnOn);
        var tnTime = document.getElementById('f-td-time');
        var tnEmpty = document.getElementById('td-notify-empty');
        if (tnEmpty) tnEmpty.classList.toggle('is-hidden', !(tnOn && !(tnTime && tnTime.value)));
        if (tnOn) requestNotifyPermission();
        return;
      }
      if (t && t.id === 'f-td-time') {
        var tnE = document.getElementById('td-notify-empty');
        var tnC = document.getElementById('f-td-notify');
        if (tnE && tnC && tnC.checked) tnE.classList.toggle('is-hidden', !!t.value);
        return;
      }
      // v0.3.0: 📋 교회학교 출석 날짜를 바꾸면 바로 그 날짜의 출석부로 다시 그려요
      if (t && t.id === 'school-date') {
        var sdt = String(t.value || '');
        if (/^\d{4}-\d{2}-\d{2}$/.test(sdt)) { ui.schoolDate = sdt; render(); }
        return;
      }
      // v0.2.9: 설교 준비·보관함 — 예배 종류로 거르기
      if (t && t.id === 'pastor-worship-filter') {
        ui.pastorWorship = t.value || 'all';
        render();
        return;
      }
      // 주님과의 약속 담기 시트: 카테고리를 바꾸면 ‘무엇을 담을까요?’ 목록을 새로 그려요
      if (t && t.name === 'category' && t.type === 'radio' && ui.sheet === 'promise') {
        var zone = document.getElementById('promise-item-zone');
        if (zone) zone.innerHTML = promiseItemZone(t.value, '');
        return;
      }
      // v0.2.6: 나눔 글 갈래에서 🎁 무료 나눔을 고르면 안전 안내를 바로 보여 줍니다
      if (t && t.name === 'category' && t.type === 'radio' && ui.sheet === 'community_post') {
        var fsn = document.getElementById('free-share-notice');
        if (fsn) fsn.classList.toggle('is-hidden', t.value !== FREE_SHARE_CAT);
        return;
      }
      // v0.2.3: 성경 읽기 · 필사 기록의 ‘책 · 장 · 절’ 3칸 선택기 — 책을 바꾸면 장 선택지를 다시 채우고,
      // 끝 책은 시작 책부터만, 절은 끝 절과 서로 맞춰요.
      var ref3Hit = ref3EventMatch(t, 'change');
      if (ref3Hit) { ref3Sync(ref3Hit[0], ref3Hit[1]); return; }
      if (!e.target || e.target.id !== 'f-tr-photo') return;
      var file = (e.target.files && e.target.files[0]) ? e.target.files[0] : null;
      var box = document.getElementById('photo-preview');
      var img = box ? box.querySelector('img') : null;
      if (!file || !img) return;
      try {
        img.src = URL.createObjectURL(file);
        box.classList.add('is-shown');
      } catch (err) { /* 미리보기를 못 해도 저장은 됩니다 */ }
    });

    // 절 입력칸에 숫자를 치는 동안에도 미리보기가 바로 바뀌게 (v0.2.3)
    document.addEventListener('input', function (e) {
      // v0.2.4: 메모장 검색어를 치는 동안 바로 걸러 보여 줌
      if (e.target && e.target.id === 'note-search') {
        ui.noteQuery = e.target.value || '';
        filterNoteList();
        return;
      }
      // v0.2.9: 설교 · 심방 · 예화 검색어를 치는 동안 바로 걸러 보여 줌
      if (e.target && e.target.id === 'pastor-sermon-search') {
        ui.pastorQuery = e.target.value || '';
        filterSermonList();
        return;
      }
      if (e.target && e.target.id === 'pastor-visit-search') {
        ui.pastorVisitQuery = e.target.value || '';
        filterVisitList();
        return;
      }
      if (e.target && e.target.id === 'pastor-illus-search') {
        ui.pastorIllusQuery = e.target.value || '';
        filterIllusList();
        return;
      }
      // v0.3.0: 성가대·찬양단 연간 선곡 검색어를 치는 동안 바로 걸러 보여 줌
      if (e.target && e.target.id === 'choir-search') {
        ui.choirQuery = e.target.value || '';
        filterChoirArchive();
        return;
      }
      var hit = ref3EventMatch(e.target, 'input');
      if (hit) ref3Sync(hit[0], hit[1]);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && ui.sheet) closeSheet();
    });

    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      deferredPrompt = e;
      if (S && ui.tab === 'today' && !isStandalone() && !Prefs.data.install_dismissed) render();
    });

    window.addEventListener('appinstalled', function () {
      deferredPrompt = null;
      Prefs.data.install_dismissed = true;
      Prefs.save();
      render();
    });
  }

  /* ---------- 서비스 워커(오프라인 캐시) 등록 ---------- */

  function registerSW() {
    if (!('serviceWorker' in navigator)) return;
    var h = location.hostname;
    var ok = location.protocol === 'https:' || h === 'localhost' || h === '127.0.0.1';
    if (!ok) return; // 파일을 바로 두 번 클릭해 열었을 때는 localStorage로 동작
    // v0.2.3: sw.js 자체를 브라우저 HTTP 캐시(최대 10분)에 기다리지 않고 늘 서버에서 확인합니다.
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).catch(function (e) {
      if (window.console) console.warn('서비스 워커 등록 실패(오프라인 캐시만 꺼짐):', e);
    });
  }

  /* ---------- 첫 화면 오류 표시 ---------- */

  function showBootError(err) {
    var view = document.getElementById('view');
    if (!view) return;
    view.innerHTML = '<section class="card"><h2 class="section-title">앱을 불러오지 못했어요</h2>' +
      '<p class="log-note" style="margin-top:8px">' + esc((err && err.message) || '알 수 없는 오류') + '</p>' +
      '<p class="muted-small" style="margin-top:8px">인터넷 연결을 확인한 뒤 다시 시도해 주세요. 계속 문제가 있으면 설정(⚙)에서 저장 방식을 점검해 주세요.</p>' +
      '<button type="button" class="btn btn-primary btn-block" style="margin-top:14px" onclick="location.reload()">다시 시도</button></section>';
  }

  /* ---------- 시작 ---------- */

  async function init() {
    Prefs.load();
    applyPrefs();
    timerLoad();

    try {
      var savedTab = sessionStorage.getItem(TAB_KEY);
      if (savedTab && ['today', 'word', 'prayer', 'mokjang', 'mission'].indexOf(savedTab) >= 0) ui.tab = savedTab;
    } catch (e) { /* ignore */ }

    // v0.3.1: 🔑 카카오·구글 로그인 결과로 돌아왔는지 확인하고, 저장된 로그인을 이어서 씁니다.
    //           체험 모드(기본값)에서는 즉시 통과 — 네트워크 요청을 하지 않아요.
    if (authApi() && authApi().configured) {
      try { await authApi().init(); } catch (eAuth) { /* 로그인 처리에 실패해도 앱은 열려요 */ }
    }
    if (authApi()) {
      // 로그인·로그아웃 상태가 바뀌면 화면(닉네임·이메일·계정 칩)에 바로 반영해요
      authApi().onChange(function () {
        if (ui.sheet === 'login') renderSheet();
        else if (S && !ui.sheet) render();
      });
    }

    try {
      S = await Storage.loadAll();
    } catch (err) {
      // v0.3.1: Supabase 연결 모드인데 서버에 닿지 않거나(오프라인) 아직 준비가 덜 됐으면
      //         오류 화면 대신 이 기기에만 저장하는 체험 모드로 조용히 이어서 열어요.
      if (Storage && Storage.name === 'supabase') {
        serverUnreachable = true;
        Storage = createLocalAdapter();
        try {
          S = await Storage.loadAll();
        } catch (err2) {
          showBootError(err2);
          return;
        }
      } else {
        showBootError(err);
        return;
      }
    }
    // v0.2.9: 📚 목회자 모드 (이 기기 설정 그대로 반영)
    S.pastor_mode = pastorModeOn();

    render();
    bindGlobal();
    if (serverUnreachable) toast('🌱 서버에 연결하지 못해 이 기기에만 저장하면서 열었어요.');
    startTicker();
    watchHeaderHeight();
    // v0.2.7: 🔔 할 일 알림 — 앱을 열자마자 한 번 확인하고, 열려 있는 동안 20초마다 확인합니다
    checkTodoReminders();
    startTodoReminderTicker();
    // v0.2.8: 🎙️ 기도 음성 녹음 목록 불러오기 (IndexedDB)
    voiceLoadList();
    registerSW();

    // 첫 방문: 공동체(교회) 이름을 아직 안 정했으면 웰컴 설정 시트를 한 번 띄웁니다 (나중에 할게요 가능)
    if (!community() && !Prefs.data.welcome_done) {
      openSheet('community', { mode: 'setup', welcome: '1' });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
