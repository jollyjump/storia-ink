-- ============================================================
-- Smash the Trash - Supabase schema
-- Run this once in the Supabase SQL Editor (Dashboard > SQL Editor > New query)
-- ============================================================

-- ---------- 1. Table ----------

create table if not exists public.spots (
  id            uuid primary key default gen_random_uuid(),
  kind          text not null check (kind in ('trash', 'project')),
  title         text,
  description   text not null,
  lat           double precision not null,
  lng           double precision not null,
  status        text not null default 'open' check (status in ('open', 'done')),
  photo_before  text,
  photo_after   text,
  author_name   text,
  contact       text,
  created_at    timestamptz not null default now(),
  resolved_at   timestamptz
);

create index if not exists spots_status_idx on public.spots (status);
create index if not exists spots_kind_idx   on public.spots (kind);

-- ---------- 2. Row Level Security ----------

alter table public.spots enable row level security;

-- Everyone (including anonymous visitors) may read all spots.
drop policy if exists "public read" on public.spots;
create policy "public read"
  on public.spots
  for select
  using (true);

-- Everyone may add a new spot, but only with status 'open'.
-- This prevents someone inserting pre-resolved junk entries.
drop policy if exists "public insert" on public.spots;
create policy "public insert"
  on public.spots
  for insert
  with check (status = 'open');

-- No direct UPDATE and no DELETE policy is created on purpose.
-- With RLS enabled and no policy, both are denied for the anon key.
-- Resolving a spot goes through the mark_done() function below.
-- Deleting/moderating is done by you in the Supabase dashboard.

-- ---------- 3. Resolve function ----------
-- SECURITY DEFINER lets this run with elevated rights, but it can only
-- ever do one narrow thing: flip an open spot to done and attach an after photo.

create or replace function public.mark_done(spot_id uuid, after_photo text)
returns public.spots
language plpgsql
security definer
set search_path = public
as $$
declare
  updated public.spots;
begin
  if after_photo is null or length(trim(after_photo)) = 0 then
    raise exception 'after_photo is required';
  end if;

  update public.spots
     set status      = 'done',
         photo_after = after_photo,
         resolved_at = now()
   where id = spot_id
     and status = 'open'
  returning * into updated;

  if not found then
    raise exception 'spot not found or already resolved';
  end if;

  return updated;
end;
$$;

grant execute on function public.mark_done(uuid, text) to anon, authenticated;

-- ---------- 4. Photo storage ----------

insert into storage.buckets (id, name, public)
values ('photos', 'photos', true)
on conflict (id) do nothing;

drop policy if exists "photos public read" on storage.objects;
create policy "photos public read"
  on storage.objects
  for select
  using (bucket_id = 'photos');

drop policy if exists "photos public upload" on storage.objects;
create policy "photos public upload"
  on storage.objects
  for insert
  with check (bucket_id = 'photos');

-- ---------- 5. Optional: seed helper ----------
-- Handy while testing. Delete the rows again with:
--   delete from public.spots where description like 'TEST %';
