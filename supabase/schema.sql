-- =============================================================================
--  믿음 한 걸음 (매일 믿음의 걸음걸이) — Supabase(무료 요금제) 스키마 · Phase 2판 (v0.3.0)
--  (멀티 교회 · 멀티 공동체 템플릿: 교회/모임마다 communities 행 하나로 완전히 분리)
-- -----------------------------------------------------------------------------
--  사용법
--    1) https://supabase.com → 무료(Free) 프로젝트를 하나 만듭니다.
--    2) 왼쪽 메뉴 SQL Editor → New query → 이 파일 전체를 붙여넣고 [Run].
--       (여러 번 실행해도 안전하도록 만들었습니다. 1차만 이미 실행한 프로젝트에도 그대로 다시 실행하면
--        2차 컬럼·표·정책이 빠진 것만 더해집니다.)
--    3) Authentication → Sign In / Providers → Anonymous sign-ins 를 켭니다.
--    4) Project Settings → API 의 Project URL 과 anon public key 를 복사해
--       work/mokjang-app/app.js 의 APP_CONFIG.storage 에 넣고 driver 를 'supabase' 로 바꿉니다.
--
--  구조
--    communities (교회·공동체: 이름, 소그룹 부르는 이름(목장/구역/셀/소그룹), 초대코드, 공식 링크)
--      └─ mokjangs (소그룹 방: 목장·구역·셀·소그룹)  └─ profiles.community_id (내가 속한 공동체)
--           └─ mokjang_members, 기도·필사·선교·찬양·라이브 링크 …
--      └─ 2차: promise_items(주님과의 약속) · stamp_logs(참 잘했어요 도장) · gratitude_notes(오늘 한 줄)
--              encouragement_notes(몰래 응원 쪽지) · prayer_empathy(저도 그랬어요) · reflections(회고, 선택)
--      └─ v0.2.4: worship_items(예배 구성) · worship_logs(⭕ 예배 출석) · church_events(우리 교회 일정표)
--              personal_todos(✅ 나만의 할 일) · personal_notes(📝 나만의 메모장)
--      └─ v0.2.5: community_posts(💬 나눔 글) · community_comments(댓글) · community_likes(🤍 공감) · community_reports(🚩 신고)
--      └─ v0.2.6: bible_listen_logs(🎧 성경 듣기 기록 — 철저히 본인만 · 기존 bible_logs 는 그대로)
--      └─ v0.2.9: pastor_sermons(📖 설교 준비·보관함) · pastor_visitations(🏠 심방 일지) · pastor_illustrations(💡 예화·묵상 창고)
--              셋 다 철저히 본인만(🔒 나만 보기 · owner-only RLS). 목회자 모드(⚙ 설정)는 기기 설정이라 표가 없습니다.
--      └─ v0.3.0: choir_songs(🎶 성가대·찬양단 선곡) · worship_orders(📋 예배 순서표) · fellowship_groups(🤝 모임·선교회)
--              service_departments · service_rotations · service_checklists(🤝 봉사부) — 공동체 성도가 함께 읽고, 만든 사람만 고치고 지움
--              school_departments · school_classes · school_students · school_attendance · school_notices · school_prep(🏫 교회학교 교사)
--              — 학생·반 기록은 철저히 본인만(🔒 나만 보기 · owner-only RLS)
--
--  ⚠ 보안의 핵심은 아래 RLS(Row Level Security) 정책입니다.
--     · '나만 보기(private)' 기도 제목은 본인만 읽을 수 있습니다.
--     · '우리 목장(mokjang)' 기도 제목·나눔은 같은 목장 식구만 읽을 수 있습니다.
--     · '함께 기도(public)' 는 '같은 공동체(교회)'의 로그인한 성도에게만 공개됩니다.
--     · 주님과의 약속(promise_items) · 도장(stamp_logs) · 오늘 한 줄(gratitude_notes) · 회고(reflections)는
--       철저히 본인(user_id = auth.uid())만 읽고 씁니다. 순위표·공개 도장판은 없습니다.
--     · 기도 응답(answered_at · answered_note)은 기존 prayer_requests 행의 컬럼이라
--       원래 공개 범위(visibility)와 RLS 를 그대로 따릅니다. 응답 저장·취소는 글쓴이 본인만.
--     · 몰래 응원 쪽지(encouragement_notes)는 보낸 사람과 받은 사람만 읽습니다.
--     · v0.2.4 의 예배 생활(worship_items·worship_logs) · 개인 할 일(personal_todos) · 개인 메모(personal_notes)는
--       철저히 본인만 읽고 씁니다. 교회 일정표(church_events)는 같은 공동체 성도가 함께 읽고, 만든 사람·목자만 고치고 지웁니다.
--     · v0.2.5 나눔 · 커뮤니티(community_posts)는 글마다 공개 범위를 지킵니다:
--       private = 글쓴이 본인만 · mokjang = 같은 목장(mokjang_members) 식구만 · public = 로그인한 성도 누구나.
--       고치기·지우기는 글쓴이 본인만, 댓글(community_comments)은 볼 수 있는 글에만 달 수 있고 지우기는 쓴 사람 본인만.
--       신고(community_reports)는 로그인한 성도라면 누구나 기록할 수 있습니다.
--     · v0.2.6 성경 듣기(bible_listen_logs)는 기존 성경 읽기(bible_logs)와 똑같이 철저히 본인만 읽고 씁니다.
--       (기존 bible_logs 표는 한 칸도 바꾸지 않아 그대로 호환됩니다)
--     · v0.2.8 내 일정표(personal_calendars·personal_events)는 철저히 본인(user_id = auth.uid())만 읽고 씁니다.
--       기도 음성 녹음은 서버로 보내지 않으므로(전송 0%) 이 스키마에 오디오 표가 없습니다.
--     · v0.2.9 목사님 전용 도구함(pastor_sermons·pastor_visitations·pastor_illustrations)은 철저히 본인만 읽고 씁니다.
--       설교 원고·심방 일지·예화는 다른 성도·다른 목회자에게 보이지 않습니다(🔒 나만 보기 · owner-only RLS).
--     · v0.3.0 교회학교 교사 도구함(school_*)은 학생 이름이 담기므로 철저히 본인만 읽고 씁니다(🔒 나만 보기 · owner-only RLS).
--       성가대·찬양단(choir_songs) · 예배 순서표(worship_orders) · 봉사부(service_*) · 모임·선교회(fellowship_groups)는
--       같은 공동체(community_id = my_community_id()) 성도가 함께 읽고, 만들고 고치고 지우기는 본인만 합니다.
--       우리 교회 SNS 바로가기 주소는 기기 설정(⚙ 설정)에만 저장되므로 표가 없습니다.
--     · 모든 글은 community_id 로 격리되어 다른 교회·공동체에서는 보이지 않습니다.
--     · 초대코드 조회·공동체/목장 생성은 SECURITY DEFINER 함수로만 가능해서,
--       초대코드 목록이 밖으로 새지 않습니다.
--     · 후원 계좌번호를 담을 칸 자체가 없습니다(공식 안내 링크 official_url 만 저장).
--     · 성경 본문을 담는 칸은 없습니다(책·장·절 메모와 대한성서공회 공식 링크만).
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 0. 확장
-- -----------------------------------------------------------------------------
create extension if not exists "pgcrypto";

-- -----------------------------------------------------------------------------
-- 1. 테이블 (컬렉션 이름 = app.js 의 COLLECTIONS 와 1:1)
-- -----------------------------------------------------------------------------

-- 최상위: 교회·공동체 (교회마다 독립된 공간)
create table if not exists public.communities (
  id                 uuid primary key default gen_random_uuid(),
  name               text not null check (char_length(trim(name)) between 1 and 60),
  group_label        text not null default '목장' check (group_label in ('목장','구역','셀','소그룹')),
  invite_code        text not null unique,                 -- 교회 성도가 공동체에 들어올 때 쓰는 초대코드
  church_youtube_url text not null default '' check (church_youtube_url = '' or church_youtube_url ~* '^https?://'),
  church_website_url text not null default '' check (church_website_url = '' or church_website_url ~* '^https?://'),
  is_sample          boolean not null default false,
  is_demo            boolean not null default false,
  created_at         timestamptz not null default now()
);

-- 소그룹 방 (목장 / 구역 / 셀 / 소그룹) — 반드시 하나의 공동체에 속합니다
create table if not exists public.mokjangs (
  id           uuid primary key default gen_random_uuid(),
  community_id uuid not null references public.communities(id) on delete cascade,
  name         text not null,
  description  text not null default '',
  invite_code  text not null unique,
  owner_id     uuid references auth.users(id) on delete set null,
  is_demo      boolean not null default false,
  is_sample    boolean not null default false,
  created_at   timestamptz not null default now()
);

-- 내 프로필 (auth.users 1명당 1행) — community_id 가 '내가 속한 교회·공동체'
create table if not exists public.profiles (
  id           uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '',
  community_id uuid references public.communities(id) on delete set null,
  role         text not null default 'member' check (role in ('member','leader')),
  mokjang_id   uuid references public.mokjangs(id) on delete set null,  -- 지금 들어와 있는 소그룹 방
  created_at   timestamptz not null default now()
);

-- 소그룹 방 멤버
create table if not exists public.mokjang_members (
  id           uuid primary key default gen_random_uuid(),
  mokjang_id   uuid not null references public.mokjangs(id) on delete cascade,
  user_id      uuid not null references auth.users(id) on delete cascade,
  display_name text not null default '',
  role         text not null default 'member' check (role in ('leader','member')),
  is_sample    boolean not null default false,
  created_at   timestamptz not null default now(),
  unique (mokjang_id, user_id)
);

-- 성경 읽기 기록 (본문은 저장하지 않음! 책·장·메모만)
create table if not exists public.bible_logs (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid() references auth.users(id) on delete cascade,
  log_date    date not null default current_date,
  testament   text not null default 'old' check (testament in ('old','new')),
  book        text not null,
  chapter     integer not null check (chapter between 1 and 200),
  verse_range text not null default '',
  completed   boolean not null default true,
  reflection  text not null default '',
  is_sample   boolean not null default false,
  created_at  timestamptz not null default now()
);

-- 성경 듣기 기록 (v0.2.6 · 본문·음원은 저장하지 않음! 들은 책·장·메모만 · 철저히 본인만)
create table if not exists public.bible_listen_logs (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid() references auth.users(id) on delete cascade,
  log_date    date not null default current_date,
  testament   text not null default 'old' check (testament in ('old','new')),
  book        text not null,
  chapter     integer not null check (chapter between 1 and 200),
  book_end    text,
  chapter_end integer,
  verse_range text not null default '',
  completed   boolean not null default true,
  memo        text not null default '',
  is_sample   boolean not null default false,
  created_at  timestamptz not null default now()
);
-- v0.2.6: 여러 번 실행해도 안전하도록 책을 넘는 범위 칸을 보강합니다.
alter table public.bible_listen_logs add column if not exists book_end text;
alter table public.bible_listen_logs add column if not exists chapter_end integer;

-- 필사 기록 (사진은 파일 이름만 기록 → Phase 2에서 Supabase Storage에 올린 주소를 photo_url에)
create table if not exists public.transcription_logs (
  id               uuid primary key default gen_random_uuid(),
  user_id          uuid not null default auth.uid() references auth.users(id) on delete cascade,
  author_name      text not null default '',
  log_date         date not null default current_date,
  verse_ref        text not null,
  memo             text not null default '',
  photo_name       text not null default '',
  photo_url        text,
  share_to_mokjang boolean not null default false,
  mokjang_id       uuid references public.mokjangs(id) on delete set null,
  is_sample        boolean not null default false,
  created_at       timestamptz not null default now()
);

-- 기도 타이머 세션
create table if not exists public.prayer_sessions (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null default auth.uid() references auth.users(id) on delete cascade,
  session_date date not null default current_date,
  seconds      integer not null check (seconds >= 0),
  goal_seconds integer not null default 0,
  created_at   timestamptz not null default now()
);

-- 기도 제목 (공개 범위: private / mokjang / public) — 공동체 단위로 격리
create table if not exists public.prayer_requests (
  id            uuid primary key default gen_random_uuid(),
  community_id  uuid not null references public.communities(id) on delete cascade,
  user_id       uuid references auth.users(id) on delete cascade,
  author_name   text not null default '',
  mokjang_id    uuid references public.mokjangs(id) on delete cascade,
  visibility    text not null default 'private' check (visibility in ('private','mokjang','public')),
  title         text not null default '',
  body          text not null,
  verse_ref     text not null default '',                 -- 2차: 붙든 말씀 구절 표기(예: 시편 23:1) — 본문이 아니라 표기만
  is_answered   boolean not null default false,
  answered_at   date,                                     -- 2차: 응답 날짜 (null 허용)
  answered_note text not null default '',                 -- 2차: 짧은 감사 한마디(160자 이내 권장)
  is_sample     boolean not null default false,
  created_at    timestamptz not null default now(),
  -- 비공개·공개 글에는 목장 id 가 없어야 하고, 목장 글에는 목장 id 가 반드시 있어야 합니다.
  constraint prayer_private_no_mokjang check (visibility <> 'private' or mokjang_id is null),
  constraint prayer_public_no_mokjang  check (visibility <> 'public'  or mokjang_id is null),
  constraint prayer_mokjang_needs_id   check (visibility <> 'mokjang' or mokjang_id is not null)
);

-- '아멘 · 함께 기도했어요' (사용자당 기도 제목 1개에 1번)
create table if not exists public.prayer_amens (
  id         uuid primary key default gen_random_uuid(),
  prayer_id  uuid not null references public.prayer_requests(id) on delete cascade,
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (prayer_id, user_id)
);

-- 짧은 위로 한마디
create table if not exists public.prayer_replies (
  id          uuid primary key default gen_random_uuid(),
  prayer_id   uuid not null references public.prayer_requests(id) on delete cascade,
  user_id     uuid not null default auth.uid() references auth.users(id) on delete cascade,
  author_name text not null default '',
  body        text not null check (char_length(body) <= 160),
  is_sample   boolean not null default false,
  created_at  timestamptz not null default now()
);

-- 선교 소식 (계좌번호 칸 없음 — 공식 안내 링크만) — 공동체 단위
create table if not exists public.mission_updates (
  id              uuid primary key default gen_random_uuid(),
  community_id    uuid not null references public.communities(id) on delete cascade,
  user_id         uuid references auth.users(id) on delete set null,
  title           text not null,
  field_name      text not null default '',
  missionary_name text not null default '',
  body            text not null,
  update_date     date not null default current_date,
  official_url    text not null default '' check (official_url = '' or official_url ~* '^https?://'),
  is_sample       boolean not null default false,
  created_at      timestamptz not null default now()
);

-- 선교지를 위한 '기도 후원하기' (돈 아님 — 함께 기도 버튼)
create table if not exists public.mission_prayers (
  id         uuid primary key default gen_random_uuid(),
  mission_id uuid not null references public.mission_updates(id) on delete cascade,
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz default now(),
  unique (mission_id, user_id)
);

-- 찬양 · 힐링보이스 (유튜브 공식 링크만, 음원 파일 없음) — 공동체 단위
create table if not exists public.worship_links (
  id           uuid primary key default gen_random_uuid(),
  community_id uuid not null references public.communities(id) on delete cascade,
  user_id      uuid references auth.users(id) on delete set null,
  title        text not null,
  category     text not null default '찬양' check (category in ('찬양','힐링보이스','설교')),
  youtube_id   text not null check (youtube_id ~ '^[A-Za-z0-9_-]{11}$'),
  youtube_url  text not null check (youtube_url ~* '^https://'),
  channel_name text not null default '',
  note         text not null default '',
  is_sample    boolean not null default false,
  created_at   timestamptz not null default now()
);

-- 라이브 · 모임 링크 (mokjang_id 가 null 이면 공동체 전체) — 공동체 단위
create table if not exists public.study_links (
  id            uuid primary key default gen_random_uuid(),
  community_id  uuid not null references public.communities(id) on delete cascade,
  user_id       uuid references auth.users(id) on delete set null,
  mokjang_id    uuid references public.mokjangs(id) on delete cascade,
  title         text not null,
  url           text not null check (url ~* '^https?://'),
  schedule_note text not null default '',
  is_sample     boolean not null default false,
  created_at    timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 1-b. Phase 2 테이블 · 컬럼 (1차 스키마를 이미 실행한 프로젝트에도 안전하게 더해집니다)
-- -----------------------------------------------------------------------------

-- 1차 prayer_requests 에 더하는 2차 컬럼 (이미 있으면 넘어갑니다)
--   · answered_at : 응답 날짜 (기도 응답 · 기도 응답 보관함)
--   · verse_ref   : 붙든 말씀 구절 표기(책·장·절만, 성경 본문은 저장하지 않음)
alter table public.prayer_requests add column if not exists answered_at date;
alter table public.prayer_requests add column if not exists verse_ref text not null default '';

-- v0.2.1: 성경 읽기 ‘시작 장 ~ 끝 장’ 범위 기록
--   · chapter_end : 읽은 끝 장. 비어 있으면 chapter 와 같은 한 장으로 읽습니다(예전 기록 그대로 사용).
--   · 예) 베드로후서 1~3장 → chapter = 1, chapter_end = 3 (3장으로 셉니다)
alter table public.bible_logs add column if not exists chapter_end integer;
update public.bible_logs set chapter_end = chapter where chapter_end is null;
alter table public.bible_logs drop constraint if exists bible_logs_chapter_end_range;
alter table public.bible_logs add constraint bible_logs_chapter_end_range
  check (chapter_end is null or (chapter_end between 1 and 200 and chapter_end >= chapter));

-- v0.2.2: 책을 넘어 이어 읽는 범위 기록 (시작 책·장 ~ 끝 책·장)
--   · book_end : 읽은 끝 책. 비어 있으면 book 과 같은 책입니다(예전 기록 그대로 사용).
--   · 예) 베드로후서 1장 ~ 요한일서 2장 → book = '베드로후서', chapter = 1, book_end = '요한일서', chapter_end = 2 (5장으로 셉니다)
--   · 책이 다를 때는 끝 장이 시작 장보다 작을 수 있으므로(예: 베드로후서 3장 ~ 요한일서 2장)
--     ‘chapter_end >= chapter’ 제약은 같은 책일 때만 적용합니다.
alter table public.bible_logs add column if not exists book_end text;
update public.bible_logs set book_end = book where book_end is null;
alter table public.bible_logs drop constraint if exists bible_logs_chapter_end_range;
alter table public.bible_logs add constraint bible_logs_chapter_end_range
  check (chapter_end is null or (chapter_end between 1 and 200
    and (coalesce(book_end, book) <> book or chapter_end >= chapter)));

-- 주님과의 약속 — 내가 고른 신앙 항목을 기간과 함께 담아 내 홈에 펼쳐 두는 ‘장바구니’
-- (철저히 나만 보기: 아래 RLS 가 user_id = auth.uid() 만 허용합니다)
create table if not exists public.promise_items (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null default auth.uid() references auth.users(id) on delete cascade,
  community_id uuid references public.communities(id) on delete set null,
  category     text not null check (category in ('word','transcribe','prayer','dawn','worship','evangelism','serve','custom')),
  label        text not null check (char_length(trim(label)) between 1 and 60),
  period_type  text not null default 'year' check (period_type in ('day','week','month','year')),
  start_date   date not null,
  end_date     date not null,
  weekdays     smallint[] not null default '{}',           -- 0=일 … 6=토 (안 정하면 빈 배열)
  target_count integer check (target_count is null or target_count >= 0),
  is_active    boolean not null default true,
  is_paused    boolean not null default false,             -- 잠시 쉬기 (기록은 그대로 남음)
  is_sample    boolean not null default false,
  created_at   timestamptz not null default now(),
  constraint promise_period_ok check (end_date >= start_date),
  constraint promise_weekdays_ok check (weekdays <@ array[0,1,2,3,4,5,6]::smallint[])
);

-- ‘⭕ 참 잘했어요’ 도장 — 하루 한 번, 같은 칸을 다시 누르면 취소 (item_id + stamped_on 유일)
create table if not exists public.stamp_logs (
  id         uuid primary key default gen_random_uuid(),
  item_id    uuid not null references public.promise_items(id) on delete cascade,
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  stamped_on date not null default current_date,
  thank_note text not null default '' check (char_length(thank_note) <= 200),
  created_at timestamptz not null default now(),
  unique (item_id, stamped_on)
);

-- 🌿 오늘 한 줄 — 날짜별 감사 한 줄 (하루에 한 줄, 고쳐 쓰기 가능)
create table if not exists public.gratitude_notes (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  note_date  date not null default current_date,
  body       text not null check (char_length(trim(body)) between 1 and 200),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, note_date)
);

-- 💌 몰래 응원 쪽지 — 보낸 사람과 받은 사람만 조용히 보는 ‘오늘 기도했어요’ 한마디
create table if not exists public.encouragement_notes (
  id           uuid primary key default gen_random_uuid(),
  community_id uuid references public.communities(id) on delete set null,
  mokjang_id   uuid references public.mokjangs(id) on delete set null,
  from_user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  from_name    text not null default '',
  to_user_id   uuid references auth.users(id) on delete cascade,
  to_name      text not null default '',
  body         text not null check (char_length(body) between 1 and 200),
  is_sample    boolean not null default false,
  created_at   timestamptz not null default now()
);

-- 🤍 저도 그랬어요 · 같이 기도해요 — 볼 수 있는 기도 제목에만 남기는 공감 한 마디
create table if not exists public.prayer_empathy (
  id         uuid primary key default gen_random_uuid(),
  prayer_id  uuid not null references public.prayer_requests(id) on delete cascade,
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  kind       text not null default 'me_too' check (kind in ('me_too','praying')),
  is_sample  boolean not null default false,
  created_at timestamptz not null default now(),
  unique (prayer_id, user_id, kind)
);

-- 나의 변화 돌아보기(월말·연말 회고) — 아직 화면은 2차 후반에 쓰지만 자리는 미리 만들어 둡니다 (본인만)
create table if not exists public.reflections (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  kind       text not null default 'monthly' check (kind in ('monthly','yearly')),
  period_key text not null,                                -- 예: '2027-01' / '2027'
  body       text not null default '' check (char_length(body) <= 1000),
  created_at timestamptz not null default now(),
  unique (user_id, kind, period_key)
);

-- ── v0.2.4 ────────────────────────────────────────────────────────────────
-- ⛪ 이번 주 나의 예배 생활 — 예배 항목(기본 예배 켜기/끄기 · 새벽기도 요일 · 직접 추가)과 ⭕ 표시
-- (철저히 나만 보기: 아래 RLS 가 user_id = auth.uid() 만 허용합니다)
create table if not exists public.worship_items (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid() references auth.users(id) on delete cascade,
  preset_key  text not null default '' check (char_length(preset_key) <= 40),
  name        text not null check (char_length(trim(name)) between 1 and 30),
  days        smallint[] not null default '{}',
  time        text not null default '' check (time = '' or time ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'),
  is_preset   boolean not null default false,
  is_enabled  boolean not null default true,
  is_custom   boolean not null default false,
  is_sample   boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  constraint worship_days_ok check (days <@ array[0,1,2,3,4,5,6]::smallint[])
);
-- 기본 예배는 한 사람당 한 줄 (직접 추가한 예배는 preset_key = '' 라 여러 줄 허용)
create unique index if not exists uq_worship_items_user_preset
  on public.worship_items (user_id, preset_key) where preset_key <> '';

-- ⭕ 예배 참석 표시 — 하루 한 번, 같은 칸을 다시 누르면 취소 (item_id + worshipped_on 유일)
create table if not exists public.worship_logs (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null default auth.uid() references auth.users(id) on delete cascade,
  item_id       uuid not null references public.worship_items(id) on delete cascade,
  worshipped_on date not null default current_date,
  is_sample     boolean not null default false,
  created_at    timestamptz not null default now(),
  unique (item_id, worshipped_on)
);

-- 📅 우리 교회 일정표 — 같은 공동체(교회) 성도끼리 함께 보는 일정 (만든 사람/목자(리더)가 고치고 지움)
create table if not exists public.church_events (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null default auth.uid() references auth.users(id) on delete cascade,
  community_id uuid references public.communities(id) on delete set null,
  mokjang_id   uuid references public.mokjangs(id) on delete set null,
  scope        text not null default 'church' check (scope in ('church','mokjang')),
  event_date   date not null,
  event_time   text not null default '' check (event_time = '' or event_time ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'),
  title        text not null check (char_length(trim(title)) between 1 and 60),
  memo         text not null default '' check (char_length(memo) <= 200),
  is_sample    boolean not null default false,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

-- ✅ 오늘 할 일 · 개인 일정 (철저히 나만 보기)
create table if not exists public.personal_todos (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  todo_date  date not null default current_date,
  todo_time  text not null default '' check (todo_time = '' or todo_time ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'),
  title      text not null check (char_length(trim(title)) between 1 and 80),
  memo       text not null default '' check (char_length(memo) <= 200),
  is_done    boolean not null default false,
  done_at    timestamptz,
  -- v0.2.7: 🔔 할 일 알림 (앱이 열려 있을 때 정한 시각에 한 번 알려 줌)
  notify          boolean not null default false,
  notify_before   integer not null default 0 check (notify_before in (0, 10, 30)),
  notified_key    text not null default '',
  is_sample  boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
-- v0.2.7: 이미 만든 personal_todos 표에도 알림 칸을 더합니다 (여러 번 실행해도 안전)
alter table public.personal_todos add column if not exists notify boolean not null default false;
alter table public.personal_todos add column if not exists notify_before integer not null default 0;
alter table public.personal_todos add column if not exists notified_key text not null default '';

-- 📝 나만의 메모장 (철저히 나만 보기)
create table if not exists public.personal_notes (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title      text not null default '' check (char_length(title) <= 60),
  body       text not null check (char_length(trim(body)) between 1 and 2000),
  is_sample  boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ── v0.2.8 ────────────────────────────────────────────────────────────────
-- 🗓️ 내 일정표 (철저히 나만 보기 · 여러 개) — 직장 · 학교 · 동아리처럼 이름과 색을 가진 개인 일정표
create table if not exists public.personal_calendars (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name       text not null check (char_length(trim(name)) between 1 and 20),
  color      text not null default 'sky' check (color in ('sky','gold','sage','lavender','rose','peach','slate')),
  is_sample  boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 🗓️ 내 일정표의 일정 (철저히 나만 보기) — 일정표를 지우면 그 안의 일정도 함께 지워집니다
create table if not exists public.personal_events (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid() references auth.users(id) on delete cascade,
  calendar_id uuid not null references public.personal_calendars(id) on delete cascade,
  event_date  date not null,
  event_time  text not null default '' check (event_time = '' or event_time ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'),
  title       text not null check (char_length(trim(title)) between 1 and 60),
  memo        text not null default '' check (char_length(memo) <= 200),
  is_sample   boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- ── v0.2.9 ────────────────────────────────────────────────────────────────
-- 📖 설교 준비·보관함 (철저히 나만 보기) — 목회자 모드 도구함의 설교 기록
create table if not exists public.pastor_sermons (
  id             uuid primary key default gen_random_uuid(),
  user_id        uuid not null default auth.uid() references auth.users(id) on delete cascade,
  sermon_date    date not null,
  worship_type   text not null default '주일 오전' check (worship_type in ('주일 오전','주일 오후','수요','금요','새벽','심방·장례·결혼','기타')),
  status         text not null default 'planned' check (status in ('planned','meditating','writing','done')),
  series         text not null default '' check (char_length(series) <= 60),
  title          text not null check (char_length(trim(title)) between 1 and 80),
  book           text not null default '',                    -- 본문 책 (예: 마태복음) — 통계용
  chapter        integer not null default 0,
  verse          integer not null default 0,
  book_end       text not null default '',
  chapter_end    integer not null default 0,
  verse_end      integer not null default 0,
  scripture      text not null default '' check (char_length(scripture) <= 60),   -- 표기 (예: 마태복음 5:1–12)
  message        text not null default '' check (char_length(message) <= 500),   -- 핵심 한 줄 메시지
  outline        text not null default '' check (char_length(outline) <= 3000),  -- 개요 (대지 1·2·3)
  illustration   text not null default '' check (char_length(illustration) <= 4000), -- 예화 · 적용
  manuscript     text not null default '' check (char_length(manuscript) <= 20000), -- 설교 원고
  is_sample      boolean not null default false,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

-- 🏠 심방 일지 (철저히 나만 보기) — 성도님 개인 사연이 담기므로 본인만
create table if not exists public.pastor_visitations (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid() references auth.users(id) on delete cascade,
  visit_date  date not null,
  person      text not null check (char_length(trim(person)) between 1 and 40),
  visit_type  text not null default '가정' check (visit_type in ('가정','병원','전화','카페','기타')),
  notes       text not null default '' check (char_length(notes) <= 2000),
  follow_date date,
  follow_done boolean not null default false,
  is_sample   boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- 💡 예화 · 묵상 창고 (철저히 나만 보기) — 설교에 쓸 예화·묵상과 태그
create table if not exists public.pastor_illustrations (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title      text not null check (char_length(trim(title)) between 1 and 80),
  tags       text[] not null default '{}',
  source     text not null default '' check (char_length(source) <= 80),
  content    text not null check (char_length(trim(content)) between 1 and 4000),
  is_sample  boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ── v0.3.0 ────────────────────────────────────────────────────────────────
-- 🎶 성가대 · 찬양단 선곡 — 같은 공동체 성도가 함께 읽고, 만들고 고치고 지우기는 본인만
--   · 파트 연습 링크 5개(소프라노·알토·테너·베이스·합창)는 유튜브 공식 영상 주소만 저장합니다(음원 파일 없음).
create table if not exists public.choir_songs (
  id             uuid primary key default gen_random_uuid(),
  user_id        uuid not null default auth.uid() references auth.users(id) on delete cascade,
  community_id   uuid references public.communities(id) on delete set null,
  worship_date   date not null,
  service_type   text not null default '주일 1부' check (service_type in ('주일 1부','주일 2부','주일 오후','수요','금요','특별')),
  season         text not null default '일반' check (season in ('일반','부활절','맥추감사','추수감사','성탄절','특별')),
  title          text not null check (char_length(trim(title)) between 1 and 80),
  conductor_note text not null default '' check (char_length(conductor_note) <= 300),
  rehearsal_note text not null default '' check (char_length(rehearsal_note) <= 120),
  link_soprano   text not null default '' check (char_length(link_soprano) <= 300),
  link_alto      text not null default '' check (char_length(link_alto) <= 300),
  link_tenor     text not null default '' check (char_length(link_tenor) <= 300),
  link_bass      text not null default '' check (char_length(link_bass) <= 300),
  link_choir     text not null default '' check (char_length(link_choir) <= 300),
  is_sample      boolean not null default false,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

-- 📋 이번 주 예배 순서표 (주보) — 같은 공동체 성도가 함께 읽고, 만들고 고치고 지우기는 본인만
--   · 개인 사연·연락처는 넣지 않습니다. 설교 본문은 표기(scripture)만 저장하고 본문은 대한성서공회 공식 페이지로 연결합니다.
create table if not exists public.worship_orders (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null default auth.uid() references auth.users(id) on delete cascade,
  community_id uuid references public.communities(id) on delete set null,
  service_date date not null,
  service_name text not null default '주일 오전 예배' check (char_length(service_name) <= 40),
  presider     text not null default '' check (char_length(presider) <= 40),
  prayer       text not null default '' check (char_length(prayer) <= 40),
  preacher     text not null default '' check (char_length(preacher) <= 40),
  book         text not null default '',
  chapter      integer not null default 0,
  verse        integer not null default 0,
  book_end     text not null default '',
  chapter_end  integer not null default 0,
  verse_end    integer not null default 0,
  scripture    text not null default '' check (char_length(scripture) <= 60),
  choir        text not null default '' check (char_length(choir) <= 80),
  pianist      text not null default '' check (char_length(pianist) <= 80),
  media        text not null default '' check (char_length(media) <= 80),
  notes        text not null default '' check (char_length(notes) <= 500),
  is_sample    boolean not null default false,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

-- 🤝 모임 · 선교회 (목장·구역·셀·남선교회·여선교회·남전도회·여전도회·기타) — 같은 공동체가 함께 읽음
create table if not exists public.fellowship_groups (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null default auth.uid() references auth.users(id) on delete cascade,
  community_id uuid references public.communities(id) on delete set null,
  name         text not null check (char_length(trim(name)) between 1 and 30),
  group_type   text not null default '기타' check (group_type in ('목장','구역','셀','남선교회','여선교회','남전도회','여전도회','기타')),
  meeting_date date,
  meeting_note text not null default '' check (char_length(meeting_note) <= 60),
  memo         text not null default '' check (char_length(memo) <= 400),
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

-- 🤝 봉사부 (식사·주방·청소·주차·안내 등) — 같은 공동체가 함께 읽음
create table if not exists public.service_departments (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null default auth.uid() references auth.users(id) on delete cascade,
  community_id uuid references public.communities(id) on delete set null,
  name         text not null check (char_length(trim(name)) between 1 and 30),
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

-- 📆 봉사 주간 당번표 — 날짜와 담당 모임(목장·남선교회·여선교회 등 또는 직접 입력한 팀) · 대타·교대 메모
create table if not exists public.service_rotations (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null default auth.uid() references auth.users(id) on delete cascade,
  community_id  uuid references public.communities(id) on delete set null,
  department_id uuid not null references public.service_departments(id) on delete cascade,
  duty_date     date not null,
  group_name    text not null check (char_length(trim(group_name)) between 1 and 30),
  memo          text not null default '' check (char_length(memo) <= 200),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- ✅ 봉사부 준비물 · 인계 체크리스트 (부서별)
create table if not exists public.service_checklists (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null default auth.uid() references auth.users(id) on delete cascade,
  community_id  uuid references public.communities(id) on delete set null,
  department_id uuid not null references public.service_departments(id) on delete cascade,
  label         text not null check (char_length(trim(label)) between 1 and 30),
  is_done       boolean not null default false,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- 🏫 교회학교 교사 도구함 — 학생·반 기록은 철저히 본인만 (🔒 나만 보기 · owner-only RLS)
create table if not exists public.school_departments (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name       text not null check (char_length(trim(name)) between 1 and 30),
  age_label  text not null default '' check (char_length(age_label) <= 30),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.school_classes (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null default auth.uid() references auth.users(id) on delete cascade,
  department_id uuid not null references public.school_departments(id) on delete cascade,
  name          text not null check (char_length(trim(name)) between 1 and 20),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create table if not exists public.school_students (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null default auth.uid() references auth.users(id) on delete cascade,
  department_id uuid not null references public.school_departments(id) on delete cascade,
  class_id      uuid references public.school_classes(id) on delete set null,
  name          text not null check (char_length(trim(name)) between 1 and 20),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create table if not exists public.school_attendance (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null default auth.uid() references auth.users(id) on delete cascade,
  department_id uuid not null references public.school_departments(id) on delete cascade,
  class_id      uuid references public.school_classes(id) on delete set null,
  student_id    uuid not null references public.school_students(id) on delete cascade,
  attend_date   date not null,
  status        text not null default 'attend' check (status in ('attend','absent','new')),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  unique (student_id, attend_date)
);

create table if not exists public.school_notices (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null default auth.uid() references auth.users(id) on delete cascade,
  department_id uuid not null references public.school_departments(id) on delete cascade,
  kind          text not null default 'notice' check (kind in ('notice','prayer')),
  title         text not null default '' check (char_length(title) <= 60),
  body          text not null default '' check (char_length(body) <= 400),
  event_date    date,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create table if not exists public.school_prep (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null default auth.uid() references auth.users(id) on delete cascade,
  department_id uuid not null references public.school_departments(id) on delete cascade,
  label         text not null check (char_length(trim(label)) between 1 and 30),
  is_done       boolean not null default false,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- ── v0.2.5 ────────────────────────────────────────────────────────────────
-- 💬 나눔 · 커뮤니티 방 — 글 한 편마다 공개 범위를 가집니다.
--   · public  : 로그인한 성도 누구나 읽기 (‘전체 공개’)
--   · mokjang : 같은 목장(mokjang_members) 식구만 읽기 (‘우리 목장’)
--   · private : 글쓴이 본인만 읽기 (‘🔒 나만 보기’)
--   · 고치기·지우기 : 글쓴이 본인만 (아래 RLS 정책)
--   · 계좌번호·헌금 안내 문구는 앱(looksLikeMoneyRequest)에서 막고, 이 표에는 그런 칸이 없습니다.
create table if not exists public.community_posts (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null default auth.uid() references auth.users(id) on delete cascade,
  author_name  text not null default '' check (char_length(author_name) <= 30),
  community_id uuid references public.communities(id) on delete set null,
  mokjang_id   uuid references public.mokjangs(id) on delete set null,
  visibility   text not null default 'public' check (visibility in ('public','mokjang','private')),
  category     text not null default '자유' check (category in ('은혜 나눔','일상·안부','질문·도움','자유')),
  title        text not null default '' check (char_length(title) <= 60),
  body         text not null check (char_length(trim(body)) between 1 and 1000),
  is_sample    boolean not null default false,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  constraint community_posts_mokjang_vis check (visibility <> 'mokjang' or mokjang_id is not null)
);

-- 💬 댓글 — 볼 수 있는 글에만 달 수 있고, 지우기는 쓴 사람 본인만
create table if not exists public.community_comments (
  id          uuid primary key default gen_random_uuid(),
  post_id     uuid not null references public.community_posts(id) on delete cascade,
  user_id     uuid not null default auth.uid() references auth.users(id) on delete cascade,
  author_name text not null default '' check (char_length(author_name) <= 30),
  body        text not null check (char_length(trim(body)) between 1 and 300),
  is_sample   boolean not null default false,
  created_at  timestamptz not null default now()
);

-- 🤍 공감 — 한 글에 사용자당 1번 (다시 누르면 취소)
create table if not exists public.community_likes (
  id         uuid primary key default gen_random_uuid(),
  post_id    uuid not null references public.community_posts(id) on delete cascade,
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  is_sample  boolean not null default false,
  created_at timestamptz not null default now(),
  unique (post_id, user_id)
);

-- 🚩 신고 — 로그인한 성도라면 누구나 기록 (한 글에 한 사람당 한 번)
create table if not exists public.community_reports (
  id            uuid primary key default gen_random_uuid(),
  post_id       uuid not null references public.community_posts(id) on delete cascade,
  user_id       uuid not null default auth.uid() references auth.users(id) on delete cascade,
  reporter_name text not null default '' check (char_length(reporter_name) <= 30),
  reason        text not null default '' check (char_length(reason) <= 200),
  is_sample     boolean not null default false,
  created_at    timestamptz not null default now(),
  unique (post_id, user_id)
);

-- -----------------------------------------------------------------------------
-- 2. 인덱스
-- -----------------------------------------------------------------------------
create index if not exists idx_mokjangs_community      on public.mokjangs (community_id);
create index if not exists idx_profiles_community      on public.profiles (community_id);
create index if not exists idx_prayer_requests_comm    on public.prayer_requests (community_id, visibility, mokjang_id, created_at desc);
create index if not exists idx_prayer_requests_user    on public.prayer_requests (user_id);
create index if not exists idx_prayer_amens_prayer     on public.prayer_amens (prayer_id);
create index if not exists idx_prayer_replies_prayer   on public.prayer_replies (prayer_id);
create index if not exists idx_bible_logs_user_date    on public.bible_logs (user_id, log_date desc);
create index if not exists idx_trans_logs_user_date    on public.transcription_logs (user_id, log_date desc);
create index if not exists idx_trans_logs_mokjang      on public.transcription_logs (mokjang_id, created_at desc);
create index if not exists idx_prayer_sessions_user    on public.prayer_sessions (user_id, session_date desc);
create index if not exists idx_mokjang_members_user    on public.mokjang_members (user_id);
create index if not exists idx_mission_updates_comm    on public.mission_updates (community_id, update_date desc);
create index if not exists idx_mission_prayers_mission on public.mission_prayers (mission_id);
create index if not exists idx_worship_links_comm      on public.worship_links (community_id, created_at desc);
create index if not exists idx_study_links_comm        on public.study_links (community_id, mokjang_id);
-- Phase 2
create index if not exists idx_promise_items_user      on public.promise_items (user_id, is_paused, end_date);
create index if not exists idx_stamp_logs_user_date    on public.stamp_logs (user_id, stamped_on desc);
create index if not exists idx_stamp_logs_item_date    on public.stamp_logs (item_id, stamped_on);
create index if not exists idx_gratitude_user_date     on public.gratitude_notes (user_id, note_date desc);
create index if not exists idx_encourage_to_user       on public.encouragement_notes (to_user_id, created_at desc);
create index if not exists idx_encourage_from_user     on public.encouragement_notes (from_user_id, created_at desc);
create index if not exists idx_prayer_empathy_prayer   on public.prayer_empathy (prayer_id);
create index if not exists idx_prayer_requests_answer  on public.prayer_requests (community_id, answered_at desc) where answered_at is not null;
create index if not exists idx_reflections_user        on public.reflections (user_id, kind, period_key);
-- v0.2.4
create index if not exists idx_worship_items_user      on public.worship_items (user_id);
create index if not exists idx_worship_logs_user_date  on public.worship_logs (user_id, worshipped_on desc);
create index if not exists idx_worship_logs_item_date  on public.worship_logs (item_id, worshipped_on);
create index if not exists idx_church_events_comm_date on public.church_events (community_id, event_date, event_time);
create index if not exists idx_personal_todos_user     on public.personal_todos (user_id, todo_date, todo_time);
create index if not exists idx_personal_notes_user     on public.personal_notes (user_id, updated_at desc);
-- v0.2.5
create index if not exists idx_community_posts_vis     on public.community_posts (visibility, created_at desc);
create index if not exists idx_community_posts_mokjang on public.community_posts (mokjang_id, created_at desc);
create index if not exists idx_community_posts_user    on public.community_posts (user_id, created_at desc);
create index if not exists idx_community_comments_post on public.community_comments (post_id, created_at);
create index if not exists idx_community_likes_post    on public.community_likes (post_id);
create index if not exists idx_community_reports_post  on public.community_reports (post_id);
-- v0.2.6
create index if not exists idx_bible_listen_user_date  on public.bible_listen_logs (user_id, log_date desc);
-- v0.2.8
create index if not exists idx_personal_calendars_user on public.personal_calendars (user_id, created_at);
create index if not exists idx_personal_events_cal_date  on public.personal_events (calendar_id, event_date, event_time);
create index if not exists idx_personal_events_user_date on public.personal_events (user_id, event_date);
-- v0.2.9
create index if not exists idx_pastor_sermons_user_date      on public.pastor_sermons (user_id, sermon_date desc);
create index if not exists idx_pastor_visitations_user_date  on public.pastor_visitations (user_id, visit_date desc);
create index if not exists idx_pastor_illustrations_user     on public.pastor_illustrations (user_id, created_at desc);
-- v0.3.0
create index if not exists idx_choir_songs_date         on public.choir_songs (community_id, worship_date desc);
create index if not exists idx_choir_songs_user         on public.choir_songs (user_id, worship_date desc);
create index if not exists idx_worship_orders_date      on public.worship_orders (community_id, service_date desc);
create index if not exists idx_fellowship_groups_user   on public.fellowship_groups (user_id, created_at);
create index if not exists idx_service_departments_user on public.service_departments (user_id, created_at);
create index if not exists idx_service_rotations_dept   on public.service_rotations (department_id, duty_date);
create index if not exists idx_service_checklists_dept  on public.service_checklists (department_id, created_at);
create index if not exists idx_school_departments_user  on public.school_departments (user_id, created_at);
create index if not exists idx_school_classes_dept      on public.school_classes (department_id, created_at);
create index if not exists idx_school_students_dept     on public.school_students (department_id, class_id);
create index if not exists idx_school_attendance_date   on public.school_attendance (department_id, attend_date);
create index if not exists idx_school_notices_dept      on public.school_notices (department_id, created_at desc);
create index if not exists idx_school_prep_dept         on public.school_prep (department_id, created_at);

-- -----------------------------------------------------------------------------
-- 3. 도우미 함수 (SECURITY DEFINER = RLS 를 건너뛰고 '예/아니오'만 돌려줌)
-- -----------------------------------------------------------------------------

-- 내가 속한 공동체(교회) id
create or replace function public.my_community_id()
returns uuid
language sql stable security definer set search_path = public
as $$
  select community_id from public.profiles where id = auth.uid();
$$;

-- 내가 이 소그룹 방의 멤버인가?
create or replace function public.is_mokjang_member(mj uuid)
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from public.mokjang_members mm
    where mm.mokjang_id = mj and mm.user_id = auth.uid()
  );
$$;

-- 내가 목자(leader)인가?
create or replace function public.is_leader()
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.role = 'leader'
  );
$$;

-- 이 사람이 나와 같은 공동체(교회) 식구인가? (2차: 몰래 응원 쪽지 정책에 사용)
create or replace function public.same_community(other_uid uuid)
returns boolean
language sql stable security definer set search_path = public
as $$
  select other_uid is not null and exists (
    select 1 from public.profiles p
    where p.id = other_uid
      and p.community_id is not null
      and p.community_id = public.my_community_id()
  );
$$;

-- 이 기도 제목을 내가 볼 수 있는가? (아멘·댓글 정책에 사용)
create or replace function public.can_see_prayer(pid uuid)
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from public.prayer_requests p
    where p.id = pid
      and p.community_id = public.my_community_id()
      and (
        p.visibility = 'public'
        or p.user_id = auth.uid()
        or (
          p.visibility = 'mokjang'
          and p.mokjang_id is not null
          and exists (
            select 1 from public.mokjang_members mm
            where mm.mokjang_id = p.mokjang_id and mm.user_id = auth.uid()
          )
        )
      )
  );
$$;

-- 이 나눔 글을 내가 볼 수 있는가? (댓글·공감 정책에 사용)
--   private = 글쓴이 본인만 · mokjang = 같은 목장 식구만 · public = 로그인한 성도 누구나
create or replace function public.can_see_community_post(pid uuid)
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from public.community_posts p
    where p.id = pid
      and (
        p.user_id = auth.uid()
        or p.visibility = 'public'
        or (p.visibility = 'mokjang' and p.mokjang_id is not null and public.is_mokjang_member(p.mokjang_id))
      )
  );
$$;

-- 새 사용자가 생기면 프로필을 자동으로 만들어 줌 (role 은 항상 'member', 공동체는 아직 없음)
create or replace function public.handle_new_user()
returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'display_name', ''))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 프로필의 role·community_id·mokjang_id 를 앱에서 임의로 바꾸지 못하게 지킴
create or replace function public.guard_profile_changes()
returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  -- SQL Editor / service_role 로 실행할 때(auth.uid() 가 null)는 허용
  if auth.uid() is not null then
    if new.role is distinct from old.role then
      raise exception '역할(role)은 앱에서 바꿀 수 없어요.';
    end if;
    -- 공동체 이동은 save_community() / join_community_by_code() 안에서만
    if new.community_id is distinct from old.community_id
       and coalesce(current_setting('app.community_rpc', true), '') <> 'on' then
      raise exception '공동체 이동은 초대코드로만 할 수 있어요.';
    end if;
    if new.mokjang_id is distinct from old.mokjang_id and new.mokjang_id is not null then
      if not exists (
        select 1 from public.mokjang_members mm
        where mm.mokjang_id = new.mokjang_id and mm.user_id = new.id
      ) then
        raise exception '이미 참여한 소그룹으로만 바꿀 수 있어요.';
      end if;
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists guard_profile_changes on public.profiles;
create trigger guard_profile_changes
  before update on public.profiles
  for each row execute function public.guard_profile_changes();

-- -----------------------------------------------------------------------------
-- 4. 공동체 · 소그룹 함수들 (앱에서 rpc 로 호출, SECURITY DEFINER)
--    ※ communities·mokjangs·mokjang_members 에는 '직접 insert' 정책이 없습니다.
--       그래서 초대코드 목록은 아무에게도 새지 않고, 초대코드를 아는 사람만 들어옵니다.
-- -----------------------------------------------------------------------------

-- 우리 교회·공동체 이름 / 소그룹 부르는 이름 / 공식 링크 저장
--   · 아직 공동체가 없으면 → 새 공동체를 만들고 초대코드를 발급합니다.
--   · 이미 공동체가 있으면 → 이름·소그룹 이름·링크만 고칩니다.
create or replace function public.save_community(
  p_name         text,
  p_group_label  text default '목장',
  p_youtube_url  text default '',
  p_website_url  text default ''
)
returns public.communities
language plpgsql security definer set search_path = public
as $$
declare
  v_id    uuid;
  v_code  text;
  v_label text;
  v_yt    text;
  v_web   text;
  v_c     public.communities;
  v_guard integer := 0;
begin
  if auth.uid() is null then
    raise exception '로그인이 필요해요.';
  end if;
  if char_length(trim(coalesce(p_name, ''))) = 0 then
    raise exception '공동체 이름을 적어 주세요.';
  end if;
  if char_length(trim(p_name)) > 60 then
    raise exception '공동체 이름은 60자 이내로 적어 주세요.';
  end if;

  v_label := coalesce(nullif(trim(coalesce(p_group_label, '')), ''), '목장');
  if v_label not in ('목장', '구역', '셀', '소그룹') then
    raise exception '소그룹 이름은 목장·구역·셀·소그룹 중에서 골라 주세요.';
  end if;

  v_yt  := trim(coalesce(p_youtube_url, ''));
  v_web := trim(coalesce(p_website_url, ''));
  if v_yt <> '' and v_yt !~* '^https?://[^\s]+$' then
    raise exception '유튜브 주소는 https:// 또는 http:// 로 시작해야 해요.';
  end if;
  if v_web <> '' and v_web !~* '^https?://[^\s]+$' then
    raise exception '홈페이지 주소는 https:// 또는 http:// 로 시작해야 해요.';
  end if;

  select community_id into v_id from public.profiles where id = auth.uid();

  if v_id is not null then
    update public.communities
       set name = trim(p_name),
           group_label = v_label,
           church_youtube_url = v_yt,
           church_website_url = v_web
     where id = v_id
     returning * into v_c;
    return v_c;
  end if;

  loop
    v_code := 'CM-' || upper(substr(md5(random()::text || clock_timestamp()::text), 1, 5));
    exit when not exists (select 1 from public.communities where invite_code = v_code);
    v_guard := v_guard + 1;
    if v_guard > 60 then
      raise exception '초대코드를 만들지 못했어요. 다시 시도해 주세요.';
    end if;
  end loop;

  insert into public.communities (name, group_label, invite_code, church_youtube_url, church_website_url)
  values (trim(p_name), v_label, v_code, v_yt, v_web)
  returning * into v_c;

  perform set_config('app.community_rpc', 'on', true);
  update public.profiles set community_id = v_c.id, mokjang_id = null where id = auth.uid();

  return v_c;
end;
$$;

-- 공동체 초대코드로 참여 (교회 성도가 처음 들어올 때)
create or replace function public.join_community_by_code(p_code text)
returns public.communities
language plpgsql security definer set search_path = public
as $$
declare
  v_c public.communities;
begin
  if auth.uid() is null then
    raise exception '로그인이 필요해요.';
  end if;

  select * into v_c from public.communities
  where upper(invite_code) = upper(trim(coalesce(p_code, '')));
  if not found then
    raise exception '그 초대코드의 공동체를 찾지 못했어요.';
  end if;

  perform set_config('app.community_rpc', 'on', true);
  update public.profiles set community_id = v_c.id, mokjang_id = null where id = auth.uid();

  return v_c;
end;
$$;

-- 소그룹 방(목장·구역·셀·소그룹) 만들기 — 내 공동체 안에서만
create or replace function public.create_mokjang(p_name text, p_description text default '')
returns public.mokjangs
language plpgsql security definer set search_path = public
as $$
declare
  v_cid   uuid;
  v_code  text;
  v_m     public.mokjangs;
  v_name  text;
  v_guard integer := 0;
begin
  if auth.uid() is null then
    raise exception '로그인이 필요해요.';
  end if;

  v_cid := public.my_community_id();
  if v_cid is null then
    raise exception '먼저 우리 교회·공동체 이름을 정해 주세요.';
  end if;
  if coalesce(trim(p_name), '') = '' then
    raise exception '이름을 적어 주세요.';
  end if;

  loop
    v_code := 'MJ-' || upper(substr(md5(random()::text || clock_timestamp()::text), 1, 4));
    exit when not exists (select 1 from public.mokjangs where invite_code = v_code);
    v_guard := v_guard + 1;
    if v_guard > 60 then
      raise exception '초대코드를 만들지 못했어요. 다시 시도해 주세요.';
    end if;
  end loop;

  insert into public.mokjangs (community_id, name, description, invite_code, owner_id)
  values (v_cid, trim(p_name), coalesce(p_description, ''), v_code, auth.uid())
  returning * into v_m;

  select coalesce(nullif(display_name, ''), '성도') into v_name
  from public.profiles where id = auth.uid();

  insert into public.mokjang_members (mokjang_id, user_id, display_name, role)
  values (v_m.id, auth.uid(), coalesce(v_name, '성도'), 'leader')
  on conflict (mokjang_id, user_id) do nothing;

  update public.profiles set mokjang_id = v_m.id where id = auth.uid();

  return v_m;
end;
$$;

-- 소그룹 초대코드로 참여 — '같은 공동체'의 방만 들어갈 수 있습니다
create or replace function public.join_mokjang_by_code(p_code text)
returns public.mokjangs
language plpgsql security definer set search_path = public
as $$
declare
  v_cid  uuid;
  v_m    public.mokjangs;
  v_name text;
begin
  if auth.uid() is null then
    raise exception '로그인이 필요해요.';
  end if;

  v_cid := public.my_community_id();
  if v_cid is null then
    raise exception '먼저 우리 교회·공동체에 참여해 주세요.';
  end if;

  select * into v_m from public.mokjangs
  where upper(invite_code) = upper(trim(coalesce(p_code, '')))
    and community_id = v_cid;
  if not found then
    raise exception '그 초대코드의 방을 찾지 못했어요.';
  end if;

  select coalesce(nullif(display_name, ''), '성도') into v_name
  from public.profiles where id = auth.uid();

  insert into public.mokjang_members (mokjang_id, user_id, display_name, role)
  values (v_m.id, auth.uid(), coalesce(v_name, '성도'), 'member')
  on conflict (mokjang_id, user_id) do nothing;

  update public.profiles set mokjang_id = v_m.id where id = auth.uid();

  return v_m;
end;
$$;

-- -----------------------------------------------------------------------------
-- 5. RLS 켜기 (모든 테이블)
-- -----------------------------------------------------------------------------
alter table public.communities          enable row level security;
alter table public.mokjangs             enable row level security;
alter table public.profiles             enable row level security;
alter table public.mokjang_members      enable row level security;
alter table public.bible_logs           enable row level security;
alter table public.transcription_logs   enable row level security;
alter table public.prayer_sessions      enable row level security;
alter table public.prayer_requests      enable row level security;
alter table public.prayer_amens         enable row level security;
alter table public.prayer_replies       enable row level security;
alter table public.mission_updates      enable row level security;
alter table public.mission_prayers      enable row level security;
alter table public.worship_links        enable row level security;
alter table public.study_links          enable row level security;
-- Phase 2
alter table public.promise_items        enable row level security;
alter table public.stamp_logs           enable row level security;
alter table public.gratitude_notes      enable row level security;
alter table public.encouragement_notes  enable row level security;
alter table public.prayer_empathy       enable row level security;
alter table public.reflections          enable row level security;
-- v0.2.4
alter table public.worship_items        enable row level security;
alter table public.worship_logs         enable row level security;
alter table public.church_events        enable row level security;
alter table public.personal_todos       enable row level security;
alter table public.personal_notes       enable row level security;
-- v0.2.5
alter table public.community_posts      enable row level security;
alter table public.community_comments   enable row level security;
alter table public.community_likes      enable row level security;
alter table public.community_reports    enable row level security;
-- v0.2.6
alter table public.bible_listen_logs    enable row level security;
-- v0.2.8
alter table public.personal_calendars    enable row level security;
alter table public.personal_events       enable row level security;
-- v0.2.9
alter table public.pastor_sermons        enable row level security;
alter table public.pastor_visitations    enable row level security;
alter table public.pastor_illustrations  enable row level security;
-- v0.3.0
alter table public.choir_songs            enable row level security;
alter table public.worship_orders         enable row level security;
alter table public.fellowship_groups      enable row level security;
alter table public.service_departments    enable row level security;
alter table public.service_rotations      enable row level security;
alter table public.service_checklists     enable row level security;
alter table public.school_departments     enable row level security;
alter table public.school_classes         enable row level security;
alter table public.school_students        enable row level security;
alter table public.school_attendance      enable row level security;
alter table public.school_notices         enable row level security;
alter table public.school_prep            enable row level security;

-- -----------------------------------------------------------------------------
-- 6. RLS 정책
--    (Supabase 는 기본적으로 anon 에게 권한을 주므로, 아래 정책은 모두 'to authenticated' 로 제한)
-- -----------------------------------------------------------------------------

-- ---------- communities : 내 공동체만 조회, 내 공동체의 이름·소그룹 이름·링크만 수정 ----------
drop policy if exists communities_select_mine on public.communities;
create policy communities_select_mine on public.communities
  for select to authenticated using (id = public.my_community_id());

drop policy if exists communities_update_mine on public.communities;
create policy communities_update_mine on public.communities
  for update to authenticated
  using (id = public.my_community_id())
  with check (
    id = public.my_community_id()
    and char_length(trim(name)) between 1 and 60
    and group_label in ('목장','구역','셀','소그룹')
    and (church_youtube_url = '' or church_youtube_url ~* '^https?://')
    and (church_website_url = '' or church_website_url ~* '^https?://')
  );
-- insert/delete 정책 없음 → 공동체 생성은 save_community(), 참여는 join_community_by_code() 로만

-- ---------- profiles : 내 것만 읽고/내 것만 수정 ----------
drop policy if exists profiles_select_own on public.profiles;
create policy profiles_select_own on public.profiles
  for select to authenticated using (id = auth.uid());

drop policy if exists profiles_update_own on public.profiles;
create policy profiles_update_own on public.profiles
  for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
-- insert 정책 없음: 프로필은 handle_new_user 트리거가 만들고, role·community_id·mokjang_id 는 트리거가 지킵니다.

-- ---------- mokjangs : 방 멤버만 조회, 방장(owner)만 이름·소개 수정 ----------
drop policy if exists mokjangs_select_member on public.mokjangs;
create policy mokjangs_select_member on public.mokjangs
  for select to authenticated using (public.is_mokjang_member(id));

drop policy if exists mokjangs_update_owner on public.mokjangs;
create policy mokjangs_update_owner on public.mokjangs
  for update to authenticated
  using (owner_id = auth.uid())
  with check (owner_id = auth.uid());
-- insert/delete 정책 없음 → create_mokjang() 함수로만 생성합니다.

-- ---------- mokjang_members : 같은 방 식구만 조회, 나가기는 본인만 ----------
drop policy if exists mm_select_same_mokjang on public.mokjang_members;
create policy mm_select_same_mokjang on public.mokjang_members
  for select to authenticated using (public.is_mokjang_member(mokjang_id));

drop policy if exists mm_delete_own on public.mokjang_members;
create policy mm_delete_own on public.mokjang_members
  for delete to authenticated using (user_id = auth.uid());
-- insert 는 join_mokjang_by_code() / create_mokjang() 함수만

-- ---------- bible_logs : 철저히 본인만 ----------
drop policy if exists bible_logs_owner_all on public.bible_logs;
create policy bible_logs_owner_all on public.bible_logs
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- ---------- bible_listen_logs : 철저히 본인만 (v0.2.6 · 성경 듣기 기록) ----------
drop policy if exists bible_listen_logs_owner_all on public.bible_listen_logs;
create policy bible_listen_logs_owner_all on public.bible_listen_logs
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- ---------- prayer_sessions : 철저히 본인만 ----------
drop policy if exists prayer_sessions_owner_all on public.prayer_sessions;
create policy prayer_sessions_owner_all on public.prayer_sessions
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- ---------- transcription_logs : 내 글 + (방에 나눈 글은 같은 방 식구만) ----------
drop policy if exists trans_select_own_or_shared on public.transcription_logs;
create policy trans_select_own_or_shared on public.transcription_logs
  for select to authenticated
  using (
    user_id = auth.uid()
    or (share_to_mokjang = true and mokjang_id is not null and public.is_mokjang_member(mokjang_id))
  );

drop policy if exists trans_insert_own on public.transcription_logs;
create policy trans_insert_own on public.transcription_logs
  for insert to authenticated
  with check (
    user_id = auth.uid()
    and (share_to_mokjang = false or (mokjang_id is not null and public.is_mokjang_member(mokjang_id)))
  );

drop policy if exists trans_update_own on public.transcription_logs;
create policy trans_update_own on public.transcription_logs
  for update to authenticated
  using (user_id = auth.uid())
  with check (
    user_id = auth.uid()
    and (share_to_mokjang = false or (mokjang_id is not null and public.is_mokjang_member(mokjang_id)))
  );

drop policy if exists trans_delete_own on public.transcription_logs;
create policy trans_delete_own on public.transcription_logs
  for delete to authenticated using (user_id = auth.uid());

-- ---------- prayer_requests : 같은 공동체 안에서만 (비공개=나만 / 목장=같은 방만 / 공개=공동체 모두) ----------
drop policy if exists prayer_select_visible on public.prayer_requests;
create policy prayer_select_visible on public.prayer_requests
  for select to authenticated
  using (
    community_id = public.my_community_id()
    and (
      visibility = 'public'
      or user_id = auth.uid()
      or (visibility = 'mokjang' and mokjang_id is not null and public.is_mokjang_member(mokjang_id))
    )
  );

drop policy if exists prayer_insert_own on public.prayer_requests;
create policy prayer_insert_own on public.prayer_requests
  for insert to authenticated
  with check (
    community_id = public.my_community_id()
    and user_id = auth.uid()
    and (
      visibility = 'private'
      or visibility = 'public'
      or (visibility = 'mokjang' and mokjang_id is not null and public.is_mokjang_member(mokjang_id))
    )
  );

drop policy if exists prayer_update_own on public.prayer_requests;
create policy prayer_update_own on public.prayer_requests
  for update to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid() and community_id = public.my_community_id());

drop policy if exists prayer_delete_own on public.prayer_requests;
create policy prayer_delete_own on public.prayer_requests
  for delete to authenticated using (user_id = auth.uid());

-- ---------- prayer_amens : 볼 수 있는 기도 제목에만 '아멘' ----------
drop policy if exists amen_select_visible on public.prayer_amens;
create policy amen_select_visible on public.prayer_amens
  for select to authenticated using (public.can_see_prayer(prayer_id));

drop policy if exists amen_insert_own on public.prayer_amens;
create policy amen_insert_own on public.prayer_amens
  for insert to authenticated
  with check (user_id = auth.uid() and public.can_see_prayer(prayer_id));

drop policy if exists amen_delete_own on public.prayer_amens;
create policy amen_delete_own on public.prayer_amens
  for delete to authenticated using (user_id = auth.uid());

-- ---------- prayer_replies : 볼 수 있는 기도 제목에만 짧은 위로 한마디 ----------
drop policy if exists reply_select_visible on public.prayer_replies;
create policy reply_select_visible on public.prayer_replies
  for select to authenticated using (public.can_see_prayer(prayer_id));

drop policy if exists reply_insert_own on public.prayer_replies;
create policy reply_insert_own on public.prayer_replies
  for insert to authenticated
  with check (user_id = auth.uid() and public.can_see_prayer(prayer_id));

drop policy if exists reply_delete_own on public.prayer_replies;
create policy reply_delete_own on public.prayer_replies
  for delete to authenticated using (user_id = auth.uid() or public.is_leader());

-- ---------- mission_updates : 내 공동체 것만 조회, 내 글만 수정·삭제(목자는 전체 가능) ----------
drop policy if exists mission_select_comm on public.mission_updates;
create policy mission_select_comm on public.mission_updates
  for select to authenticated using (community_id = public.my_community_id());

drop policy if exists mission_insert_own on public.mission_updates;
create policy mission_insert_own on public.mission_updates
  for insert to authenticated
  with check (community_id = public.my_community_id() and user_id = auth.uid());

drop policy if exists mission_update_own_or_leader on public.mission_updates;
create policy mission_update_own_or_leader on public.mission_updates
  for update to authenticated
  using (community_id = public.my_community_id() and (user_id = auth.uid() or public.is_leader()))
  with check (community_id = public.my_community_id() and (user_id = auth.uid() or public.is_leader()));

drop policy if exists mission_delete_own_or_leader on public.mission_updates;
create policy mission_delete_own_or_leader on public.mission_updates
  for delete to authenticated
  using (community_id = public.my_community_id() and (user_id = auth.uid() or public.is_leader()));

-- ---------- mission_prayers : '기도 후원하기' (같은 공동체 선교 소식에만) ----------
drop policy if exists mission_prayers_select on public.mission_prayers;
create policy mission_prayers_select on public.mission_prayers
  for select to authenticated
  using (exists (
    select 1 from public.mission_updates m
    where m.id = mission_id and m.community_id = public.my_community_id()
  ));

drop policy if exists mission_prayers_insert_own on public.mission_prayers;
create policy mission_prayers_insert_own on public.mission_prayers
  for insert to authenticated
  with check (
    user_id = auth.uid()
    and exists (
      select 1 from public.mission_updates m
      where m.id = mission_id and m.community_id = public.my_community_id()
    )
  );

drop policy if exists mission_prayers_delete_own on public.mission_prayers;
create policy mission_prayers_delete_own on public.mission_prayers
  for delete to authenticated using (user_id = auth.uid());

-- ---------- worship_links : 내 공동체 것만 조회·추가, 내 글만 삭제(목자는 전체 삭제) ----------
drop policy if exists worship_select_comm on public.worship_links;
create policy worship_select_comm on public.worship_links
  for select to authenticated using (community_id = public.my_community_id());

drop policy if exists worship_insert_own on public.worship_links;
create policy worship_insert_own on public.worship_links
  for insert to authenticated
  with check (community_id = public.my_community_id() and user_id = auth.uid());

drop policy if exists worship_delete_own_or_leader on public.worship_links;
create policy worship_delete_own_or_leader on public.worship_links
  for delete to authenticated
  using (community_id = public.my_community_id() and (user_id = auth.uid() or public.is_leader()));

-- ---------- study_links : 공동체 전체 링크 + 내 방 링크만 ----------
drop policy if exists study_select_allowed on public.study_links;
create policy study_select_allowed on public.study_links
  for select to authenticated
  using (
    community_id = public.my_community_id()
    and (mokjang_id is null or public.is_mokjang_member(mokjang_id))
  );

drop policy if exists study_insert_allowed on public.study_links;
create policy study_insert_allowed on public.study_links
  for insert to authenticated
  with check (
    community_id = public.my_community_id()
    and user_id = auth.uid()
    and (mokjang_id is null or public.is_mokjang_member(mokjang_id))
  );

drop policy if exists study_delete_own_or_leader on public.study_links;
create policy study_delete_own_or_leader on public.study_links
  for delete to authenticated
  using (community_id = public.my_community_id() and (user_id = auth.uid() or public.is_leader()));

-- -----------------------------------------------------------------------------
-- 6-b. Phase 2 RLS 정책
-- -----------------------------------------------------------------------------

-- ---------- promise_items : 철저히 본인만 (주님과의 약속은 기본 나만 보기) ----------
drop policy if exists promise_items_owner_all on public.promise_items;
create policy promise_items_owner_all on public.promise_items
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- ---------- stamp_logs : 본인 도장만 + 내 약속(promise_items)에만 찍을 수 있음 ----------
drop policy if exists stamp_logs_owner_all on public.stamp_logs;
create policy stamp_logs_owner_all on public.stamp_logs
  for all to authenticated
  using (user_id = auth.uid())
  with check (
    user_id = auth.uid()
    and exists (
      select 1 from public.promise_items pi
      where pi.id = item_id and pi.user_id = auth.uid()
    )
  );

-- ---------- gratitude_notes : 철저히 본인만 (오늘 한 줄) ----------
drop policy if exists gratitude_notes_owner_all on public.gratitude_notes;
create policy gratitude_notes_owner_all on public.gratitude_notes
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- ---------- reflections : 철저히 본인만 (월말·연말 회고) ----------
drop policy if exists reflections_owner_all on public.reflections;
create policy reflections_owner_all on public.reflections
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- ---------- encouragement_notes : 보낸 사람과 받은 사람만 조용히 (몰래 응원 쪽지) ----------
drop policy if exists encourage_select_parties on public.encouragement_notes;
create policy encourage_select_parties on public.encouragement_notes
  for select to authenticated
  using (from_user_id = auth.uid() or to_user_id = auth.uid());

drop policy if exists encourage_insert_own on public.encouragement_notes;
create policy encourage_insert_own on public.encouragement_notes
  for insert to authenticated
  with check (
    from_user_id = auth.uid()
    and (community_id is null or community_id = public.my_community_id())
    and (
      to_user_id is null
      or to_user_id = auth.uid()
      or public.same_community(to_user_id)
    )
  );

drop policy if exists encourage_delete_parties on public.encouragement_notes;
create policy encourage_delete_parties on public.encouragement_notes
  for delete to authenticated
  using (from_user_id = auth.uid() or to_user_id = auth.uid());
-- update 정책 없음: 보낸 쪽지는 고치지 않고, 받은 사람도 내용을 바꿀 수 없습니다.

-- ---------- prayer_empathy : 볼 수 있는 기도 제목에만 ‘저도 그랬어요 · 같이 기도해요’ ----------
drop policy if exists empathy_select_visible on public.prayer_empathy;
create policy empathy_select_visible on public.prayer_empathy
  for select to authenticated using (public.can_see_prayer(prayer_id));

drop policy if exists empathy_insert_own on public.prayer_empathy;
create policy empathy_insert_own on public.prayer_empathy
  for insert to authenticated
  with check (user_id = auth.uid() and public.can_see_prayer(prayer_id));

drop policy if exists empathy_delete_own on public.prayer_empathy;
create policy empathy_delete_own on public.prayer_empathy
  for delete to authenticated using (user_id = auth.uid());

-- ---------- prayer_requests 응답 컬럼(answered_at · answered_note) ----------
-- 새 정책이 필요 없습니다: 응답은 같은 행의 컬럼이라 원래 visibility·RLS 를 그대로 따릅니다.
--   · 볼 수 있는 사람 : 그 기도 제목을 볼 수 있는 사람 그대로 (private=나만 / mokjang=같은 방 / public=같은 공동체)
--   · 응답 저장·수정·취소 : 글쓴이 본인만 (prayer_update_own 정책: user_id = auth.uid())
--   · 응답을 기록해도 visibility 는 절대 바꾸지 않습니다.

-- -----------------------------------------------------------------------------
-- 6-c. v0.2.4 RLS 정책
-- -----------------------------------------------------------------------------

-- ---------- worship_items : 철저히 본인만 (이번 주 나의 예배 생활 설정) ----------
drop policy if exists worship_items_owner_all on public.worship_items;
create policy worship_items_owner_all on public.worship_items
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- ---------- worship_logs : 본인 ⭕ 표시만 + 내 예배(worship_items)에만 ----------
drop policy if exists worship_logs_owner_all on public.worship_logs;
create policy worship_logs_owner_all on public.worship_logs
  for all to authenticated
  using (user_id = auth.uid())
  with check (
    user_id = auth.uid()
    and exists (
      select 1 from public.worship_items wi
      where wi.id = item_id and wi.user_id = auth.uid()
    )
  );

-- ---------- church_events : 같은 공동체(교회) 성도는 읽기, 만든 사람·목자(리더)는 고치기·지우기 ----------
drop policy if exists church_events_select_comm on public.church_events;
create policy church_events_select_comm on public.church_events
  for select to authenticated
  using (
    community_id = public.my_community_id()
    and (
      scope = 'church'
      or mokjang_id is null
      or user_id = auth.uid()
      or public.is_leader()
      or public.is_mokjang_member(mokjang_id)
    )
  );

drop policy if exists church_events_insert_own on public.church_events;
create policy church_events_insert_own on public.church_events
  for insert to authenticated
  with check (
    user_id = auth.uid()
    and community_id = public.my_community_id()
    and (
      (scope = 'church' and mokjang_id is null)
      or (scope = 'mokjang' and mokjang_id is not null and public.is_mokjang_member(mokjang_id))
    )
  );

drop policy if exists church_events_update_own_or_leader on public.church_events;
create policy church_events_update_own_or_leader on public.church_events
  for update to authenticated
  using (community_id = public.my_community_id() and (user_id = auth.uid() or public.is_leader()))
  with check (community_id = public.my_community_id() and (user_id = auth.uid() or public.is_leader()));

drop policy if exists church_events_delete_own_or_leader on public.church_events;
create policy church_events_delete_own_or_leader on public.church_events
  for delete to authenticated
  using (community_id = public.my_community_id() and (user_id = auth.uid() or public.is_leader()));

-- ---------- personal_todos : 철저히 본인만 (✅ 오늘 할 일 · 개인 일정) ----------
drop policy if exists personal_todos_owner_all on public.personal_todos;
create policy personal_todos_owner_all on public.personal_todos
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- ---------- personal_notes : 철저히 본인만 (📝 나만의 메모장) ----------
drop policy if exists personal_notes_owner_all on public.personal_notes;
create policy personal_notes_owner_all on public.personal_notes
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- ---------- v0.2.8: personal_calendars · personal_events — 철저히 본인만 (🗓️ 내 일정표 · 🔒 나만 보기) ----------
drop policy if exists personal_calendars_owner_all on public.personal_calendars;
create policy personal_calendars_owner_all on public.personal_calendars
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists personal_events_owner_all on public.personal_events;
create policy personal_events_owner_all on public.personal_events
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- ---------- v0.2.9: pastor_sermons · pastor_visitations · pastor_illustrations — 철저히 본인만 (📚 목사님 전용 도구함 · 🔒 나만 보기) ----------
drop policy if exists pastor_sermons_owner_all on public.pastor_sermons;
create policy pastor_sermons_owner_all on public.pastor_sermons
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists pastor_visitations_owner_all on public.pastor_visitations;
create policy pastor_visitations_owner_all on public.pastor_visitations
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists pastor_illustrations_owner_all on public.pastor_illustrations;
create policy pastor_illustrations_owner_all on public.pastor_illustrations
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- ---------- v0.3.0: choir_songs · worship_orders · fellowship_groups · service_* — 같은 공동체가 함께 읽고, 만들고 고치고 지우기는 본인만 ----------
drop policy if exists choir_songs_owner_all on public.choir_songs;
create policy choir_songs_owner_all on public.choir_songs
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists choir_songs_select_community on public.choir_songs;
create policy choir_songs_select_community on public.choir_songs
  for select to authenticated
  using (community_id is not null and community_id = public.my_community_id());

drop policy if exists worship_orders_owner_all on public.worship_orders;
create policy worship_orders_owner_all on public.worship_orders
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists worship_orders_select_community on public.worship_orders;
create policy worship_orders_select_community on public.worship_orders
  for select to authenticated
  using (community_id is not null and community_id = public.my_community_id());

drop policy if exists fellowship_groups_owner_all on public.fellowship_groups;
create policy fellowship_groups_owner_all on public.fellowship_groups
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists fellowship_groups_select_community on public.fellowship_groups;
create policy fellowship_groups_select_community on public.fellowship_groups
  for select to authenticated
  using (community_id is not null and community_id = public.my_community_id());

drop policy if exists service_departments_owner_all on public.service_departments;
create policy service_departments_owner_all on public.service_departments
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists service_departments_select_community on public.service_departments;
create policy service_departments_select_community on public.service_departments
  for select to authenticated
  using (community_id is not null and community_id = public.my_community_id());

drop policy if exists service_rotations_owner_all on public.service_rotations;
create policy service_rotations_owner_all on public.service_rotations
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists service_rotations_select_community on public.service_rotations;
create policy service_rotations_select_community on public.service_rotations
  for select to authenticated
  using (community_id is not null and community_id = public.my_community_id());

drop policy if exists service_checklists_owner_all on public.service_checklists;
create policy service_checklists_owner_all on public.service_checklists
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists service_checklists_select_community on public.service_checklists;
create policy service_checklists_select_community on public.service_checklists
  for select to authenticated
  using (community_id is not null and community_id = public.my_community_id());

-- ---------- v0.3.0: school_* — 교회학교 교사 도구함 · 학생 이름이 담기므로 철저히 본인만 (🔒 나만 보기 · owner-only) ----------
drop policy if exists school_departments_owner_all on public.school_departments;
create policy school_departments_owner_all on public.school_departments
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists school_classes_owner_all on public.school_classes;
create policy school_classes_owner_all on public.school_classes
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists school_students_owner_all on public.school_students;
create policy school_students_owner_all on public.school_students
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists school_attendance_owner_all on public.school_attendance;
create policy school_attendance_owner_all on public.school_attendance
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists school_notices_owner_all on public.school_notices;
create policy school_notices_owner_all on public.school_notices
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists school_prep_owner_all on public.school_prep;
create policy school_prep_owner_all on public.school_prep
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- -----------------------------------------------------------------------------
-- 6-d. v0.2.5 RLS 정책 — 💬 나눔 · 커뮤니티 방
-- -----------------------------------------------------------------------------

-- ---------- community_posts : 공개 범위 그대로 읽기 · 쓰기/고치기/지우기는 글쓴이 본인만 ----------
drop policy if exists community_posts_select_visible on public.community_posts;
create policy community_posts_select_visible on public.community_posts
  for select to authenticated
  using (
    user_id = auth.uid()
    or visibility = 'public'
    or (
      visibility = 'mokjang'
      and mokjang_id is not null
      and public.is_mokjang_member(mokjang_id)
    )
  );

drop policy if exists community_posts_insert_own on public.community_posts;
create policy community_posts_insert_own on public.community_posts
  for insert to authenticated
  with check (
    user_id = auth.uid()
    and (
      visibility in ('public','private')
      or (visibility = 'mokjang' and mokjang_id is not null and public.is_mokjang_member(mokjang_id))
    )
  );

drop policy if exists community_posts_update_own on public.community_posts;
create policy community_posts_update_own on public.community_posts
  for update to authenticated
  using (user_id = auth.uid())
  with check (
    user_id = auth.uid()
    and (
      visibility in ('public','private')
      or (visibility = 'mokjang' and mokjang_id is not null and public.is_mokjang_member(mokjang_id))
    )
  );

drop policy if exists community_posts_delete_own on public.community_posts;
create policy community_posts_delete_own on public.community_posts
  for delete to authenticated
  using (user_id = auth.uid());

-- ---------- community_comments : 볼 수 있는 글의 댓글만 읽기 · 달기는 볼 수 있는 글에만 · 지우기는 쓴 사람 본인만 ----------
drop policy if exists community_comments_select_visible on public.community_comments;
create policy community_comments_select_visible on public.community_comments
  for select to authenticated
  using (public.can_see_community_post(post_id));

drop policy if exists community_comments_insert_own on public.community_comments;
create policy community_comments_insert_own on public.community_comments
  for insert to authenticated
  with check (user_id = auth.uid() and public.can_see_community_post(post_id));

drop policy if exists community_comments_delete_own on public.community_comments;
create policy community_comments_delete_own on public.community_comments
  for delete to authenticated
  using (user_id = auth.uid());

-- ---------- community_likes : 볼 수 있는 글의 공감만 읽기 · 내 공감만 넣고 빼기 ----------
drop policy if exists community_likes_select_visible on public.community_likes;
create policy community_likes_select_visible on public.community_likes
  for select to authenticated
  using (public.can_see_community_post(post_id));

drop policy if exists community_likes_insert_own on public.community_likes;
create policy community_likes_insert_own on public.community_likes
  for insert to authenticated
  with check (user_id = auth.uid() and public.can_see_community_post(post_id));

drop policy if exists community_likes_delete_own on public.community_likes;
create policy community_likes_delete_own on public.community_likes
  for delete to authenticated
  using (user_id = auth.uid());

-- ---------- community_reports : 로그인한 성도는 누구나 신고를 기록 · 내가 넣은 신고는 읽기·지우기(목자 포함) ----------
drop policy if exists community_reports_insert_auth on public.community_reports;
create policy community_reports_insert_auth on public.community_reports
  for insert to authenticated
  with check (user_id = auth.uid() and post_id is not null);

drop policy if exists community_reports_select_own_or_leader on public.community_reports;
create policy community_reports_select_own_or_leader on public.community_reports
  for select to authenticated
  using (user_id = auth.uid() or public.is_leader());

drop policy if exists community_reports_delete_own_or_leader on public.community_reports;
create policy community_reports_delete_own_or_leader on public.community_reports
  for delete to authenticated
  using (user_id = auth.uid() or public.is_leader());

-- -----------------------------------------------------------------------------
-- 7. 권한 정리 (anon 접근 차단 · 로그인한 성도만)
-- -----------------------------------------------------------------------------
revoke all on all tables in schema public from anon;
grant usage on schema public to authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;

revoke all on function public.save_community(text, text, text, text) from public, anon;
revoke all on function public.join_community_by_code(text) from public, anon;
revoke all on function public.create_mokjang(text, text) from public, anon;
revoke all on function public.join_mokjang_by_code(text) from public, anon;
grant execute on function public.save_community(text, text, text, text) to authenticated;
grant execute on function public.join_community_by_code(text) to authenticated;
grant execute on function public.create_mokjang(text, text) to authenticated;
grant execute on function public.join_mokjang_by_code(text) to authenticated;

revoke all on function public.my_community_id() from public, anon;
revoke all on function public.is_mokjang_member(uuid) from public, anon;
revoke all on function public.is_leader() from public, anon;
revoke all on function public.can_see_prayer(uuid) from public, anon;
grant execute on function public.my_community_id() to authenticated;
grant execute on function public.is_mokjang_member(uuid) to authenticated;
grant execute on function public.is_leader() to authenticated;
grant execute on function public.can_see_prayer(uuid) to authenticated;
revoke all on function public.same_community(uuid) from public, anon;
grant execute on function public.same_community(uuid) to authenticated;
revoke all on function public.can_see_community_post(uuid) from public, anon;
grant execute on function public.can_see_community_post(uuid) to authenticated;

-- -----------------------------------------------------------------------------
-- 8. (선택) Phase 2 점검용 확인 쿼리 — 주석을 풀고 실행해 보세요
-- -----------------------------------------------------------------------------
-- RLS 가 켜진 테이블 목록:
--   select tablename, rowsecurity from pg_tables where schemaname = 'public' order by tablename;
-- 내가 만든 정책 목록:
--   select tablename, policyname, cmd from pg_policies where schemaname = 'public' order by tablename, policyname;
-- 첫 목자를 지정하려면 (SQL Editor 에서, 본인 auth uid 확인 후):
--   update public.profiles set role = 'leader' where id = '<본인 auth.users id>';
-- 공동체 확인:
--   select c.name, c.group_label, c.invite_code, c.church_youtube_url, c.church_website_url
--   from public.communities c join public.profiles p on p.community_id = c.id where p.id = auth.uid();
-- 2차 표 확인 (RLS 켜짐 여부가 모두 true 여야 합니다):
--   select tablename, rowsecurity from pg_tables
--   where schemaname = 'public' and tablename in
--     ('promise_items','stamp_logs','gratitude_notes','encouragement_notes','prayer_empathy','reflections')
--   order by tablename;
-- v0.2.4 표 확인 (RLS 켜짐 여부가 모두 true 여야 합니다):
--   select tablename, rowsecurity from pg_tables
--   where schemaname = 'public' and tablename in
--     ('worship_items','worship_logs','church_events','personal_todos','personal_notes')
--   order by tablename;
-- v0.2.5 표 확인 (RLS 켜짐 여부가 모두 true 여야 합니다):
--   select tablename, rowsecurity from pg_tables
--   where schemaname = 'public' and tablename in
--     ('community_posts','community_comments','community_likes','community_reports')
--   order by tablename;
-- v0.2.6 표 확인 (RLS 켜짐 여부가 true 여야 합니다):
--   select tablename, rowsecurity from pg_tables
--   where schemaname = 'public' and tablename in ('bible_listen_logs')
--   order by tablename;
-- v0.2.8 표 확인 (RLS 켜짐 여부가 모두 true 여야 합니다):
--   select tablename, rowsecurity from pg_tables
--   where schemaname = 'public' and tablename in
--     ('personal_calendars','personal_events')
--   order by tablename;
-- v0.2.9 표 확인 (RLS 켜짐 여부가 모두 true 여야 합니다):
--   select tablename, rowsecurity from pg_tables
--   where schemaname = 'public' and tablename in
--     ('pastor_sermons','pastor_visitations','pastor_illustrations')
--   order by tablename;
-- v0.3.0 표 확인 (RLS 켜짐 여부가 모두 true 여야 합니다):
--   select tablename, rowsecurity from pg_tables
--   where schemaname = 'public' and tablename in
--     ('choir_songs','worship_orders','fellowship_groups','service_departments','service_rotations','service_checklists',
--      'school_departments','school_classes','school_students','school_attendance','school_notices','school_prep')
--   order by tablename;
-- 2차 기도 응답 컬럼 확인:
--   select column_name, data_type from information_schema.columns
--   where table_schema = 'public' and table_name = 'prayer_requests'
--     and column_name in ('answered_at','answered_note','is_answered','verse_ref');
-- =============================================================================
