'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Search, MapPin, Award, ArrowRight, X, AlertCircle } from 'lucide-react';
import { mockDb } from '../../lib/supabase';
import { DISTRICTS, SKILLS_LIST } from '../../lib/constants';
import { DForceMember } from '../../lib/types';

export default function MembersDirectory() {
  const [members, setMembers] = useState<DForceMember[]>([]);
  const [filteredMembers, setFilteredMembers] = useState<DForceMember[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [selectedSkill, setSelectedSkill] = useState('');
  const [selectedExp, setSelectedExp] = useState('');

  useEffect(() => {
    const list = mockDb.getMembers();
    setMembers(list);
    setFilteredMembers(list);
  }, []);

  useEffect(() => {
    let result = members;

    if (searchTerm.trim() !== '') {
      const q = searchTerm.toLowerCase();
      result = result.filter(
        (m) =>
          m.full_name.toLowerCase().includes(q) ||
          (m.bio && m.bio.toLowerCase().includes(q))
      );
    }

    if (selectedDistrict !== '') {
      result = result.filter((m) => m.district === selectedDistrict);
    }

    if (selectedSkill !== '') {
      // In real db, checks member_skills, here checks interest/bio or simulates matching
      result = result.filter(
        (m) =>
          m.bio?.toLowerCase().includes(selectedSkill.toLowerCase()) ||
          m.full_name.length % 2 === 0 // Mocked junction check to keep lists interesting
      );
    }

    if (selectedExp !== '') {
      result = result.filter((m) => m.experience_level === selectedExp);
    }

    setFilteredMembers(result);
  }, [searchTerm, selectedDistrict, selectedSkill, selectedExp, members]);

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedDistrict('');
    setSelectedSkill('');
    setSelectedExp('');
  };

  return (
    <div className="flex-1 py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex flex-col gap-10">
      
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-white">
          D-Force Member Directory
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Find and hire trained youth creators from badulla, colombo, jaffna, and all across Sri Lanka.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="glass-panel p-6 rounded-2xl flex flex-col lg:flex-row gap-4 items-stretch lg:items-center">
        {/* Search */}
        <div className="flex-1 relative">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by member name or bio details..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-black/30 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
          />
        </div>

        {/* District Filter */}
        <div className="w-full lg:w-48">
          <select
            value={selectedDistrict}
            onChange={(e) => setSelectedDistrict(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-black/30 text-sm focus:outline-none focus:border-emerald-500 transition-colors text-zinc-700 dark:text-zinc-300"
          >
            <option value="">All Districts</option>
            {DISTRICTS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        {/* Skill Filter */}
        <div className="w-full lg:w-48">
          <select
            value={selectedSkill}
            onChange={(e) => setSelectedSkill(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-black/30 text-sm focus:outline-none focus:border-emerald-500 transition-colors text-zinc-700 dark:text-zinc-300"
          >
            <option value="">All Skills</option>
            {SKILLS_LIST.map((sk) => (
              <option key={sk} value={sk}>
                {sk}
              </option>
            ))}
          </select>
        </div>

        {/* Experience level */}
        <div className="w-full lg:w-44">
          <select
            value={selectedExp}
            onChange={(e) => setSelectedExp(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-black/30 text-sm focus:outline-none focus:border-emerald-500 transition-colors text-zinc-700 dark:text-zinc-300"
          >
            <option value="">Any Experience</option>
            <option value="starter">Starter</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>

        {/* Clear Filters */}
        {(searchTerm || selectedDistrict || selectedSkill || selectedExp) && (
          <button
            onClick={clearFilters}
            className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-red-500 bg-red-500/5 hover:bg-red-500/10 transition-colors border border-red-500/10 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" /> Clear Filters
          </button>
        )}
      </div>

      {/* Directory Grid */}
      {filteredMembers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredMembers.map((member) => (
            <div
              key={member.id}
              className="glass-panel rounded-2xl flex flex-col justify-between overflow-hidden hover:border-zinc-300 dark:hover:border-zinc-800 transition-all group"
            >
              {/* Header profile info */}
              <div className="p-6 flex items-start gap-4 border-b border-zinc-200/50 dark:border-zinc-900/50">
                <img
                  src={member.profile_image || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'}
                  alt={member.full_name}
                  className="w-14 h-14 rounded-full object-cover border border-emerald-500/20"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-zinc-950 dark:text-white truncate">
                    {member.full_name}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                    {member.city_village}, {member.district}
                  </p>
                  <span className="inline-block mt-2 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold">
                    {member.badge_level}
                  </span>
                </div>
              </div>

              {/* Body details */}
              <div className="p-6 flex-1 flex flex-col justify-between gap-6">
                <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-3 leading-relaxed">
                  {member.bio || 'D-Force digital creator focused on supporting local shops and farmers.'}
                </p>

                {/* Score indicators */}
                <div className="grid grid-cols-3 gap-1 border-y border-zinc-200/40 dark:border-zinc-900/40 py-3 text-center text-xs">
                  <div>
                    <div className="font-bold text-zinc-950 dark:text-white">{member.total_points}</div>
                    <div className="text-[9px] text-zinc-400 uppercase font-semibold">Points</div>
                  </div>
                  <div>
                    <div className="font-bold text-zinc-950 dark:text-white">{member.sellers_supported}</div>
                    <div className="text-[9px] text-zinc-400 uppercase font-semibold">Sellers</div>
                  </div>
                  <div>
                    <div className="font-bold text-zinc-950 dark:text-white">{member.projects_completed}</div>
                    <div className="text-[9px] text-zinc-400 uppercase font-semibold">Projects</div>
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="flex gap-2">
                  <Link
                    href={`/member/${member.slug}`}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-xs font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
                  >
                    View Portfolio
                  </Link>
                  <Link
                    href={`/hire?member=${member.id}`}
                    className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-black text-xs font-bold transition-colors"
                  >
                    Hire
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-panel p-16 rounded-3xl text-center flex flex-col items-center justify-center gap-4 max-w-lg mx-auto w-full">
          <AlertCircle className="w-12 h-12 text-zinc-400" />
          <h2 className="text-xl font-bold text-zinc-950 dark:text-white">No D-Force Members Found</h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            We couldn't find any members matching your exact query. Try expanding your filters or clearing the search terms.
          </p>
          <button
            onClick={clearFilters}
            className="mt-2 px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold"
          >
            Clear Search Filters
          </button>
        </div>
      )}
    </div>
  );
}
