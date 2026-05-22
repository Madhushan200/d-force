import { createClient } from '@supabase/supabase-js';
import { 
  Profile, DForceMember, Seller, SellerTask, Course, Lesson, 
  CourseProgress, CommunityPost, CommunityComment, Mentor, HireRequest, Review, UserRole 
} from './types';
import { ACADEMY_COURSES, BADGES_LIST, CORE_DISTRICTS } from './constants';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Decide if we should use the mock database fallback
export const isSupabaseConfigured = 
  !!(supabaseUrl && 
  supabaseAnonKey && 
  supabaseUrl.startsWith('https://') &&
  supabaseUrl !== 'your-supabase-url' && 
  supabaseUrl !== 'your-supabase-project-url' &&
  supabaseAnonKey !== 'your-supabase-anon-key');

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// ==========================================
// MOCK DATABASE STORE (Local Storage Fallback)
// ==========================================

const MOCK_STORAGE_KEY = 'dforce_mock_db';

interface MockDatabase {
  profiles: Profile[];
  members: DForceMember[];
  sellers: Seller[];
  tasks: SellerTask[];
  mentors: Mentor[];
  posts: CommunityPost[];
  comments: CommunityComment[];
  hireRequests: HireRequest[];
  courseProgress: CourseProgress[];
  reviews: Review[];
  currentUser: { id: string; email: string; role: UserRole } | null;
}

const DEFAULT_MEMBER_USER_ID = 'user-member-123';
const DEFAULT_MENTOR_USER_ID = 'user-mentor-123';
const DEFAULT_CLIENT_USER_ID = 'user-client-123';
const DEFAULT_ADMIN_USER_ID = 'user-admin-123';

const INITIAL_DB: MockDatabase = {
  profiles: [
    { id: DEFAULT_MEMBER_USER_ID, email: 'member@dforce.lk', role: 'member', created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
    { id: DEFAULT_MENTOR_USER_ID, email: 'mentor@dforce.lk', role: 'mentor', created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
    { id: DEFAULT_CLIENT_USER_ID, email: 'client@dforce.lk', role: 'client', created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
    { id: DEFAULT_ADMIN_USER_ID, email: 'admin@dforce.lk', role: 'admin', created_at: new Date().toISOString(), updated_at: new Date().toISOString() }
  ],
  members: [
    {
      id: 'member-1',
      profile_id: DEFAULT_MEMBER_USER_ID,
      full_name: 'Kasun Alwis',
      phone: '+94 77 123 4567',
      whatsapp_number: '+94 77 123 4567',
      district: 'Badulla',
      city_village: 'Ella',
      profile_image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      bio: 'Passionate digital designer and local product promoter. I help Ella organic tea sellers and spice creators set up their online shops.',
      experience_level: 'intermediate',
      availability: 'available',
      service_price: 15000,
      career_interests: ['Freelancing', 'Local Business Consulting'],
      languages: ['Sinhala', 'English'],
      portfolio_links: { behance: 'behance.net/kasunalwis', github: 'github.com/kasunalwis' },
      social_links: { facebook: 'facebook.com/kasun.design', instagram: 'instagram.com/kasun.design' },
      badge_level: 'Silver Partner',
      rating: 4.8,
      total_points: 680,
      sellers_supported: 3,
      courses_completed: 4,
      projects_completed: 6,
      slug: 'kasun-alwis',
      created_at: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      id: 'member-2',
      profile_id: 'user-member-2',
      full_name: 'Dilini Perera',
      phone: '+94 71 987 6543',
      whatsapp_number: '+94 71 987 6543',
      district: 'Kandy',
      city_village: 'Kadugannawa',
      profile_image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
      bio: 'E-commerce specialist and social media lead. Specializing in branding and product photography with mobile tools.',
      experience_level: 'advanced',
      availability: 'available',
      service_price: 25000,
      career_interests: ['Digital Agency', 'E-commerce Entrepreneurship'],
      languages: ['Sinhala', 'English', 'Tamil'],
      portfolio_links: { dribbble: 'dribbble.com/dilini', linkedin: 'linkedin.com/in/dilini' },
      social_links: { instagram: 'instagram.com/dilini.creative' },
      badge_level: 'Gold Mentor',
      rating: 4.9,
      total_points: 1240,
      sellers_supported: 6,
      courses_completed: 6,
      projects_completed: 12,
      slug: 'dilini-perera',
      created_at: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      id: 'member-3',
      profile_id: 'user-member-3',
      full_name: 'Mohamed Farook',
      phone: '+94 76 345 6789',
      whatsapp_number: '+94 76 345 6789',
      district: 'Jaffna',
      city_village: 'Chavakachcheri',
      profile_image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
      bio: 'AI content creator and logo designer. Helping northern palmyrah weavers build local brand identities.',
      experience_level: 'starter',
      availability: 'available',
      service_price: 10000,
      career_interests: ['Freelancing'],
      languages: ['Tamil', 'English'],
      portfolio_links: { behance: 'behance.net/farook_art' },
      social_links: { facebook: 'facebook.com/farook.art' },
      badge_level: 'Bronze Creator',
      rating: 4.5,
      total_points: 320,
      sellers_supported: 1,
      courses_completed: 2,
      projects_completed: 1,
      slug: 'mohamed-farook',
      created_at: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      id: 'member-4',
      profile_id: 'user-member-4',
      full_name: 'Suresh Priyadarshana',
      phone: '+94 72 234 5678',
      whatsapp_number: '+94 72 234 5678',
      district: 'Anuradhapura',
      city_village: 'Mihintale',
      profile_image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
      bio: 'WhatsApp Business setups and organic farmer supporter. Empowering local rice farmers and organic honey collectors.',
      experience_level: 'intermediate',
      availability: 'busy',
      service_price: 12000,
      career_interests: ['Local Business Consulting', 'E-commerce Entrepreneurship'],
      languages: ['Sinhala', 'English'],
      portfolio_links: {},
      social_links: { facebook: 'facebook.com/suresh.agri' },
      badge_level: 'Bronze Creator',
      rating: 4.7,
      total_points: 450,
      sellers_supported: 2,
      courses_completed: 3,
      projects_completed: 3,
      slug: 'suresh-priyadarshana',
      created_at: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString()
    }
  ],
  sellers: [
    {
      id: 'seller-1',
      seller_name: 'Amara Gunawardena',
      business_name: 'Ella Green Spices & Tea',
      district: 'Badulla',
      village: 'Ella',
      product_type: 'Organic Spices and Tea',
      phone: '+94 57 222 1111',
      whatsapp_number: '+94 77 123 4567', // Member's contact or seller's
      status: 'active',
      assigned_member_id: 'member-1',
      created_at: new Date().toISOString()
    },
    {
      id: 'seller-2',
      seller_name: 'Kamal Bandara',
      business_name: 'Bandara Clay Pottery',
      district: 'Kandy',
      village: 'Kadugannawa',
      product_type: 'Clay cookware and ornaments',
      phone: '+94 81 333 4444',
      whatsapp_number: '+94 71 987 6543',
      status: 'active',
      assigned_member_id: 'member-2',
      created_at: new Date().toISOString()
    },
    {
      id: 'seller-3',
      seller_name: 'Sivalingam Thavamany',
      business_name: 'Palmyrah Weavers Cooperative',
      district: 'Jaffna',
      village: 'Chavakachcheri',
      product_type: 'Handcrafted Palmyrah baskets & mats',
      phone: '+94 21 444 5555',
      whatsapp_number: '+94 76 345 6789',
      status: 'active',
      assigned_member_id: 'member-3',
      created_at: new Date().toISOString()
    },
    {
      id: 'seller-4',
      seller_name: 'Theresa Silva',
      business_name: 'Katunayake Lace Works',
      district: 'Gampaha',
      village: 'Katunayake',
      product_type: 'Traditional Beeralu Lace clothing',
      phone: '+94 31 111 2222',
      status: 'pending',
      created_at: new Date().toISOString()
    }
  ],
  tasks: [
    { id: 'task-1', seller_id: 'seller-1', title: 'create Facebook page', description: 'Create a professional business profile with banner and Ella location information.', status: 'completed', completed_at: new Date().toISOString(), created_at: new Date().toISOString() },
    { id: 'task-2', seller_id: 'seller-1', title: 'create product photos', description: 'Take high-res smartphone shots of Cinnamon, Cardamom, and Black Tea packages.', status: 'in_progress', created_at: new Date().toISOString() },
    { id: 'task-3', seller_id: 'seller-1', title: 'create WhatsApp Business', description: 'Configure catalogue with prices and auto-welcomes.', status: 'pending', created_at: new Date().toISOString() },
    
    { id: 'task-4', seller_id: 'seller-2', title: 'create Facebook page', description: 'Launch Bandara Clay Pottery page.', status: 'completed', completed_at: new Date().toISOString(), created_at: new Date().toISOString() },
    { id: 'task-5', seller_id: 'seller-2', title: 'create logo', description: 'Design a clean logo representing traditional wheel pottery.', status: 'completed', completed_at: new Date().toISOString(), created_at: new Date().toISOString() },
    { id: 'task-6', seller_id: 'seller-2', title: 'upload products', description: 'Upload 12 pottery items with clear details and weights.', status: 'in_progress', created_at: new Date().toISOString() }
  ],
  mentors: [
    {
      id: 'mentor-1',
      profile_id: DEFAULT_MENTOR_USER_ID,
      full_name: 'Nalaka Jayasuriya',
      profile_image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80',
      bio: '10+ years in Digital Marketing and Brand Strategy. Passionate about rural empowerment and youth development.',
      skills: ['Social Media Marketing', 'Facebook Ads', 'Branding'],
      whatsapp_number: '+94 77 444 5555',
      category: 'digital marketing',
      rating: 5.0,
      created_at: new Date().toISOString()
    },
    {
      id: 'mentor-2',
      profile_id: 'user-mentor-2',
      full_name: 'Anjali Rajapakse',
      profile_image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
      bio: 'Fiverr Top-Rated Freelancer in Graphic Design and UI/UX. Teaching youth how to secure international clients.',
      skills: ['Canva Design', 'Logo Design', 'Branding'],
      whatsapp_number: '+94 71 555 6666',
      category: 'freelancing',
      rating: 4.9,
      created_at: new Date().toISOString()
    },
    {
      id: 'mentor-3',
      profile_id: 'user-mentor-3',
      full_name: 'Rohan Wickramasinghe',
      profile_image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80',
      bio: 'AI consultant and tech founder. Guiding students in integrating AI content tools into their product workflows.',
      skills: ['AI Content Creation', 'Web Development'],
      whatsapp_number: '+94 76 111 2222',
      category: 'AI tools',
      rating: 4.8,
      created_at: new Date().toISOString()
    }
  ],
  posts: [
    {
      id: 'post-1',
      author_id: 'member-1',
      author_name: 'Kasun Alwis',
      author_image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      author_role: 'member',
      content: 'Just successfully registered my second seller from Ella, Badulla! We launched their WhatsApp Catalog today. They sold 5 spice packs already to local tourists! 🚀 #RuralDigitalization #BadullaPower',
      district: 'Badulla',
      likes_count: 24,
      comments_count: 2,
      created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      has_liked: false
    },
    {
      id: 'post-2',
      author_id: 'mentor-1',
      author_name: 'Nalaka Jayasuriya',
      author_role: 'mentor',
      author_image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80',
      content: 'Important tip for all members working on product photography: Always place the products next to a window during morning hours (8 AM - 10 AM). Soft, natural light works better than any artificial mobile flash! 📸💡',
      likes_count: 42,
      comments_count: 1,
      created_at: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      has_liked: true
    },
    {
      id: 'post-3',
      author_id: 'member-2',
      author_name: 'Dilini Perera',
      author_role: 'member',
      author_image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
      content: 'Kandy district D-Force meet-up scheduled for this Saturday at Kandy City Center (KCC) food court from 3:00 PM. Let’s share our seller support updates and plan next week’s regional transformation campaigns!',
      district: 'Kandy',
      likes_count: 18,
      comments_count: 0,
      created_at: new Date(Date.now() - 36 * 60 * 60 * 1000).toISOString(),
      has_liked: false
    }
  ],
  comments: [
    {
      id: 'comm-1',
      post_id: 'post-1',
      author_id: 'member-2',
      author_name: 'Dilini Perera',
      author_image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
      author_role: 'member',
      content: 'Brilliant work, Kasun! The catalog layout looks highly professional. Keep it up!',
      created_at: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString()
    },
    {
      id: 'comm-2',
      post_id: 'post-1',
      author_id: 'mentor-1',
      author_name: 'Nalaka Jayasuriya',
      author_image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80',
      author_role: 'mentor',
      content: 'Excellent application of the WhatsApp Business setup module. Let me know if they need support with logo branding.',
      created_at: new Date(Date.now() - 30 * 60 * 1000).toISOString()
    }
  ],
  hireRequests: [
    {
      id: 'hire-1',
      client_id: DEFAULT_CLIENT_USER_ID,
      client_name: 'Ceylon Artisanal Group',
      member_id: 'member-1',
      project_title: 'Branding for Organic Tea Brand',
      project_description: 'We need a full branding kit including logo, business card design, packaging label, and 5 social media launch graphics.',
      budget: 20000,
      status: 'pending',
      created_at: new Date().toISOString()
    },
    {
      id: 'hire-2',
      client_id: 'client-2',
      client_name: 'Colombo Tech Labs',
      member_id: 'member-2',
      project_title: 'UI/UX Redesign & Canva Guidelines',
      project_description: 'Redesign our product listing screens and set up social media Canva guidelines for our content creators.',
      budget: 35000,
      status: 'accepted',
      created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
    }
  ],
  courseProgress: [
    {
      id: 'progress-1',
      member_id: 'member-1',
      course_id: 'digital-marketing',
      completed_lessons: ['dm-1', 'dm-2', 'dm-3'],
      is_completed: false,
      created_at: new Date().toISOString()
    },
    {
      id: 'progress-2',
      member_id: 'member-1',
      course_id: 'canva-design',
      completed_lessons: ['canva-1', 'canva-2', 'canva-3', 'canva-4'],
      is_completed: true,
      completed_at: new Date().toISOString(),
      created_at: new Date().toISOString()
    }
  ],
  reviews: [
    { id: 'rev-1', target_member_id: 'member-1', reviewer_name: 'Ceylon Artisanal Group', rating: 5, comment: 'Amazing designer! Delivered the branding materials on time and the designs are highly aesthetic.', created_at: new Date().toISOString() },
    { id: 'rev-2', target_member_id: 'member-2', reviewer_name: 'Lakshadweep Hotels', rating: 5, comment: 'Dilini was exceptional with Kandy boutique hotels product catalog setups. Recommended!', created_at: new Date().toISOString() }
  ],
  currentUser: null
};

// Local storage access utilities
const loadDb = (): MockDatabase => {
  if (typeof window === 'undefined') return INITIAL_DB;
  try {
    const item = localStorage.getItem(MOCK_STORAGE_KEY);
    if (!item) {
      localStorage.setItem(MOCK_STORAGE_KEY, JSON.stringify(INITIAL_DB));
      return INITIAL_DB;
    }
    return JSON.parse(item);
  } catch (e) {
    return INITIAL_DB;
  }
};

const saveDb = (db: MockDatabase) => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(MOCK_STORAGE_KEY, JSON.stringify(db));
  } catch (e) {
    console.error('Failed to save mock DB', e);
  }
};

// Database CRUD operations wrapper
export const mockDb = {
  getCurrentUser: () => {
    const db = loadDb();
    return db.currentUser;
  },
  
  setCurrentUser: (email: string, role: UserRole) => {
    const db = loadDb();
    const id = `user-${role}-${Math.floor(Math.random() * 1000)}`;
    const user = { id, email, role };
    db.currentUser = user;
    
    // Add to profiles if not exists
    if (!db.profiles.some(p => p.email === email)) {
      db.profiles.push({
        id,
        email,
        role,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      });
    }
    
    saveDb(db);
    return user;
  },

  syncCurrentUser: (id: string, email: string, role: UserRole) => {
    const db = loadDb();
    const user = { id, email, role };
    db.currentUser = user;
    
    // Add to profiles if not exists
    if (!db.profiles.some(p => p.id === id)) {
      db.profiles.push({
        id,
        email,
        role,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      });
    }
    
    saveDb(db);
    return user;
  },

  logout: () => {
    const db = loadDb();
    db.currentUser = null;
    saveDb(db);
  },

  getProfile: (id: string): Profile | undefined => {
    const db = loadDb();
    return db.profiles.find(p => p.id === id);
  },

  getMembers: (): DForceMember[] => {
    const db = loadDb();
    return db.members;
  },

  getMemberBySlug: (slug: string): DForceMember | undefined => {
    const db = loadDb();
    return db.members.find(m => m.slug === slug);
  },

  getMemberByProfileId: (profileId: string): DForceMember | undefined => {
    const db = loadDb();
    return db.members.find(m => m.profile_id === profileId);
  },

  registerMember: (memberData: Omit<DForceMember, 'id' | 'profile_id' | 'badge_level' | 'rating' | 'total_points' | 'sellers_supported' | 'courses_completed' | 'projects_completed' | 'slug' | 'created_at'>, customProfileId?: string) => {
    const db = loadDb();
    const profileId = customProfileId || db.currentUser?.id;
    if (!profileId) throw new Error('User not logged in');

    // Check if member already registered
    const existsIndex = db.members.findIndex(m => m.profile_id === profileId);
    const slug = memberData.full_name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Math.floor(Math.random() * 1000);

    const newMember: DForceMember = {
      ...memberData,
      id: existsIndex !== -1 ? db.members[existsIndex].id : `member-${Math.floor(Math.random() * 1000)}`,
      profile_id: profileId,
      badge_level: existsIndex !== -1 ? db.members[existsIndex].badge_level : 'Starter',
      rating: existsIndex !== -1 ? db.members[existsIndex].rating : 5.0,
      total_points: existsIndex !== -1 ? db.members[existsIndex].total_points : 50, // Starter points
      sellers_supported: existsIndex !== -1 ? db.members[existsIndex].sellers_supported : 0,
      courses_completed: existsIndex !== -1 ? db.members[existsIndex].courses_completed : 0,
      projects_completed: existsIndex !== -1 ? db.members[existsIndex].projects_completed : 0,
      slug: existsIndex !== -1 ? db.members[existsIndex].slug : slug,
      created_at: existsIndex !== -1 ? db.members[existsIndex].created_at : new Date().toISOString()
    };

    if (existsIndex !== -1) {
      db.members[existsIndex] = newMember;
    } else {
      db.members.push(newMember);
    }
    
    saveDb(db);
    return newMember;
  },

  registerMentor: (mentorData: Omit<Mentor, 'id' | 'profile_id' | 'rating' | 'created_at'>, customProfileId?: string) => {
    const db = loadDb();
    const profileId = customProfileId || db.currentUser?.id;
    if (!profileId) throw new Error('User not logged in');

    const existsIndex = db.mentors.findIndex(m => m.profile_id === profileId);
    const newMentor: Mentor = {
      ...mentorData,
      id: existsIndex !== -1 ? db.mentors[existsIndex].id : `mentor-${Math.floor(Math.random() * 1000)}`,
      profile_id: profileId,
      rating: existsIndex !== -1 ? db.mentors[existsIndex].rating : 5.0,
      created_at: existsIndex !== -1 ? db.mentors[existsIndex].created_at : new Date().toISOString()
    };

    if (existsIndex !== -1) {
      db.mentors[existsIndex] = newMentor;
    } else {
      db.mentors.push(newMentor);
    }

    saveDb(db);
    return newMentor;
  },

  getSellers: (): Seller[] => {
    const db = loadDb();
    return db.sellers;
  },

  getSellersByMember: (memberId: string): Seller[] => {
    const db = loadDb();
    return db.sellers.filter(s => s.assigned_member_id === memberId);
  },

  getTasksBySeller: (sellerId: string): SellerTask[] => {
    const db = loadDb();
    return db.tasks.filter(t => t.seller_id === sellerId);
  },

  updateTaskStatus: (taskId: string, status: 'pending' | 'in_progress' | 'completed') => {
    const db = loadDb();
    const taskIndex = db.tasks.findIndex(t => t.id === taskId);
    if (taskIndex !== -1) {
      db.tasks[taskIndex].status = status;
      if (status === 'completed') {
        db.tasks[taskIndex].completed_at = new Date().toISOString();
        
        // Add points to assigned member
        const sellerId = db.tasks[taskIndex].seller_id;
        const seller = db.sellers.find(s => s.id === sellerId);
        if (seller && seller.assigned_member_id) {
          const memberIndex = db.members.findIndex(m => m.id === seller.assigned_member_id);
          if (memberIndex !== -1) {
            db.members[memberIndex].total_points += 20; // 20 points per task
            
            // Check badge upgrade
            const points = db.members[memberIndex].total_points;
            if (points >= 1000) db.members[memberIndex].badge_level = 'Platinum Ambassador';
            else if (points >= 600) db.members[memberIndex].badge_level = 'Gold Mentor';
            else if (points >= 300) db.members[memberIndex].badge_level = 'Silver Partner';
            else if (points >= 150) db.members[memberIndex].badge_level = 'Bronze Creator';
          }
        }
      }
      saveDb(db);
    }
  },

  addSeller: (sellerData: Omit<Seller, 'id' | 'status' | 'created_at'>) => {
    const db = loadDb();
    const newSeller: Seller = {
      ...sellerData,
      id: `seller-${Math.floor(Math.random() * 1000)}`,
      status: 'pending',
      created_at: new Date().toISOString()
    };
    db.sellers.push(newSeller);
    saveDb(db);
    return newSeller;
  },

  approveSeller: (sellerId: string, memberId: string) => {
    const db = loadDb();
    const sIdx = db.sellers.findIndex(s => s.id === sellerId);
    if (sIdx !== -1) {
      db.sellers[sIdx].status = 'active';
      db.sellers[sIdx].assigned_member_id = memberId;
      
      // Seed default tasks for this seller
      const defaultTasks = [
        'create Facebook page',
        'create logo',
        'create product photos',
        'create WhatsApp Business'
      ];
      defaultTasks.forEach(title => {
        db.tasks.push({
          id: `task-${Math.floor(Math.random() * 10000)}`,
          seller_id: sellerId,
          title,
          status: 'pending',
          created_at: new Date().toISOString()
        });
      });
      
      // Update member count
      const mIdx = db.members.findIndex(m => m.id === memberId);
      if (mIdx !== -1) {
        db.members[mIdx].sellers_supported += 1;
        db.members[mIdx].total_points += 50; // 50 points for supporting a seller
      }

      saveDb(db);
    }
  },

  getMentors: (): Mentor[] => {
    const db = loadDb();
    return db.mentors;
  },

  getPosts: (district?: string): CommunityPost[] => {
    const db = loadDb();
    let posts = db.posts;
    if (district) {
      posts = posts.filter(p => p.district === district);
    }
    return posts.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  },

  addPost: (content: string, district?: string) => {
    const db = loadDb();
    const user = db.currentUser;
    if (!user) throw new Error('Not logged in');

    let authorName = 'Anonymous';
    let authorImage = '';
    
    if (user.role === 'member') {
      const member = db.members.find(m => m.profile_id === user.id);
      if (member) {
        authorName = member.full_name;
        authorImage = member.profile_image || '';
      }
    } else if (user.role === 'mentor') {
      const mentor = db.mentors.find(m => m.profile_id === user.id);
      if (mentor) {
        authorName = mentor.full_name;
        authorImage = mentor.profile_image || '';
      }
    } else {
      authorName = 'D-Force Admin';
    }

    const newPost: CommunityPost = {
      id: `post-${Math.floor(Math.random() * 1000)}`,
      author_id: user.id,
      author_name: authorName,
      author_image: authorImage,
      author_role: user.role,
      content,
      district,
      likes_count: 0,
      comments_count: 0,
      created_at: new Date().toISOString(),
      has_liked: false
    };

    db.posts.push(newPost);
    
    // Add points for posting
    if (user.role === 'member') {
      const memberIndex = db.members.findIndex(m => m.profile_id === user.id);
      if (memberIndex !== -1) {
        db.members[memberIndex].total_points += 5; // 5 points per post
      }
    }

    saveDb(db);
    return newPost;
  },

  likePost: (postId: string) => {
    const db = loadDb();
    const postIdx = db.posts.findIndex(p => p.id === postId);
    if (postIdx !== -1) {
      const post = db.posts[postIdx];
      if (post.has_liked) {
        post.likes_count = Math.max(0, post.likes_count - 1);
        post.has_liked = false;
      } else {
        post.likes_count += 1;
        post.has_liked = true;
      }
      saveDb(db);
    }
  },

  getCommentsByPost: (postId: string): CommunityComment[] => {
    const db = loadDb();
    return db.comments.filter(c => c.post_id === postId);
  },

  addComment: (postId: string, content: string) => {
    const db = loadDb();
    const user = db.currentUser;
    if (!user) throw new Error('Not logged in');

    let authorName = 'Anonymous';
    let authorImage = '';
    
    if (user.role === 'member') {
      const member = db.members.find(m => m.profile_id === user.id);
      if (member) {
        authorName = member.full_name;
        authorImage = member.profile_image || '';
      }
    } else if (user.role === 'mentor') {
      const mentor = db.mentors.find(m => m.profile_id === user.id);
      if (mentor) {
        authorName = mentor.full_name;
        authorImage = mentor.profile_image || '';
      }
    }

    const newComment: CommunityComment = {
      id: `comm-${Math.floor(Math.random() * 1000)}`,
      post_id: postId,
      author_id: user.id,
      author_name: authorName,
      author_image: authorImage,
      author_role: user.role,
      content,
      created_at: new Date().toISOString()
    };

    db.comments.push(newComment);

    const postIdx = db.posts.findIndex(p => p.id === postId);
    if (postIdx !== -1) {
      db.posts[postIdx].comments_count += 1;
    }

    saveDb(db);
    return newComment;
  },

  getHireRequestsByMember: (memberId: string): HireRequest[] => {
    const db = loadDb();
    return db.hireRequests.filter(h => h.member_id === memberId);
  },

  getHireRequestsByClient: (clientId: string): HireRequest[] => {
    const db = loadDb();
    return db.hireRequests.filter(h => h.client_id === clientId);
  },

  sendHireRequest: (requestData: Omit<HireRequest, 'id' | 'status' | 'created_at'>) => {
    const db = loadDb();
    const newRequest: HireRequest = {
      ...requestData,
      id: `hire-${Math.floor(Math.random() * 1000)}`,
      status: 'pending',
      created_at: new Date().toISOString()
    };
    db.hireRequests.push(newRequest);
    saveDb(db);
    return newRequest;
  },

  updateHireRequestStatus: (requestId: string, status: 'accepted' | 'rejected' | 'completed') => {
    const db = loadDb();
    const rIdx = db.hireRequests.findIndex(h => h.id === requestId);
    if (rIdx !== -1) {
      db.hireRequests[rIdx].status = status;
      
      // If completed, update member stats
      if (status === 'completed') {
        const memberId = db.hireRequests[rIdx].member_id;
        const mIdx = db.members.findIndex(m => m.id === memberId);
        if (mIdx !== -1) {
          db.members[mIdx].projects_completed += 1;
          db.members[mIdx].total_points += 100; // 100 points per completed project
        }
      }
      saveDb(db);
    }
  },

  getCourseProgress: (memberId: string): CourseProgress[] => {
    const db = loadDb();
    return db.courseProgress.filter(c => c.member_id === memberId);
  },

  completeLesson: (courseId: string, lessonId: string) => {
    const db = loadDb();
    const user = db.currentUser;
    if (!user) return;

    const member = db.members.find(m => m.profile_id === user.id);
    if (!member) return;

    let progressIndex = db.courseProgress.findIndex(
      p => p.member_id === member.id && p.course_id === courseId
    );

    if (progressIndex === -1) {
      const newProgress: CourseProgress = {
        id: `prog-${Math.floor(Math.random() * 1000)}`,
        member_id: member.id,
        course_id: courseId,
        completed_lessons: [lessonId],
        is_completed: false,
        created_at: new Date().toISOString()
      };
      db.courseProgress.push(newProgress);
      progressIndex = db.courseProgress.length - 1;
    } else {
      const p = db.courseProgress[progressIndex];
      if (!p.completed_lessons.includes(lessonId)) {
        p.completed_lessons.push(lessonId);
      }
    }

    // Check if all course lessons are completed
    const course = ACADEMY_COURSES.find(c => c.id === courseId);
    if (course) {
      const progress = db.courseProgress[progressIndex];
      if (progress.completed_lessons.length >= course.lessons_count && !progress.is_completed) {
        progress.is_completed = true;
        progress.completed_at = new Date().toISOString();
        
        // Reward points to member
        const mIdx = db.members.findIndex(m => m.id === member.id);
        if (mIdx !== -1) {
          db.members[mIdx].courses_completed += 1;
          db.members[mIdx].total_points += course.points;
        }
      }
    }

    saveDb(db);
  },

  getReviewsByMember: (memberId: string): Review[] => {
    const db = loadDb();
    return db.reviews.filter(r => r.target_member_id === memberId);
  },

  addReview: (memberId: string, reviewerName: string, rating: number, comment: string) => {
    const db = loadDb();
    const newReview: Review = {
      id: `rev-${Math.floor(Math.random() * 1000)}`,
      target_member_id: memberId,
      reviewer_name: reviewerName,
      rating,
      comment,
      created_at: new Date().toISOString()
    };
    db.reviews.push(newReview);

    // Update member rating average
    const reviews = db.reviews.filter(r => r.target_member_id === memberId);
    const avg = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
    const mIdx = db.members.findIndex(m => m.id === memberId);
    if (mIdx !== -1) {
      db.members[mIdx].rating = parseFloat(avg.toFixed(1));
    }

    saveDb(db);
    return newReview;
  },

  getDistrictStats: () => {
    const db = loadDb();
    const stats: Record<string, { members: number; sellers: number; points: number }> = {};
    
    // Initialize core districts
    CORE_DISTRICTS.forEach(d => {
      stats[d] = { members: 0, sellers: 0, points: 0 };
    });

    db.members.forEach(m => {
      if (stats[m.district]) {
        stats[m.district].members += 1;
        stats[m.district].points += m.total_points;
      }
    });

    db.sellers.forEach(s => {
      if (s.status === 'active' && s.assigned_member_id) {
        const m = db.members.find(mem => mem.id === s.assigned_member_id);
        if (m && stats[m.district]) {
          stats[m.district].sellers += 1;
        }
      }
    });

    return Object.entries(stats).map(([district, data]) => ({
      district,
      members_count: data.members,
      sellers_supported: data.sellers,
      events_count: data.members > 0 ? Math.ceil(data.members / 2) : 0,
      points: data.points
    }));
  }
};
