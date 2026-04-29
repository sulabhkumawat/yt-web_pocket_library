-- Run this SQL in your Supabase SQL Editor (Dashboard → SQL Editor → New Query)

create table if not exists youtube_links (
  id uuid primary key default gen_random_uuid(),
  url text not null,
  description text,
  category text,
  created_at timestamptz default now()
);

create table if not exists websites (
  id uuid primary key default gen_random_uuid(),
  url text not null,
  description text,
  category text,
  created_at timestamptz default now()
);

-- Enable Row Level Security (RLS) — open access for now, add auth later if needed
alter table youtube_links enable row level security;
alter table websites enable row level security;

create policy "Allow all" on youtube_links for all using (true) with check (true);
create policy "Allow all" on websites for all using (true) with check (true);

-- If you already created the tables without the category column, run these:
-- alter table youtube_links add column if not exists category text;
-- alter table websites add column if not exists category text;
