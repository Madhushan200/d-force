'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { signIn, getCurrentUser } from '../../../lib/auth';
import { UserRole } from '../../../lib/types';
import { Lock, Mail, ShieldAlert, Sparkles, UserCheck } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole>('member');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // Check if user is already authenticated and redirect them to their dashboard
    const checkAuth = async () => {
      const user = await getCurrentUser();
      if (user) {
        router.push(`/dashboard/${user.role}`);
      }
    };
    checkAuth();
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const user = await signIn(email, role, password);
      // Redirect based on role
      router.push(`/dashboard/${user.role}`);
    } catch (err: any) {
      setError(err.message || 'Authentication failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = async (presetEmail: string, presetRole: UserRole) => {
    setLoading(true);
    setError('');
    try {
      const user = await signIn(presetEmail, presetRole);
      router.push(`/dashboard/${user.role}`);
    } catch (err: any) {
      setError(err.message || 'Quick login failed.');
    } finally {
      setLoading(false);
    }
  };

  const presets = [
    { email: 'member@dforce.lk', role: 'member' as UserRole, label: 'Kasun Alwis (Member)' },
    { mentorEmail: 'mentor@dforce.lk', email: 'mentor@dforce.lk', role: 'mentor' as UserRole, label: 'Nalaka (Brand Mentor)' },
    { email: 'client@dforce.lk', role: 'client' as UserRole, label: 'Ceylon Artisans (Client)' },
    { email: 'admin@dforce.lk', role: 'admin' as UserRole, label: 'Super Admin' },
  ];

  return (
    <div className="relative min-h-[calc(100vh-64px)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Dynamic Backgrounds */}
      <div className="absolute inset-0 -z-10 bg-grid-pattern opacity-5 dark:opacity-[0.03]" />
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-emerald-500/10 dark:bg-emerald-500/5 rounded-full filter blur-3xl" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-teal-500/10 dark:bg-teal-500/5 rounded-full filter blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full space-y-8 p-8 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 shadow-2xl backdrop-blur-md relative"
      >
        {/* Title */}
        <div className="text-center">
          <Link href="/" className="inline-block mb-3">
            <span className="font-extrabold text-3xl tracking-tighter bg-gradient-to-r from-emerald-500 via-green-400 to-teal-500 bg-clip-text text-transparent">
              D-FORCE
            </span>
          </Link>
          <h2 className="text-xl font-bold tracking-tight">
            Log in to your workspace
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            Access your courses, tasks, projects, or district communities.
          </p>
        </div>

        {/* Quick Presets */}
        <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800/80">
          <span className="text-[10px] font-extrabold text-zinc-400 uppercase tracking-widest block mb-2 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-emerald-400" />
            Quick Demo Presets
          </span>
          <div className="grid grid-cols-2 gap-2">
            {presets.map((preset, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleQuickLogin(preset.email, preset.role)}
                disabled={loading}
                className="p-2 text-left rounded-lg bg-white dark:bg-zinc-950 hover:bg-emerald-500/10 dark:hover:bg-emerald-500/5 hover:border-emerald-500/30 border border-zinc-200 dark:border-zinc-800 text-[11px] font-medium transition-all truncate cursor-pointer"
              >
                <div className="font-bold text-zinc-800 dark:text-zinc-200 truncate">{preset.label}</div>
                <div className="text-[10px] text-zinc-400 capitalize">{preset.role} Mode</div>
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-xs flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form className="space-y-4" onSubmit={handleLogin}>
          {/* Role Select */}
          <div>
            <label htmlFor="role" className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1.5">
              Work Role
            </label>
            <select
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-zinc-50 dark:bg-zinc-900 text-sm text-zinc-800 dark:text-zinc-200 focus:outline-none focus:border-emerald-500 transition-colors"
            >
              <option value="member">D-Force Youth Member</option>
              <option value="mentor">D-Force Expert Mentor</option>
              <option value="client">Client (Corporate Recruiter)</option>
              <option value="admin">Administrator / Operator</option>
            </select>
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 w-4 h-4 text-zinc-400" />
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-zinc-50 dark:bg-zinc-900 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                placeholder="you@dforce.lk"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-2.5 w-4 h-4 text-zinc-400" />
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-zinc-50 dark:bg-zinc-900 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-500/50 text-white font-bold transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-1.5 cursor-pointer"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <UserCheck className="w-4 h-4" />
                Sign In
              </>
            )}
          </button>
        </form>

        <div className="text-center pt-2">
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Don&apos;t have an account?{' '}
            <Link href="/join" className="text-emerald-500 hover:underline font-bold">
              Join Force
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
