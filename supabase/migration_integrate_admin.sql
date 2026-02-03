-- Create tables
create table if not exists carousel_items (
  id uuid default gen_random_uuid() primary key,
  title text,
  image_url text not null,
  display_order integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists partners (
  id uuid default gen_random_uuid() primary key,
  name text,
  logo_url text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists portfolio_items (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  description text,
  image_url text not null,
  display_order integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists messages (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null,
  content text not null,
  is_read boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists site_settings (
  key text primary key,
  value text,
  description text
);

-- Insert initial settings if not exist
insert into site_settings (key, value, description)
values ('whatsapp', '5511999999999', 'WhatsApp Number for contact button')
on conflict (key) do nothing;

-- Storage Bucket (requires Supabase Storage extension enabled)
-- Note: Creating buckets usually requires SQL or Dashboard.
-- We will assume the bucket 'images' exists or will be created by the user.
-- SQL to create bucket (works if storage schema is available and user has permissions)
insert into storage.buckets (id, name, public) values ('images', 'images', true)
on conflict (id) do nothing;

-- RLS Policies (Simple for now: Public Read, Auth Write)
alter table carousel_items enable row level security;
create policy "Public Read Carousel" on carousel_items for select using (true);
create policy "Admin Write Carousel" on carousel_items for all using (auth.role() = 'authenticated');

alter table partners enable row level security;
create policy "Public Read Partners" on partners for select using (true);
create policy "Admin Write Partners" on partners for all using (auth.role() = 'authenticated');

alter table portfolio_items enable row level security;
create policy "Public Read Portfolio" on portfolio_items for select using (true);
create policy "Admin Write Portfolio" on portfolio_items for all using (auth.role() = 'authenticated');

alter table messages enable row level security;
create policy "Admin Read Messages" on messages for select using (auth.role() = 'authenticated');
create policy "Public Write Messages" on messages for insert with check (true); -- Anyone can send message
create policy "Admin Write Messages" on messages for update using (auth.role() = 'authenticated');

alter table site_settings enable row level security;
create policy "Public Read Settings" on site_settings for select using (true);
create policy "Admin Write Settings" on site_settings for all using (auth.role() = 'authenticated');

-- Storage Policies
create policy "Public Access Images" on storage.objects for select using ( bucket_id = 'images' );
create policy "Admin Upload Images" on storage.objects for insert with check ( bucket_id = 'images' and auth.role() = 'authenticated' );
create policy "Admin Update Images" on storage.objects for update using ( bucket_id = 'images' and auth.role() = 'authenticated' );
create policy "Admin Delete Images" on storage.objects for delete using ( bucket_id = 'images' and auth.role() = 'authenticated' );
