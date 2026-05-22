'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { 
  MapPin, Users, ShoppingBag, Calendar, Award, 
  MessageSquare, ThumbsUp, Send, AlertCircle, PlusCircle 
} from 'lucide-react';
import { mockDb } from '../../../../lib/supabase';
import { getCurrentUser } from '../../../../lib/auth';
import { DForceMember, Seller, CommunityPost } from '../../../../lib/types';

export default function DistrictCommunity() {
  const params = useParams();
  const districtParam = typeof params.district === 'string' ? params.district : '';
  
  // Capitalize district name
  const districtName = districtParam.charAt(0).toUpperCase() + districtParam.slice(1);

  const [members, setMembers] = useState<DForceMember[]>([]);
  const [sellers, setSellers] = useState<Seller[]>([]);
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [newPostContent, setNewPostContent] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [newCommentContent, setNewCommentContent] = useState('');
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    // Load members
    const allMembers = mockDb.getMembers();
    const distMembers = allMembers.filter(
      (m) => m.district.toLowerCase() === districtParam.toLowerCase()
    );
    setMembers(distMembers.sort((a, b) => b.total_points - a.total_points));

    // Load sellers
    const allSellers = mockDb.getSellers();
    const distSellers = allSellers.filter(
      (s) => s.district.toLowerCase() === districtParam.toLowerCase()
    );
    setSellers(distSellers);

    // Load posts
    const distPosts = mockDb.getPosts(districtName);
    setPosts(distPosts);

    const checkAuth = async () => {
      const user = await getCurrentUser();
      if (user) setUserId(user.id);
    };
    checkAuth();
  }, [districtParam, districtName]);

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;

    mockDb.addPost(newPostContent, districtName);
    setNewPostContent('');
    
    // Refresh posts
    setPosts(mockDb.getPosts(districtName));
  };

  const handleLikePost = (postId: string) => {
    mockDb.likePost(postId);
    setPosts(mockDb.getPosts(districtName));
  };

  // Mock district events
  const events = [
    { title: 'District Creator Meetup', date: 'May 28, 2026', time: '3:00 PM', loc: 'Town Library Hub' },
    { title: 'Mobile Product Photography Workshop', date: 'June 04, 2026', time: '10:00 AM', loc: 'Village Community Hall' }
  ];

  return (
    <div className="flex-1 py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex flex-col gap-10">
      
      {/* Back button */}
      <Link href="/community" className="text-xs font-bold text-zinc-500 hover:text-emerald-500 uppercase tracking-widest flex items-center gap-1">
        ← Back to General Feed
      </Link>

      {/* District Header Banner */}
      <div className="glass-panel p-8 rounded-3xl bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-4 text-center md:text-left">
          <div className="text-4xl">📍</div>
          <div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-zinc-950 dark:text-white">
              {districtName} Hub
            </h1>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1">
              Localized agency coordination for {districtName} region.
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
          <div className="glass-panel p-4 rounded-xl text-center min-w-[120px]">
            <div className="text-xl font-bold text-emerald-500">{members.length}</div>
            <div className="text-[10px] uppercase font-bold text-zinc-400">Members</div>
          </div>
          <div className="glass-panel p-4 rounded-xl text-center min-w-[120px]">
            <div className="text-xl font-bold text-emerald-500">{sellers.length}</div>
            <div className="text-[10px] uppercase font-bold text-zinc-400">Sellers Supported</div>
          </div>
        </div>
      </div>

      {/* Main split */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left: District Leaderboard rankings */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          <div className="glass-panel p-6 rounded-2xl flex flex-col gap-4">
            <h2 className="font-bold text-zinc-950 dark:text-white uppercase tracking-wider text-xs border-b border-zinc-200/50 dark:border-zinc-900/50 pb-2 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-emerald-500" /> District Standings
            </h2>
            
            {members.length > 0 ? (
              <div className="flex flex-col gap-3">
                {members.slice(0, 5).map((mem, idx) => (
                  <div key={mem.id} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-bold text-zinc-400 w-4">{idx + 1}.</span>
                      <img src={mem.profile_image} alt="" className="w-6 h-6 rounded-full object-cover" />
                      <Link href={`/member/${mem.slug}`} className="font-semibold text-zinc-950 dark:text-white hover:underline truncate">
                        {mem.full_name.split(' ')[0]}
                      </Link>
                    </div>
                    <span className="font-bold text-emerald-500 font-mono">{mem.total_points}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-xs text-zinc-500">No members registered in this district yet.</div>
            )}
          </div>
        </div>

        {/* Middle: Posts composer and feed */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Post composer */}
          {userId ? (
            <form onSubmit={handleCreatePost} className="glass-panel p-6 rounded-2xl flex flex-col gap-3">
              <h2 className="font-bold text-xs text-zinc-900 dark:text-white uppercase tracking-wider">
                Post to {districtName} Hub
              </h2>
              <textarea
                rows={3}
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                placeholder={`Post localized support updates, regional photo shoots, or news in ${districtName}...`}
                required
                className="w-full p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-black/30 text-xs focus:outline-none focus:border-emerald-500"
              />
              <button
                type="submit"
                className="py-2 px-4 bg-emerald-500 hover:bg-emerald-600 text-white dark:text-black font-bold rounded-xl text-xs flex items-center justify-center gap-1 ml-auto cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" /> Share with Hub
              </button>
            </form>
          ) : (
            <div className="glass-panel p-4 rounded-xl flex items-center gap-2 text-xs text-zinc-500">
              <AlertCircle className="w-4 h-4 text-amber-500" />
              <span>Log in to post updates in this district hub.</span>
            </div>
          )}

          {/* District Feed List */}
          <div className="flex flex-col gap-6">
            {posts.length > 0 ? (
              posts.map((post) => (
                <div key={post.id} className="glass-panel p-5 rounded-2xl flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/10 flex items-center justify-center font-bold text-xs uppercase">
                      {post.author_name.slice(0, 2)}
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-zinc-950 dark:text-white flex items-center gap-1">
                        {post.author_name}
                      </h4>
                      <p className="text-[9px] text-zinc-400">
                        {new Date(post.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed font-sans mt-1">
                    {post.content}
                  </p>

                  <div className="border-t border-zinc-200/30 dark:border-zinc-900/30 pt-3 flex items-center gap-4 text-[11px] font-semibold text-zinc-500">
                    <button
                      onClick={() => handleLikePost(post.id)}
                      className={`flex items-center gap-1 hover:text-emerald-500 transition-colors cursor-pointer ${
                        post.has_liked ? 'text-emerald-500' : ''
                      }`}
                    >
                      <ThumbsUp className="w-3.5 h-3.5 fill-current" />
                      <span>{post.likes_count} Likes</span>
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="glass-panel p-8 rounded-2xl text-center text-xs text-zinc-500">
                No regional updates shared in {districtName} yet. Be the first to post!
              </div>
            )}
          </div>
        </div>

        {/* Right: Regional Event listings */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          <div className="glass-panel p-6 rounded-2xl flex flex-col gap-4">
            <h2 className="font-bold text-zinc-950 dark:text-white uppercase tracking-wider text-xs border-b border-zinc-200/50 dark:border-zinc-900/50 pb-2 flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-emerald-500" /> Hub Events
            </h2>
            <div className="flex flex-col gap-3">
              {events.map((ev, idx) => (
                <div key={idx} className="flex flex-col gap-1 p-3 rounded-xl bg-zinc-100/50 dark:bg-zinc-900/50 text-[10px] text-zinc-500 dark:text-zinc-400">
                  <strong className="text-zinc-900 dark:text-white text-xs">{ev.title}</strong>
                  <span className="mt-1 block">📅 {ev.date} at {ev.time}</span>
                  <span className="block">📍 {ev.loc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
