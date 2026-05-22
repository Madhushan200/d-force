import React from 'react';
import Link from 'next/link';
import { 
  Users, ShieldAlert, ShoppingBag, Briefcase, 
  ArrowRight, BookOpen, HeartHandshake, CheckCircle2 
} from 'lucide-react';

export default function Join() {
  const roles = [
    {
      role: 'member',
      title: 'D-Force Member (Youth)',
      subtitle: 'Learn. Earn. Empower.',
      desc: 'Equip yourself with digital skills, join district communities, support rural sellers, construct portfolios, and receive freelance project contracts.',
      features: ['Free Skills Academy & Quizzes', 'Earn points and badges', 'Represent your village/district', 'Get freelance project requests'],
      color: 'border-emerald-500/20 hover:border-emerald-500/50',
      btnColor: 'bg-emerald-500 hover:bg-emerald-600 text-white dark:text-black font-semibold',
      icon: Users
    },
    {
      role: 'client',
      title: 'Business Client',
      subtitle: 'Hire Trained Digital Creators',
      desc: 'Recruit certified Sri Lankan youth for social media management, Canva branding, logo layouts, translation, and localized photo projects.',
      features: ['Access vetted talent directory', 'Direct hire & project coordination', 'Empower local youth developers', 'Flexible budget ranges'],
      color: 'border-blue-500/20 hover:border-blue-500/50',
      btnColor: 'bg-blue-500 hover:bg-blue-600 text-white font-semibold',
      icon: Briefcase
    },
    {
      role: 'mentor',
      title: 'Expert Mentor',
      subtitle: 'Guide the Next Generation',
      desc: 'Coach district creators, evaluate portfolios, host localized seminars, and review active member-seller campaigns.',
      features: ['Review student project submissions', 'Conduct live Q&A webinars', 'Build expert reputational rating', 'Drive regional transformation'],
      color: 'border-purple-500/20 hover:border-purple-500/50',
      btnColor: 'bg-purple-500 hover:bg-purple-600 text-white font-semibold',
      icon: HeartHandshake
    },
    {
      role: 'seller',
      title: 'Rural Seller',
      subtitle: 'Take your village business online',
      desc: 'Get assigned a D-Force member who will take professional photos of your spices, crafts, or food items, and list them online.',
      features: ['Free Facebook page and logo branding', 'Mobile WhatsApp Catalog build', 'Keep 100% of your product profit', 'Reach nationwide buyers'],
      color: 'border-amber-500/20 hover:border-amber-500/50',
      btnColor: 'bg-amber-500 hover:bg-amber-600 text-white font-semibold',
      icon: ShoppingBag
    }
  ];

  return (
    <div className="flex-1 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex flex-col gap-16">
      {/* Title */}
      <div className="text-center flex flex-col gap-4 max-w-3xl mx-auto">
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-950 dark:text-white">
          Join the <span className="bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">Digital Force</span>
        </h1>
        <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-400 leading-relaxed">
          Select the persona that best aligns with your goals and start contributing to Sri Lanka's rural digital transformation today.
        </p>
      </div>

      {/* Grid of Roles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {roles.map((item) => {
          const Icon = item.icon;
          return (
            <div 
              key={item.role} 
              className={`glass-panel p-8 rounded-3xl flex flex-col justify-between gap-8 border transition-all duration-300 ${item.color} group`}
            >
              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-2xl bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-zinc-950 dark:text-white">{item.title}</h2>
                    <p className="text-xs text-emerald-500 font-mono font-semibold">{item.subtitle}</p>
                  </div>
                </div>

                <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  {item.desc}
                </p>

                <ul className="flex flex-col gap-2.5 text-xs text-zinc-600 dark:text-zinc-300">
                  {item.features.map((feat, fidx) => (
                    <li key={fidx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={`/auth/register?role=${item.role}`}
                className={`flex items-center justify-center gap-2 py-3 px-6 rounded-xl text-center w-full transition-all group-hover:scale-[1.02] ${item.btnColor}`}
              >
                Sign Up as {item.role.charAt(0).toUpperCase() + item.role.slice(1)}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
