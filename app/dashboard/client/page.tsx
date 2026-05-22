'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getCurrentUser } from '../../../lib/auth';
import { mockDb } from '../../../lib/supabase';
import { HireRequest, DForceMember } from '../../../lib/types';
import { 
  Briefcase, CheckCircle2, Clock, ShieldCheck, 
  User, ExternalLink, Sparkles, Plus, AlertCircle 
} from 'lucide-react';

export default function ClientDashboard() {
  const router = useRouter();
  const [clientEmail, setClientEmail] = useState('');
  const [hires, setHires] = useState<(HireRequest & { member?: DForceMember })[]>([]);
  const [loading, setLoading] = useState(true);

  const loadClientData = async () => {
    const user = await getCurrentUser();
    if (!user || user.role !== 'client') {
      router.push('/auth/login');
      return;
    }

    setClientEmail(user.email);

    // Retrieve client hire requests
    const clientRequests = mockDb.getHireRequestsByClient(user.id);
    
    // Attach member details
    const hydratedHires = clientRequests.map(h => {
      const member = mockDb.getMembers().find(m => m.id === h.member_id);
      return { ...h, member };
    });

    setHires(hydratedHires);
    setLoading(false);
  };

  useEffect(() => {
    loadClientData();
  }, []);

  const handleCompleteProject = (hireId: string) => {
    mockDb.updateHireRequestStatus(hireId, 'completed');
    loadClientData(); // Refresh state
    alert('Project completed! The freelancer has been rewarded with 100 Force Points.');
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center p-12">
        <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const activeProjects = hires.filter(h => h.status === 'accepted');
  const completedProjects = hires.filter(h => h.status === 'completed');
  const pendingProjects = hires.filter(h => h.status === 'pending');

  return (
    <div className="flex-1 py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-10">
      
      {/* Welcome & Stats Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 p-6 rounded-3xl bg-zinc-50 dark:bg-zinc-900/30 border border-zinc-200 dark:border-zinc-800/80 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <div className="p-4 rounded-full bg-emerald-500/10 text-emerald-500">
            <Briefcase className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold flex items-center gap-2">
              Recruiter Console
              <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-mono font-bold">
                Client Access
              </span>
            </h1>
            <p className="text-xs text-zinc-500 mt-0.5">Logged in as {clientEmail}</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 text-center md:text-left">
          <div className="px-4 py-2 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-2xl">
            <span className="text-[10px] font-extrabold text-zinc-400 uppercase tracking-widest block">Active Hires</span>
            <span className="text-lg font-black text-emerald-500">{activeProjects.length}</span>
          </div>
          <div className="px-4 py-2 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-2xl">
            <span className="text-[10px] font-extrabold text-zinc-400 uppercase tracking-widest block">Completed</span>
            <span className="text-lg font-black text-white dark:text-zinc-100">{completedProjects.length}</span>
          </div>
          <div className="px-4 py-2 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-2xl">
            <span className="text-[10px] font-extrabold text-zinc-400 uppercase tracking-widest block">Pending Match</span>
            <span className="text-lg font-black text-amber-500">{pendingProjects.length}</span>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Active Projects Table (8 cols) */}
        <div className="lg:col-span-8 p-6 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 shadow-xl flex flex-col gap-6">
          <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-900 pb-4">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-500" />
              Contract Tracker
            </h2>
            <Link
              href="/hire"
              className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Recruit Talent
            </Link>
          </div>

          {hires.length === 0 ? (
            <div className="p-12 text-center border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl text-zinc-500 text-xs">
              No project contracts created yet. Go to <Link href="/hire" className="text-emerald-500 underline">Hire Talent</Link> to invite creators!
            </div>
          ) : (
            <div className="space-y-4">
              {hires.map((h) => (
                <div 
                  key={h.id}
                  className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-900 bg-zinc-50 dark:bg-zinc-900/50 space-y-4"
                >
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                    <div>
                      <span className="text-[10px] font-semibold text-emerald-500 uppercase tracking-wider block">
                        LKR {h.budget.toLocaleString()} • {h.status}
                      </span>
                      <h3 className="font-bold text-sm mt-1">{h.project_title}</h3>
                      <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                        {h.project_description}
                      </p>
                    </div>

                    <div className="shrink-0 flex items-center gap-3">
                      {h.status === 'accepted' && (
                        <button
                          onClick={() => handleCompleteProject(h.id)}
                          className="px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs transition-all flex items-center gap-1 cursor-pointer"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Mark Completed
                        </button>
                      )}
                      {h.status === 'completed' && (
                        <span className="text-xs text-zinc-400 font-semibold flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                          Finished
                        </span>
                      )}
                      {h.status === 'pending' && (
                        <span className="text-xs text-amber-500 font-semibold flex items-center gap-1.5">
                          <Clock className="w-4 h-4 text-amber-500" />
                          Awaiting Accept
                        </span>
                      )}
                    </div>
                  </div>

                  {h.member && (
                    <div className="border-t border-zinc-200 dark:border-zinc-800 pt-3 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <img 
                          src={h.member.profile_image} 
                          alt={h.member.full_name} 
                          className="w-6 h-6 rounded-full object-cover"
                        />
                        <span className="text-xs text-zinc-500 dark:text-zinc-400">
                          Hired Youth: <span className="font-semibold text-zinc-800 dark:text-zinc-200">{h.member.full_name}</span>
                        </span>
                      </div>
                      <Link 
                        href={`/member/${h.member.slug}`} 
                        className="text-[10px] text-zinc-400 hover:text-emerald-500 flex items-center gap-0.5 transition-all"
                        target="_blank"
                      >
                        Portfolio <ExternalLink className="w-3 h-3" />
                      </Link>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar Guidelines (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 shadow-xl space-y-4">
            <h3 className="font-extrabold text-sm uppercase tracking-wider text-emerald-400">Escrow & Verification</h3>
            <p className="text-xs text-zinc-500 leading-relaxed">
              D-FORCE verifies member skill levels. Your budget goes directly to supporting rural digitization hubs.
            </p>
            <div className="flex items-start gap-2 p-3 bg-zinc-50 dark:bg-zinc-900 rounded-xl text-[10px] text-zinc-500">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>Inviting freelancers will issue a match notification on the member's private taskboard instantly.</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
