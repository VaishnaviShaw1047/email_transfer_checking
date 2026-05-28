create extension if not exists "pgcrypto";

create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  clerk_user_id text unique not null,
  email text not null,
  full_name text,
  plan text default 'free' check (plan in ('free', 'pro', 'business', 'ca_whitelabel')),
  razorpay_customer_id text,
  razorpay_subscription_id text,
  whatsapp_number text,
  whatsapp_enabled boolean default false,
  transactions_this_month integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists email_accounts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete cascade,
  provider text not null check (provider in ('gmail', 'outlook')),
  email_address text not null,
  access_token text not null,
  refresh_token text not null,
  token_expiry timestamptz,
  last_synced_at timestamptz,
  sync_enabled boolean default true,
  history_id text,
  created_at timestamptz default now(),
  unique(user_id, email_address)
);

create table if not exists transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete cascade,
  email_account_id uuid references email_accounts(id),
  gmail_message_id text,
  amount decimal(12,2) not null,
  currency text default 'INR',
  transaction_type text check (transaction_type in ('debit', 'credit', 'refund', 'unknown')),
  merchant_name text,
  merchant_normalized text,
  category text,
  subcategory text,
  description text,
  transaction_date timestamptz not null,
  source text,
  payment_method text,
  reference_number text,
  is_gst_applicable boolean default false,
  gst_amount decimal(10,2),
  raw_email_snippet text,
  parser_confidence decimal(3,2),
  is_verified boolean default false,
  is_deleted boolean default false,
  notes text,
  tags text[],
  created_at timestamptz default now(),
  unique(user_id, gmail_message_id)
);

create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id),
  name text not null,
  slug text not null,
  parent_slug text,
  icon text,
  color text,
  is_system boolean default true
);

create table if not exists email_templates (
  id uuid primary key default gen_random_uuid(),
  source_name text not null,
  sender_email text,
  sender_domain text,
  subject_pattern text,
  amount_regex text,
  merchant_regex text,
  date_regex text,
  reference_regex text,
  transaction_type text,
  payment_method text,
  confidence_score decimal(3,2) default 0.95,
  is_active boolean default true,
  match_count integer default 0,
  created_at timestamptz default now()
);

create table if not exists merchants (
  id uuid primary key default gen_random_uuid(),
  raw_name text not null unique,
  normalized_name text not null,
  category_slug text,
  subcategory_slug text,
  logo_url text,
  is_indian boolean default true
);

create table if not exists sync_jobs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id),
  email_account_id uuid references email_accounts(id),
  status text default 'pending' check (status in ('pending', 'running', 'completed', 'failed')),
  emails_scanned integer default 0,
  transactions_found integer default 0,
  error_message text,
  started_at timestamptz,
  completed_at timestamptz,
  created_at timestamptz default now()
);

create table if not exists ca_clients (
  id uuid primary key default gen_random_uuid(),
  ca_user_id uuid references users(id),
  client_user_id uuid references users(id),
  client_name text,
  status text default 'active',
  created_at timestamptz default now()
);

create index if not exists idx_transactions_user_id on transactions(user_id);
create index if not exists idx_transactions_date on transactions(transaction_date desc);
create index if not exists idx_transactions_category on transactions(category);
create index if not exists idx_email_accounts_user on email_accounts(user_id);

alter table users enable row level security;
alter table email_accounts enable row level security;
alter table transactions enable row level security;
alter table categories enable row level security;
alter table sync_jobs enable row level security;
alter table ca_clients enable row level security;
