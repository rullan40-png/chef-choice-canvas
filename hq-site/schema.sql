create table if not exists public.docs(
  col text not null, id text not null, data jsonb not null,
  updated_at timestamptz not null default now(),
  primary key(col,id));
alter table public.docs replica identity full;
alter table public.docs enable row level security;
drop policy if exists "hq read" on public.docs;
drop policy if exists "hq write" on public.docs;
create policy "hq read" on public.docs for select to anon, authenticated using (true);
create policy "hq write" on public.docs for all to anon, authenticated using (true) with check (true);
do $$ begin
  begin alter publication supabase_realtime add table public.docs; exception when duplicate_object then null; end;
end $$;
