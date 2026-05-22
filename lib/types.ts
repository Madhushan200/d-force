export type UserRole = 'admin' | 'member' | 'mentor' | 'seller' | 'client';

export interface Profile {
  id: string;
  email: string;
  role: UserRole;
  created_at: string;
  updated_at: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
}

export interface DForceMember {
  id: string;
  profile_id: string;
  full_name: string;
  phone: string;
  whatsapp_number?: string;
  district: string;
  city_village: string;
  profile_image?: string;
  bio?: string;
  experience_level: 'starter' | 'intermediate' | 'advanced';
  availability: 'available' | 'busy' | 'unavailable';
  service_price?: number;
  career_interests: string[];
  languages: string[];
  portfolio_links: Record<string, string>;
  social_links: Record<string, string>;
  badge_level: 'Starter' | 'Bronze Creator' | 'Silver Partner' | 'Gold Mentor' | 'Platinum Ambassador';
  rating: number;
  total_points: number;
  sellers_supported: number;
  courses_completed: number;
  projects_completed: number;
  slug: string;
  created_at: string;
}

export interface PortfolioItem {
  id: string;
  member_id: string;
  title: string;
  project_type: 'social media post' | 'logo design' | 'video editing' | 'product photography' | 'branding' | 'AI content' | 'website support';
  image_url: string;
  description: string;
  client_seller_name: string;
  link?: string;
  date: string;
  created_at: string;
}

export interface Mentor {
  id: string;
  profile_id: string;
  full_name: string;
  profile_image?: string;
  bio: string;
  skills: string[];
  whatsapp_number?: string;
  category: 'digital marketing' | 'branding' | 'content creation' | 'freelancing' | 'entrepreneurship' | 'AI tools';
  rating: number;
  created_at: string;
}

export interface Client {
  id: string;
  profile_id: string;
  company_name: string;
  contact_name: string;
  phone: string;
  website?: string;
  created_at: string;
}

export interface Seller {
  id: string;
  seller_name: string;
  business_name: string;
  district: string;
  village: string;
  product_type: string;
  phone: string;
  whatsapp_number?: string;
  status: 'pending' | 'active' | 'completed';
  assigned_member_id?: string;
  created_at: string;
}

export interface SellerTask {
  id: string;
  seller_id: string;
  title: 'create Facebook page' | 'create product photos' | 'create logo' | 'write captions' | 'upload products' | 'create WhatsApp Business' | 'create reels' | 'improve branding' | string;
  description?: string;
  status: 'pending' | 'in_progress' | 'completed';
  completed_at?: string;
  created_at: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  instructor: string;
  image_url: string;
  points: number;
  lessons_count: number;
}

export interface Lesson {
  id: string;
  course_id: string;
  title: string;
  video_url?: string;
  content: string;
  order_index: number;
}

export interface CourseProgress {
  id: string;
  member_id: string;
  course_id: string;
  completed_lessons: string[]; // List of completed lesson IDs
  is_completed: boolean;
  completed_at?: string;
  created_at: string;
}

export interface Badge {
  id: string;
  name: 'Verified Talent' | 'Top Creator' | 'AI Creator' | 'Branding Expert' | 'Social Media Star' | 'Community Leader' | 'Rural Support Hero' | 'District Champion' | string;
  description: string;
  image_url: string;
  category: string;
}

export interface DistrictCommunity {
  district: string;
  members_count: number;
  sellers_supported: number;
  events_count: number;
  points: number;
}

export interface CommunityPost {
  id: string;
  author_id: string;
  author_name: string;
  author_image?: string;
  author_role: UserRole;
  content: string;
  district?: string;
  likes_count: number;
  comments_count: number;
  created_at: string;
  has_liked?: boolean;
}

export interface CommunityComment {
  id: string;
  post_id: string;
  author_id: string;
  author_name: string;
  author_image?: string;
  author_role: UserRole;
  content: string;
  created_at: string;
}

export interface HireRequest {
  id: string;
  client_id: string;
  client_name: string;
  member_id: string;
  project_title: string;
  project_description: string;
  budget: number;
  status: 'pending' | 'accepted' | 'rejected' | 'completed';
  created_at: string;
}

export interface Review {
  id: string;
  target_member_id: string;
  reviewer_name: string;
  rating: number;
  comment: string;
  created_at: string;
}
