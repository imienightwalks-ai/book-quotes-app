-- ============================================================
-- Jemico's Book Quotes Library — Supabase Schema
-- Run this entire file in: Supabase → SQL Editor → New Query
-- ============================================================

-- 1. BOOKS TABLE
create table if not exists books (
  id         uuid primary key default gen_random_uuid(),
  title      text not null,
  authors    text,
  cover      text,           -- URL from Google Books or Supabase Storage
  google_id  text,           -- Google Books volume ID
  created_at timestamptz default now()
);

-- 2. QUOTES TABLE
create table if not exists quotes (
  id         uuid primary key default gen_random_uuid(),
  book_id    uuid references books(id) on delete cascade,
  type       text not null default 'text',   -- 'text' | 'image'
  text       text,
  image_url  text,
  page       text,
  tags       text[] default '{}',
  pinned     boolean default false,
  favorite   boolean default false,
  created_at timestamptz default now()
);

-- 3. INDEXES for performance
create index if not exists quotes_book_id_idx on quotes(book_id);
create index if not exists quotes_created_at_idx on quotes(created_at desc);

-- 4. ROW LEVEL SECURITY — Everyone can READ, only authenticated editor can WRITE

alter table books  enable row level security;
alter table quotes enable row level security;

-- Allow anyone (including visitors) to read
create policy "Public read books"  on books  for select using (true);
create policy "Public read quotes" on quotes for select using (true);

-- Only authenticated users can insert/update/delete
create policy "Auth insert books"  on books  for insert with check (auth.role() = 'authenticated');
create policy "Auth update books"  on books  for update using (auth.role() = 'authenticated');
create policy "Auth delete books"  on books  for delete using (auth.role() = 'authenticated');

create policy "Auth insert quotes" on quotes for insert with check (auth.role() = 'authenticated');
create policy "Auth update quotes" on quotes for update using (auth.role() = 'authenticated');
create policy "Auth delete quotes" on quotes for delete using (auth.role() = 'authenticated');

-- 5. STORAGE BUCKET for image quotes
-- (Do this in Supabase Dashboard → Storage → New Bucket)
-- Bucket name: quote-images
-- Public: YES

-- 6. Helpful view: books with quote count
create or replace view books_with_count as
  select b.*, count(q.id)::int as quote_count
  from books b
  left join quotes q on q.book_id = b.id
  group by b.id
  order by b.created_at desc;
