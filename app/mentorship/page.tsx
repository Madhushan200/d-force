'use client';

import React, { useEffect, useState } from 'react';
import { HeartHandshake, Star, MapPin, Search, CheckCircle, MessageSquare, AlertCircle } from 'lucide-react';
import { mockDb } from '../../lib/supabase';
import { getCurrentUser } from '../../lib/auth';
import { Mentor } from '../../lib/types';

export default function Mentorship() {
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [filteredMentors, setFilteredMentors] = useState<Mentor[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null);
  const [message, setMessage] = useState('');
  const [booked, setBooked] = useState(false);
  const [memberId, setMemberId] = useState<string | null>(null);

  useEffect(() => {
    const list = mockDb.getMentors();
    setMentors(list);
    setFilteredMentors(list);

    const checkUser = async () => {
      const user = await getCurrentUser();
      if (user && user.role === 'member') {
        const member = mockDb.getMemberByProfileId(user.id);
        if (member) setMemberId(member.id);
      }
    };
    checkUser();
  }, []);

  useEffect(() => {
    let result = mentors;

    if (searchTerm.trim() !== '') {
      const q = searchTerm.toLowerCase();
      result = result.filter(
        (m) =>
          m.full_name.toLowerCase().includes(q) ||
          m.bio.toLowerCase().includes(q)
      );
    }

    if (selectedCategory !== '') {
      result = result.filter((m) => m.category === selectedCategory);
    }

    setFilteredMentors(result);
  }, [searchTerm, selectedCategory, mentors]);

  const handleSendRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMentor || !memberId || !message.trim()) return;

    // Simulate sending mentorship request
    const mockRequest = {
      id: `req-${Math.floor(Math.random() * 1000)}`,
      member_id: memberId,
      mentor_id: selectedMentor.id,
      message,
      status: 'pending' as const,
      category: selectedCategory || 'general coaching',
      created_at: new Date().toISOString()
    };
    
    // Save to request log mock
    const savedRequests = JSON.parse(localStorage.getItem('dforce_mentorship_requests') || '[]');
    savedRequests.push(mockRequest);
    localStorage.setItem('dforce_mentorship_requests', JSON.stringify(savedRequests));

    setBooked(true);
    setTimeout(() => {
      setBooked(false);
      setSelectedMentor(null);
      setMessage('');
    }, 2500);
  };

  const categories = [
    { value: 'digital marketing', label: 'Digital Marketing' },
    { value: 'branding', label: 'Branding & Design' },
    { value: 'content creation', label: 'Content Creation' },
    { value: 'freelancing', label: 'Freelancing' },
    { value: 'entrepreneurship', label: 'Entrepreneurship' },
    { value: 'AI tools', label: 'AI Business Tools' }
  ];

  return (
    <div className="flex-1 py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex flex-col gap-10">
      
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-white">
          D-Force Mentorship Desk
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Request private sessions and portfolio audits from experienced industry consultants.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-panel p-6 rounded-2xl flex flex-col lg:flex-row gap-4 items-stretch lg:items-center">
        <div className="flex-1 relative">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search mentors by name, background details..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-black/30 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
          />
        </div>

        <div className="w-full lg:w-64">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-black/30 text-sm focus:outline-none focus:border-emerald-500 transition-colors text-zinc-700 dark:text-zinc-300"
          >
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Mentors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {filteredMentors.map((mentor) => (
          <div 
            key={mentor.id} 
            className="glass-panel rounded-2xl overflow-hidden hover:border-zinc-300 dark:hover:border-zinc-800 transition-all flex flex-col justify-between h-full"
          >
            <div className="p-6 flex items-start gap-4 border-b border-zinc-200/50 dark:border-zinc-900/50">
              <img 
                src={mentor.profile_image || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80'}
                alt={mentor.full_name}
                className="w-14 h-14 rounded-full object-cover border border-purple-500/20"
              />
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-zinc-950 dark:text-white truncate">
                  {mentor.full_name}
                </h3>
                <span className="inline-block mt-1.5 px-2 py-0.5 rounded bg-purple-500/10 text-purple-600 dark:text-purple-400 text-[10px] font-bold uppercase tracking-wider">
                  {mentor.category}
                </span>
                <div className="flex items-center gap-1 mt-1 text-xs text-zinc-500">
                  <Star className="w-3.5 h-3.5 fill-amber-400 stroke-amber-400" />
                  <span>{mentor.rating} Rating</span>
                </div>
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3">
                <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed line-clamp-4">
                  {mentor.bio}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {mentor.skills.map((s) => (
                    <span key={s} className="px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400 text-[10px] font-semibold">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {memberId ? (
                <button
                  onClick={() => setSelectedMentor(mentor)}
                  className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white dark:text-black font-bold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <HeartHandshake className="w-4 h-4" /> Request Mentorship
                </button>
              ) : (
                <div className="flex items-center gap-1.5 p-2 bg-zinc-100 dark:bg-zinc-900 rounded-xl text-[10px] text-zinc-500">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>Log in as Member to request session.</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Booking Modal */}
      {selectedMentor && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel p-6 sm:p-8 rounded-3xl max-w-md w-full flex flex-col gap-6 shadow-2xl">
            
            {booked ? (
              <div className="text-center flex flex-col items-center gap-4 py-8">
                <CheckCircle className="w-12 h-12 text-emerald-500 animate-bounce" />
                <h3 className="text-xl font-bold text-zinc-950 dark:text-white">Request Submitted!</h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  Your mentorship request has been sent to <strong>{selectedMentor.full_name}</strong>. They will contact you over WhatsApp or post a session invite on your dashboard soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSendRequest} className="flex flex-col gap-5">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
                      Request Mentorship Session
                    </h3>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Coaching category: {selectedMentor.category}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedMentor(null)}
                    className="text-zinc-400 hover:text-zinc-500 text-sm font-bold"
                  >
                    ✕
                  </button>
                </div>

                <div className="flex items-center gap-3 p-3 bg-zinc-100 dark:bg-zinc-900 rounded-2xl">
                  <img src={selectedMentor.profile_image} alt="" className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <p className="text-xs font-bold text-zinc-800 dark:text-zinc-200">{selectedMentor.full_name}</p>
                    <p className="text-[10px] text-zinc-400">Expert Mentor</p>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                    What project or skills do you need help with?
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="E.g. I am supporting a pottery seller in Kandy. I need help designing their WhatsApp Business Catalog and planning their Facebook launch post."
                    required
                    className="w-full p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-black/30 text-xs focus:outline-none focus:border-emerald-500 transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white dark:text-black font-bold rounded-xl text-xs flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-4 h-4" /> Send Session Request
                </button>
              </form>
            )}

          </div>
        </div>
      )}
    </div>
  );
}
