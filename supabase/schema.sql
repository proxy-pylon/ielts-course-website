-- Run this script once in Supabase Dashboard -> SQL Editor -> New query -> Run.
-- It creates the two tables for synced IELTS progress and enables strict Row-Level Security.

create table if not exists public.question_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  question_id text not null,
  unit_slug text not null,
  lesson_slug text not null,
  is_correct boolean not null,
  used_hint boolean not null default false,
  answered_at timestamptz not null default now(),
  constraint question_attempts_user_question_time_unique
    unique (user_id, question_id, answered_at)
);

create index if not exists question_attempts_user_answered_idx
  on public.question_attempts (user_id, answered_at desc);

create table if not exists public.user_stats (
  user_id uuid primary key references auth.users(id) on delete cascade,
  streak_days integer not null default 0,
  last_active_date text,
  updated_at timestamptz not null default now()
);

-- Enable Row-Level Security (users can only read/write their own rows)
alter table public.question_attempts enable row level security;
alter table public.user_stats enable row level security;

-- Grant table privileges to authenticated users (RLS still restricts every row to auth.uid() = user_id)
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.question_attempts to authenticated;
grant select, insert, update, delete on public.user_stats to authenticated;

drop policy if exists "Users can view own attempts" on public.question_attempts;
create policy "Users can view own attempts"
  on public.question_attempts for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own attempts" on public.question_attempts;
create policy "Users can insert own attempts"
  on public.question_attempts for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own attempts" on public.question_attempts;
create policy "Users can update own attempts"
  on public.question_attempts for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete own attempts" on public.question_attempts;
create policy "Users can delete own attempts"
  on public.question_attempts for delete
  using (auth.uid() = user_id);

drop policy if exists "Users can view own stats" on public.user_stats;
create policy "Users can view own stats"
  on public.user_stats for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own stats" on public.user_stats;
create policy "Users can insert own stats"
  on public.user_stats for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own stats" on public.user_stats;
create policy "Users can update own stats"
  on public.user_stats for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete own stats" on public.user_stats;
create policy "Users can delete own stats"
  on public.user_stats for delete
  using (auth.uid() = user_id);

-- =====================================================================
-- Question Bank (publicly readable; only admin email can insert/edit/delete)
-- =====================================================================

create table if not exists public.questions (
  id text primary key,
  unit_slug text not null,
  lesson_slug text not null,
  type text not null,
  difficulty text not null,
  status text not null default 'published' check (status in ('draft', 'published')),
  payload jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.questions
  add column if not exists status text not null default 'published';

create index if not exists questions_unit_lesson_idx
  on public.questions (unit_slug, lesson_slug);

create index if not exists questions_status_idx
  on public.questions (status, created_at desc);

alter table public.questions enable row level security;

grant usage on schema public to anon, authenticated;
grant select on public.questions to anon, authenticated;
grant insert, update, delete on public.questions to authenticated;

drop policy if exists "Anyone can read questions" on public.questions;
create policy "Anyone can read questions"
  on public.questions for select
  using (
    status = 'published'
    or lower(coalesce(auth.jwt() ->> 'email', '')) = 'adil.akimshe@gmail.com'
  );

drop policy if exists "Admin can insert questions" on public.questions;
create policy "Admin can insert questions"
  on public.questions for insert
  with check (lower(coalesce(auth.jwt() ->> 'email', '')) = 'adil.akimshe@gmail.com');

drop policy if exists "Admin can update questions" on public.questions;
create policy "Admin can update questions"
  on public.questions for update
  using (lower(coalesce(auth.jwt() ->> 'email', '')) = 'adil.akimshe@gmail.com')
  with check (lower(coalesce(auth.jwt() ->> 'email', '')) = 'adil.akimshe@gmail.com');

drop policy if exists "Admin can delete questions" on public.questions;
create policy "Admin can delete questions"
  on public.questions for delete
  using (lower(coalesce(auth.jwt() ->> 'email', '')) = 'adil.akimshe@gmail.com');

-- =====================================================================
-- Personal Word Bank (Sentence Mining flashcards, private per user)
-- =====================================================================

create table if not exists public.vocab_cards (
  id text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  word text not null,
  sentence text not null,
  meaning text not null,
  part_of_speech text,
  note text,
  source_title text,
  strength integer not null default 0,
  review_count integer not null default 0,
  last_reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Safe migration if vocab_cards already exists
alter table public.vocab_cards
  add column if not exists strength integer not null default 0;
alter table public.vocab_cards
  add column if not exists review_count integer not null default 0;
alter table public.vocab_cards
  add column if not exists last_reviewed_at timestamptz;

create index if not exists vocab_cards_user_created_idx
  on public.vocab_cards (user_id, created_at desc);

alter table public.vocab_cards enable row level security;

grant select, insert, update, delete on public.vocab_cards to authenticated;

drop policy if exists "Users can view own vocab cards" on public.vocab_cards;
create policy "Users can view own vocab cards"
  on public.vocab_cards for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own vocab cards" on public.vocab_cards;
create policy "Users can insert own vocab cards"
  on public.vocab_cards for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own vocab cards" on public.vocab_cards;
create policy "Users can update own vocab cards"
  on public.vocab_cards for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete own vocab cards" on public.vocab_cards;
create policy "Users can delete own vocab cards"
  on public.vocab_cards for delete
  using (auth.uid() = user_id);

-- =====================================================================
-- Admin Analytics RPCs (locked to adil.akimshe@gmail.com; no service key needed)
-- =====================================================================

create or replace function public.get_admin_student_stats()
returns table (
  user_id uuid,
  email text,
  provider text,
  created_at timestamptz,
  streak_days integer,
  total_solved bigint,
  accuracy_pct numeric,
  vocab_cards_count bigint,
  last_practiced timestamptz
)
language plpgsql
security definer
set search_path = public, auth
as $$
begin
  if lower(coalesce(auth.jwt() ->> 'email', '')) <> 'adil.akimshe@gmail.com' then
    raise exception 'Admin access required';
  end if;

  return query
  select
    u.id as user_id,
    u.email::text as email,
    coalesce(u.raw_app_meta_data ->> 'provider', 'email')::text as provider,
    u.created_at,
    coalesce(s.streak_days, 0) as streak_days,
    count(distinct a.id) as total_solved,
    round(
      100.0 * count(distinct a.id) filter (where a.is_correct)
      / nullif(count(distinct a.id), 0),
      1
    ) as accuracy_pct,
    (select count(*) from public.vocab_cards v where v.user_id = u.id) as vocab_cards_count,
    max(a.answered_at) as last_practiced
  from auth.users u
  left join public.question_attempts a on a.user_id = u.id
  left join public.user_stats s on s.user_id = u.id
  group by u.id, u.email, u.raw_app_meta_data, u.created_at, s.streak_days
  order by last_practiced desc nulls last, u.created_at desc;
end;
$$;

create or replace function public.get_admin_hardest_questions()
returns table (
  question_id text,
  unit_slug text,
  lesson_slug text,
  attempts_count bigint,
  accuracy_pct numeric
)
language plpgsql
security definer
set search_path = public
as $$
begin
  if lower(coalesce(auth.jwt() ->> 'email', '')) <> 'adil.akimshe@gmail.com' then
    raise exception 'Admin access required';
  end if;

  return query
  select
    a.question_id,
    max(a.unit_slug) as unit_slug,
    max(a.lesson_slug) as lesson_slug,
    count(*) as attempts_count,
    round(
      100.0 * count(*) filter (where a.is_correct) / nullif(count(*), 0),
      1
    ) as accuracy_pct
  from public.question_attempts a
  group by a.question_id
  having count(*) >= 2
  order by accuracy_pct asc, attempts_count desc
  limit 25;
end;
$$;

grant execute on function public.get_admin_student_stats() to authenticated;
grant execute on function public.get_admin_hardest_questions() to authenticated;
