-- Reset Schema (DROP TABLES to ensure fresh start for most data)
-- WARNING: This deletes all data in these tables!
DROP TABLE IF EXISTS alerts;
DROP TABLE IF EXISTS cameras;
DROP TABLE IF EXISTS sensors;
DROP TABLE IF EXISTS access_codes;
DROP TABLE IF EXISTS integrations;
DROP TABLE IF EXISTS scenes;
DROP TABLE IF EXISTS emergency_contacts;
-- We generally try to keep profiles if possible, but for a full reset:
-- DROP TABLE IF EXISTS profiles; 

-- Profiles (Users)
create table if not exists profiles (
  id uuid references auth.users not null primary key,
  email text,
  full_name text,
  role text check (role in ('owner', 'admin', 'family', 'guest')) default 'family',
  avatar_url text,
  status text default 'offline',
  last_seen timestamp with time zone default now(),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Access Codes (for Users)
create table if not exists access_codes (
  id uuid default gen_random_uuid() primary key,
  profile_id uuid references profiles(id),
  code text, -- Encrypted in real app, plain for demo if needed but better masked
  label text, -- "Front Door", "Gate"
  type text default 'always', -- 'always', 'recurring', 'temporary'
  expires_at timestamp with time zone,
  created_at timestamp with time zone default now()
);

-- Sensors
create table if not exists sensors (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  location text, -- Added column
  type text not null, -- 'motion', 'door', 'window', 'smoke', 'camera'
  status text default 'offline', -- 'online', 'offline', 'low_battery'
  battery_level integer default 100,
  is_active boolean default true,
  created_at timestamp with time zone default now()
);

-- Cameras
create table if not exists cameras (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  location text,
  status text default 'online', -- 'online', 'offline', 'recording'
  is_recording boolean default false,
  thumbnail_url text,
  created_at timestamp with time zone default now()
);

-- Alerts / Events
create table if not exists alerts (
  id uuid default gen_random_uuid() primary key,
  type text not null, -- 'intrusion', 'fire', 'system', 'panic'
  message text not null,
  location text,
  severity text default 'info', -- 'critical', 'warning', 'info'
  status text default 'new', -- 'new', 'acknowledged', 'resolved'
  created_at timestamp with time zone default now()
);

-- Integrations
create table if not exists integrations (
  id uuid default gen_random_uuid() primary key,
  name text not null, -- 'Amazon Alexa', 'Google Home'
  type text not null, -- 'voice', 'platform', 'device'
  status text default 'connected',
  device_count integer default 0,
  icon_key text, -- 'alexa', 'google', 'apple'
  created_at timestamp with time zone default now()
);

-- Automation Scenes
create table if not exists scenes (
  id uuid default gen_random_uuid() primary key,
  name text not null, -- 'Goodnight', 'Welcome Home'
  description text,
  trigger_type text, -- 'manual', 'schedule', 'geofence'
  trigger_value text, -- '11:00 PM', 'Arrive Home'
  is_active boolean default true,
  created_at timestamp with time zone default now()
);

-- Emergency Contacts
create table if not exists emergency_contacts (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  number text not null,
  type text, -- 'police', 'fire', 'medical', 'security'
  is_custom boolean default true,
  created_at timestamp with time zone default now()
);

-- Enable RLS
alter table profiles enable row level security;
alter table sensors enable row level security;
alter table cameras enable row level security;
alter table alerts enable row level security;
alter table access_codes enable row level security;
alter table integrations enable row level security;
alter table scenes enable row level security;
alter table emergency_contacts enable row level security;

-- Drop existing policies to avoid "already exists" errors
DROP POLICY IF EXISTS "Enable read access for authenticated users" ON profiles;
DROP POLICY IF EXISTS "Enable read access for authenticated users" ON sensors;
DROP POLICY IF EXISTS "Enable read access for authenticated users" ON cameras;
DROP POLICY IF EXISTS "Enable read access for authenticated users" ON alerts;
DROP POLICY IF EXISTS "Enable read access for authenticated users" ON access_codes;
DROP POLICY IF EXISTS "Enable read access for authenticated users" ON integrations;
DROP POLICY IF EXISTS "Enable read access for authenticated users" ON scenes;
DROP POLICY IF EXISTS "Enable read access for authenticated users" ON emergency_contacts;

-- Create Policies (Allow all authenticated for now)
create policy "Enable read access for authenticated users" on profiles for select using (auth.role() = 'authenticated');
create policy "Enable read access for authenticated users" on sensors for select using (auth.role() = 'authenticated');
create policy "Enable read access for authenticated users" on cameras for select using (auth.role() = 'authenticated');
create policy "Enable read access for authenticated users" on alerts for select using (auth.role() = 'authenticated');
create policy "Enable read access for authenticated users" on access_codes for select using (auth.role() = 'authenticated');
create policy "Enable read access for authenticated users" on integrations for select using (auth.role() = 'authenticated');
create policy "Enable read access for authenticated users" on scenes for select using (auth.role() = 'authenticated');
create policy "Enable read access for authenticated users" on emergency_contacts for select using (auth.role() = 'authenticated');
