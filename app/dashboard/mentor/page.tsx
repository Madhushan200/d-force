'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getCurrentUser } from '../../../lib/auth';
import { mockDb } from '../../../lib/supabase';
import { Mentor, DForceMember } from '../../../lib/types';
import { 
  HeartHandshake, Star, MapPin, Check, X, 
  MessageSquare, User, ExternalLink, Calendar, MessageCircle,
  CheckCircle
} from 'lucide-react';

interface MentorshipRequest {
  id: string;
  member_id: string;
  mentor_id: string;
  message: string;
  status: 'pending' | 'accepted' | 'rejected';
  category: string;
  created_at: string;
}

export default function MentorDashboard() {
  const router = useRouter();
  const [mentor, setMentor] = useState<Mentor | null>(null);
  const [requests, setRequests] = useState<(MentorshipRequest & { member?: DForceMember })[]>([]);
  const [loading, setLoading] = useState(true);

  const loadMentorData = async () => {
    const user = await getCurrentUser();
    if (!user || user.role !== 'mentor') {
      router.push('/auth/login');
      return;
    }

    // Find mentor details by profile id
    let mentorDetails = mockDb.getMentors().find(m => m.profile_id === user.id);

    if (!mentorDetails) {
      // Auto-create a default starting mentor profile
      mentorDetails = mockDb.registerMentor({
        full_name: user.email.split('@')[0],
        profile_image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
        bio: 'D-FORCE expert mentor.',
        skills: ['Canva Design', 'Branding'],
        whatsapp_number: '',
        category: 'branding'
      }, user.id);
    }

    setMentor(mentorDetails);

    // Get requests
    const allRequests: MentorshipRequest[] = JSON.parse(
      localStorage.getItem('dforce_mentorship_requests') || '[]'
    );
    
    const mentorRequests = allRequests
      .filter(r => r.mentor_id === mentorDetails.id)
      .map(r => {
        const member = mockDb.getMembers().find(m => m.id === r.member_id);
        return { ...r, member };
      });

    setRequests(mentorRequests);
    setLoading(false);
  };

  useEffect(() => {
    loadMentorData();
  }, []);

  const handleStatusChange = (requestId: string, nextStatus: 'accepted' | 'rejected') => {
    const allRequests: MentorshipRequest[] = JSON.parse(
      localStorage.getItem('dforce_mentorship_requests') || '[]'
    );
    
    const idx = allRequests.findIndex(r => r.id === requestId);
    if (idx !== -1) {
      allRequests[idx].status = nextStatus;
      localStorage.setItem('dforce_mentorship_requests', JSON.stringify(allRequests));
      loadMentorData(); // Reload
      alert(`Mentorship session ${nextStatus}!`);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center p-12">
        <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!mentor) {
    return (
      <div className="flex-1 flex items-center justify-center p-12 text-center text-zinc-500">
        Mentor record not found. Please register or try logging in again.
      </div>
    );
  }

  const pendingCount = requests.filter(r => r.status === 'pending').length;
  const activeCount = requests.filter(r => r.status === 'accepted').length;

  return (
    <div className="flex-1 py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-10">
      
      {/* Profile Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 p-6 rounded-3xl bg-zinc-50 dark:bg-zinc-900/30 border border-zinc-200 dark:border-zinc-800/80 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <img 
            src={mentor.profile_image} 
            alt={mentor.full_name} 
            className="w-16 h-16 rounded-full object-cover border-2 border-purple-500"
          />
          <div>
            <h1 className="text-xl sm:text-2xl font-bold flex items-center gap-2">
              Welcome back, {mentor.full_name.split(' ')[0]}!
              <span className="text-xs px-2 py-0.5 rounded bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20 font-mono">
                {mentor.category}
              </span>
            </h1>
            <div className="flex items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400 mt-1">
              <span className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-amber-400 stroke-amber-400" />
                {mentor.rating} Rating
              </span>
              <span>•</span>
              <span>Expert Consultant</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 text-center md:text-left">
          <div className="px-5 py-2 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-2xl">
            <span className="text-[10px] font-extrabold text-zinc-400 uppercase tracking-widest block">Active Mentees</span>
            <span className="text-xl font-black text-purple-500">{activeCount} Students</span>
          </div>
          <div className="px-5 py-2 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-2xl">
            <span className="text-[10px] font-extrabold text-zinc-400 uppercase tracking-widest block">Pending Match</span>
            <span className="text-xl font-black text-amber-500">{pendingCount} Requests</span>
          </div>
        </div>
      </div>

      {/* Requests Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Pending Requests Column (7 cols) */}
        <div className="lg:col-span-8 p-6 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 shadow-xl flex flex-col gap-6">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <HeartHandshake className="w-5 h-5 text-purple-500" />
            Active Mentorship Inbound Requests
          </h2>

          {requests.length === 0 ? (
            <div className="p-8 text-center border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl text-zinc-500 text-xs">
              No matching mentorship requests received yet.
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {requests.map((req) => (
                <div 
                  key={req.id}
                  className={`p-5 rounded-2xl border ${
                    req.status === 'pending' 
                      ? 'border-amber-500/30 bg-amber-500/5' 
                      : 'border-zinc-200 dark:border-zinc-900 bg-zinc-50 dark:bg-zinc-900/50'
                  } space-y-4`}
                >
                  <div className="flex justify-between items-start gap-4">
                    {req.member ? (
                      <div className="flex items-center gap-3">
                        <img 
                          src={req.member.profile_image} 
                          alt={req.member.full_name} 
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div>
                          <h3 className="font-bold text-sm text-zinc-800 dark:text-zinc-200">{req.member.full_name}</h3>
                          <span className="text-[10px] text-zinc-400 capitalize block">
                            {req.member.district} District • {req.member.badge_level}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <span className="text-xs text-zinc-400">Anonymous Student</span>
                    )}

                    <div className="text-right">
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded uppercase ${
                        req.status === 'accepted' ? 'bg-purple-500/15 text-purple-600 dark:text-purple-400' :
                        req.status === 'rejected' ? 'bg-red-500/15 text-red-500' :
                        'bg-amber-500/15 text-amber-500'
                      }`}>
                        {req.status}
                      </span>
                      <span className="block text-[9px] text-zinc-400 mt-1 font-mono">
                        {new Date(req.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed bg-white dark:bg-zinc-950 p-3.5 rounded-xl border border-zinc-200/50 dark:border-zinc-900">
                    &ldquo;{req.message}&rdquo;
                  </p>

                  <div className="flex justify-between items-center border-t border-zinc-200 dark:border-zinc-800 pt-3">
                    <div className="flex items-center gap-2">
                      {req.member && (
                        <>
                          <Link 
                            href={`/member/${req.member.slug}`}
                            className="text-[10px] font-bold hover:text-purple-500 text-zinc-400 flex items-center gap-1 transition-all"
                            target="_blank"
                          >
                            <User className="w-3.5 h-3.5" /> Profile
                          </Link>
                          {req.status === 'accepted' && (
                            <a 
                              href={`https://wa.me/${req.member.whatsapp_number}`}
                              className="text-[10px] font-bold text-emerald-500 flex items-center gap-1 hover:text-emerald-400 transition-all"
                              target="_blank"
                              rel="noreferrer"
                            >
                              <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                            </a>
                          )}
                        </>
                      )}
                    </div>

                    {req.status === 'pending' && (
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleStatusChange(req.id, 'rejected')}
                          className="p-1 rounded-lg border border-red-500/30 text-red-500 hover:bg-red-500/10 cursor-pointer"
                          title="Decline"
                        >
                          <X className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleStatusChange(req.id, 'accepted')}
                          className="px-3 py-1 bg-purple-500 hover:bg-purple-600 text-white text-xs font-bold rounded-lg transition-all flex items-center gap-1 cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" />
                          Approve
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar Info (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 shadow-xl space-y-4">
            <h3 className="font-extrabold text-sm uppercase tracking-wider text-purple-400">Mentor Standards</h3>
            <p className="text-xs text-zinc-500 leading-relaxed">
              As a D-FORCE expert consultant, you are guiding Sri Lanka's youth in digital skills.
            </p>
            <ul className="text-xs space-y-2 text-zinc-600 dark:text-zinc-400">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>Perform weekly portfolio audits</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>Provide constructive design feedback</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>Share local marketing campaign templates</span>
              </li>
            </ul>
          </div>
        </div>

      </div>

    </div>
  );
}
