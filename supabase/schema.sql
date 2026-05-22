create table user_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  city text not null default 'Fredericton',
  french_level text not null default 'A2',
  primary_need text, api_key text, streak_days int default 0,
  last_active_date timestamptz default now(),
  onboarding_done boolean default false,
  created_at timestamptz default now()
);
create table milestones (
  id serial primary key,
  user_id uuid references user_profiles(id) on delete cascade,
  milestone_id text not null, completed boolean default false,
  completed_at timestamptz, unique(user_id, milestone_id)
);
create table documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references user_profiles(id) on delete cascade,
  original_text text not null, vi_explanation text,
  todo_items jsonb, reply_template text, vocab jsonb,
  created_at timestamptz default now()
);
alter table user_profiles enable row level security;
alter table milestones enable row level security;
alter table documents enable row level security;
create policy "own profile" on user_profiles for all using (auth.uid() = id);
create policy "own milestones" on milestones for all using (auth.uid() = user_id);
create policy "own documents" on documents for all using (auth.uid() = user_id);
