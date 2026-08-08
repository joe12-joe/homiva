-- HOMIVA Supabase schema
-- Run this in Supabase Dashboard > SQL Editor

create extension if not exists pgcrypto;

-- ---------- Bookings ----------
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  user_id uuid references auth.users(id) on delete set null,
  name text not null,
  phone text not null,
  email text,
  address text not null,
  service text not null,
  date text,
  time text,
  notes text,
  status text not null default 'Pending'
);

alter table public.bookings enable row level security;

-- anyone can create a booking (lead capture)
create policy "anon can insert bookings" on public.bookings
  for insert to anon, authenticated with check (true);

-- a signed-in user can view their own bookings
create policy "users view own bookings" on public.bookings
  for select to authenticated using (auth.uid() = user_id);

-- a user can delete their own booking
create policy "users delete own bookings" on public.bookings
  for delete to authenticated using (auth.uid() = user_id);

-- ---------- Newsletter subscribers ----------
create table if not exists public.subscribers (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  email text not null unique
);

alter table public.subscribers enable row level security;

create policy "anon can insert subscribers" on public.subscribers
  for insert to anon, authenticated with check (true);

-- ---------- Subscriptions ----------
create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  user_id uuid references auth.users(id) on delete set null,
  plan text not null,
  visits integer not null,
  total integer not null,
  name text,
  phone text
);

alter table public.subscriptions enable row level security;

create policy "anon can insert subscriptions" on public.subscriptions
  for insert to anon, authenticated with check (true);

-- ---------- Blog posts ----------
create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  title text not null,
  category text not null default 'Guides',
  date text,
  read_time text,
  excerpt text,
  content text,
  published boolean not null default true,
  sort integer not null default 0
);

alter table public.blog_posts enable row level security;

-- everyone can read published posts
create policy "public read published posts" on public.blog_posts
  for select to anon, authenticated using (published = true);

-- ---------- Profiles ----------
-- a profile per auth user so we can store their name
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text,
  phone text,
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "users view own profile" on public.profiles
  for select to authenticated using (auth.uid() = id);

create policy "users update own profile" on public.profiles
  for update to authenticated using (auth.uid() = id);

-- create a profile automatically when a user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id)
  values (new.id)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
