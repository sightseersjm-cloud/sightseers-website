create table if not exists site_sections (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text,
  subtitle text,
  body jsonb default '{}'::jsonb,
  image_url text,
  sort_order integer default 0,
  is_active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists media_assets (
  id uuid primary key default gen_random_uuid(),
  file_name text not null,
  url text not null,
  alt_text text,
  folder text default 'site',
  created_at timestamptz default now()
);

create table if not exists booking_inquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text,
  email text,
  phone text,
  travel_dates text,
  group_size text,
  service_interest text,
  budget text,
  message text,
  status text default 'new',
  created_at timestamptz default now()
);
