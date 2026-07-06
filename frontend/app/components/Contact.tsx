'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => {
      setStatus('success');
      setForm({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setStatus('idle'), 4000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-[#0A0A0A] border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between gap-10"
          >
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <span className="w-8 h-px bg-gold"></span>
                <span className="text-xs font-semibold tracking-[0.25em] uppercase text-gold">Inquire</span>
              </div>
              <h2 id="contact-title" className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white uppercase leading-tight">
                Let's Build <br />
                Something <br />
                <span className="text-gold font-light italic">Exceptional</span>
              </h2>
              <p className="text-xs md:text-sm text-gray-400 font-light leading-relaxed max-w-sm">
                Have a project in mind, or want to discuss a creative partnership? Reach out to our studio, and our directors will contact you.
              </p>
            </div>

            {/* Studio Details Block */}
            <div className="flex flex-col gap-6 md:gap-8 pt-6 border-t border-white/5" id="contact-info-block">
              {/* Address */}
              <div className="flex gap-4 items-start" id="contact-address">
                <span className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5 text-gold">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"></path>
                  </svg>
                </span>
                <div>
                  <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Studio Address</h4>
                  <p className="text-xs md:text-sm text-gray-300 font-light mt-1 leading-relaxed">
                    100 Travertine Boulevard, Suite 500<br />
                    Design District, NY 10013
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4 items-start" id="contact-phone">
                <span className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5 text-gold">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.824-1.502-5.18-3.858-6.68-6.68l1.293-.97c.362-.272.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"></path>
                  </svg>
                </span>
                <div>
                  <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Direct Line</h4>
                  <p className="text-xs md:text-sm text-gray-300 font-light mt-1">
                    +1 (212) 555-8080
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4 items-start" id="contact-email">
                <span className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5 text-gold">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0l-7.5-4.615a2.25 2.25 0 01-1.07-1.916V6.75"></path>
                  </svg>
                </span>
                <div>
                  <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">General Inquiries</h4>
                  <p className="text-xs md:text-sm text-gray-300 font-light mt-1">
                    directors@aura.studio
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Animated Luxury Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="p-8 md:p-12 rounded-3xl bg-white/[0.01] border border-white/5 shadow-2xl relative">
              <form onSubmit={handleSubmit} className="flex flex-col gap-6" id="contact-form">
                
                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-input-name" className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="contact-input-name"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. John Doe"
                    className="w-full px-5 py-4 bg-white/[0.02] border border-white/10 rounded-xl text-white text-sm placeholder-gray-600 focus:outline-none focus:border-gold/50 transition-colors duration-300"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-input-email" className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="contact-input-email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="e.g. john@example.com"
                    className="w-full px-5 py-4 bg-white/[0.02] border border-white/10 rounded-xl text-white text-sm placeholder-gray-600 focus:outline-none focus:border-gold/50 transition-colors duration-300"
                  />
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-input-phone" className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="contact-input-phone"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="e.g. +1 (212) 555-0199"
                    className="w-full px-5 py-4 bg-white/[0.02] border border-white/10 rounded-xl text-white text-sm placeholder-gray-600 focus:outline-none focus:border-gold/50 transition-colors duration-300"
                  />
                </div>

                {/* Message */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-input-message" className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    Message
                  </label>
                  <textarea
                    id="contact-input-message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Describe your design commission..."
                    className="w-full px-5 py-4 bg-white/[0.02] border border-white/10 rounded-xl text-white text-sm placeholder-gray-600 focus:outline-none focus:border-gold/50 transition-colors duration-300 resize-none"
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    id="contact-btn-submit"
                    disabled={status === 'sending'}
                    className={`w-full py-4 rounded-xl text-xs font-extrabold tracking-wider uppercase transition-all duration-300 ${
                      status === 'sending'
                        ? 'bg-zinc-800 text-gray-500 cursor-not-allowed'
                        : 'bg-gold hover:bg-gold-hover text-black shadow-lg shadow-gold/5'
                    }`}
                  >
                    {status === 'sending' && 'Sending Inquiry...'}
                    {status === 'success' && 'Inquiry Received'}
                    {status === 'idle' && 'Send Message'}
                  </button>
                </div>

                {/* Success Banner with AnimatePresence */}
                <AnimatePresence>
                  {status === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="absolute inset-0 bg-[#0A0A0A]/95 rounded-3xl z-10 flex flex-col items-center justify-center text-center p-8"
                    >
                      <span className="w-12 h-12 rounded-full border border-gold flex items-center justify-center text-gold mb-4">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75 6 6 9-13.5"></path>
                        </svg>
                      </span>
                      <h3 className="text-lg font-bold text-white uppercase tracking-wider mb-2">Inquiry Submitted</h3>
                      <p className="text-xs text-gray-400 font-light max-w-xs leading-relaxed">
                        Thank you for contacting AURA. One of our lead architectural directors will review your brief and respond within 24 hours.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
