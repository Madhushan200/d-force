'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, Phone, MapPin, Send, CheckCircle2, 
  HelpCircle, Shield, Briefcase, Building, GraduationCap 
} from 'lucide-react';
import { CORE_DISTRICTS } from '../../lib/constants';

interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  type: 'merchant' | 'youth' | 'client' | 'general';
  district?: string;
  businessName?: string;
  message: string;
  created_at: string;
}

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    type: 'general' as 'merchant' | 'youth' | 'client' | 'general',
    district: '',
    businessName: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate sending to database/email
    setTimeout(() => {
      const inquiries: ContactInquiry[] = JSON.parse(
        localStorage.getItem('dforce_contact_inquiries') || '[]'
      );

      const newInquiry: ContactInquiry = {
        id: `inq-${Math.floor(Math.random() * 10000)}`,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        type: formData.type,
        district: formData.district || undefined,
        businessName: formData.businessName || undefined,
        message: formData.message,
        created_at: new Date().toISOString(),
      };

      localStorage.setItem('dforce_contact_inquiries', JSON.stringify([...inquiries, newInquiry]));
      
      setLoading(false);
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        type: 'general',
        district: '',
        businessName: '',
        message: '',
      });
    }, 1200);
  };

  return (
    <div className="relative min-h-screen py-16 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 -z-10 bg-grid-pattern opacity-5 dark:opacity-[0.03]" />
      <div className="absolute top-10 left-10 w-72 h-72 bg-emerald-500/10 dark:bg-emerald-500/5 rounded-full filter blur-3xl" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-teal-500/10 dark:bg-teal-500/5 rounded-full filter blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Get in <span className="bg-gradient-to-r from-emerald-500 to-teal-400 bg-clip-text text-transparent">Touch</span>
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            Have questions about digitalizing your rural shop, hiring local talent, or joining the D-FORCE movement? We are here to support you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Sidebar / Info (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <h2 className="text-2xl font-extrabold mb-6">Inquiry Portals</h2>
              
              <div className="grid gap-4">
                <div className="flex gap-4 p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800">
                  <div className="p-3 rounded-lg bg-emerald-500/10 text-emerald-500 h-fit">
                    <Building className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm">For Rural Merchants</h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                      Request a youth member to visit your shop, create Facebook pages, logo brand sets, and set up WhatsApp catalogs.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800">
                  <div className="p-3 rounded-lg bg-emerald-500/10 text-emerald-500 h-fit">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm">For Youth Applicants</h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                      Inquire about district community meetups, learning course registrations, leaderboard points, and cert unlocks.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800">
                  <div className="p-3 rounded-lg bg-emerald-500/10 text-emerald-500 h-fit">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm">For Corporate Hires</h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                      Partner with D-FORCE to outsource creative campaigns, digital content catalogs, or translate products at scale.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Contact Details */}
            <div className="p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-900/30 border border-zinc-200 dark:border-zinc-800/80 space-y-4">
              <h3 className="font-extrabold text-sm uppercase tracking-wider text-zinc-400">Direct Contact</h3>
              
              <div className="flex items-center gap-3 text-sm">
                <Mail className="w-4 h-4 text-emerald-500" />
                <a href="mailto:info@dforce.lk" className="hover:text-emerald-500 transition-colors">info@dforce.lk</a>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="w-4 h-4 text-emerald-500" />
                <a href="tel:+94112345678" className="hover:text-emerald-500 transition-colors">+94 11 234 5678</a>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="w-4 h-4 text-emerald-500" />
                <span>Level 7, Digital Innovation Hub, Colombo 03, Sri Lanka</span>
              </div>
            </div>
          </div>

          {/* Contact Form (7 cols) */}
          <div className="lg:col-span-7">
            <motion.div 
              layout
              className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 shadow-2xl backdrop-blur-md relative"
            >
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form 
                    key="contact-form"
                    onSubmit={handleSubmit} 
                    className="space-y-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div>
                        <label htmlFor="name" className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2">
                          Your Name *
                        </label>
                        <input
                          id="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                          placeholder="e.g. Ruwan Perera"
                        />
                      </div>

                      {/* Email */}
                      <div>
                        <label htmlFor="email" className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2">
                          Email Address *
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                          placeholder="e.g. ruwan@gmail.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Phone */}
                      <div>
                        <label htmlFor="phone" className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2">
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                          placeholder="e.g. +94 77 123 4567"
                        />
                      </div>

                      {/* Inquiry Type */}
                      <div>
                        <label htmlFor="type" className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2">
                          I am contacting as a *
                        </label>
                        <select
                          id="type"
                          value={formData.type}
                          onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                          className="w-full px-4 py-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm focus:outline-none focus:border-emerald-500 transition-colors text-zinc-800 dark:text-zinc-200"
                        >
                          <option value="general">General Inquirer</option>
                          <option value="merchant">Rural Merchant / Seller</option>
                          <option value="youth">Youth (D-Force Member)</option>
                          <option value="client">Client (Business Hire)</option>
                        </select>
                      </div>
                    </div>

                    {/* Conditional fields based on selection */}
                    <AnimatePresence>
                      {formData.type === 'merchant' && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                        >
                          <div>
                            <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2">
                              Business Name *
                            </label>
                            <input
                              type="text"
                              required
                              value={formData.businessName}
                              onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                              className="w-full px-4 py-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                              placeholder="e.g. Ella Herbals"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2">
                              District *
                            </label>
                            <select
                              value={formData.district}
                              onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                              required
                              className="w-full px-4 py-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm focus:outline-none focus:border-emerald-500 transition-colors text-zinc-800 dark:text-zinc-200"
                            >
                              <option value="">Select District</option>
                              {CORE_DISTRICTS.map(d => (
                                <option key={d} value={d}>{d}</option>
                              ))}
                            </select>
                          </div>
                        </motion.div>
                      )}

                      {formData.type === 'client' && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="grid grid-cols-1 gap-4"
                        >
                          <div>
                            <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2">
                              Company / Organization Name *
                            </label>
                            <input
                              type="text"
                              required
                              value={formData.businessName}
                              onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                              className="w-full px-4 py-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                              placeholder="e.g. Ceylon Exports Ltd"
                            />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2">
                        Details of your Inquiry *
                      </label>
                      <textarea
                        id="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm focus:outline-none focus:border-emerald-500 transition-colors resize-none"
                        placeholder="Write down the details, requirements, or questions here..."
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-500/50 text-white font-bold transition-all shadow-lg shadow-emerald-500/20 cursor-pointer"
                    >
                      {loading ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Submit Inquiry
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div 
                    key="success-message"
                    className="py-12 text-center"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="inline-flex p-4 rounded-full bg-emerald-500/10 text-emerald-500 mb-6">
                      <CheckCircle2 className="w-12 h-12" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">Inquiry Submitted!</h3>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-md mx-auto mb-8">
                      Thank you for contacting D-FORCE. Your message has been routed to our district team coordinator. We will reply via Email/WhatsApp within 24 hours.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-2.5 rounded-lg border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-900 text-sm font-semibold transition-all"
                    >
                      Send another message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
