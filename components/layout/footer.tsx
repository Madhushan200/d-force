import React from 'react';
import Link from 'next/link';
import { CORE_DISTRICTS } from '../../lib/constants';

export default function Footer() {
  return (
    <footer className="bg-zinc-50 dark:bg-black border-t border-zinc-200 dark:border-zinc-950 py-12 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Col */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <span className="font-extrabold text-2xl tracking-tighter bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">
                D-FORCE
              </span>
            </Link>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">
              D-Force is a youth-powered digital movement building Sri Lanka's rural digital economy. We train youth to empower local businesses, drive sales, and build modern portfolios.
            </p>
            <div className="text-xs text-zinc-400 dark:text-zinc-500 mt-2 font-mono">
              Tagline: Learn. Earn. Empower.
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-bold text-zinc-950 dark:text-white text-sm uppercase tracking-wider mb-4">
              Movement
            </h3>
            <ul className="flex flex-col gap-2 text-sm text-zinc-500 dark:text-zinc-400">
              <li>
                <Link href="/about" className="hover:text-emerald-500 transition-colors">
                  About D-Force
                </Link>
              </li>
              <li>
                <Link href="/join" className="hover:text-emerald-500 transition-colors">
                  Join the movement
                </Link>
              </li>
              <li>
                <Link href="/members" className="hover:text-emerald-500 transition-colors">
                  Member Directory
                </Link>
              </li>
              <li>
                <Link href="/success-stories" className="hover:text-emerald-500 transition-colors">
                  Success Stories
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-emerald-500 transition-colors">
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Platforms */}
          <div>
            <h3 className="font-bold text-zinc-950 dark:text-white text-sm uppercase tracking-wider mb-4">
              Ecosystem
            </h3>
            <ul className="flex flex-col gap-2 text-sm text-zinc-500 dark:text-zinc-400">
              <li>
                <Link href="/academy" className="hover:text-emerald-500 transition-colors">
                  Training Academy
                </Link>
              </li>
              <li>
                <Link href="/mentorship" className="hover:text-emerald-500 transition-colors">
                  Find a Mentor
                </Link>
              </li>
              <li>
                <Link href="/community" className="hover:text-emerald-500 transition-colors">
                  Member Community
                </Link>
              </li>
              <li>
                <Link href="/leaderboard" className="hover:text-emerald-500 transition-colors">
                  National Leaderboard
                </Link>
              </li>
              <li>
                <Link href="/hire" className="hover:text-emerald-500 transition-colors">
                  Hire D-Force Talent
                </Link>
              </li>
            </ul>
          </div>

          {/* District communities */}
          <div>
            <h3 className="font-bold text-zinc-950 dark:text-white text-sm uppercase tracking-wider mb-4">
              District hubs
            </h3>
            <div className="grid grid-cols-2 gap-2 text-xs text-zinc-500 dark:text-zinc-400">
              {CORE_DISTRICTS.map((district) => (
                <Link 
                  key={district} 
                  href={`/community/district/${district.toLowerCase()}`}
                  className="hover:text-emerald-500 transition-colors"
                >
                  {district}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <hr className="border-zinc-200 dark:border-zinc-900 my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400 dark:text-zinc-500">
          <div>
            &copy; {new Date().getFullYear()} D-Force Sri Lanka. All rights reserved.
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms of Service</a>
            <span className="text-zinc-300 dark:text-zinc-800">|</span>
            <span className="text-emerald-500 font-semibold font-mono">Building Sri Lanka Digitally 🇱🇰</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
