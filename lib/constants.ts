import { Course, Badge } from './types';

export const DISTRICTS = [
  'Badulla',
  'Colombo',
  'Gampaha',
  'Kandy',
  'Galle',
  'Jaffna',
  'Anuradhapura',
  'Kurunegala',
  'Matara',
  'Nuwara Eliya',
  'Ratnapura',
  'Trincomalee',
  'Batticaloa',
  'Ampara',
  'Kalutara',
  'Hambantota',
  'Matale',
  'Kegalle',
  'Moneragala',
  'Polonnaruwa',
  'Mannar',
  'Vavuniya',
  'Mullaitivu',
  'Kilinochchi',
  'Puttalam'
];

export const CORE_DISTRICTS = [
  'Badulla',
  'Colombo',
  'Gampaha',
  'Kandy',
  'Galle',
  'Jaffna',
  'Anuradhapura',
  'Kurunegala'
];

export const SKILLS_LIST = [
  'Social Media Marketing',
  'Canva Design',
  'Facebook Ads',
  'TikTok Marketing',
  'Product Photography',
  'AI Content Creation',
  'WhatsApp Business Setup',
  'Logo Design',
  'Branding',
  'Copywriting',
  'Video Editing',
  'Web Development',
  'SEO optimization'
];

export const CAREER_INTERESTS_LIST = [
  'Freelancing',
  'Digital Agency',
  'E-commerce Entrepreneurship',
  'Content Creation Brand',
  'Corporate Marketing Job',
  'Local Business Consulting'
];

export const BADGES_LIST: Badge[] = [
  {
    id: 'verified',
    name: 'Verified Talent',
    description: 'Profile verified by D-Force administration',
    image_url: '🛡️',
    category: 'Verification'
  },
  {
    id: 'top_creator',
    name: 'Top Creator',
    description: 'Created 10+ high-quality portfolio items',
    image_url: '🎨',
    category: 'Portfolio'
  },
  {
    id: 'ai_creator',
    name: 'AI Creator',
    description: 'Mastered AI Content Creation tools',
    image_url: '⚡',
    category: 'Academy'
  },
  {
    id: 'branding_expert',
    name: 'Branding Expert',
    description: 'Completed 3+ logo and branding tasks',
    image_url: '💎',
    category: 'Service'
  },
  {
    id: 'social_star',
    name: 'Social Media Star',
    description: 'Successfully set up and managed 5+ social pages',
    image_url: '🔥',
    category: 'Service'
  },
  {
    id: 'community_leader',
    name: 'Community Leader',
    description: 'Contributed 50+ posts or answers to the district community',
    image_url: '👑',
    category: 'Community'
  },
  {
    id: 'rural_hero',
    name: 'Rural Support Hero',
    description: 'Helped 3+ rural sellers go digital',
    image_url: '🤝',
    category: 'Transformation'
  },
  {
    id: 'district_champ',
    name: 'District Champion',
    description: 'Ranked #1 in district leaderboard for any month',
    image_url: '🏆',
    category: 'Leaderboard'
  }
];

export const ACADEMY_COURSES: Course[] = [
  {
    id: 'digital-marketing',
    title: 'Digital Marketing Basics',
    description: 'Learn the fundamentals of social media marketing, post schedules, and online presence building.',
    duration: '4 hours',
    difficulty: 'Beginner',
    instructor: 'Aravinda Perera',
    image_url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=400&q=80',
    points: 150,
    lessons_count: 5
  },
  {
    id: 'canva-design',
    title: 'Canva Design Academy',
    description: 'Master Canva to create beautiful templates, logos, posters, and products showcase layouts.',
    duration: '3 hours',
    difficulty: 'Beginner',
    instructor: 'Sanduni Silva',
    image_url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80',
    points: 120,
    lessons_count: 4
  },
  {
    id: 'meta-ads',
    title: 'Meta Ads Basics',
    description: 'Set up Facebook pages and launch hyper-targeted ad campaigns for village sellers.',
    duration: '6 hours',
    difficulty: 'Intermediate',
    instructor: 'Kasun Wickramasinghe',
    image_url: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=400&q=80',
    points: 200,
    lessons_count: 6
  },
  {
    id: 'tiktok-marketing',
    title: 'TikTok Marketing for Sellers',
    description: 'Learn short-form video strategies to make traditional Sri Lankan products go viral.',
    duration: '3.5 hours',
    difficulty: 'Beginner',
    instructor: 'Dilshan Silva',
    image_url: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=400&q=80',
    points: 130,
    lessons_count: 4
  },
  {
    id: 'product-photography',
    title: 'Product Photography on Phone',
    description: 'Take stunning product shots with your smartphone using simple natural light techniques.',
    duration: '4.5 hours',
    difficulty: 'Beginner',
    instructor: 'Ruwan Fernando',
    image_url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=400&q=80',
    points: 160,
    lessons_count: 5
  },
  {
    id: 'ai-tools',
    title: 'AI Tools for Business',
    description: 'Leverage ChatGPT, Midjourney, and Canva AI to generate copy, product designs, and ideas.',
    duration: '5 hours',
    difficulty: 'Intermediate',
    instructor: 'Dr. Tharindu Jayasekara',
    image_url: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=400&q=80',
    points: 180,
    lessons_count: 5
  },
  {
    id: 'whatsapp-business',
    title: 'WhatsApp Business setup',
    description: 'Help rural sellers build catalog shops, automated replies, and handle orders over WhatsApp.',
    duration: '2 hours',
    difficulty: 'Beginner',
    instructor: 'Niroshini Rodrigo',
    image_url: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=400&q=80',
    points: 100,
    lessons_count: 3
  },
  {
    id: 'branding-basics',
    title: 'Branding Basics',
    description: 'Define logos, color schemes, and product packing styles that resonate with local buyers.',
    duration: '4 hours',
    difficulty: 'Intermediate',
    instructor: 'Isuru Perera',
    image_url: 'https://images.unsplash.com/photo-1434626881859-194d67b2b86f?auto=format&fit=crop&w=400&q=80',
    points: 140,
    lessons_count: 4
  },
  {
    id: 'freelancing-starter',
    title: 'Freelancing Starter Kit',
    description: 'Register on Fiverr, Upwork, and write winning proposals. Pitch to local Sri Lankan business clients.',
    duration: '5.5 hours',
    difficulty: 'Advanced',
    instructor: 'Shanika Gunawardena',
    image_url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=400&q=80',
    points: 220,
    lessons_count: 6
  }
];

export const MOCK_LESSONS: Record<string, { id: string; title: string; content: string }[]> = {
  'digital-marketing': [
    { id: 'dm-1', title: 'Introduction to D-Force & Digital Transformation', content: 'In this lesson, you will learn the mission of D-Force and how digital inclusion empowers rural micro-merchants in Sri Lanka. We cover how traditional retail models are facing challenges and how youth action bridges this digital gap.' },
    { id: 'dm-2', title: 'Setting up a Social Media Presence', content: 'Step-by-step guidelines to create professional pages on Facebook and Instagram for village sellers. Learn how to configure roles, basic category info, contact details, and location maps.' },
    { id: 'dm-3', title: 'Content Calendar & Posting Schedule', content: 'Consistency is key. Learn how to plan content templates, use scheduling tools (Meta Business Suite), and balance promotional posts with storytelling posts.' },
    { id: 'dm-4', title: 'Basic Copywriting for Social Posts', content: 'How to write posts in Sinhala, Tamil, and English. Learn to write catchy hooks, outline product details (price, delivery), and structure clear Calls to Action (CTA).' },
    { id: 'dm-5', title: 'Analyzing Basic Page Insights', content: 'How to read reach, page visits, and messages count in order to optimize posting hours and content styles for maximum local engagement.' }
  ],
  'canva-design': [
    { id: 'canva-1', title: 'Canva Interface & Tools Overview', content: 'An introduction to the Canva editor workspace. Learn to use shapes, search graphics, and lay out basic canvas designs.' },
    { id: 'canva-2', title: 'Color Theory & Font Pairings', content: 'Creating professional designs requires restraint. Learn how to select 2 complementary colors and 2 clean fonts to build a brand identity that matches Sri Lankan craft sellers.' },
    { id: 'canva-3', title: 'Designing High-Converting Social Graphics', content: 'Create Facebook banner and square grid posts. Follow composition rules: Rule of Thirds, focal points, and neat boundaries.' },
    { id: 'canva-4', title: 'Creating Reusable Templates for Sellers', content: 'Learn to save graphics as custom templates so sellers can easily update text and photos from their mobile phones.' }
  ],
  'whatsapp-business': [
    { id: 'wa-1', title: 'WhatsApp Business vs Personal App', content: 'Understand why a dedicated business app is critical: quick replies, catalog displays, away messages, and professional tagging.' },
    { id: 'wa-2', title: 'Building a Mobile Product Catalog', content: 'How to add products, specify prices, upload images, and group them into categories so customers can browse and order directly.' },
    { id: 'wa-3', title: 'Setting Up Automation & Quick Replies', content: 'Set up welcome messages, away messages, and custom keywords (e.g., /price, /shipping) to save time and reply instantly.' }
  ]
};
