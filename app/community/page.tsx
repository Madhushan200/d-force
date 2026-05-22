'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { 
  MessageSquare, ThumbsUp, MapPin, Send, AlertCircle, 
  Sparkles, Award, Megaphone, PlusCircle, CheckCircle2 
} from 'lucide-react';
import { mockDb } from '../../lib/supabase';
import { getCurrentUser } from '../../lib/auth';
import { CORE_DISTRICTS } from '../../lib/constants';
import { CommunityPost, CommunityComment } from '../../lib/types';

export default function Community() {
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [activePostIdForComments, setActivePostIdForComments] = useState<string | null>(null);
  const [comments, setComments] = useState<CommunityComment[]>([]);
  const [newPostContent, setNewPostContent] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [newCommentContent, setNewCommentContent] = useState('');
  const [userId, setUserId] = useState<string | null>(null);
  const [userRole, setUserRole] = useState<string | null>(null);

  useEffect(() => {
    // Check if user logged in
    const checkAuth = async () => {
      const user = await getCurrentUser();
      if (user) {
        setUserId(user.id);
        setUserRole(user.role);
      }
    };
    checkAuth();
    loadFeed();
  }, []);

  const loadFeed = () => {
    setPosts(mockDb.getPosts());
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;

    mockDb.addPost(newPostContent, selectedDistrict || undefined);
    setNewPostContent('');
    setSelectedDistrict('');
    loadFeed();
  };

  const handleLikePost = (postId: string) => {
    mockDb.likePost(postId);
    loadFeed();
  };

  const handleOpenComments = (postId: string) => {
    setActivePostIdForComments(postId);
    setComments(mockDb.getCommentsByPost(postId));
  };

  const handleCreateComment = (e: React.FormEvent, postId: string) => {
    e.preventDefault();
    if (!newCommentContent.trim()) return;

    mockDb.addComment(postId, newCommentContent);
    setNewCommentContent('');
    setComments(mockDb.getCommentsByPost(postId));
    loadFeed();
  };

  const challenges = [
    { title: 'Badulla Spices Setup', desc: 'Help 3 spice merchants setup WhatsApp business catalog. +100 Points.', end: 'Friday' },
    { title: 'Kandy Clay Logo Challenge', desc: 'Design a local brand logo for Bandara Clay Pottery. +50 Points.', end: 'Sunday' }
  ];

  return (
    <div className="flex-1 py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-4 gap-8">
      
      {/* Left panel: District links */}
      <div className="lg:col-span-1 flex flex-col gap-6">
        <div className="glass-panel p-6 rounded-2xl flex flex-col gap-4">
          <h2 className="font-bold text-zinc-950 dark:text-white uppercase tracking-wider text-xs border-b border-zinc-200/50 dark:border-zinc-900/50 pb-2 flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-emerald-500" /> District Hubs
          </h2>
          <div className="flex flex-col gap-1">
            {CORE_DISTRICTS.map((dist) => (
              <Link
                key={dist}
                href={`/community/district/${dist.toLowerCase()}`}
                className="px-3 py-2 rounded-xl text-xs font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors"
              >
                {dist} District Community
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Middle panel: Feed */}
      <div className="lg:col-span-2 flex flex-col gap-8">
        {/* Composer */}
        {userId ? (
          <form onSubmit={handleCreatePost} className="glass-panel p-6 rounded-2xl flex flex-col gap-4">
            <h2 className="font-bold text-sm text-zinc-950 dark:text-white">Share a movement update</h2>
            <textarea
              rows={3}
              value={newPostContent}
              onChange={(e) => setNewPostContent(e.target.value)}
              placeholder="What digital support did you work on today? Share a catalog launch, photography tips, or updates..."
              required
              className="w-full p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-black/30 text-xs focus:outline-none focus:border-emerald-500 transition-colors"
            />
            
            <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3">
              <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                className="px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-black/30 text-xs focus:outline-none focus:border-emerald-500 transition-colors text-zinc-700 dark:text-zinc-300"
              >
                <option value="">No District Tag</option>
                {CORE_DISTRICTS.map((d) => (
                  <option key={d} value={d}>
                    Tag {d}
                  </option>
                ))}
              </select>
              
              <button
                type="submit"
                className="py-2.5 px-6 bg-emerald-500 hover:bg-emerald-600 text-white dark:text-black font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" /> Post Update
              </button>
            </div>
          </form>
        ) : (
          <div className="glass-panel p-5 rounded-2xl flex items-center gap-2.5 text-xs text-zinc-500">
            <AlertCircle className="w-4 h-4 text-amber-500" />
            <span>Please <Link href="/auth/login" className="underline font-bold text-emerald-500">Log In</Link> to post updates or write comments in the feed.</span>
          </div>
        )}

        {/* Post Feed List */}
        <div className="flex flex-col gap-6">
          {posts.map((post) => (
            <div key={post.id} className="glass-panel p-6 rounded-3xl flex flex-col gap-4">
              
              {/* Post Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/10 flex items-center justify-center font-bold text-sm uppercase">
                    {post.author_name.slice(0, 2)}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-zinc-950 dark:text-white flex items-center gap-1">
                      {post.author_name}
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-900 text-zinc-500 capitalize">
                        {post.author_role}
                      </span>
                    </h3>
                    <p className="text-[10px] text-zinc-400">
                      {new Date(post.created_at).toLocaleDateString()} at {new Date(post.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>

                {post.district && (
                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500 text-[10px] font-bold">
                    📍 {post.district}
                  </span>
                )}
              </div>

              {/* Content */}
              <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed font-sans">
                {post.content}
              </p>

              {/* Footer actions */}
              <div className="border-t border-zinc-200/30 dark:border-zinc-900/30 pt-4 flex items-center gap-4 text-xs font-semibold text-zinc-500">
                <button
                  onClick={() => handleLikePost(post.id)}
                  className={`flex items-center gap-1 hover:text-emerald-500 transition-colors cursor-pointer ${
                    post.has_liked ? 'text-emerald-500' : ''
                  }`}
                >
                  <ThumbsUp className="w-4 h-4 fill-current" />
                  <span>{post.likes_count} Likes</span>
                </button>

                <button
                  onClick={() => handleOpenComments(post.id)}
                  className="flex items-center gap-1 hover:text-emerald-500 transition-colors cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{post.comments_count} Comments</span>
                </button>
              </div>

              {/* Comments drawer / list in card */}
              {activePostIdForComments === post.id && (
                <div className="border-t border-zinc-200/30 dark:border-zinc-900/30 pt-4 mt-2 flex flex-col gap-4">
                  {/* Comments list */}
                  <div className="flex flex-col gap-3 max-h-48 overflow-y-auto pr-1">
                    {comments.map((comm) => (
                      <div key={comm.id} className="p-3 rounded-xl bg-zinc-100/50 dark:bg-[#07060f]/60 text-xs">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-bold text-zinc-950 dark:text-white">
                            {comm.author_name}
                          </span>
                          <span className="text-[9px] text-zinc-400">
                            {new Date(comm.created_at).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">{comm.content}</p>
                      </div>
                    ))}
                  </div>

                  {/* Comment composer */}
                  {userId && (
                    <form 
                      onSubmit={(e) => handleCreateComment(e, post.id)} 
                      className="flex gap-2"
                    >
                      <input
                        type="text"
                        placeholder="Write a comment..."
                        value={newCommentContent}
                        onChange={(e) => setNewCommentContent(e.target.value)}
                        required
                        className="flex-1 px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-black/30 text-xs focus:outline-none focus:border-emerald-500"
                      />
                      <button
                        type="submit"
                        className="p-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white dark:text-black cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </form>
                  )}
                </div>
              )}

            </div>
          ))}
        </div>
      </div>

      {/* Right panel: Challenges and Announcements */}
      <div className="lg:col-span-1 flex flex-col gap-6">
        {/* Challenges card */}
        <div className="glass-panel p-6 rounded-2xl flex flex-col gap-4">
          <h2 className="font-bold text-zinc-950 dark:text-white uppercase tracking-wider text-xs border-b border-zinc-200/50 dark:border-zinc-900/50 pb-2 flex items-center gap-1.5">
            <Award className="w-4 h-4 text-emerald-500" /> Active Challenges
          </h2>
          <div className="flex flex-col gap-4">
            {challenges.map((c, idx) => (
              <div key={idx} className="flex flex-col gap-1 p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
                <span className="font-bold text-xs text-zinc-950 dark:text-white flex justify-between">
                  <span>{c.title}</span>
                  <span className="text-[9px] text-emerald-500">🏆</span>
                </span>
                <p className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                  {c.desc}
                </p>
                <span className="text-[9px] text-zinc-400 mt-1 block">Ends: {c.end}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Announcements card */}
        <div className="glass-panel p-6 rounded-2xl flex flex-col gap-4">
          <h2 className="font-bold text-zinc-950 dark:text-white uppercase tracking-wider text-xs border-b border-zinc-200/50 dark:border-zinc-900/50 pb-2 flex items-center gap-1.5">
            <Megaphone className="w-4 h-4 text-emerald-500" /> Announcements
          </h2>
          <div className="flex flex-col gap-3 text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
            <div className="flex flex-col gap-0.5">
              <strong className="text-zinc-800 dark:text-zinc-200">National Leaderboard Reset</strong>
              <p>Top 3 members of the month of May will receive direct freelance client referrals from Colombo Tech Labs. Keep supporting sellers!</p>
            </div>
            <hr className="border-zinc-200/50 dark:border-zinc-900/50" />
            <div className="flex flex-col gap-0.5">
              <strong className="text-zinc-800 dark:text-zinc-200">New Canva Course Released</strong>
              <p>Sanduni Silva released Canva Academy Module 4 on designing product showcases for boutique weavers. Unlock it today.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
