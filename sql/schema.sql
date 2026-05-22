-- D-FORCE Database Schema

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. PROFILES Table (Shared Authentication Metadata)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  role text not null check (role in ('admin', 'member', 'mentor', 'seller', 'client')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. SKILLS Table
create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  category text not null
);

-- 3. D-FORCE MEMBERS Table
create table if not exists public.dforce_members (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null unique references public.profiles(id) on delete cascade,
  full_name text not null,
  phone text not null,
  whatsapp_number text,
  district text not null,
  city_village text not null,
  profile_image text,
  bio text,
  experience_level text not null check (experience_level in ('starter', 'intermediate', 'advanced')),
  availability text not null check (availability in ('available', 'busy', 'unavailable')),
  service_price numeric,
  career_interests text[] default '{}'::text[] not null,
  languages text[] default '{}'::text[] not null,
  portfolio_links jsonb default '{}'::jsonb not null,
  social_links jsonb default '{}'::jsonb not null,
  badge_level text default 'Starter' not null check (badge_level in ('Starter', 'Bronze Creator', 'Silver Partner', 'Gold Mentor', 'Platinum Ambassador')),
  rating numeric(3,2) default 5.00 not null,
  total_points integer default 50 not null,
  sellers_supported integer default 0 not null,
  courses_completed integer default 0 not null,
  projects_completed integer default 0 not null,
  slug text not null unique,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. MEMBER SKILLS Junction Table
create table if not exists public.member_skills (
  member_id uuid references public.dforce_members(id) on delete cascade,
  skill_id uuid references public.skills(id) on delete cascade,
  primary key (member_id, skill_id)
);

-- 5. PORTFOLIO ITEMS Table
create table if not exists public.portfolio_items (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references public.dforce_members(id) on delete cascade,
  title text not null,
  project_type text not null check (project_type in ('social media post', 'logo design', 'video editing', 'product photography', 'branding', 'AI content', 'website support')),
  image_url text not null,
  description text not null,
  client_seller_name text not null,
  link text,
  date date not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 6. MENTORS Table
create table if not exists public.mentors (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null unique references public.profiles(id) on delete cascade,
  full_name text not null,
  profile_image text,
  bio text not null,
  skills text[] default '{}'::text[] not null,
  whatsapp_number text,
  category text not null check (category in ('digital marketing', 'branding', 'content creation', 'freelancing', 'entrepreneurship', 'AI tools')),
  rating numeric(3,2) default 5.00 not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 7. CLIENTS Table
create table if not exists public.clients (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null unique references public.profiles(id) on delete cascade,
  company_name text not null,
  contact_name text not null,
  phone text not null,
  website text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 8. RURAL SELLERS Table
create table if not exists public.sellers (
  id uuid primary key default gen_random_uuid(),
  seller_name text not null,
  business_name text not null,
  district text not null,
  village text not null,
  product_type text not null,
  phone text not null,
  whatsapp_number text,
  status text default 'pending' not null check (status in ('pending', 'active', 'completed')),
  assigned_member_id uuid references public.dforce_members(id) on delete set null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 9. TASKS (Seller Support Tasks)
create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid not null references public.sellers(id) on delete cascade,
  title text not null,
  description text,
  status text default 'pending' not null check (status in ('pending', 'in_progress', 'completed')),
  completed_at timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 10. COURSES Table (Academy)
create table if not exists public.courses (
  id text primary key,
  title text not null,
  description text not null,
  duration text not null,
  difficulty text not null,
  instructor text not null,
  image_url text not null,
  points integer not null,
  lessons_count integer not null
);

-- 11. LESSONS Table
create table if not exists public.lessons (
  id text primary key,
  course_id text not null references public.courses(id) on delete cascade,
  title text not null,
  video_url text,
  content text not null,
  order_index integer not null
);

-- 12. COURSE PROGRESS Table
create table if not exists public.course_progress (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references public.dforce_members(id) on delete cascade,
  course_id text not null references public.courses(id) on delete cascade,
  completed_lessons text[] default '{}'::text[] not null,
  is_completed boolean default false not null,
  completed_at timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique (member_id, course_id)
);

-- 13. CERTIFICATES Table
create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references public.dforce_members(id) on delete cascade,
  course_id text not null references public.courses(id) on delete cascade,
  issued_at timestamp with time zone default timezone('utc'::text, now()) not null,
  certificate_url text not null
);

-- 14. MENTORSHIP REQUESTS Table
create table if not exists public.mentorship_requests (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references public.dforce_members(id) on delete cascade,
  mentor_id uuid not null references public.mentors(id) on delete cascade,
  message text not null,
  status text default 'pending' not null check (status in ('pending', 'accepted', 'rejected')),
  category text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 15. COMMUNITY POSTS Table
create table if not exists public.community_posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.profiles(id) on delete cascade,
  content text not null,
  district text,
  likes_count integer default 0 not null,
  comments_count integer default 0 not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 16. COMMENTS Table
create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.community_posts(id) on delete cascade,
  author_id uuid not null references public.profiles(id) on delete cascade,
  content text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 17. POST LIKES Table
create table if not exists public.post_likes (
  post_id uuid references public.community_posts(id) on delete cascade,
  profile_id uuid references public.profiles(id) on delete cascade,
  primary key (post_id, profile_id)
);

-- 18. BADGES Table
create table if not exists public.badges (
  id text primary key,
  name text not null,
  description text not null,
  image_url text not null,
  category text not null
);

-- 19. MEMBER BADGES Junction Table
create table if not exists public.member_badges (
  member_id uuid references public.dforce_members(id) on delete cascade,
  badge_id text references public.badges(id) on delete cascade,
  awarded_at timestamp with time zone default timezone('utc'::text, now()) not null,
  primary key (member_id, badge_id)
);

-- 20. HIRE REQUESTS Table
create table if not exists public.hire_requests (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients(id) on delete cascade,
  member_id uuid not null references public.dforce_members(id) on delete cascade,
  project_title text not null,
  project_description text not null,
  budget numeric not null,
  status text default 'pending' not null check (status in ('pending', 'accepted', 'rejected', 'completed')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 21. REVIEWS Table
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  target_member_id uuid not null references public.dforce_members(id) on delete cascade,
  reviewer_name text not null,
  rating integer not null check (rating >= 1 and rating <= 5),
  comment text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 22. NOTIFICATIONS Table
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  content text not null,
  is_read boolean default false not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create Indexes for performance optimization
create index if not exists idx_dforce_members_slug on public.dforce_members(slug);
create index if not exists idx_dforce_members_district on public.dforce_members(district);
create index if not exists idx_sellers_assigned_member on public.sellers(assigned_member_id);
create index if not exists idx_tasks_seller_id on public.tasks(seller_id);
create index if not exists idx_lessons_course_id on public.lessons(course_id);
create index if not exists idx_posts_district on public.community_posts(district);
create index if not exists idx_comments_post_id on public.comments(post_id);
create index if not exists idx_hire_requests_member on public.hire_requests(member_id);

-- 23. AUTOMATIC PROFILE CREATION TRIGGER ON SIGNUP
-- Automatically inserts a row into public.profiles when a new user joins through auth.users
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'role', 'member')
  )
  on conflict (id) do update
  set email = excluded.email,
      role = coalesce(excluded.role, public.profiles.role);
  return new;
end;
$$ language plpgsql security definer;

-- Trigger definition
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
