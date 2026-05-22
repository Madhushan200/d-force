'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  TrendingUp, ArrowRight, Star, ShoppingBag, MapPin, 
  User, CheckCircle, Quote, Sparkles, MessageCircle 
} from 'lucide-react';

interface CaseStudy {
  id: string;
  businessName: string;
  ownerName: string;
  location: string;
  productType: string;
  memberSupported: {
    name: string;
    avatar: string;
    slug: string;
  };
  metrics: {
    salesGrowth: string;
    newCustomers: string;
    channelsCreated: string[];
  };
  image: string;
  story: string;
  quote: string;
  badge: string;
}

const stories: CaseStudy[] = [
  {
    id: '1',
    businessName: 'Ella Green Spices & Tea',
    ownerName: 'Amara Gunawardena',
    location: 'Ella, Badulla',
    productType: 'Organic Spices & Pure Ceylon Tea',
    memberSupported: {
      name: 'Kasun Alwis',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      slug: 'kasun-alwis',
    },
    metrics: {
      salesGrowth: '+180%',
      newCustomers: '350+ monthly',
      channelsCreated: ['WhatsApp Business', 'Facebook Page', 'Google Maps listing'],
    },
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80',
    story: 'Amara ran a small roadside stall in Ella selling pure spices, but tourist footprint alone was not enough. Kasun Alwis helped her create a complete brand design, package products professionally, setup a WhatsApp Business catalog, and list the shop on Google Maps. Now, tourists order online even after returning to their countries.',
    quote: 'D-Force changed my business. I did not know how to use a smartphone to sell products, but Kasun came to my shop and taught me everything step-by-step.',
    badge: 'Tourism Pioneer',
  },
  {
    id: '2',
    businessName: 'Bandara Clay Pottery',
    ownerName: 'Kamal Bandara',
    location: 'Kadugannawa, Kandy',
    productType: 'Traditional Clay Cookware & Ornaments',
    memberSupported: {
      name: 'Dilini Perera',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
      slug: 'dilini-perera',
    },
    metrics: {
      salesGrowth: '+120%',
      newCustomers: '200+ monthly',
      channelsCreated: ['Logo & Branding Kit', 'Facebook Shop', 'Instagram Catalog'],
    },
    image: 'https://images.unsplash.com/photo-1565192647048-f997ded87958?auto=format&fit=crop&w=800&q=80',
    story: 'Traditional pottery makers like Kamal have faced declining local sales. Dilini redesigned the Bandara Pottery logo, took stunning high-res photos of clay pots, and set up social media channels. They launched a Kandy Delivery campaign which was a massive hit among urban households seeking traditional organic clay cookware.',
    quote: 'My traditional designs now travel to Colombo and Galle. Dilini showcased our work to Sri Lanka in a way we never could.',
    badge: 'Craft Revival',
  },
  {
    id: '3',
    businessName: 'Palmyrah Weavers Cooperative',
    ownerName: 'Sivalingam Thavamany',
    location: 'Chavakachcheri, Jaffna',
    productType: 'Handcrafted Palmyrah Baskets & Home Decor',
    memberSupported: {
      name: 'Mohamed Farook',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
      slug: 'mohamed-farook',
    },
    metrics: {
      salesGrowth: '+95%',
      newCustomers: '120+ monthly',
      channelsCreated: ['Branding Identity', 'WhatsApp Business', 'Trained Coop Lead'],
    },
    image: 'https://images.unsplash.com/photo-1506806732259-39c2d0268443?auto=format&fit=crop&w=800&q=80',
    story: 'The Palmyrah weavers of Chavakachcheri were reliant on local wholesale traders who bought their work at extremely low prices. Mohamed Farook stepped in, helped them form a digital brand identity, and set up a direct sales system through WhatsApp. The weavers now pocket 100% of the profits directly.',
    quote: 'We were losing our weavers because of low income. But now, we receive direct orders from hotels and designers through the phone.',
    badge: 'Fair Trade Champion',
  },
];

const impactMetrics = [
  { value: '1,500+', label: 'Rural Businesses Digitalized' },
  { value: '3,800+', label: 'Youth Members Trained' },
  { value: 'LKR 18M+', label: 'Direct Merchant Revenue Generated' },
  { value: '25/25', label: 'Districts Across Sri Lanka' },
];

export default function SuccessStoriesPage() {
  return (
    <div className="relative min-h-screen py-16 overflow-hidden">
      {/* Background Ornaments */}
      <div className="absolute inset-0 -z-10 bg-grid-pattern opacity-5 dark:opacity-[0.03]" />
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-emerald-500/10 dark:bg-emerald-500/5 rounded-full filter blur-3xl" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-teal-500/10 dark:bg-teal-500/5 rounded-full filter blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-4"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Impact & Transformation
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4"
          >
            Stories of <span className="bg-gradient-to-r from-emerald-500 to-teal-400 bg-clip-text text-transparent">Digital Transformation</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-zinc-600 dark:text-zinc-400"
          >
            Witness how D-FORCE youth members bridge the gap between traditional craftsmanship and the global digital economy, building livelihoods across Sri Lanka.
          </motion.p>
        </div>

        {/* Global Impact Dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-2xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 shadow-xl mb-20 text-center relative backdrop-blur-sm"
        >
          {impactMetrics.map((metric, index) => (
            <div key={index} className="flex flex-col justify-center p-4">
              <span className="text-3xl sm:text-4xl font-extrabold text-emerald-500 dark:text-emerald-400 mb-2">
                {metric.value}
              </span>
              <span className="text-xs sm:text-sm font-medium text-zinc-500 dark:text-zinc-400">
                {metric.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Featured Large Case Study */}
        <div className="mb-20">
          <h2 className="text-2xl font-extrabold mb-8 flex items-center gap-2">
            <span className="p-1 rounded bg-emerald-500/10 text-emerald-500">
              <Star className="w-5 h-5 fill-current" />
            </span>
            Featured Transformation
          </h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 rounded-3xl bg-white dark:bg-zinc-900/30 border border-zinc-200 dark:border-zinc-800/80 shadow-2xl overflow-hidden backdrop-blur-md"
          >
            {/* Image Section */}
            <div className="lg:col-span-5 relative h-72 lg:h-auto min-h-[300px]">
              <img 
                src={stories[0].image} 
                alt={stories[0].businessName}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-emerald-500 text-white font-bold text-xs shadow-lg uppercase tracking-wider">
                {stories[0].badge}
              </div>
            </div>

            {/* Content Section */}
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                  <div>
                    <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest block mb-1">
                      {stories[0].productType}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold">{stories[0].businessName}</h3>
                  </div>
                  <div className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400 text-sm">
                    <MapPin className="w-4 h-4 text-rose-500" />
                    {stories[0].location}
                  </div>
                </div>

                <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed mb-6">
                  {stories[0].story}
                </p>

                {/* Before/After Metrics */}
                <div className="grid grid-cols-3 gap-4 p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 mb-6">
                  <div>
                    <span className="text-xs text-zinc-500 dark:text-zinc-400 block">Sales Increase</span>
                    <span className="text-lg sm:text-xl font-bold text-emerald-500 flex items-center gap-1">
                      <TrendingUp className="w-4 h-4" /> {stories[0].metrics.salesGrowth}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-zinc-500 dark:text-zinc-400 block">New Reach</span>
                    <span className="text-lg sm:text-xl font-bold text-white dark:text-zinc-100">
                      {stories[0].metrics.newCustomers}
                    </span>
                  </div>
                  <div className="col-span-1">
                    <span className="text-xs text-zinc-500 dark:text-zinc-400 block">Merchants</span>
                    <span className="text-sm font-bold text-zinc-700 dark:text-zinc-300 block truncate">
                      {stories[0].ownerName}
                    </span>
                  </div>
                </div>

                {/* Channels Created */}
                <div className="mb-6">
                  <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block mb-2">
                    Digital Implementations
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {stories[0].metrics.channelsCreated.map((ch, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-medium">
                        {ch}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Quote */}
                <div className="relative pl-8 border-l-2 border-emerald-500 my-6 bg-emerald-500/5 py-3 pr-4 rounded-r-lg">
                  <Quote className="absolute top-2 left-2 w-4 h-4 text-emerald-500/30" />
                  <p className="italic text-zinc-700 dark:text-zinc-300 text-sm">
                    &ldquo;{stories[0].quote}&rdquo;
                  </p>
                </div>
              </div>

              {/* Supported By */}
              <div className="flex items-center justify-between border-t border-zinc-200 dark:border-zinc-800 pt-6">
                <div className="flex items-center gap-3">
                  <img 
                    src={stories[0].memberSupported.avatar} 
                    alt={stories[0].memberSupported.name} 
                    className="w-10 h-10 rounded-full object-cover border border-emerald-500"
                  />
                  <div>
                    <span className="text-[11px] text-zinc-500 dark:text-zinc-400 block">Digitized By</span>
                    <Link 
                      href={`/member/${stories[0].memberSupported.slug}`}
                      className="text-sm font-bold hover:text-emerald-500 transition-colors flex items-center gap-1"
                    >
                      {stories[0].memberSupported.name}
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>

                <Link
                  href={`/member/${stories[0].memberSupported.slug}`}
                  className="px-4 py-2 rounded-lg text-xs font-semibold border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-all"
                >
                  View Member Portfolio
                </Link>
              </div>
            </div>
          </motion.div>
        </div>

        {/* More Case Studies Grid */}
        <div className="mb-20">
          <h3 className="text-2xl font-extrabold mb-8 flex items-center gap-2">
            <span className="p-1 rounded bg-emerald-500/10 text-emerald-500">
              <ShoppingBag className="w-5 h-5" />
            </span>
            Impact Directory
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {stories.slice(1).map((story) => (
              <motion.div
                key={story.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex flex-col h-full rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 shadow-xl overflow-hidden hover:border-emerald-500/40 dark:hover:border-emerald-500/30 transition-all group"
              >
                <div className="h-48 relative overflow-hidden">
                  <img 
                    src={story.image} 
                    alt={story.businessName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-black/70 text-emerald-400 font-bold text-[10px] tracking-widest uppercase border border-emerald-500/20 backdrop-blur-sm">
                    {story.badge}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-wider">
                        {story.productType}
                      </span>
                      <span className="text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {story.location}
                      </span>
                    </div>

                    <h4 className="text-xl font-bold mb-3">{story.businessName}</h4>
                    <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed mb-4">
                      {story.story}
                    </p>

                    {/* Brief Stats */}
                    <div className="grid grid-cols-2 gap-3 p-3 rounded-lg bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 text-xs mb-4">
                      <div>
                        <span className="text-zinc-500 dark:text-zinc-400 block">Growth</span>
                        <span className="font-bold text-emerald-500">{story.metrics.salesGrowth} Revenue</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 dark:text-zinc-400 block">Merchant</span>
                        <span className="font-bold text-zinc-700 dark:text-zinc-300">{story.ownerName}</span>
                      </div>
                    </div>

                    {/* Quote */}
                    <p className="text-xs italic text-zinc-500 dark:text-zinc-400 border-l-2 border-zinc-300 dark:border-zinc-700 pl-3 py-1 mb-6">
                      &ldquo;{story.quote}&rdquo;
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-zinc-100 dark:border-zinc-900">
                    <div className="flex items-center gap-2">
                      <img 
                        src={story.memberSupported.avatar} 
                        alt={story.memberSupported.name} 
                        className="w-7 h-7 rounded-full object-cover"
                      />
                      <span className="text-xs text-zinc-500 dark:text-zinc-400">
                        Supported by <Link href={`/member/${story.memberSupported.slug}`} className="font-semibold text-zinc-800 dark:text-zinc-200 hover:text-emerald-500">{story.memberSupported.name}</Link>
                      </span>
                    </div>

                    <Link 
                      href={`/member/${story.memberSupported.slug}`}
                      className="text-xs font-bold text-emerald-500 hover:text-emerald-400 flex items-center gap-1"
                    >
                      Portfolio <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl bg-gradient-to-r from-emerald-500 to-teal-500 p-8 sm:p-12 text-center text-white overflow-hidden shadow-2xl"
        >
          <div className="absolute inset-0 -z-10 bg-grid-pattern opacity-10" />
          <div className="absolute -top-24 -left-24 w-48 h-48 bg-white/10 rounded-full blur-2xl" />
          <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-white/10 rounded-full blur-2xl" />

          <h3 className="text-2xl sm:text-3xl font-extrabold mb-4">
            Help A Business Go Digital
          </h3>
          <p className="max-w-xl mx-auto mb-8 text-sm sm:text-base text-emerald-50 font-medium">
            Are you a rural entrepreneur seeking digital help? Or a youth eager to learn digital skills and make an impact? Join D-FORCE today.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/join"
              className="px-6 py-3 font-semibold rounded-lg bg-zinc-950 hover:bg-zinc-900 text-white shadow-xl transition-all"
            >
              Join the Movement
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 font-semibold rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/25 transition-all"
            >
              Contact Support
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
