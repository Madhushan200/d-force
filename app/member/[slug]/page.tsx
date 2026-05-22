'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';
import { 
  MapPin, Award, Star, Mail, Phone, ExternalLink, 
  CheckCircle, MessageSquare, ShieldCheck, HeartHandshake, Briefcase 
} from 'lucide-react';
import { mockDb } from '../../../lib/supabase';
import { DForceMember, PortfolioItem, Review, Seller } from '../../../lib/types';
import { formatLKR } from '../../../lib/utils';

export default function MemberProfile() {
  const params = useParams();
  const slug = typeof params.slug === 'string' ? params.slug : '';

  const [member, setMember] = useState<DForceMember | null>(null);
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);
  const [sellers, setSellers] = useState<Seller[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    
    const fetchedMember = mockDb.getMemberBySlug(slug);
    if (fetchedMember) {
      setMember(fetchedMember);
      setPortfolio(
        // Seed default portfolio items matching this member's ID
        [
          {
            id: 'p-1',
            member_id: fetchedMember.id,
            title: 'Ella Spice Boutique Label Design',
            project_type: 'branding',
            image_url: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=400&q=80',
            description: 'Designed a minimal aesthetic organic spice packaging label featuring cinnamon and black pepper highlights.',
            client_seller_name: 'Ella Green Spices',
            date: '2026-04-12',
            created_at: '2026-04-12'
          },
          {
            id: 'p-2',
            member_id: fetchedMember.id,
            title: 'Clay Pottery Instagram Reels Promotion',
            project_type: 'video editing',
            image_url: 'https://images.unsplash.com/photo-1565192647048-f997ded87958?auto=format&fit=crop&w=400&q=80',
            description: 'Filmed and compiled a 15-second product creation process reel on mobile. Achieved 25k+ local views.',
            client_seller_name: 'Bandara Clay Pottery',
            date: '2026-05-01',
            created_at: '2026-05-01'
          }
        ]
      );
      setSellers(mockDb.getSellersByMember(fetchedMember.id));
      setReviews(mockDb.getReviewsByMember(fetchedMember.id));
    }
    setLoading(false);
  }, [slug]);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center p-12 text-zinc-500">
        Loading creator profile...
      </div>
    );
  }

  if (!member) {
    notFound();
  }

  // Schema markup
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: member.full_name,
    jobTitle: 'Digital Business Supporter',
    address: {
      '@type': 'PostalAddress',
      addressLocality: member.city_village,
      addressRegion: member.district,
      addressCountry: 'LK'
    },
    description: member.bio,
    image: member.profile_image,
    knowsAbout: member.career_interests,
    interactionStatistic: {
      '@type': 'InteractionCounter',
      interactionType: 'https://schema.org/FollowAction',
      userInteractionCount: member.total_points
    }
  };

  return (
    <div className="flex-1 py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full flex flex-col gap-10">
      
      {/* SEO Script */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Profile Header Grid */}
      <div className="glass-panel rounded-3xl overflow-hidden shadow-xl border border-zinc-200/50 dark:border-zinc-900/50">
        <div className="h-40 w-full bg-gradient-to-r from-emerald-500 via-green-400 to-teal-500 relative">
          <div className="absolute inset-0 bg-black/10" />
        </div>
        
        <div className="px-6 pb-8 pt-0 flex flex-col md:flex-row gap-6 relative">
          {/* Avatar positioning */}
          <div className="relative -mt-16 md:-mt-20 flex-shrink-0 mx-auto md:mx-0">
            <img 
              src={member.profile_image || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'}
              alt={member.full_name}
              className="w-32 h-32 md:w-36 md:h-36 rounded-full object-cover border-4 border-white dark:border-black shadow-lg"
            />
            <div className="absolute bottom-1 right-2 w-5 h-5 rounded-full bg-emerald-500 border-2 border-white dark:border-black flex items-center justify-center text-[10px] text-white" title="Active">
              ✓
            </div>
          </div>

          {/* Profile Core Meta */}
          <div className="flex-1 text-center md:text-left flex flex-col gap-3 pt-4">
            <div className="flex flex-col md:flex-row items-center gap-2 justify-center md:justify-start">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 dark:text-white">
                {member.full_name}
              </h1>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold border border-emerald-500/10">
                {member.badge_level}
              </span>
            </div>
            
            <p className="text-sm text-zinc-500 dark:text-zinc-400 flex items-center justify-center md:justify-start gap-1">
              <MapPin className="w-4 h-4 text-zinc-400" />
              {member.city_village}, {member.district} District
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-1 text-xs">
              <span className="flex items-center gap-1 text-zinc-600 dark:text-zinc-300">
                <Star className="w-4 h-4 fill-amber-400 stroke-amber-400" />
                <strong>{member.rating}</strong> ({reviews.length} reviews)
              </span>
              <span className="text-zinc-300 dark:text-zinc-800">|</span>
              <span className="text-emerald-500 font-bold">
                {member.total_points} Points
              </span>
              <span className="text-zinc-300 dark:text-zinc-800">|</span>
              <span className="text-zinc-500">
                Rate: {member.service_price ? formatLKR(member.service_price) : 'Contact'}
              </span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row md:flex-col gap-2 justify-center pt-4 sm:pt-0">
            <Link
              href={`/hire?member=${member.id}`}
              className="flex h-10 px-6 items-center justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white dark:text-black font-bold text-sm shadow-md shadow-emerald-500/15 transition-colors cursor-pointer"
            >
              <Briefcase className="w-4 h-4" />
              Hire for Project
            </Link>
            
            {member.whatsapp_number && (
              <a
                href={`https://wa.me/${member.whatsapp_number.replace(/[^\d]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 px-6 items-center justify-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-emerald-500" />
                WhatsApp Message
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Main Profile Grid split (Bio & Works / Stats) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side: Bio & Skills */}
        <div className="lg:col-span-1 flex flex-col gap-8">
          {/* About bio card */}
          <div className="glass-panel p-6 rounded-2xl flex flex-col gap-4">
            <h2 className="font-bold text-zinc-950 dark:text-white uppercase tracking-wider text-xs border-b border-zinc-200/50 dark:border-zinc-900/50 pb-2">
              About Me
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
              {member.bio || 'Equipped with digital micro-skills to promote traditional crafts and micro-sellers online.'}
            </p>
          </div>

          {/* Skills & languages */}
          <div className="glass-panel p-6 rounded-2xl flex flex-col gap-4">
            <h2 className="font-bold text-zinc-950 dark:text-white uppercase tracking-wider text-xs border-b border-zinc-200/50 dark:border-zinc-900/50 pb-2">
              Skills & Expertise
            </h2>
            <div className="flex flex-wrap gap-2">
              {member.career_interests.map((ci) => (
                <span key={ci} className="px-2 py-1 rounded bg-emerald-500/5 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
                  {ci}
                </span>
              ))}
              {member.languages.map((l) => (
                <span key={l} className="px-2 py-1 rounded bg-zinc-100 dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400 text-xs">
                  🗣️ {l}
                </span>
              ))}
            </div>
          </div>

          {/* Socials & Portfolios */}
          <div className="glass-panel p-6 rounded-2xl flex flex-col gap-4">
            <h2 className="font-bold text-zinc-950 dark:text-white uppercase tracking-wider text-xs border-b border-zinc-200/50 dark:border-zinc-900/50 pb-2">
              External Portfolios
            </h2>
            <div className="flex flex-col gap-2 text-sm text-zinc-500 dark:text-zinc-400">
              {Object.entries(member.portfolio_links).map(([key, val]) => (
                <a key={key} href={`https://${val}`} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between hover:text-emerald-500 transition-colors">
                  <span className="capitalize">{key}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Portfolio Items, Sellers Supported, Reviews */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          
          {/* Portfolio showcase */}
          <div className="flex flex-col gap-4">
            <h2 className="font-bold text-lg text-zinc-950 dark:text-white">
              Portfolio Showcases
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {portfolio.map((item) => (
                <div key={item.id} className="glass-panel rounded-2xl overflow-hidden flex flex-col h-full hover:border-zinc-300 dark:hover:border-zinc-800 transition-all">
                  <img src={item.image_url} alt={item.title} className="h-44 w-full object-cover" />
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <span className="px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-900 text-[10px] uppercase font-bold text-zinc-500 dark:text-zinc-400">
                        {item.project_type}
                      </span>
                      <h3 className="font-bold text-base text-zinc-950 dark:text-white mt-2">
                        {item.title}
                      </h3>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <div className="text-[10px] text-zinc-400 dark:text-zinc-500 flex items-center justify-between">
                      <span>Seller: {item.client_seller_name}</span>
                      <span>{item.date}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Rural transformation / sellers supported */}
          <div className="glass-panel p-6 rounded-2xl flex flex-col gap-6">
            <h2 className="font-bold text-lg text-zinc-950 dark:text-white flex items-center gap-2">
              <HeartHandshake className="w-5 h-5 text-emerald-500" />
              Sellers Supported ({sellers.length})
            </h2>
            
            {sellers.length > 0 ? (
              <div className="flex flex-col gap-4 divide-y divide-zinc-200/50 dark:divide-zinc-900/50">
                {sellers.map((s) => (
                  <div key={s.id} className="pt-4 first:pt-0 flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-sm text-zinc-950 dark:text-white">{s.business_name}</h3>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">{s.product_type} • {s.village}, {s.district}</p>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500 text-[10px] font-bold tracking-wider uppercase border border-emerald-500/10">
                      {s.status}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-zinc-500 text-sm">
                This member hasn't been assigned to a rural seller yet.
              </div>
            )}
          </div>

          {/* Reviews card */}
          <div className="glass-panel p-6 rounded-2xl flex flex-col gap-6">
            <h2 className="font-bold text-lg text-zinc-950 dark:text-white flex items-center gap-2">
              <Star className="w-5 h-5 text-amber-500" />
              Client Reviews
            </h2>
            
            {reviews.length > 0 ? (
              <div className="flex flex-col gap-6 divide-y divide-zinc-200/50 dark:divide-zinc-900/50">
                {reviews.map((r) => (
                  <div key={r.id} className="pt-6 first:pt-0 flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-sm text-zinc-950 dark:text-white">{r.reviewer_name}</h3>
                      <div className="flex gap-0.5 text-amber-400">
                        {Array.from({ length: r.rating }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                      "{r.comment}"
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-zinc-500 text-sm">
                No reviews yet for this member.
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
