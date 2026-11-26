-- Enable UUID extension
create extension if not exists "pgcrypto";

-- profiles table
create table profiles (
  id uuid default gen_random_uuid() primary key,
  user_id uuid unique not null references auth.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- favorites table
create table favorites (
  id uuid default gen_random_uuid() primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  content_type text not null check (content_type in ('movie', 'series')),
  content_id text not null,
  title text not null,
  poster_path text,
  created_at timestamptz default now() not null,
  unique (user_id, content_type, content_id)
);

-- watch_history table
create table watch_history (
  id uuid default gen_random_uuid() primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  content_type text not null check (content_type in ('movie', 'series')),
  content_id text not null,
  title text not null,
  poster_path text,
  watched_at timestamptz default now() not null,
  unique (user_id, content_type, content_id)
);

-- playback_progress table
create table playback_progress (
  id uuid default gen_random_uuid() primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  content_type text not null check (content_type in ('movie', 'series')),
  content_id text not null,
  episode_id text,
  season_number integer,
  episode_number integer,
  current_time_ms bigint default 0 not null,
  duration_ms bigint,
  updated_at timestamptz default now() not null,
  unique (user_id, content_type, content_id, episode_id)
);

-- user_preferences table
create table user_preferences (
  id uuid default gen_random_uuid() primary key,
  user_id uuid unique not null references auth.users(id) on delete cascade,
  language text default 'pt-BR',
  theme text default 'dark',
  autoplay boolean default true,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- Indexes
create index idx_profiles_user_id on profiles(user_id);
create index idx_favorites_user_id on favorites(user_id);
create index idx_watch_history_user_id on watch_history(user_id);
create index idx_watch_history_watched_at on watch_history(watched_at desc);
create index idx_playback_progress_user_id on playback_progress(user_id);
create index idx_user_preferences_user_id on user_preferences(user_id);

-- Enable RLS on all tables
alter table profiles enable row level security;
alter table favorites enable row level security;
alter table watch_history enable row level security;
alter table playback_progress enable row level security;
alter table user_preferences enable row level security;

-- RLS policies: each user can only access their own data
create policy "Users can view their own profile"
  on profiles for select
  using (auth.uid() = user_id);

create policy "Users can insert their own profile"
  on profiles for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own profile"
  on profiles for update
  using (auth.uid() = user_id);

create policy "Users can delete their own profile"
  on profiles for delete
  using (auth.uid() = user_id);

create policy "Users can view their own favorites"
  on favorites for select
  using (auth.uid() = user_id);

create policy "Users can insert their own favorites"
  on favorites for insert
  with check (auth.uid() = user_id);

create policy "Users can delete their own favorites"
  on favorites for delete
  using (auth.uid() = user_id);

create policy "Users can view their own watch history"
  on watch_history for select
  using (auth.uid() = user_id);

create policy "Users can insert their own watch history"
  on watch_history for insert
  with check (auth.uid() = user_id);

create policy "Users can delete their own watch history"
  on watch_history for delete
  using (auth.uid() = user_id);

create policy "Users can view their own playback progress"
  on playback_progress for select
  using (auth.uid() = user_id);

create policy "Users can insert their own playback progress"
  on playback_progress for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own playback progress"
  on playback_progress for update
  using (auth.uid() = user_id);

create policy "Users can view their own preferences"
  on user_preferences for select
  using (auth.uid() = user_id);

create policy "Users can insert their own preferences"
  on user_preferences for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own preferences"
  on user_preferences for update
  using (auth.uid() = user_id);
