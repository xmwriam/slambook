-- Reading requires the owner to be signed in WITH two-factor (aal2).
create or replace function public.is_owner() returns boolean
language sql stable security definer set search_path = public
as $$ select coalesce(auth.uid() = owner_id and (auth.jwt() ->> 'aal') = 'aal2', false) from public.app_config $$;

-- Contents stay sealed until the deadline, even from the owner.
drop policy owner_reads_entries on public.entries;
create policy owner_reads_entries_after_close on public.entries for select to authenticated
  using (public.is_owner() and not public.is_open());

drop policy owner_reads_doodles on storage.objects;
create policy owner_reads_doodles_after_close on storage.objects for select to authenticated
  using (bucket_id = 'doodles' and public.is_owner() and not public.is_open());

-- Before the deadline the owner can see who has signed (names only, no contents).
create or replace function public.owner_entry_names()
returns table (id uuid, name text, version text, created_at timestamptz)
language sql stable security definer set search_path = public
as $$ select e.id, e.name, e.version, e.created_at from public.entries e where public.is_owner() order by e.created_at $$;
revoke all on function public.owner_entry_names() from public, anon;
grant execute on function public.owner_entry_names() to authenticated;
