-- D-FORCE Seed Data

-- 1. Insert Skills
insert into public.skills (id, name, category) values
  ('a82a0b12-9c3f-4e50-bd6f-2cf09556816a', 'Social Media Marketing', 'Marketing'),
  ('b82a0b12-9c3f-4e50-bd6f-2cf09556816b', 'Canva Design', 'Design'),
  ('c82a0b12-9c3f-4e50-bd6f-2cf09556816c', 'Facebook Ads', 'Marketing'),
  ('d82a0b12-9c3f-4e50-bd6f-2cf09556816d', 'TikTok Marketing', 'Marketing'),
  ('e82a0b12-9c3f-4e50-bd6f-2cf09556816e', 'Product Photography', 'Photography'),
  ('f82a0b12-9c3f-4e50-bd6f-2cf09556816f', 'AI Content Creation', 'AI Tools'),
  ('a82a0b12-9c3f-4e50-bd6f-2cf09556817a', 'WhatsApp Business Setup', 'E-commerce'),
  ('b82a0b12-9c3f-4e50-bd6f-2cf09556817b', 'Logo Design', 'Design'),
  ('c82a0b12-9c3f-4e50-bd6f-2cf09556817c', 'Branding', 'Design')
on conflict (name) do nothing;

-- 2. Insert Badges
insert into public.badges (id, name, description, image_url, category) values
  ('verified', 'Verified Talent', 'Profile verified by D-Force administration', '🛡️', 'Verification'),
  ('top_creator', 'Top Creator', 'Created 10+ high-quality portfolio items', '🎨', 'Portfolio'),
  ('ai_creator', 'AI Creator', 'Mastered AI Content Creation tools', '⚡', 'Academy'),
  ('branding_expert', 'Branding Expert', 'Completed 3+ logo and branding tasks', '💎', 'Service'),
  ('social_star', 'Social Media Star', 'Successfully set up and managed 5+ social pages', '🔥', 'Service'),
  ('community_leader', 'Community Leader', 'Contributed 50+ posts or answers to the district community', '👑', 'Community'),
  ('rural_hero', 'Rural Support Hero', 'Helped 3+ rural sellers go digital', '🤝', 'Transformation'),
  ('district_champ', 'District Champion', 'Ranked #1 in district leaderboard for any month', '🏆', 'Leaderboard')
on conflict (id) do nothing;

-- 3. Insert Courses
insert into public.courses (id, title, description, duration, difficulty, instructor, image_url, points, lessons_count) values
  ('digital-marketing', 'Digital Marketing Basics', 'Learn the fundamentals of social media marketing, post schedules, and online presence building.', '4 hours', 'Beginner', 'Aravinda Perera', 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=400&q=80', 150, 5),
  ('canva-design', 'Canva Design Academy', 'Master Canva to create beautiful templates, logos, posters, and products showcase layouts.', '3 hours', 'Beginner', 'Sanduni Silva', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80', 120, 4),
  ('meta-ads', 'Meta Ads Basics', 'Set up Facebook pages and launch hyper-targeted ad campaigns for village sellers.', '6 hours', 'Intermediate', 'Kasun Wickramasinghe', 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=400&q=80', 200, 6),
  ('tiktok-marketing', 'TikTok Marketing for Sellers', 'Learn short-form video strategies to make traditional Sri Lankan products go viral.', '3.5 hours', 'Beginner', 'Dilshan Silva', 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=400&q=80', 130, 4),
  ('product-photography', 'Product Photography on Phone', 'Take stunning product shots with your smartphone using simple natural light techniques.', '4.5 hours', 'Beginner', 'Ruwan Fernando', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=400&q=80', 160, 5),
  ('ai-tools', 'AI Tools for Business', 'Leverage ChatGPT, Midjourney, and Canva AI to generate copy, product designs, and ideas.', '5 hours', 'Intermediate', 'Dr. Tharindu Jayasekara', 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=400&q=80', 180, 5),
  ('whatsapp-business', 'WhatsApp Business setup', 'Help rural sellers build catalog shops, automated replies, and handle orders over WhatsApp.', '2 hours', 'Beginner', 'Niroshini Rodrigo', 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=400&q=80', 100, 3),
  ('branding-basics', 'Branding Basics', 'Define logos, color schemes, and product packing styles that resonate with local buyers.', '4 hours', 'Intermediate', 'Isuru Perera', 'https://images.unsplash.com/photo-1434626881859-194d67b2b86f?auto=format&fit=crop&w=400&q=80', 140, 4),
  ('freelancing-starter', 'Freelancing Starter Kit', 'Register on Fiverr, Upwork, and write winning proposals. Pitch to local Sri Lankan business clients.', '5.5 hours', 'Advanced', 'Shanika Gunawardena', 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=400&q=80', 220, 6)
on conflict (id) do update set
  title = excluded.title,
  description = excluded.description,
  duration = excluded.duration,
  difficulty = excluded.difficulty,
  instructor = excluded.instructor,
  image_url = excluded.image_url,
  points = excluded.points,
  lessons_count = excluded.lessons_count;

-- 4. Insert Lessons
insert into public.lessons (id, course_id, title, content, order_index) values
  -- Digital Marketing Basics
  ('dm-1', 'digital-marketing', 'Introduction to D-Force & Digital Transformation', 'In this lesson, you will learn the mission of D-Force and how digital inclusion empowers rural micro-merchants in Sri Lanka. We cover how traditional retail models are facing challenges and how youth action bridges this digital gap.', 1),
  ('dm-2', 'digital-marketing', 'Setting up a Social Media Presence', 'Step-by-step guidelines to create professional pages on Facebook and Instagram for village sellers. Learn how to configure roles, basic category info, contact details, and location maps.', 2),
  ('dm-3', 'digital-marketing', 'Content Calendar & Posting Schedule', 'Consistency is key. Learn how to plan content templates, use scheduling tools (Meta Business Suite), and balance promotional posts with storytelling posts.', 3),
  ('dm-4', 'digital-marketing', 'Basic Copywriting for Social Posts', 'How to write posts in Sinhala, Tamil, and English. Learn to write catchy hooks, outline product details (price, delivery), and structure clear Calls to Action (CTA).', 4),
  ('dm-5', 'digital-marketing', 'Analyzing Basic Page Insights', 'How to read reach, page visits, and messages count in order to optimize posting hours and content styles for maximum local engagement.', 5),

  -- Canva Design Academy
  ('canva-1', 'canva-design', 'Canva Interface & Tools Overview', 'An introduction to the Canva editor workspace. Learn to use shapes, search graphics, and lay out basic canvas designs.', 1),
  ('canva-2', 'canva-design', 'Color Theory & Font Pairings', 'Creating professional designs requires restraint. Learn how to select 2 complementary colors and 2 clean fonts to build a brand identity that matches Sri Lankan craft sellers.', 2),
  ('canva-3', 'canva-design', 'Designing High-Converting Social Graphics', 'Create Facebook banner and square grid posts. Follow composition rules: Rule of Thirds, focal points, and neat boundaries.', 3),
  ('canva-4', 'canva-design', 'Creating Reusable Templates for Sellers', 'Learn to save graphics as custom templates so sellers can easily update text and photos from their mobile phones.', 4),

  -- WhatsApp Business Setup
  ('wa-1', 'whatsapp-business', 'WhatsApp Business vs Personal App', 'Understand why a dedicated business app is critical: quick replies, catalog displays, away messages, and professional tagging.', 1),
  ('wa-2', 'whatsapp-business', 'Building a Mobile Product Catalog', 'How to add products, specify prices, upload images, and group them into categories so customers can browse and order directly.', 2),
  ('wa-3', 'whatsapp-business', 'Setting Up Automation & Quick Replies', 'Set up welcome messages, away messages, and custom keywords (e.g., /price, /shipping) to save time and reply instantly.', 3)
on conflict (id) do update set
  course_id = excluded.course_id,
  title = excluded.title,
  content = excluded.content,
  order_index = excluded.order_index;
