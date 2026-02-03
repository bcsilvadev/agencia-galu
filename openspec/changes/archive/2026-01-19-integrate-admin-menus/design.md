# Design: Admin Menu Integration

## Database Schema (Supabase)

We need the following tables. We will assume RLS (Row Level Security) is enabled, allowing public read (for website) and admin write.

```sql
-- Carousel
create table carousel_items (
  id uuid default gen_random_uuid() primary key,
  title text,
  image_url text not null,
  display_order integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Partners
create table partners (
  id uuid default gen_random_uuid() primary key,
  name text,
  logo_url text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Portfolio
create table portfolio_items (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  description text,
  image_url text not null,
  display_order integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Messages (Inbox)
create table messages (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null,
  content text not null,
  is_read boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Settings
create table site_settings (
  key text primary key, -- e.g., 'whatsapp_number', 'contact_email'
  value text,
  description text
);
```

## Architecture

### Server Actions
We will create a file `app/admin/actions.ts` (or separated if too large) containing:
- `getCarouselItems`, `addCarouselItem`, `deleteCarouselItem`
- `getPartners`, `addPartner`, `deletePartner`
- `getPortfolio`, `addPortfolio`, `deletePortfolio`
- `getMessages`, `markMessageRead`
- `getSettings`, `updateSetting`

### Storage
Images (carousel, portfolio, partners) will be stored in a Supabase Storage bucket named `images`.

### UI Components
- We will replace the static maps `[1,2,3].map(...)` with async data fetching in the Server Components (`page.tsx`).
- We will use Client Components for the interactions (Forms, Delete Buttons) calling the Server Actions.
