'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { getCurrentUser, AuthUser } from '../../lib/auth';
import { cn } from '../../lib/utils';
import { Home, BookOpen, MessageSquare, Award, User } from 'lucide-react';

export default function MobileNav() {
  const pathname = usePathname();
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      const currentUser = await getCurrentUser();
      setUser(currentUser);
    };
    fetchUser();
  }, [pathname]);

  const items = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/academy', label: 'Academy', icon: BookOpen },
    { href: '/community', label: 'Feed', icon: MessageSquare },
    { href: '/leaderboard', label: 'Ranks', icon: Award },
    { 
      href: user ? `/dashboard/${user.role}` : '/auth/login', 
      label: user ? 'Dashboard' : 'Log In', 
      icon: User 
    },
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 dark:bg-black/95 backdrop-blur-md border-t border-zinc-200 dark:border-zinc-800 px-4 py-2 flex items-center justify-around shadow-2xl safe-bottom">
      {items.map((item) => {
        const isActive = item.href === '/' 
          ? pathname === '/' 
          : pathname === item.href || pathname.startsWith(item.href + '/');
        const Icon = item.icon;
        
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex flex-col items-center gap-0.5 py-1 px-3 rounded-lg text-xs font-semibold transition-all",
              isActive 
                ? "text-emerald-500 dark:text-emerald-400" 
                : "text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-white"
            )}
          >
            <Icon className="w-5 h-5" />
            <span className="scale-95 origin-center">{item.label}</span>
          </Link>
        );
      })}
    </div>
  );
}
