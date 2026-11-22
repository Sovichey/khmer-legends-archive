-- ============================================================
-- Sprint 3 — submit → review → publish (the review objects)
-- ============================================================
-- The app's review gate lives in five database objects that were, for most of
-- the semester, only present in the live Supabase dashboard. This migration
-- recreates them idempotently so a fresh project (0001 + 0002 + this) has the
-- complete flow:
--
--   * the `status` column on entries (pending | published | returned)
--   * the `reviewers` table (who may review)
--   * `is_reviewer()`  — STABLE + SECURITY DEFINER, the authority on who may
--                        open the queue or keep an entry's status on edit
--   * `review_entry(entry_id, decision)` — the guarded RPC that publishes or
--                        returns an entry, and only while it is still pending
--   * the `entries_select_published_or_own` read policy, which the public page
--                        and detail page rely on (replaces the old
--                        `entries_select_all` "read everything" policy)
--
-- Re-running is safe: every statement is guarded (IF NOT EXISTS / OR REPLACE).
-- Run this once in the Supabase project used by the live URL:
--   Dashboard → SQL Editor → New query → paste → Run.
-- ============================================================

-- 1. status column on entries. New contributions aren't visible until a
--    reviewer sets them to 'published' — they start as 'pending'.
alter table public.entries
  add column if not exists status text not null default 'pending';

alter table public.entries
  drop constraint if exists entries_status_chk,
  add constraint entries_status_chk check (status in ('pending', 'published', 'returned'));

-- 2. reviewers table. To make someone a reviewer, insert their auth user id
--    here, e.g.: insert into public.reviewers (user_id) values ('<uuid>');
create table if not exists public.reviewers (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

-- 3. is_reviewer() — decides who may review.
--    SECURITY DEFINER runs it as the function owner (bypassing RLS) so the
--    reviewers table can be read by anyone who calls the RPC; STABLE lets it
--    also back an RLS policy. Returns false (never errors) for logged-out and
--    non-reviewer sessions, so anonymous visitors leak nothing.
create or replace function public.is_reviewer()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.reviewers
    where user_id = auth.uid()
  );
$$;

-- 4. review_entry(entry_id, decision) — publishes or returns a PENDING entry.
--    Only a reviewer may call it, it accepts only 'published'/'returned', and
--    it only touches rows still 'pending' — so a published entry can never be
--    taken down through the queue, and an already-reviewd entry can't be
--    re-flipped. Returns true only when a row was actually changed (the app in
--    lib/reviewEntry.js treats only true as success).
create or replace function public.review_entry(
  entry_id uuid,
  decision text
)
returns boolean
language plpgsql
volatile
security definer
set search_path = public
as $$
declare
  role_ok      boolean;
  updated_rows integer;
begin
  -- gate: the caller must be a reviewer
  select exists(
    select 1 from public.reviewers where user_id = auth.uid()
  ) into role_ok;

  if role_ok is not true then
    return false;
  end if;

  if decision not in ('published', 'returned') then
    return false;
  end if;

  update public.entries
     set status = decision
   where id = entry_id
     and status = 'pending';

  get diagnostics updated_rows = row_count;
  return updated_rows > 0;
end;
$$;

-- 5. Read policy: public sees published only, each contributor sees their own,
--    and reviewers see everything. Replaces the old read-everything policy so
--    a logged-out visitor can't read pending/returned entries by knowing their
--    UUID. Depends on is_reviewer() above, which is STABLE.
drop policy if exists "entries_select_all" on public.entries;
drop policy if exists "entries_select_published_or_own" on public.entries;
create policy "entries_select_published_or_own" on public.entries
  for select using (
    status = 'published'
    or auth.uid() = owner
    or is_reviewer()
  );