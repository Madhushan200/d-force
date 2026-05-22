'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Briefcase, Send, CheckCircle, MapPin, AlertCircle, ShieldAlert } from 'lucide-react';
import { mockDb } from '../../lib/supabase';
import { getCurrentUser } from '../../lib/auth';
import { DForceMember } from '../../lib/types';
import { formatLKR } from '../../lib/utils';

function HireContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const targetMemberId = searchParams.get('member') || '';

  const [members, setMembers] = useState<DForceMember[]>([]);
  const [selectedMemberId, setSelectedMemberId] = useState('');
  const [clientName, setClientName] = useState('');
  const [projectTitle, setProjectTitle] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const [budget, setBudget] = useState(25000);
  const [loading, setLoading] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [clientId, setClientId] = useState<string | null>(null);

  useEffect(() => {
    // Check if client logged in
    const checkAuth = async () => {
      const user = await getCurrentUser();
      if (user && user.role === 'client') {
        setClientId(user.id);
        
        // Look up client company name
        const client = mockDb.getSellers(); // Mock client profile check
        setClientName(user.email.split('@')[0].toUpperCase() + ' Inc.');
      }
    };
    checkAuth();

    const list = mockDb.getMembers();
    setMembers(list);

    if (targetMemberId) {
      setSelectedMemberId(targetMemberId);
    } else if (list.length > 0) {
      setSelectedMemberId(list[0].id);
    }
    setLoading(false);
  }, [targetMemberId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMemberId || !projectTitle.trim() || !projectDescription.trim()) return;

    // Send hire request
    mockDb.sendHireRequest({
      client_id: clientId || 'mock-client-id',
      client_name: clientName || 'External Business Client',
      member_id: selectedMemberId,
      project_title: projectTitle,
      project_description: projectDescription,
      budget: budget
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setProjectTitle('');
      setProjectDescription('');
      router.push('/members');
    }, 3000);
  };

  const selectedMember = members.find((m) => m.id === selectedMemberId);

  if (loading) {
    return (
      <div className="flex-grow flex items-center justify-center p-12 text-zinc-500">
        Loading form...
      </div>
    );
  }

  return (
    <div className="flex-1 py-12 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto w-full flex flex-col gap-10">
      {/* Title */}
      <div className="text-center flex flex-col gap-2">
        <h1 className="text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-white flex items-center justify-center gap-2">
          <Briefcase className="w-8 h-8 text-emerald-500" />
          Hire D-Force Talent
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Commission trained digital creators for customized branding, social ads, and content shoots.
        </p>
      </div>

      {submitted ? (
        <div className="glass-panel p-8 rounded-3xl text-center flex flex-col items-center gap-4 shadow-xl border border-emerald-500/20 py-12">
          <CheckCircle className="w-16 h-16 text-emerald-500 animate-bounce" />
          <h2 className="text-2xl font-extrabold text-zinc-950 dark:text-white">Hire Request Sent!</h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-md leading-relaxed">
            Your proposal has been forwarded to <strong>{selectedMember?.full_name}</strong>. They will review the budget and description, and respond to your offer on the platform.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="glass-panel p-6 sm:p-8 rounded-3xl flex flex-col gap-6 shadow-xl">
          
          {/* Client Authentication warning */}
          {!clientId && (
            <div className="flex items-center gap-2.5 p-3.5 bg-amber-500/5 border border-amber-500/15 rounded-xl text-amber-600 dark:text-amber-500 text-xs">
              <ShieldAlert className="w-4 h-4 flex-shrink-0" />
              <span>You are proposing as an unregistered client. We recommend <Link href="/auth/register?role=client" className="underline font-bold text-emerald-500">Registering as Client</Link> to monitor project contract delivery.</span>
            </div>
          )}

          {/* Member selector */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wide">
              Select D-Force Creator
            </label>
            <select
              value={selectedMemberId}
              onChange={(e) => setSelectedMemberId(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-black/30 text-sm focus:outline-none focus:border-emerald-500 text-zinc-700 dark:text-zinc-300"
            >
              {members.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.full_name} ({m.district} • {m.badge_level})
                </option>
              ))}
            </select>
          </div>

          {/* Member Card preview */}
          {selectedMember && (
            <div className="flex items-center gap-4 p-4 bg-zinc-50/50 dark:bg-[#07060f]/60 rounded-2xl border border-zinc-200/50 dark:border-zinc-900/50">
              <img src={selectedMember.profile_image} alt="" className="w-12 h-12 rounded-full object-cover" />
              <div>
                <p className="text-xs font-bold text-zinc-800 dark:text-zinc-200">{selectedMember.full_name}</p>
                <p className="text-[10px] text-zinc-500 flex items-center gap-0.5">
                  <MapPin className="w-3.5 h-3.5 text-zinc-400" /> {selectedMember.city_village}, {selectedMember.district}
                </p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Client name */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wide">
                Your Company / Contact Name
              </label>
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="E.g. Ceylon Artisans"
                required
                className="w-full px-3 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-black/30 text-sm focus:outline-none focus:border-emerald-500"
              />
            </div>

            {/* Project title */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wide">
                Project Title
              </label>
              <input
                type="text"
                value={projectTitle}
                onChange={(e) => setProjectTitle(e.target.value)}
                placeholder="E.g. Brand design and product shoots"
                required
                className="w-full px-3 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-black/30 text-sm focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Description */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wide">
              Project Description & Requirements
            </label>
            <textarea
              rows={4}
              value={projectDescription}
              onChange={(e) => setProjectDescription(e.target.value)}
              placeholder="Provide a breakdown of what needs to be created. E.g., Design 1 logo, photograph 5 spices packages, and create 3 Instagram reels."
              required
              className="w-full p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-black/30 text-xs focus:outline-none focus:border-emerald-500"
            />
          </div>

          {/* Budget */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wide">
              <span>Project Budget (LKR)</span>
              <span className="text-emerald-500 font-mono">{formatLKR(budget)}</span>
            </div>
            <input
              type="range"
              min={5000}
              max={150000}
              step={5000}
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="w-full accent-emerald-500 bg-zinc-200 dark:bg-zinc-800 h-2 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-zinc-400 font-semibold mt-1">
              <span>5,000 LKR</span>
              <span>150,000 LKR</span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white dark:text-black font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-md shadow-emerald-500/15"
          >
            <Send className="w-4 h-4" /> Send Project Proposal
          </button>
        </form>
      )}
    </div>
  );
}

export default function Hire() {
  return (
    <Suspense fallback={<div className="flex-1 flex items-center justify-center p-12 text-zinc-500">Loading hire form...</div>}>
      <HireContent />
    </Suspense>
  );
}
