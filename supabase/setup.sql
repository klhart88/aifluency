-- AI Fluency Trainer: progress table for sign-in and cross-device sync.
-- Run once in Supabase: SQL Editor → New query → paste all of this → Run.
-- Safe to run again; it only creates what's missing and replaces the policies and trigger.

create table if not exists public.trainer_progress (
  user_id        uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  state          jsonb,                       -- quiz answers, can-do checks, practice, flashcards, applied track, flags
  state_updated  bigint not null default 0,   -- device time (ms) of the last change to state
  casebook       jsonb,                       -- Field notes casebook
  cases_updated  bigint not null default 0,   -- device time (ms) of the last change to casebook
  updated_at     timestamptz not null default now()
);

-- Each signed-in user can see and change only their own row. Nobody else, signed in or not, can read it.
alter table public.trainer_progress enable row level security;

drop policy if exists "own row: read"   on public.trainer_progress;
drop policy if exists "own row: insert" on public.trainer_progress;
drop policy if exists "own row: update" on public.trainer_progress;
drop policy if exists "own row: delete" on public.trainer_progress;
create policy "own row: read"   on public.trainer_progress for select to authenticated using ((select auth.uid()) = user_id);
create policy "own row: insert" on public.trainer_progress for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "own row: update" on public.trainer_progress for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "own row: delete" on public.trainer_progress for delete to authenticated using ((select auth.uid()) = user_id);

revoke all on public.trainer_progress from anon;
grant select, insert, update, delete on public.trainer_progress to authenticated;

-- Newest wins, enforced by the database: a device holding an older copy can't overwrite a newer one.
create or replace function public.trainer_progress_keep_newest()
returns trigger language plpgsql set search_path = '' as $$
begin
  if new.state is null or new.state_updated < old.state_updated then
    new.state := old.state; new.state_updated := old.state_updated;
  end if;
  if new.casebook is null or new.cases_updated < old.cases_updated then
    new.casebook := old.casebook; new.cases_updated := old.cases_updated;
  end if;
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists trainer_progress_keep_newest on public.trainer_progress;
create trigger trainer_progress_keep_newest before update on public.trainer_progress
  for each row execute function public.trainer_progress_keep_newest();
