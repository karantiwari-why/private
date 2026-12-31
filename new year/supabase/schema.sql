create extension if not exists pgcrypto;

create table if not exists public.gifts (
  id uuid primary key default gen_random_uuid(),
  share_token text unique not null default encode(gen_random_bytes(18), 'hex'),
  owner_id uuid references auth.users(id) on delete cascade,
  recipient_name text not null,
  sender_name text not null,
  payload jsonb not null default '{}'::jsonb,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.gifts enable row level security;
create policy "owners manage their gifts" on public.gifts
  for all to authenticated using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
create policy "public can read published gifts by token" on public.gifts
  for select to anon, authenticated using (is_published = true);

create index if not exists gifts_share_token_idx on public.gifts(share_token);
