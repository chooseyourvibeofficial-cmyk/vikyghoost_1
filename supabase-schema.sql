-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Users table (extends auth.users)
create table public.users (
  id uuid references auth.users on delete cascade primary key,
  email text,
  email_verified boolean default false,
  plan text default 'free',
  trial_ends_at timestamp,
  razorpay_key_id text,
  razorpay_key_secret_encrypted text,
  stripe_publishable_key text,
  stripe_secret_key_encrypted text,
  created_at timestamp default now()
);

-- Locks table (payment requests)
create table public.locks (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade,
  client_name text not null,
  client_email text not null,
  project_title text not null,
  amount integer not null,
  currency text default 'INR',
  due_date date,
  expiry_date date,
  status text default 'pending',
  payment_id text,
  file_url text,
  preview_url text,
  viewed_count integer default 0,
  deleted_at timestamp,
  created_at timestamp default now()
);

-- Webhook logs
create table public.webhook_logs (
  id uuid default uuid_generate_v4() primary key,
  provider text not null,
  event_type text,
  payload jsonb,
  processed boolean default false,
  created_at timestamp default now()
);

-- Enable RLS
alter table public.users enable row level security;
alter table public.locks enable row level security;
alter table public.webhook_logs enable row level security;

-- RLS Policies
create policy "Users can view own data" on public.users for select using (auth.uid() = id);
create policy "Users can update own data" on public.users for update using (auth.uid() = id);

create policy "Users can view own locks" on public.locks for select using (auth.uid() = user_id);
create policy "Users can insert own locks" on public.locks for insert with check (auth.uid() = user_id);
create policy "Users can update own locks" on public.locks for update using (auth.uid() = user_id);

-- Public can view locks for payment pages
create policy "Public can view locks by id" on public.locks for select using (true);
