-- Farewell slambook: private entries, public names wall, hard deadline.
-- Before running: replace OWNER_USER_UUID with your Supabase Auth user id.

create extension if not exists pgcrypto;

create table public.app_config (
  id int primary key default 1 check (id = 1),
  closes_at timestamptz not null,
  owner_id uuid not null
);
-- End of 31 Dec 2026 IST = 00:00 IST on 1 Jan = 18:30 UTC on 31 Dec.
insert into public.app_config (closes_at, owner_id)
values ('2026-12-31T18:30:00Z', 'OWNER_USER_UUID');

create table public.entries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  version text not null check (version in ('close', 'wish')),
  name text not null check (char_length(name) between 1 and 60),
  contact text check (char_length(contact) <= 120),
  message text check (char_length(message) <= 2000),
  answers jsonb not null default '{}',
  doodle_path text
);

-- Public wall: display name + grid position only. Nothing else.
create table public.wall_names (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  display_name text not null check (char_length(display_name) between 1 and 60),
  page int not null check (page >= 1),
  row int not null check (row between 0 and 8),
  col int not null check (col between 0 and 1),
  unique (page, row, col)
);

create table public.submit_log (ip_hash text not null, at timestamptz not null default now());

create or replace function public.is_open() returns boolean
language sql stable security definer set search_path = public
as $$ select now() < closes_at from public.app_config $$;

create or replace function public.is_owner() returns boolean
language sql stable security definer set search_path = public
as $$ select coalesce(auth.uid() = owner_id, false) from public.app_config $$;

alter table public.app_config enable row level security;
alter table public.entries enable row level security;
alter table public.wall_names enable row level security;
alter table public.submit_log enable row level security;

revoke all on all tables in schema public from anon, authenticated;
grant select on public.wall_names to anon, authenticated;
grant select on public.entries to authenticated;
grant execute on function public.is_open() to anon, authenticated;

-- Only the owner reads entries. Nobody writes through the API (the edge function uses the service role).
create policy owner_reads_entries on public.entries for select to authenticated using (public.is_owner());
-- The names wall is public only while signing is open.
create policy wall_open_only on public.wall_names for select to anon, authenticated using (public.is_open());
-- The owner can always see the wall.
create policy owner_reads_wall on public.wall_names for select to authenticated using (public.is_owner());

insert into storage.buckets (id, name, public) values ('doodles', 'doodles', false);
create policy owner_reads_doodles on storage.objects for select to authenticated
  using (bucket_id = 'doodles' and public.is_owner());
