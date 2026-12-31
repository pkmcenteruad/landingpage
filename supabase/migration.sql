create table if not exists public.site_content (
  id text primary key,
  content jsonb not null,
  updated_at timestamptz not null default now()
);

drop policy if exists "Public can update site content" on public.site_content;
drop policy if exists "Public can upsert site content" on public.site_content;

alter table public.site_content enable row level security;

create policy "Public can read site content"
  on public.site_content for select
  to anon, authenticated
  using (true);

create policy "Authenticated can insert site content"
  on public.site_content for insert
  to authenticated
  with check (true);

create policy "Authenticated can update site content"
  on public.site_content for update
  to authenticated
  using (true)
  with check (true);

insert into storage.buckets (id, name, public)
values ('site-images', 'site-images', true)
on conflict (id) do update set public = true;

create policy "Public can view site images"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'site-images');

create policy "Authenticated can upload site images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'site-images');
