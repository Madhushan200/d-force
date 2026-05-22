'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { mockDb } from '../../../lib/supabase';
import { getCurrentUser } from '../../../lib/auth';
import { DForceMember, Seller } from '../../../lib/types';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid 
} from 'recharts';
import { 
  Users, ShoppingBag, Award, BarChart3, Shield, UserCheck, 
  MapPin, CheckCircle, Clock, Check, ArrowRight 
} from 'lucide-react';

export default function AdminDashboard() {
  const router = useRouter();
  const [members, setMembers] = useState<DForceMember[]>([]);
  const [sellers, setSellers] = useState<Seller[]>([]);
  const [districtStats, setDistrictStats] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Assignment states
  const [selectedMemberForSeller, setSelectedMemberForSeller] = useState<Record<string, string>>({});

  const loadAdminData = async () => {
    const user = await getCurrentUser();
    if (!user || user.role !== 'admin') {
      router.push('/auth/login');
      return;
    }

    const allMembers = mockDb.getMembers();
    const allSellers = mockDb.getSellers();
    const stats = mockDb.getDistrictStats();

    setMembers(allMembers);
    setSellers(allSellers);
    setDistrictStats(stats);
    setLoading(false);
  };

  useEffect(() => {
    loadAdminData();
  }, []);

  const handleMatch = (sellerId: string) => {
    const memberId = selectedMemberForSeller[sellerId];
    if (!memberId) {
      alert('Please select a member to assign!');
      return;
    }

    mockDb.approveSeller(sellerId, memberId);
    
    // Clear selected matching mapping
    setSelectedMemberForSeller(prev => {
      const copy = { ...prev };
      delete copy[sellerId];
      return copy;
    });

    // Reload data
    loadAdminData();
    alert('Merchant matched successfully! Standard digital checklist generated.');
  };

  const getDistrictMembers = (district: string) => {
    return members.filter(m => m.district.toLowerCase() === district.toLowerCase());
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center p-12">
        <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Calculate high level stats
  const totalMembersCount = members.length;
  const activeSellers = sellers.filter(s => s.status === 'active');
  const pendingSellers = sellers.filter(s => s.status === 'pending');
  const totalPoints = members.reduce((sum, m) => sum + m.total_points, 0);

  return (
    <div className="flex-1 py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-10">
      
      {/* Page Header */}
      <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold flex items-center gap-2">
            <Shield className="w-8 h-8 text-emerald-500" />
            Operations Command Center
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            Supervise regional coordinators, dispatch seller digital requests, and monitor district leaderboards.
          </p>
        </div>
      </div>

      {/* Global Counters Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold text-zinc-400 uppercase tracking-widest block">Total Youth Active</span>
            <Users className="w-5 h-5 text-emerald-500" />
          </div>
          <span className="text-3xl font-black block mt-4">{totalMembersCount}</span>
          <span className="text-[10px] text-zinc-500 mt-1 block">Registered Creators</span>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold text-zinc-400 uppercase tracking-widest block">Sellers Digitized</span>
            <ShoppingBag className="w-5 h-5 text-emerald-500" />
          </div>
          <span className="text-3xl font-black block mt-4">{activeSellers.length}</span>
          <span className="text-[10px] text-emerald-500 font-medium mt-1 block">{pendingSellers.length} pending assignments</span>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold text-zinc-400 uppercase tracking-widest block">Total Points Generated</span>
            <Award className="w-5 h-5 text-emerald-500" />
          </div>
          <span className="text-3xl font-black block mt-4">{totalPoints.toLocaleString()} XP</span>
          <span className="text-[10px] text-zinc-500 mt-1 block">Rewarded for digitizing</span>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold text-zinc-400 uppercase tracking-widest block">Core Districts</span>
            <MapPin className="w-5 h-5 text-emerald-500" />
          </div>
          <span className="text-3xl font-black block mt-4">8/25</span>
          <span className="text-[10px] text-zinc-500 mt-1 block">Focus Hubs deployed</span>
        </div>
      </div>

      {/* Analytics & Actions Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Chart View (7 cols) */}
        <div className="lg:col-span-7 p-6 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 shadow-xl flex flex-col gap-6">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-emerald-500" />
            District Leaderboard Analytics
          </h2>

          <div className="w-full h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={districtStats}
                margin={{ top: 20, right: 10, left: -20, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#27272a" opacity={0.1} />
                <XAxis dataKey="district" stroke="#71717a" fontSize={11} tickLine={false} />
                <YAxis stroke="#71717a" fontSize={11} tickLine={false} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#09090b', 
                    borderColor: '#27272a',
                    borderRadius: '12px'
                  }}
                  itemStyle={{ color: '#00ff66' }}
                />
                <Bar dataKey="members_count" name="Youth Members" fill="#00ff66" radius={[4, 4, 0, 0]} maxBarSize={30} />
                <Bar dataKey="sellers_supported" name="Sellers Supported" fill="#0ea5e9" radius={[4, 4, 0, 0]} maxBarSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Seller Assignments Panel (5 cols) */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 shadow-xl flex flex-col gap-6">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-emerald-500" />
            Seller Match Dispatch
          </h2>

          {pendingSellers.length === 0 ? (
            <div className="p-8 text-center border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl text-zinc-500 text-xs">
              No pending sellers awaiting match. All registered merchants are successfully paired!
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {pendingSellers.map((seller) => {
                const availableDistrictMembers = getDistrictMembers(seller.district);
                return (
                  <div 
                    key={seller.id}
                    className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-900 bg-zinc-50 dark:bg-zinc-900/50 space-y-4"
                  >
                    <div>
                      <div className="flex items-center justify-between text-[10px] font-mono">
                        <span className="text-zinc-500 dark:text-zinc-400 block">{seller.product_type}</span>
                        <span className="text-rose-500 flex items-center gap-0.5">
                          <MapPin className="w-3 h-3" /> {seller.district}
                        </span>
                      </div>
                      <h3 className="font-bold text-sm mt-1">{seller.business_name}</h3>
                      <p className="text-xs text-zinc-400 mt-0.5">Owner: {seller.seller_name} ({seller.village})</p>
                    </div>

                    <div className="space-y-2 border-t border-zinc-200 dark:border-zinc-800 pt-3">
                      <label className="block text-[10px] font-extrabold text-zinc-400 uppercase tracking-wider">
                        Select Member ({availableDistrictMembers.length} available)
                      </label>
                      <div className="flex gap-2">
                        <select
                          value={selectedMemberForSeller[seller.id] || ''}
                          onChange={(e) => setSelectedMemberForSeller({
                            ...selectedMemberForSeller,
                            [seller.id]: e.target.value
                          })}
                          className="flex-1 px-3 py-1.5 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950 text-xs text-zinc-800 dark:text-zinc-200 focus:outline-none"
                        >
                          <option value="">Assign To...</option>
                          {availableDistrictMembers.map(m => (
                            <option key={m.id} value={m.id}>
                              {m.full_name} ({m.badge_level})
                            </option>
                          ))}
                        </select>
                        <button
                          onClick={() => handleMatch(seller.id)}
                          className="p-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white transition-all cursor-pointer"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Active Match Directory */}
      <div className="p-6 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 shadow-xl flex flex-col gap-6">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-emerald-500" />
          Active District Deployments
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-400 uppercase font-mono tracking-wider">
                <th className="py-3 px-4">Business</th>
                <th className="py-3 px-4">Product Category</th>
                <th className="py-3 px-4">District</th>
                <th className="py-3 px-4">Village</th>
                <th className="py-3 px-4">Assigned Member</th>
                <th className="py-3 px-4">Match Status</th>
              </tr>
            </thead>
            <tbody>
              {activeSellers.map((s) => {
                const assignedMember = members.find(m => m.id === s.assigned_member_id);
                return (
                  <tr key={s.id} className="border-b border-zinc-100 dark:border-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-900/50">
                    <td className="py-3 px-4 font-bold text-zinc-800 dark:text-zinc-200">
                      {s.business_name}
                      <span className="block text-[10px] font-normal text-zinc-400 mt-0.5">{s.seller_name}</span>
                    </td>
                    <td className="py-3 px-4 capitalize">{s.product_type}</td>
                    <td className="py-3 px-4">{s.district}</td>
                    <td className="py-3 px-4 text-zinc-500">{s.village}</td>
                    <td className="py-3 px-4">
                      {assignedMember ? (
                        <div className="flex items-center gap-2">
                          <img 
                            src={assignedMember.profile_image} 
                            alt={assignedMember.full_name} 
                            className="w-5 h-5 rounded-full object-cover"
                          />
                          <span>{assignedMember.full_name}</span>
                        </div>
                      ) : (
                        <span className="text-zinc-400">Unassigned</span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500 font-bold uppercase tracking-wider text-[9px] border border-emerald-500/20">
                        {s.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
