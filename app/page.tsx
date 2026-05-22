'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { 
  ArrowRight, BookOpen, Users, Award, Briefcase, 
  MapPin, Star, Sparkles, TrendingUp, HeartHandshake, 
  ShoppingBag, ShieldCheck, CheckCircle2, MessageSquare, 
  Camera, Laptop, Image as ImageIcon, Send, User
} from 'lucide-react';
import { mockDb } from '../lib/supabase';
import { ACADEMY_COURSES, CORE_DISTRICTS } from '../lib/constants';
import { DForceMember } from '../lib/types';

export default function Home() {
  const [members, setMembers] = useState<DForceMember[]>([]);
  const [districtStats, setDistrictStats] = useState<any[]>([]);

  useEffect(() => {
    // Fetch mock data
    setMembers(mockDb.getMembers().slice(0, 3));
    setDistrictStats(mockDb.getDistrictStats());
  }, []);

  const stats = [
    { value: '450+', label: 'Youth Members', icon: Users },
    { value: '180+', label: 'Rural Sellers Supported', icon: ShoppingBag },
    { value: '25', label: 'Districts Reached', icon: MapPin },
    { value: '9+', label: 'Skills Courses', icon: BookOpen },
    { value: '380+', label: 'Projects Completed', icon: ShieldCheck },
  ];

  const problems = [
    {
      title: 'Digital Divide in Villages',
      desc: 'Rural micro-sellers have high-quality traditional products but do not know how to set up Facebook pages, WhatsApp catalogs, or online payments.',
      icon: '🚫'
    },
    {
      title: 'Limited Market Reach',
      desc: 'Local artisans and farmers are forced to sell to middlemen at extremely low rates because they cannot reach customers in Colombo or abroad.',
      icon: '📉'
    },
    {
      title: 'Youth Unemployment',
      desc: 'Talented school leavers and university students in districts lack modern career paths and remote freelancing options.',
      icon: '💼'
    },
    {
      title: 'Skills Not Reaching Rural Areas',
      desc: 'Practical digital tools like Canva, AI content builders, and Meta advertising courses are mostly concentrated in urban centers.',
      icon: '📡'
    }
  ];

  const solutions = [
    {
      title: 'Youth Join the Force',
      desc: 'Passionate youth sign up as D-Force members and represent their home villages and districts.',
      icon: Users
    },
    {
      title: 'Learn Digital Skills',
      desc: 'Members undergo gamified training on Canva, photography, WhatsApp business, copywriting, and AI.',
      icon: BookOpen
    },
    {
      title: 'Mentors Guide Them',
      desc: 'Experienced industry experts mentor youth through interactive sessions and portfolio reviews.',
      icon: HeartHandshake
    },
    {
      title: 'Support Rural Sellers',
      desc: 'Members register local sellers, shoot products, design logos, and launch online catalogs.',
      icon: ShoppingBag
    },
    {
      title: 'Products Go Online',
      desc: 'Traditional Sri Lankan goods are advertised and sold online, increasing the sellers\' profits by up to 200%.',
      icon: Sparkles
    },
    {
      title: 'Communities Grow Digitally',
      desc: 'District-level youth groups compete in leaderboards, build professional portfolios, and get hired by corporate clients.',
      icon: TrendingUp
    }
  ];

  const steps = [
    { num: '01', title: 'Join D-Force', desc: 'Register as a member and represent your district.' },
    { num: '02', title: 'Learn Modern Skills', desc: 'Take free academy courses and pass quizzes to earn points.' },
    { num: '03', title: 'Join District Hubs', desc: 'Connect with local members, attend events, and share posts.' },
    { num: '04', title: 'Support Rural Sellers', desc: 'Get assigned to micro-businesses and build their digital assets.' },
    { num: '05', title: 'Build Your Portfolio', desc: 'Showcase completed work to potential national and global clients.' },
    { num: '06', title: 'Earn & Grow', desc: 'Earn project fees from clients and commissions from sellers.' }
  ];

  const features = [
    { title: 'Skills Academy', desc: 'Learn design, marketing, copywriting, photography, and freelancing.', href: '/academy', icon: BookOpen },
    { title: 'Expert Mentorship', desc: 'Get direct advice and project support from top industry professionals.', href: '/mentorship', icon: HeartHandshake },
    { title: 'District Communities', desc: 'Coordinate regional meetups, events, and support seller campaigns.', href: '/community', icon: Users },
    { title: 'SEO Member Profiles', desc: 'Custom public portfolios that rank on Google and attract recruiters.', href: '/members', icon: User },
    { title: 'National Leaderboards', desc: 'Gamified ranking based on courses passed and sellers supported.', href: '/leaderboard', icon: Award },
    { title: 'Rural Seller System', desc: 'Work tracking dashboard to register and support traditional creators.', href: '/dashboard/member/tasks', icon: ShoppingBag },
    { title: 'Talent Hiring Desk', desc: 'Local and international clients can search and hire youth directly.', href: '/hire', icon: Briefcase },
    { title: 'Success Showcases', desc: 'Before/after records documenting Sri Lankan products going online.', href: '/success-stories', icon: Sparkles }
  ];

  const ruralTypes = [
    { title: 'Handmade Crafts', tag: 'Dumbara Mats & Clay Pottery', image: 'https://images.unsplash.com/photo-1595181710385-2382b6b5533c?auto=format&fit=crop&w=400&q=80' },
    { title: 'Spices & Plantations', tag: 'Cinnamon & Organic Tea', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=400&q=80' },
    { title: 'Home Businesses', tag: 'Traditional Foods & Pickles', image: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=400&q=80' },
    { title: 'Organic Farmers', tag: 'Kithul Treacle & Wild Honey', image: 'https://images.unsplash.com/photo-1589927986089-35812388d1f4?auto=format&fit=crop&w=400&q=80' },
    { title: 'Village Creators', tag: 'Handloom Sarees & Batik', image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=400&q=80' }
  ];

  const successStories = [
    {
      business: 'Bandara Clay Pottery',
      member: 'Dilini Perera',
      district: 'Kandy',
      before: 'Selling pots on roadside; earning 12,000 LKR/month.',
      after: 'Launched Facebook Shop & WhatsApp Catalog. Now shipping islandwide; earning 85,000 LKR/month.',
      quote: 'D-Force members designed our brand and set up our digital shop. Today, we receive orders from Colombo daily!',
      image: 'https://images.unsplash.com/photo-1565192647048-f997ded87958?auto=format&fit=crop&w=400&q=80'
    },
    {
      business: 'Ella Green Organic Spices',
      member: 'Kasun Alwis',
      district: 'Badulla',
      before: 'Selling spices to local brokers for low margins.',
      after: 'Aesthetic product photography & Google Map pin. Tourists now walk directly into the boutique.',
      quote: 'We now showcase our clean spices on Instagram. Tourists visiting Ella find us on Google Maps easily.',
      image: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=400&q=80'
    }
  ];

  return (
    <div className="flex flex-col w-full relative grid-bg">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden py-20 lg:py-32 flex flex-col items-center justify-center text-center px-4 sm:px-6">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/5 via-transparent to-transparent pointer-events-none" />
        
        {/* Glow Element */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-72 h-72 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider animate-pulse">
            <Sparkles className="w-4 h-4" />
            Digitally Building Sri Lanka
          </div>
          
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-zinc-950 dark:text-white leading-[1.1] max-w-3xl">
            Digitally Building Sri Lanka Through <span className="bg-gradient-to-r from-emerald-500 via-green-400 to-teal-400 bg-clip-text text-transparent text-glow-neon">Youth Power</span>
          </h1>
          
          <p className="max-w-2xl text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
            D-Force trains and connects Sri Lankan youth to support rural businesses, promote local products, build digital skills, and create real income opportunities.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 w-full sm:w-auto">
            <Link
              href="/join"
              className="flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-black font-bold px-8 shadow-lg shadow-emerald-500/20 transition-all group"
            >
              Join D-Force
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/hire"
              className="flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-black/30 backdrop-blur-sm text-zinc-800 dark:text-white font-semibold px-8 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all"
            >
              Hire D-Force Talent
            </Link>
            <Link
              href="/community"
              className="flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-xl text-zinc-600 dark:text-zinc-400 font-semibold px-4 hover:text-black dark:hover:text-white transition-all text-sm"
            >
              Explore Community
            </Link>
          </div>
        </div>
      </section>

      {/* 2. MISSION HIGHLIGHT */}
      <section className="py-12 border-y border-zinc-200/50 dark:border-zinc-900/50 bg-white/40 dark:bg-black/20 backdrop-blur-sm px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-lg sm:text-2xl font-semibold italic text-zinc-800 dark:text-zinc-200">
            “Our mission is to bring rural products, creators, and businesses into the digital economy.”
          </p>
        </div>
      </section>

      {/* 3. PROBLEM SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
            The Digital Challenge in Sri Lanka
          </h2>
          <p className="mt-4 text-zinc-500 dark:text-zinc-400">
            Traditional business models are locked out of the modern economy, while talented rural youth face limited job opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((prob, idx) => (
            <div 
              key={idx}
              className="glass-panel p-6 rounded-2xl flex flex-col gap-4 hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="text-4xl p-2 rounded-xl bg-red-500/5 dark:bg-red-500/10 border border-red-500/10 w-fit">
                {prob.icon}
              </div>
              <h3 className="text-lg font-bold text-zinc-950 dark:text-white group-hover:text-red-500 transition-colors">
                {prob.title}
              </h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                {prob.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. SOLUTION SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full relative">
        <div className="absolute top-1/2 right-10 w-64 h-64 bg-emerald-500/5 rounded-full blur-[80px] pointer-events-none" />
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
            The D-Force Solution
          </h2>
          <p className="mt-4 text-zinc-500 dark:text-zinc-400">
            A collaborative system where youth digital skills are directly channeled to uplift rural micro-merchants.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {solutions.map((sol, idx) => {
            const Icon = sol.icon;
            return (
              <div 
                key={idx}
                className="glass-panel p-6 rounded-2xl flex gap-4 hover:border-emerald-500/30 transition-all group"
              >
                <div className="flex-shrink-0 p-3 rounded-xl bg-emerald-500/10 dark:bg-emerald-500/10 text-emerald-500 dark:text-emerald-400 h-fit border border-emerald-500/20">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-bold text-zinc-950 dark:text-white group-hover:text-emerald-500 transition-colors">
                    {sol.title}
                  </h3>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    {sol.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. HOW IT WORKS */}
      <section className="py-20 bg-zinc-50/50 dark:bg-black/30 backdrop-blur-sm border-y border-zinc-200/40 dark:border-zinc-900/40 w-full px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
              Member Roadmap: How It Works
            </h2>
            <p className="mt-4 text-zinc-500 dark:text-zinc-400">
              The complete gamified pathway from onboarding to career acceleration.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps.map((step, idx) => (
              <div 
                key={idx} 
                className="relative glass-panel p-6 rounded-2xl flex flex-col gap-3 group hover:border-emerald-500/30 transition-all"
              >
                <div className="text-4xl font-extrabold font-mono text-emerald-500/20 dark:text-emerald-500/10 group-hover:text-emerald-500/40 transition-colors">
                  {step.num}
                </div>
                <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
                  {step.title}
                </h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. IMPACT STATS */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto glass-panel p-8 rounded-3xl glow-primary">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-center">
            {stats.map((st, idx) => {
              const Icon = st.icon;
              return (
                <div key={idx} className="flex flex-col gap-2 items-center">
                  <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="text-3xl sm:text-4xl font-extrabold text-zinc-950 dark:text-white tracking-tight">
                    {st.value}
                  </div>
                  <div className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-medium">
                    {st.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. FEATURE CARDS */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
            Explore the Platform Features
          </h2>
          <p className="mt-4 text-zinc-500 dark:text-zinc-400">
            A cohesive environment designed for training, localized hubs, freelance gigs, and project portfolios.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <Link 
                key={idx}
                href={feat.href}
                className="glass-panel p-6 rounded-2xl flex flex-col justify-between hover:border-emerald-500/30 group hover:-translate-y-0.5 transition-all"
              >
                <div className="flex flex-col gap-4">
                  <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-500 dark:text-emerald-400 w-fit border border-emerald-500/10">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-zinc-950 dark:text-white group-hover:text-emerald-500 transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
                <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400 mt-4 group-hover:underline uppercase tracking-wider">
                  Open Feature <ArrowRight className="w-3 h-3" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 8. FEATURED MEMBERS */}
      <section className="py-20 bg-zinc-50/50 dark:bg-black/20 w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
                Featured D-Force Members
              </h2>
              <p className="mt-2 text-zinc-500 dark:text-zinc-400">
                Top performing youth creators driving regional digital transformation.
              </p>
            </div>
            <Link 
              href="/members"
              className="inline-flex items-center gap-1 text-sm font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              View Member Directory <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {members.map((member) => (
              <div 
                key={member.id} 
                className="glass-panel rounded-2xl overflow-hidden hover:border-zinc-300 dark:hover:border-zinc-800 transition-all flex flex-col h-full"
              >
                {/* Header Profile Info */}
                <div className="p-6 flex items-start gap-4 border-b border-zinc-200/50 dark:border-zinc-900/50">
                  <img 
                    src={member.profile_image || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'}
                    alt={member.full_name}
                    className="w-14 h-14 rounded-full object-cover border border-emerald-500/20"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-bold text-zinc-950 dark:text-white truncate">
                        {member.full_name}
                      </h3>
                      <span className="text-xs">🛡️</span>
                    </div>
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
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-3 leading-relaxed">
                    {member.bio}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {['Canva Design', 'WhatsApp Business', 'Social Ads'].map((sk) => (
                      <span key={sk} className="px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 text-xs">
                        {sk}
                      </span>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-2 border-t border-zinc-200/40 dark:border-zinc-900/40 pt-4 text-center">
                    <div>
                      <div className="text-lg font-bold text-zinc-950 dark:text-white">{member.total_points}</div>
                      <div className="text-[10px] text-zinc-400 uppercase font-semibold">Points</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-zinc-950 dark:text-white">{member.sellers_supported}</div>
                      <div className="text-[10px] text-zinc-400 uppercase font-semibold">Sellers</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-zinc-950 dark:text-white">{member.projects_completed}</div>
                      <div className="text-[10px] text-zinc-400 uppercase font-semibold">Projects</div>
                    </div>
                  </div>
                  
                  <Link
                    href={`/member/${member.slug}`}
                    className="flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
                  >
                    View Portfolio Profile
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. DISTRICT COMMUNITIES */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
            District Hubs
          </h2>
          <p className="mt-4 text-zinc-500 dark:text-zinc-400">
            D-Force youth organize district communities to execute campaigns and compete for monthly rankings.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {districtStats.map((dist, idx) => (
            <Link
              key={idx}
              href={`/community/district/${dist.district.toLowerCase()}`}
              className="glass-panel p-5 rounded-2xl hover:border-emerald-500/20 group transition-all"
            >
              <div className="flex justify-between items-start">
                <span className="font-extrabold text-lg text-zinc-900 dark:text-white group-hover:text-emerald-500 transition-colors">
                  {dist.district}
                </span>
                <span className="text-xs px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-500 font-bold">
                  #{idx + 1}
                </span>
              </div>
              <div className="mt-4 flex flex-col gap-1 text-xs text-zinc-500 dark:text-zinc-400">
                <span className="flex justify-between">
                  <span>Youth:</span>
                  <strong className="text-zinc-800 dark:text-zinc-200">{dist.members_count}</strong>
                </span>
                <span className="flex justify-between">
                  <span>Sellers:</span>
                  <strong className="text-zinc-800 dark:text-zinc-200">{dist.sellers_supported}</strong>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 10. RURAL TRANSFORMATION */}
      <section className="py-20 bg-zinc-50/50 dark:bg-black/30 border-y border-zinc-200/50 dark:border-zinc-900/50 w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
              Who We Support
            </h2>
            <p className="mt-4 text-zinc-500 dark:text-zinc-400">
              D-Force targets traditional micro-businesses across five primary regional segments.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {ruralTypes.map((type, idx) => (
              <div 
                key={idx}
                className="glass-panel rounded-2xl overflow-hidden group hover:border-emerald-500/20 transition-all flex flex-col"
              >
                <div className="h-32 relative overflow-hidden">
                  <img 
                    src={type.image} 
                    alt={type.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <h3 className="font-bold text-sm text-zinc-950 dark:text-white">
                    {type.title}
                  </h3>
                  <p className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-1 uppercase font-semibold tracking-wider">
                    {type.tag}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. TRAINING PREVIEW */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
              Academy Curriculum Preview
            </h2>
            <p className="mt-2 text-zinc-500 dark:text-zinc-400">
              Practical modules tailored to local digital support and freelance success.
            </p>
          </div>
          <Link 
            href="/academy"
            className="inline-flex items-center gap-1 text-sm font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            Open D-Force Academy <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ACADEMY_COURSES.slice(0, 3).map((course) => (
            <div 
              key={course.id}
              className="glass-panel rounded-2xl overflow-hidden hover:border-zinc-300 dark:hover:border-zinc-800 transition-all flex flex-col"
            >
              <div className="h-44 w-full relative">
                <img 
                  src={course.image_url} 
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-black/70 backdrop-blur-md text-[10px] text-emerald-400 font-bold uppercase border border-emerald-500/25">
                  {course.difficulty}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <h3 className="font-bold text-lg text-zinc-950 dark:text-white">
                    {course.title}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2">
                    {course.description}
                  </p>
                </div>
                <div className="flex items-center justify-between text-xs text-zinc-400 border-t border-zinc-200/50 dark:border-zinc-900/50 pt-4">
                  <span>Duration: {course.duration}</span>
                  <span className="text-emerald-500 font-semibold">+{course.points} Points</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 12. LEADERBOARD PREVIEW */}
      <section className="py-20 bg-zinc-50/50 dark:bg-black/20 w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
              National Leaderboard Leader
            </h2>
            <p className="mt-2 text-zinc-500 dark:text-zinc-400">
              Ranks are updated instantly based on community and support tasks.
            </p>
          </div>

          <div className="glass-panel rounded-3xl overflow-hidden flex flex-col divide-y divide-zinc-200/50 dark:divide-zinc-900/50 shadow-xl">
            <div className="p-6 bg-emerald-500/5 flex items-center justify-between">
              <span className="font-bold text-sm text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">
                Top Creators
              </span>
              <Link 
                href="/leaderboard" 
                className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 hover:text-emerald-500 transition-colors"
              >
                View Full Standings
              </Link>
            </div>
            
            {members.map((mem, idx) => (
              <div key={mem.id} className="p-5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-8 text-center font-bold text-zinc-400 dark:text-zinc-500">
                    {idx === 0 ? '🥇' : idx === 1 ? '🥈' : '🥉'}
                  </div>
                  <img 
                    src={mem.profile_image} 
                    alt={mem.full_name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-bold text-sm text-zinc-950 dark:text-white">{mem.full_name}</div>
                    <div className="text-[10px] text-zinc-400 flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {mem.district}
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="font-extrabold text-sm text-emerald-500">{mem.total_points}</div>
                  <div className="text-[9px] uppercase font-semibold text-zinc-400">Pts</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 13. SUCCESS STORIES */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
            Transformation Stories
          </h2>
          <p className="mt-4 text-zinc-500 dark:text-zinc-400">
            Real before-and-after cases of rural Sri Lankan sellers entering the digital economy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {successStories.map((story, idx) => (
            <div 
              key={idx}
              className="glass-panel rounded-3xl overflow-hidden flex flex-col sm:flex-row hover:border-zinc-300 dark:hover:border-zinc-800 transition-all"
            >
              <div className="sm:w-2/5 h-48 sm:h-auto relative">
                <img 
                  src={story.image} 
                  alt={story.business}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:w-3/5 p-6 flex flex-col justify-between gap-6">
                <div>
                  <span className="text-[10px] uppercase font-bold text-emerald-500 tracking-wider">
                    {story.district} District
                  </span>
                  <h3 className="text-lg font-bold text-zinc-950 dark:text-white mt-1">
                    {story.business}
                  </h3>
                  <div className="mt-4 flex flex-col gap-2 text-xs">
                    <p className="text-red-500 dark:text-red-400 flex items-start gap-1">
                      <span className="font-bold">Before:</span> {story.before}
                    </p>
                    <p className="text-emerald-500 dark:text-emerald-400 flex items-start gap-1">
                      <span className="font-bold">After:</span> {story.after}
                    </p>
                  </div>
                </div>

                <div className="italic text-xs text-zinc-500 dark:text-zinc-400 border-t border-zinc-200/50 dark:border-zinc-900/50 pt-4">
                  "{story.quote}"
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 14. FINAL CTA */}
      <section className="py-20 px-4 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-4xl mx-auto glass-panel p-8 sm:p-16 rounded-3xl glow-primary flex flex-col items-center gap-6">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-950 dark:text-white">
            Join the force building <span className="text-emerald-500 dark:text-emerald-400 text-glow-neon">Digital Sri Lanka</span>
          </h2>
          <p className="max-w-xl text-sm sm:text-base text-zinc-500 dark:text-zinc-400 leading-relaxed">
            Whether you are a youth looking to learn and earn, a mentor wanting to guide, a seller seeking digital support, or a client looking to hire talent, there is a place for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link
              href="/join"
              className="flex h-12 w-full sm:w-auto items-center justify-center rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white dark:text-black font-bold px-8 shadow-lg shadow-emerald-500/20"
            >
              Sign Up Now
            </Link>
            <Link
              href="/about"
              className="flex h-12 w-full sm:w-auto items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-white font-semibold px-8 hover:bg-zinc-100 dark:hover:bg-zinc-900"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>
      
    </div>
  );
}
