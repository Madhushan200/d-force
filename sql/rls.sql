-- D-FORCE Row-Level Security (RLS) Policies

-- Enable RLS on all tables
alter table public.profiles enable row level security;
alter table public.skills enable row level security;
alter table public.dforce_members enable row level security;
alter table public.member_skills enable row level security;
alter table public.portfolio_items enable row level security;
alter table public.mentors enable row level security;
alter table public.clients enable row level security;
alter table public.sellers enable row level security;
alter table public.tasks enable row level security;
alter table public.courses enable row level security;
alter table public.lessons enable row level security;
alter table public.course_progress enable row level security;
alter table public.certificates enable row level security;
alter table public.mentorship_requests enable row level security;
alter table public.community_posts enable row level security;
alter table public.comments enable row level security;
alter table public.post_likes enable row level security;
alter table public.badges enable row level security;
alter table public.member_badges enable row level security;
alter table public.hire_requests enable row level security;
alter table public.reviews enable row level security;
alter table public.notifications enable row level security;

-- --------------------------------------------------
-- PROFILES POLICIES
-- --------------------------------------------------
create policy "Allow public read access to profiles" 
  on public.profiles for select using (true);

create policy "Allow users to update their own profile" 
  on public.profiles for update using (auth.uid() = id);

create policy "Allow users to insert their own profile" 
  on public.profiles for insert with check (auth.uid() = id or auth.uid() is null);

-- --------------------------------------------------
-- DFORCE_MEMBERS POLICIES
-- --------------------------------------------------
create policy "Allow public read access to members" 
  on public.dforce_members for select using (true);

create policy "Allow members to insert their own profile" 
  on public.dforce_members for insert with check (auth.uid() = profile_id);

create policy "Allow members to update their own profile" 
  on public.dforce_members for update using (auth.uid() = profile_id);

-- --------------------------------------------------
-- PORTFOLIO_ITEMS POLICIES
-- --------------------------------------------------
create policy "Allow public read access to portfolio items" 
  on public.portfolio_items for select using (true);

create policy "Allow members to manage their own portfolio items" 
  on public.portfolio_items for all using (
    exists (
      select 1 from public.dforce_members m 
      where m.id = member_id and m.profile_id = auth.uid()
    )
  );

-- --------------------------------------------------
-- MENTORS & CLIENTS POLICIES
-- --------------------------------------------------
create policy "Allow public read access to mentors" 
  on public.mentors for select using (true);

create policy "Allow mentors to update their own profile" 
  on public.mentors for update using (auth.uid() = profile_id);

create policy "Allow public read access to clients" 
  on public.clients for select using (true);

create policy "Allow clients to update their own profile" 
  on public.clients for update using (auth.uid() = profile_id);

-- --------------------------------------------------
-- SELLERS & TASKS POLICIES
-- --------------------------------------------------
create policy "Allow public read access to sellers" 
  on public.sellers for select using (true);

create policy "Allow admins to manage sellers" 
  on public.sellers for all using (
    exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
  );

create policy "Allow assigned members to view/update their sellers" 
  on public.sellers for update using (
    exists (
      select 1 from public.dforce_members m 
      where m.id = assigned_member_id and m.profile_id = auth.uid()
    )
  );

create policy "Allow public read access to tasks" 
  on public.tasks for select using (true);

create policy "Allow assigned members to update tasks" 
  on public.tasks for update using (
    exists (
      select 1 from public.sellers s
      join public.dforce_members m on s.assigned_member_id = m.id
      where s.id = seller_id and m.profile_id = auth.uid()
    )
  );

-- --------------------------------------------------
-- ACADEMY POLICIES (COURSES, LESSONS, PROGRESS)
-- --------------------------------------------------
create policy "Allow public read access to courses" 
  on public.courses for select using (true);

create policy "Allow public read access to lessons" 
  on public.lessons for select using (true);

create policy "Allow members to view/manage their course progress" 
  on public.course_progress for all using (
    exists (
      select 1 from public.dforce_members m 
      where m.id = member_id and m.profile_id = auth.uid()
    )
  );

-- --------------------------------------------------
-- COMMUNITY (POSTS, COMMENTS, LIKES) POLICIES
-- --------------------------------------------------
create policy "Allow public read access to posts" 
  on public.community_posts for select using (true);

create policy "Allow authenticated users to create posts" 
  on public.community_posts for insert with check (auth.uid() = author_id);

create policy "Allow authors to delete/update their posts" 
  on public.community_posts for all using (auth.uid() = author_id);

create policy "Allow public read access to comments" 
  on public.comments for select using (true);

create policy "Allow authenticated users to write comments" 
  on public.comments for insert with check (auth.uid() = author_id);

create policy "Allow authors to delete comments" 
  on public.comments for delete using (auth.uid() = author_id);

create policy "Allow public read access to likes" 
  on public.post_likes for select using (true);

create policy "Allow authenticated users to toggle likes" 
  on public.post_likes for all using (auth.uid() = profile_id);

-- --------------------------------------------------
-- HIRE REQUESTS & REVIEWS POLICIES
-- --------------------------------------------------
create policy "Allow related members & clients to view hire requests" 
  on public.hire_requests for select using (
    exists (
      select 1 from public.clients c where c.id = client_id and c.profile_id = auth.uid()
    ) or exists (
      select 1 from public.dforce_members m where m.id = member_id and m.profile_id = auth.uid()
    )
  );

create policy "Allow clients to create hire requests" 
  on public.hire_requests for insert with check (
    exists (
      select 1 from public.clients c where c.id = client_id and c.profile_id = auth.uid()
    )
  );

create policy "Allow members to update hire request status" 
  on public.hire_requests for update using (
    exists (
      select 1 from public.dforce_members m where m.id = member_id and m.profile_id = auth.uid()
    )
  );

create policy "Allow public read access to reviews" 
  on public.reviews for select using (true);

create policy "Allow authenticated clients to write reviews" 
  on public.reviews for insert with check (
    exists (
      select 1 from public.profiles p where p.id = auth.uid() and p.role = 'client'
    )
  );
