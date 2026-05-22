'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Award, MapPin, Star, Trophy, Users, ShoppingBag } from 'lucide-react';
import { mockDb } from '../../lib/supabase';
import { DForceMember } from '../../lib/types';

export default function Leaderboard() {
  const [members, setMembers] = useState<DForceMember[]>([]);

  useEffect(() => {
    // Fetch members sorted by points
    const allMembers = mockDb.getMembers();
    setMembers(allMembers.sort((a, b) => b.total_points - a.total_points));
  }, []);

  const topThree = members.slice(0, 3);
  const theRest = members.slice(3);

  // Podium rendering helper
  const podiumStyles = [
    { rank: 2, badge: '🥈', scale: 'h-64 mt-10 order-1 border-blue-500/20 shadow-blue-500/5' }, // Rank 2 (left)
    { rank: 1, badge: '🥇', scale: 'h-72 order-2 border-emerald-500/30 shadow-emerald-500/10' }, // Rank 1 (center)
    { rank: 3, badge: '🥉', scale: 'h-56 mt-16 order-3 border-amber-500/20 shadow-amber-500/5' }  // Rank 3 (right)
  ];

  return (
    <div className="flex-1 py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full flex flex-col gap-12">
      
      {/* Title */}
      <div className="text-center flex flex-col gap-3">
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-950 dark:text-white flex items-center justify-center gap-2">
          <Trophy className="w-8 h-8 text-emerald-500 dark:text-emerald-400" />
          National Leaderboard
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-xl mx-auto">
          Sri Lankan youth competing to digitally empower rural businesses. points are awarded for courses completed and sellers supported.
        </p>
      </div>

      {/* Podium Top 3 */}
      {topThree.length >= 3 && (
        <div className="flex flex-col sm:flex-row items-end justify-center gap-4 mt-8">
          {podiumStyles.map((style) => {
            const m = topThree[style.rank - 1];
            if (!m) return null;
            return (
              <div 
                key={m.id} 
                className={`w-full sm:w-64 glass-panel p-6 rounded-3xl flex flex-col items-center justify-between text-center border relative shadow-xl ${style.scale}`}
              >
                {/* Crown/Trophy Rank Icon */}
                <div className="text-3xl absolute -top-5 bg-white dark:bg-black p-1 rounded-full border border-zinc-200 dark:border-zinc-800">
                  {style.badge}
                </div>

                <div className="flex flex-col items-center gap-3 mt-2">
                  <img 
                    src={m.profile_image} 
                    alt={m.full_name} 
                    className="w-16 h-16 rounded-full object-cover border-2 border-emerald-500/20"
                  />
                  <div>
                    <h3 className="font-bold text-sm text-zinc-950 dark:text-white truncate max-w-[150px]">
                      {m.full_name}
                    </h3>
                    <p className="text-[10px] text-zinc-400 flex items-center gap-0.5 justify-center mt-0.5">
                      <MapPin className="w-3 h-3" /> {m.district}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-center gap-1.5 mt-4 w-full">
                  <span className="text-2xl font-extrabold text-emerald-500 font-mono">
                    {m.total_points}
                  </span>
                  <span className="text-[9px] uppercase font-bold text-zinc-400 tracking-wider">
                    Total Points
                  </span>
                  <Link
                    href={`/member/${m.slug}`}
                    className="mt-3 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 hover:underline uppercase tracking-widest flex items-center gap-0.5"
                  >
                    Portfolio profile →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Standings List */}
      <div className="glass-panel rounded-3xl overflow-hidden shadow-lg border border-zinc-200/50 dark:border-zinc-900/50 flex flex-col divide-y divide-zinc-200/50 dark:divide-zinc-900/50">
        <div className="px-6 py-4 bg-zinc-50/50 dark:bg-black/35 text-[10px] font-extrabold uppercase text-zinc-400 tracking-widest flex justify-between">
          <span>Standings Rank & Creator</span>
          <span>Score Metrics</span>
        </div>

        {theRest.map((m, idx) => (
          <div key={m.id} className="px-6 py-4 flex items-center justify-between hover:bg-zinc-50/10 dark:hover:bg-zinc-950/10 transition-colors">
            <div className="flex items-center gap-4 min-w-0">
              <span className="font-bold text-zinc-400 w-6 text-center">
                #{idx + 4}
              </span>
              <img 
                src={m.profile_image} 
                alt="" 
                className="w-9 h-9 rounded-full object-cover border border-emerald-500/10"
              />
              <div className="min-w-0">
                <Link href={`/member/${m.slug}`} className="font-bold text-sm text-zinc-950 dark:text-white hover:underline truncate">
                  {m.full_name}
                </Link>
                <p className="text-[10px] text-zinc-400 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3.5 h-3.5" /> {m.district} • {m.badge_level}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-6 text-right">
              <div className="hidden sm:block">
                <div className="font-bold text-xs text-zinc-800 dark:text-zinc-200 flex items-center gap-1 justify-end">
                  <ShoppingBag className="w-3.5 h-3.5 text-zinc-400" />
                  {m.sellers_supported}
                </div>
                <div className="text-[8px] uppercase font-bold text-zinc-400">Sellers</div>
              </div>

              <div>
                <div className="font-extrabold text-sm text-emerald-500 font-mono">
                  {m.total_points}
                </div>
                <div className="text-[8px] uppercase font-bold text-zinc-400">Points</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
