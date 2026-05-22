import React from 'react';
import { Target, Heart, Award, ShieldAlert, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function About() {
  const values = [
    { title: 'Youth-Led Transformation', desc: 'We believe Sri Lankan youth are the primary catalysts for regional digital growth and economic change.', icon: Target },
    { title: 'Rural Integration', desc: 'No vendor should be left behind. We design simple workflows to bridge the local agricultural and artisanal market to online hubs.', icon: Heart },
    { title: 'Learn by Doing', desc: 'Theoretical concepts are secondary. D-Force members earn points and ratings by executing actual projects for real local sellers.', icon: Award },
    { title: 'Transparent Collaboration', desc: 'A strict community code of conduct backed by peer review and expert mentoring ensuring high quality services.', icon: ShieldAlert },
  ];

  return (
    <div className="flex-1 py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full flex flex-col gap-16 relative">
      {/* Hero */}
      <div className="text-center flex flex-col gap-4">
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">
          About D-FORCE
        </h1>
        <p className="text-base sm:text-lg text-zinc-500 dark:text-zinc-400 max-w-3xl mx-auto leading-relaxed">
          D-Force is a youth-powered digital movement to digitally build Sri Lanka, training youth members in key digital marketing and e-commerce setups to directly support rural businesses.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass-panel p-8 rounded-3xl flex flex-col gap-4">
          <h2 className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white">Our Vision</h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
            To make Sri Lanka a digitally unified economy where traditional village creators, spice farmers, and home-based merchants have direct access to local and international customers, powered by an active, skilled, and paid network of rural youth.
          </p>
        </div>
        
        <div className="glass-panel p-8 rounded-3xl flex flex-col gap-4">
          <h2 className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white">Our Strategy</h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
            By equipping youth with practical, high-value digital micro-skills (like WhatsApp Catalog builds, social advertising, Canva design, and phone product photography), D-Force creates a win-win scenario. Youth earn income and build portfolios, while rural sellers digitize their operations.
          </p>
        </div>
      </div>

      {/* Core Values */}
      <div className="flex flex-col gap-8">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 dark:text-white text-center">Our Core Values</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {values.map((v, idx) => {
            const Icon = v.icon;
            return (
              <div key={idx} className="glass-panel p-6 rounded-2xl flex gap-4">
                <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-500 dark:text-emerald-400 h-fit">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-zinc-950 dark:text-white">{v.title}</h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">{v.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* District Framework */}
      <div className="glass-panel p-8 sm:p-12 rounded-3xl flex flex-col md:flex-row gap-8 items-center">
        <div className="md:w-3/5 flex flex-col gap-4">
          <h2 className="text-2xl font-bold text-zinc-950 dark:text-white">Sri Lanka's 25 Districts</h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
            D-Force establishes regional nodes to coordinate campaigns. Each district community functions as a localized decentralized agency where members coordinate photo-shoots, share knowledge, and host community events.
          </p>
          <div className="grid grid-cols-2 gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Badulla Hub</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Jaffna Hub</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Kandy Hub</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Galle Hub</span>
          </div>
        </div>
        <div className="md:w-2/5 flex flex-col gap-4 items-center justify-center p-6 bg-emerald-500/5 rounded-2xl border border-emerald-500/10 text-center w-full">
          <div className="text-4xl font-extrabold text-emerald-500">25 / 25</div>
          <div className="text-xs uppercase font-bold tracking-wider text-zinc-400">District Hub Coverage Goals</div>
          <Link href="/join" className="mt-4 px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 font-bold rounded-xl text-white text-xs w-full">
            Join the Movement
          </Link>
        </div>
      </div>
    </div>
  );
}
