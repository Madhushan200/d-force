'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { mockDb } from '../../../lib/supabase';
import { getCurrentUser } from '../../../lib/auth';
import { DForceMember, Seller, SellerTask, HireRequest, CourseProgress } from '../../../lib/types';
import { ACADEMY_COURSES } from '../../../lib/constants';
import { 
  Award, BookOpen, Briefcase, CheckCircle, Clock, 
  ListTodo, MapPin, Plus, Send, ShoppingBag, Sparkles, User, MessageCircle
} from 'lucide-react';

export default function MemberDashboard() {
  const router = useRouter();
  const [member, setMember] = useState<DForceMember | null>(null);
  const [sellers, setSellers] = useState<Seller[]>([]);
  const [selectedSeller, setSelectedSeller] = useState<Seller | null>(null);
  const [tasks, setTasks] = useState<SellerTask[]>([]);
  const [hires, setHires] = useState<HireRequest[]>([]);
  const [progress, setProgress] = useState<CourseProgress[]>([]);

  // Add seller modal state
  const [showAddSeller, setShowAddSeller] = useState(false);
  const [newSellerData, setNewSellerData] = useState({
    seller_name: '',
    business_name: '',
    district: '',
    village: '',
    product_type: '',
    phone: '',
  });

  const loadMemberData = async () => {
    const user = await getCurrentUser();
    if (!user || user.role !== 'member') {
      router.push('/auth/login');
      return;
    }

    let memberDetails = mockDb.getMemberByProfileId(user.id);
    if (!memberDetails) {
      // Auto-create a default starting profile instead of exiting early
      memberDetails = mockDb.registerMember({
        full_name: user.email.split('@')[0], // Use email prefix as temporary full name
        phone: '',
        whatsapp_number: '',
        district: 'Badulla', // Default starter district
        city_village: 'Ella', // Default starter village
        profile_image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
        bio: 'Digital Promoter and D-Force Member.',
        experience_level: 'starter',
        availability: 'available',
        service_price: 10000,
        career_interests: ['Freelancing'],
        languages: ['Sinhala', 'English'],
        portfolio_links: {},
        social_links: {}
      }, user.id);
    }

    setMember(memberDetails);
    
    // Fetch sellers
    const memberSellers = mockDb.getSellersByMember(memberDetails.id);
    setSellers(memberSellers);
    
    if (memberSellers.length > 0 && !selectedSeller) {
      setSelectedSeller(memberSellers[0]);
      setTasks(mockDb.getTasksBySeller(memberSellers[0].id));
    } else if (selectedSeller) {
      // Refresh selected seller's tasks
      setTasks(mockDb.getTasksBySeller(selectedSeller.id));
      // Refresh selected seller info
      const freshSeller = memberSellers.find(s => s.id === selectedSeller.id);
      if (freshSeller) setSelectedSeller(freshSeller);
    }

    // Fetch freelance hires
    setHires(mockDb.getHireRequestsByMember(memberDetails.id));

    // Fetch course progress
    setProgress(mockDb.getCourseProgress(memberDetails.id));
  };

  useEffect(() => {
    loadMemberData();
  }, []);

  const handleSelectSeller = (seller: Seller) => {
    setSelectedSeller(seller);
    setTasks(mockDb.getTasksBySeller(seller.id));
  };

  const handleUpdateTask = (taskId: string, currentStatus: SellerTask['status']) => {
    let nextStatus: SellerTask['status'] = 'pending';
    if (currentStatus === 'pending') nextStatus = 'in_progress';
    else if (currentStatus === 'in_progress') nextStatus = 'completed';
    else nextStatus = 'pending';

    mockDb.updateTaskStatus(taskId, nextStatus);
    loadMemberData(); // Reload to refresh points & status
  };

  const handleHireAction = (hireId: string, status: 'accepted' | 'rejected') => {
    mockDb.updateHireRequestStatus(hireId, status);
    loadMemberData(); // Reload data
  };

  const handleAddSellerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!member) return;

    mockDb.addSeller({
      ...newSellerData,
      whatsapp_number: newSellerData.phone,
    });

    setShowAddSeller(false);
    setNewSellerData({
      seller_name: '',
      business_name: '',
      district: member.district,
      village: '',
      product_type: '',
      phone: '',
    });
    
    // Reload sellers
    loadMemberData();
    alert('Merchant registration submitted! Pending admin approval.');
  };

  if (!member) {
    return (
      <div className="flex-1 flex items-center justify-center p-12">
        <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex-1 py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-10">
      {/* Welcome Bar / Gamified Ticker */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 p-6 rounded-3xl bg-zinc-50 dark:bg-zinc-900/30 border border-zinc-200 dark:border-zinc-800/80 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <img 
            src={member.profile_image} 
            alt={member.full_name} 
            className="w-16 h-16 rounded-full object-cover border-2 border-emerald-500"
          />
          <div>
            <h1 className="text-xl sm:text-2xl font-bold flex items-center gap-2">
              Ayubowan, {member.full_name.split(' ')[0]}!
              <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-mono">
                {member.badge_level}
              </span>
            </h1>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-rose-500" />
              {member.city_village}, {member.district} District
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-4 text-center md:text-left">
          <div className="px-4 py-2 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-2xl">
            <span className="text-[10px] font-extrabold text-zinc-400 uppercase tracking-widest block">Force Points</span>
            <span className="text-lg sm:text-xl font-black text-emerald-500">{member.total_points} XP</span>
          </div>
          <div className="px-4 py-2 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-2xl">
            <span className="text-[10px] font-extrabold text-zinc-400 uppercase tracking-widest block">Sellers Assisted</span>
            <span className="text-lg sm:text-xl font-black text-white dark:text-zinc-100">{member.sellers_supported}</span>
          </div>
          <div className="px-4 py-2 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-2xl">
            <span className="text-[10px] font-extrabold text-zinc-400 uppercase tracking-widest block">Courses Unlocked</span>
            <span className="text-lg sm:text-xl font-black text-emerald-400">{member.courses_completed} / 6</span>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column - Sellers & Registrations (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 shadow-xl flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-emerald-500" />
                Assigned Sellers
              </h2>
              <button
                onClick={() => {
                  setNewSellerData(prev => ({ ...prev, district: member.district }));
                  setShowAddSeller(true);
                }}
                className="p-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white transition-all cursor-pointer"
                title="Register a new seller"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {sellers.length === 0 ? (
              <div className="p-6 text-center border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl text-xs text-zinc-500 dark:text-zinc-400">
                No active merchants assigned yet. Click the + button or join your District Hub to coordinate matching!
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {sellers.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => handleSelectSeller(s)}
                    className={`w-full p-4 text-left rounded-2xl border transition-all cursor-pointer ${
                      selectedSeller?.id === s.id
                        ? 'bg-emerald-500/10 border-emerald-500 text-emerald-600 dark:text-emerald-400'
                        : 'bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                    }`}
                  >
                    <div className="font-bold text-sm truncate">{s.business_name}</div>
                    <div className="text-xs text-zinc-500 dark:text-zinc-400 truncate mt-0.5">{s.seller_name}</div>
                    <div className="text-[10px] text-zinc-400 dark:text-zinc-500 mt-2 flex items-center gap-1.5 capitalize">
                      <span className={`w-2 h-2 rounded-full ${s.status === 'active' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                      {s.status} Status • {s.product_type}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Center Column - Tasks Board for selected seller (8 cols) */}
        <div className="lg:col-span-8 space-y-8">
          
          {selectedSeller ? (
            <div className="p-6 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 shadow-xl flex flex-col gap-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-zinc-200 dark:border-zinc-900 pb-4 gap-4">
                <div>
                  <h2 className="text-xl font-extrabold">{selectedSeller.business_name}</h2>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                    Merchandizer: {selectedSeller.seller_name} | Location: {selectedSeller.village}, {selectedSeller.district}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <a 
                    href={`https://wa.me/${selectedSeller.whatsapp_number}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1.5 rounded-lg border border-emerald-500/30 text-emerald-500 hover:bg-emerald-500/10 text-xs font-semibold flex items-center gap-1 transition-all"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    WhatsApp
                  </a>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold flex items-center gap-2 text-zinc-600 dark:text-zinc-300">
                    <ListTodo className="w-4 h-4 text-emerald-500" />
                    Digital Blueprint Checklist
                  </h3>
                  <span className="text-[10px] font-mono text-zinc-400">
                    (Click tasks to cycle status: Pending &rarr; In Progress &rarr; Complete)
                  </span>
                </div>

                <div className="grid gap-3">
                  {tasks.map((t) => {
                    const statusColors = {
                      completed: 'border-emerald-500/30 bg-emerald-500/5 text-zinc-800 dark:text-zinc-200',
                      in_progress: 'border-amber-500/30 bg-amber-500/5 text-zinc-800 dark:text-zinc-200',
                      pending: 'border-zinc-200 dark:border-zinc-900 bg-zinc-50 dark:bg-zinc-900/50 text-zinc-500'
                    };
                    return (
                      <button
                        key={t.id}
                        onClick={() => handleUpdateTask(t.id, t.status)}
                        className={`w-full p-4 rounded-2xl border text-left flex items-start justify-between gap-4 transition-all hover:scale-[1.005] cursor-pointer ${statusColors[t.status]}`}
                      >
                        <div className="space-y-1">
                          <h4 className="font-bold text-sm capitalize flex items-center gap-2">
                            {t.status === 'completed' && <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />}
                            {t.status === 'in_progress' && <Clock className="w-4 h-4 text-amber-500 shrink-0" />}
                            {t.title}
                          </h4>
                          <p className="text-xs text-zinc-400 dark:text-zinc-500 leading-relaxed pr-6">
                            {t.description || 'Deliver digital items matching guidelines.'}
                          </p>
                        </div>
                        
                        <div className="shrink-0 pt-0.5">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded capitalize ${
                            t.status === 'completed' ? 'bg-emerald-500/10 text-emerald-500' :
                            t.status === 'in_progress' ? 'bg-amber-500/10 text-amber-500' :
                            'bg-zinc-200 dark:bg-zinc-800 text-zinc-400'
                          }`}>
                            {t.status.replace('_', ' ')}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-12 text-center rounded-3xl bg-zinc-50 dark:bg-zinc-900/10 border border-zinc-200 dark:border-zinc-900 text-zinc-500 dark:text-zinc-400">
              Select an assigned merchant on the left to manage digital tasks and earn points.
            </div>
          )}

          {/* Hires & Projects panel */}
          <div className="p-6 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 shadow-xl flex flex-col gap-6">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-emerald-500" />
              Freelance Brand Opportunities
            </h2>

            {hires.length === 0 ? (
              <p className="text-xs text-zinc-500 dark:text-zinc-400 p-4 bg-zinc-50 dark:bg-zinc-900/50 rounded-xl">
                No active job orders matching your profile yet. Build your portfolio and earn silver badges to get noticed by brands!
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {hires.map((h) => (
                  <div 
                    key={h.id}
                    className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-900 bg-zinc-50 dark:bg-zinc-900/50 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold text-zinc-400 truncate max-w-[120px]">{h.client_name}</span>
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded capitalize ${
                          h.status === 'accepted' ? 'bg-blue-500/10 text-blue-500' :
                          h.status === 'completed' ? 'bg-emerald-500/10 text-emerald-500' :
                          'bg-zinc-200 dark:bg-zinc-800 text-zinc-400'
                        }`}>
                          {h.status}
                        </span>
                      </div>
                      <h4 className="font-bold text-sm mt-1.5 truncate">{h.project_title}</h4>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-2 leading-relaxed">
                        {h.project_description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-zinc-200 dark:border-zinc-800 pt-3 text-xs">
                      <div>
                        <span className="text-[10px] text-zinc-400 block">Offer Budget</span>
                        <span className="font-bold text-emerald-500">LKR {h.budget.toLocaleString()}</span>
                      </div>
                      
                      {h.status === 'pending' && (
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => handleHireAction(h.id, 'rejected')}
                            className="px-2.5 py-1 text-[10px] font-bold rounded border border-red-500/20 text-red-500 hover:bg-red-500/5 transition-all cursor-pointer"
                          >
                            Decline
                          </button>
                          <button
                            onClick={() => handleHireAction(h.id, 'accepted')}
                            className="px-2.5 py-1 text-[10px] font-bold rounded bg-emerald-500 text-white hover:bg-emerald-600 transition-all cursor-pointer"
                          >
                            Accept
                          </button>
                        </div>
                      )}

                      {h.status === 'accepted' && (
                        <span className="text-[10px] font-semibold text-zinc-400 flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" /> Working
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Academy Learning Progress Widget */}
          <div className="p-6 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 shadow-xl flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-emerald-500" />
                Academy Progress
              </h2>
              <Link
                href="/academy"
                className="text-xs font-semibold text-emerald-500 hover:text-emerald-400 flex items-center gap-1"
              >
                Go to Classroom &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ACADEMY_COURSES.map((course) => {
                const progDetails = progress.find(p => p.course_id === course.id);
                const completedCount = progDetails?.completed_lessons.length || 0;
                const totalCount = course.lessons_count;
                const percentage = Math.round((completedCount / totalCount) * 100);

                return (
                  <div key={course.id} className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-900 bg-zinc-50 dark:bg-zinc-900/50">
                    <h4 className="font-bold text-sm truncate">{course.title}</h4>
                    <span className="text-[10px] text-zinc-400 block mt-0.5">{course.difficulty} • {course.points} XP Reward</span>
                    
                    {/* Progress bar */}
                    <div className="mt-4 space-y-1.5">
                      <div className="flex justify-between text-[10px] font-semibold">
                        <span className="text-zinc-500 dark:text-zinc-400">{completedCount}/{totalCount} Lessons Done</span>
                        <span className="text-emerald-500">{percentage}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-emerald-500 transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>

      {/* Register Seller Modal */}
      <AnimatePresence>
        {showAddSeller && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg p-6 sm:p-8 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 shadow-2xl relative"
            >
              <h3 className="text-xl font-bold mb-1">Digitize a Village Seller</h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-6">
                Register a new business from your village. Our admin will approve the listing so you can start managing digital setups.
              </p>

              <form onSubmit={handleAddSellerSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 uppercase mb-1">
                      Business/Shop Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={newSellerData.business_name}
                      onChange={(e) => setNewSellerData({ ...newSellerData, business_name: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-lg bg-zinc-50 dark:bg-zinc-900"
                      placeholder="e.g. Silva Clay House"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 uppercase mb-1">
                      Seller Owner Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={newSellerData.seller_name}
                      onChange={(e) => setNewSellerData({ ...newSellerData, seller_name: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-lg bg-zinc-50 dark:bg-zinc-900"
                      placeholder="e.g. W. Silva"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 uppercase mb-1">
                      Product Description *
                    </label>
                    <input
                      type="text"
                      required
                      value={newSellerData.product_type}
                      onChange={(e) => setNewSellerData({ ...newSellerData, product_type: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-lg bg-zinc-50 dark:bg-zinc-900"
                      placeholder="e.g. Handloom saris"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 uppercase mb-1">
                      Contact Mobile/WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={newSellerData.phone}
                      onChange={(e) => setNewSellerData({ ...newSellerData, phone: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-lg bg-zinc-50 dark:bg-zinc-900"
                      placeholder="e.g. +94 77 987 6543"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 uppercase mb-1">
                      District (Match yours)
                    </label>
                    <input
                      type="text"
                      disabled
                      value={newSellerData.district}
                      className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-lg bg-zinc-100 dark:bg-zinc-900/30 text-zinc-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 uppercase mb-1">
                      Village / Sub-city Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={newSellerData.village}
                      onChange={(e) => setNewSellerData({ ...newSellerData, village: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-lg bg-zinc-50 dark:bg-zinc-900"
                      placeholder="e.g. Ella Town"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-4 border-t border-zinc-200 dark:border-zinc-900 mt-4">
                  <button
                    type="button"
                    onClick={() => setShowAddSeller(false)}
                    className="px-4 py-2 rounded-lg text-xs font-semibold border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-500 text-white hover:bg-emerald-600 cursor-pointer"
                  >
                    Submit Request
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
