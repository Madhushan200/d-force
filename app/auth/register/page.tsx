'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion'; // We will use normal framer-motion if installed
import { signUp, getCurrentUser } from '../../../lib/auth';
import { mockDb } from '../../../lib/supabase';
import { UserRole } from '../../../lib/types';
import { 
  User, Mail, Phone, MapPin, Briefcase, Award, 
  BookOpen, CheckCircle, ArrowRight, ShieldAlert, Sparkles, MessageCircle 
} from 'lucide-react';
import { CORE_DISTRICTS } from '../../../lib/constants';

function RegisterContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // Read role from search params, default to member
  const initialRoleParam = searchParams.get('role') as UserRole || 'member';
  const [role, setRole] = useState<UserRole | 'seller'>(initialRoleParam as any);

  useEffect(() => {
    const checkAuth = async () => {
      const user = await getCurrentUser();
      if (user) {
        router.push(`/dashboard/${user.role}`);
      }
    };
    checkAuth();
  }, [router]);

  useEffect(() => {
    const roleParam = searchParams.get('role');
    if (roleParam === 'member' || roleParam === 'client' || roleParam === 'mentor' || roleParam === 'seller') {
      setRole(roleParam as any);
    }
  }, [searchParams]);

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [district, setDistrict] = useState('');
  const [village, setVillage] = useState('');
  const [bio, setBio] = useState('');
  
  // Member specific
  const [experience, setExperience] = useState<'starter' | 'intermediate' | 'advanced'>('starter');
  const [price, setPrice] = useState<number>(10000);
  
  // Client specific
  const [businessName, setBusinessName] = useState('');
  
  // Mentor specific
  const [mentorCategory, setMentorCategory] = useState('digital marketing');
  const [mentorSkills, setMentorSkills] = useState('');

  // Seller specific
  const [productType, setProductType] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isSellerRegistered, setIsSellerRegistered] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (role === 'seller') {
        // Seller registration doesn't create auth user in this mockup flow
        // Just inserts into db.sellers and shows success banner
        mockDb.addSeller({
          seller_name: fullName,
          business_name: businessName,
          district: district,
          village: village,
          product_type: productType,
          phone: phone,
          whatsapp_number: whatsapp || phone,
        });
        setIsSellerRegistered(true);
        setLoading(false);
        return;
      }

      // Create Auth account
      const authUser = await signUp(email, role as UserRole);

      // Create corresponding profiles
      if (role === 'member') {
        mockDb.registerMember({
          full_name: fullName,
          phone: phone,
          whatsapp_number: whatsapp || phone,
          district: district,
          city_village: village,
          profile_image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80', // default placeholder
          bio: bio,
          experience_level: experience,
          availability: 'available',
          service_price: price,
          career_interests: ['Freelancing'],
          languages: ['Sinhala', 'English'],
          portfolio_links: {},
          social_links: {},
        });
      } else if (role === 'mentor') {
        // Add new mentor record
        const db = JSON.parse(localStorage.getItem('dforce_mock_db') || '{}');
        if (db.mentors) {
          db.mentors.push({
            id: `mentor-${Math.floor(Math.random() * 1000)}`,
            profile_id: authUser.id,
            full_name: fullName,
            profile_image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
            bio: bio,
            skills: mentorSkills.split(',').map(s => s.trim()),
            whatsapp_number: whatsapp || phone,
            category: mentorCategory,
            rating: 5.0,
            created_at: new Date().toISOString()
          });
          localStorage.setItem('dforce_mock_db', JSON.stringify(db));
        }
      } else if (role === 'client') {
        // Profile already created in profiles table by signUp
        // Can extend client metadata if needed
      }

      // Route to role dashboard
      router.push(`/dashboard/${role}`);
    } catch (err: any) {
      setError(err.message || 'Registration failed. Please check inputs.');
    } finally {
      setLoading(false);
    }
  };

  if (isSellerRegistered) {
    return (
      <div className="relative min-h-[calc(100vh-64px)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full p-8 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 shadow-2xl text-center">
          <div className="inline-flex p-4 rounded-full bg-emerald-500/10 text-emerald-500 mb-6">
            <CheckCircle className="w-12 h-12" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Request Received!</h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">
            Thank you, <strong>{fullName}</strong>. We have registered <strong>{businessName}</strong> under pending listings for <strong>{district}</strong>. 
            A D-Force trained youth member will contact you soon to visit your shop and set up your catalog.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm transition-all"
          >
            Return to Home
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 -z-10 bg-grid-pattern opacity-5 dark:opacity-[0.03]" />
      <div className="absolute top-10 left-10 w-80 h-80 bg-emerald-500/10 dark:bg-emerald-500/5 rounded-full filter blur-3xl" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-teal-500/10 dark:bg-teal-500/5 rounded-full filter blur-3xl" />

      <div className="max-w-xl w-full space-y-8 p-6 sm:p-10 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 shadow-2xl backdrop-blur-md relative">
        <div className="text-center">
          <span className="text-xs font-semibold text-emerald-500 dark:text-emerald-400 uppercase tracking-widest block mb-2">
            Create Account
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight">
            Join D-FORCE
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2">
            Register your profile details below to get started.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[10px] sm:text-xs font-semibold">
          {(['member', 'client', 'mentor', 'seller'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => {
                setRole(r);
                setError('');
              }}
              className={`py-2 rounded-lg text-center capitalize transition-all cursor-pointer ${
                role === r
                  ? 'bg-emerald-500 text-white shadow-md'
                  : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        {error && (
          <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-xs flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-6">
          {/* General Credentials (only for user accounts, i.e., not raw seller request) */}
          {role !== 'seller' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-2.5 w-4 h-4 text-zinc-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-zinc-50 dark:bg-zinc-900 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                    placeholder="name@domain.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2">
                  Password *
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-zinc-50 dark:bg-zinc-900 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                  placeholder="••••••••"
                />
              </div>
            </div>
          )}

          {/* Primary profile details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2">
                {role === 'seller' ? 'Seller Name *' : 'Full Name *'}
              </label>
              <div className="relative">
                <User className="absolute left-3 top-2.5 w-4 h-4 text-zinc-400" />
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-zinc-50 dark:bg-zinc-900 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                  placeholder="Ruwan Gunaratne"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2">
                Phone Number *
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-2.5 w-4 h-4 text-zinc-400" />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-zinc-50 dark:bg-zinc-900 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                  placeholder="+94 77 123 4567"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2">
                District *
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-2.5 w-4 h-4 text-zinc-400" />
                <select
                  required
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-zinc-50 dark:bg-zinc-900 text-sm focus:outline-none focus:border-emerald-500 transition-colors text-zinc-800 dark:text-zinc-200"
                >
                  <option value="">Select District</option>
                  {CORE_DISTRICTS.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2">
                Village / City Name *
              </label>
              <input
                type="text"
                required
                value={village}
                onChange={(e) => setVillage(e.target.value)}
                className="w-full px-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-zinc-50 dark:bg-zinc-900 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                placeholder="e.g. Ella"
              />
            </div>
          </div>

          {/* Conditional Role Setup Fields */}
          {role === 'member' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2">
                    Experience Level
                  </label>
                  <select
                    value={experience}
                    onChange={(e) => setExperience(e.target.value as any)}
                    className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-zinc-50 dark:bg-zinc-900 text-sm text-zinc-800 dark:text-zinc-200 focus:outline-none"
                  >
                    <option value="starter">Starter (No portfolio yet)</option>
                    <option value="intermediate">Intermediate (A few projects)</option>
                    <option value="advanced">Advanced (Experienced designer/marketer)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2">
                    Min Gig Price (LKR)
                  </label>
                  <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(parseInt(e.target.value) || 0)}
                    className="w-full px-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-zinc-50 dark:bg-zinc-900 text-sm focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2">
                  D-Force Bio (Tell sellers about yourself) *
                </label>
                <textarea
                  required
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full px-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-zinc-50 dark:bg-zinc-900 text-sm focus:outline-none resize-none"
                  placeholder="I am passionate about design, listing local spices, and launching WhatsApp catalogs..."
                />
              </div>
            </div>
          )}

          {role === 'client' && (
            <div>
              <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2">
                Company / Organization Name *
              </label>
              <input
                type="text"
                required
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                className="w-full px-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-zinc-50 dark:bg-zinc-900 text-sm focus:outline-none"
                placeholder="e.g. Ceylon Handicrafts Ltd"
              />
            </div>
          )}

          {role === 'mentor' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2">
                    Category Area
                  </label>
                  <select
                    value={mentorCategory}
                    onChange={(e) => setMentorCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-zinc-50 dark:bg-zinc-900 text-sm text-zinc-800 dark:text-zinc-200 focus:outline-none"
                  >
                    <option value="digital marketing">Digital Marketing</option>
                    <option value="freelancing">Freelancing Channels</option>
                    <option value="AI tools">AI Design & Content</option>
                    <option value="branding">Branding & Logo Layouts</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2">
                    Skills (Comma separated)
                  </label>
                  <input
                    type="text"
                    required
                    value={mentorSkills}
                    onChange={(e) => setMentorSkills(e.target.value)}
                    className="w-full px-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-zinc-50 dark:bg-zinc-900 text-sm focus:outline-none"
                    placeholder="Canva, Facebook Ads, Product Photography"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2">
                  Mentor Professional Bio *
                </label>
                <textarea
                  required
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full px-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-zinc-50 dark:bg-zinc-900 text-sm focus:outline-none resize-none"
                  placeholder="10+ years experience in Columbo agencies, helping youth scale..."
                />
              </div>
            </div>
          )}

          {role === 'seller' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2">
                    Business / Shop Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="w-full px-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-zinc-50 dark:bg-zinc-900 text-sm focus:outline-none"
                    placeholder="e.g. Gunasekara Pottery Shop"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2">
                    What products do you sell? *
                  </label>
                  <input
                    type="text"
                    required
                    value={productType}
                    onChange={(e) => setProductType(e.target.value)}
                    className="w-full px-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-zinc-50 dark:bg-zinc-900 text-sm focus:outline-none"
                    placeholder="e.g. clay cookware, handlooms, tea"
                  />
                </div>
              </div>
              <div className="p-3.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 text-xs leading-relaxed flex items-start gap-2">
                <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  <strong>Note:</strong> Rural seller registrations do not require email passwords. A coordinator will verify your phone number and assign a local member to visit your store.
                </span>
              </div>
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-500/50 text-white font-bold transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-1.5 cursor-pointer"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <CheckCircle className="w-4 h-4" />
                Register Now
              </>
            )}
          </button>
        </form>

        <div className="text-center pt-2">
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Already have an account?{' '}
            <Link href="/auth/login" className="text-emerald-500 hover:underline font-bold">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="flex-grow flex items-center justify-center p-12 text-zinc-500">Loading form...</div>}>
      <RegisterContent />
    </Suspense>
  );
}
