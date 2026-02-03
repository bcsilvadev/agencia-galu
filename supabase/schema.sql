
-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Partners Table
create table partners (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  logo_url text not null,
  url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Portfolio Table
create table portfolio_items (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  category text not null,
  image_url text not null,
  client_name text,
  display_order integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Carousel Table
create table carousel_items (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  subtitle text,
  image_url text not null,
  display_order integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Site Settings Table (Singleton)
create table site_settings (
  id uuid default uuid_generate_v4() primary key,
  contact_email text,
  whatsapp text,
  address text,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Messages Table (Contact Form)
create table messages (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  email text not null,
  phone text,
  message text not null,
  read boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Storage Buckets (Execute via SQL Editor or Dashboard)
insert into storage.buckets (id, name, public) 
values ('images', 'images', true)
on conflict (id) do nothing;

-- RLS Policies (Simple Admin Access)
-- Note: Enable RLS on all tables in dashboard
-- Policy: Allow public read, Admin write
