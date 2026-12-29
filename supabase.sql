-- Run once in a dedicated Supabase project.
create table public.rosa_progress (
 owner uuid primary key references auth.users(id) on delete cascade,
 revision bigint not null check (revision > 0),
 body jsonb not null check (jsonb_typeof(body)='object')
);
alter table public.rosa_progress enable row level security;
revoke all on public.rosa_progress from anon, authenticated;
grant select, insert, update on public.rosa_progress to authenticated;
create policy own_progress on public.rosa_progress for all to authenticated
 using ((select auth.uid())=owner) with check ((select auth.uid())=owner);
