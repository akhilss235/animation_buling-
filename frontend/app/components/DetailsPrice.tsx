'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function DetailsPrice() {
  const [tier, setTier] = useState<'full' | 'fractional' | 'lease'>('full');
  const [form, setForm] = useState({ name: '', contact: '', msg: '' });
  const [success, setSuccess] = useState(false);

  const specifications = [
    { label: 'Total Enclosed Area', val: '640 m² / 6,888 ft²' },
    { label: 'External Terraces & Decks', val: '220 m² / 2,368 ft²' },
    { label: 'Site Elevation Above Sea Level', val: '42 meters' },
    { label: 'Structural Shell', val: 'Low-Carbon Reinforced Concrete' },
    { label: 'Facade Materials', val: 'Roman Travertine, Frameless Low-E Glass' },
    { label: 'Interior Carpentry', val: 'Custom Smoked Walnut & Solid Bronze' },
    { label: 'Energy Self-Sufficiency', val: '100% Solar & Geothermal Integration' }
  ];

  const acquisitionTiers = [
    {
      id: 'full',
      title: 'Full Estate Acquisition',
      price: '$4,850,000',
      label: 'Sovereign Title Deed',
      perks: [
        'Complete deed transfer & structural custody',
        'Original bespoke interior furniture by AURA',
        'Curation of 8 museum-grade architectural sculptures',
        'Lifetime 24/7 estate concierge & maintenance care'
      ]
    },
    {
      id: 'fractional',
      title: 'Fractional Share (10%)',
      price: '$520,000',
      label: 'Co-Ownership Allocation',
      perks: [
        '36 days of annual private residential occupancy',
        'Climate-controlled private vaults for personal artifacts',
        'Prorated estate management and structural maintenance',
        'Transferable equity title and occupancy lease rights'
      ]
    },
    {
      id: 'lease',
      title: 'Annual Seasonal Lease',
      price: '$180,000 / yr',
      label: 'Occupancy Agreement',
      perks: [
        '90 consecutive days of seasonal occupancy rights',
        'Customized stocking of wine vault and pantry options',
        'Full utility, staff, and driver coordinates included',
        'Priority lease renewal rights with locked pricing'
      ]
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      setForm({ name: '', contact: '', msg: '' });
    }, 4000);
  };

  return (
    <section id="details-pricing" className="py-24 md:py-32 bg-[#0D0D0D] border-t border-white/5 relative z-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col gap-4 mb-16 md:mb-24">
          <div className="flex items-center gap-3">
            <span className="w-8 h-px bg-gold"></span>
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-gold">Details & Pricing</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white uppercase">
            Acquisition <span className="text-gold font-light italic">& Layout</span>
          </h2>
          <p className="text-xs md:text-sm text-gray-400 font-light max-w-md">
            Sovereign ownership specifications and financial allocations for the Aura Villa I commission.
          </p>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Layout Specifications */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <h3 className="text-xs font-bold tracking-widest text-gold uppercase">01 / Structural Data</h3>
              <p className="text-sm text-gray-400 font-light leading-relaxed">
                Aura Villa I is built with custom low-carbon concrete and Italian travertine, engineered to maximize thermal massing and naturally diffuse sea winds.
              </p>
            </div>

            {/* Spec List */}
            <div className="flex flex-col border-t border-white/10" id="specifications-list">
              {specifications.map((spec, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center py-4 border-b border-white/5"
                >
                  <span className="text-xs text-gray-500 uppercase font-semibold tracking-wider">
                    {spec.label}
                  </span>
                  <span className="text-xs text-white font-medium tracking-wide">
                    {spec.val}
                  </span>
                </div>
              ))}
            </div>

            {/* Design Blueprint Box */}
            <div className="p-6 rounded-2xl bg-white/[0.01] border border-white/5 flex flex-col gap-4">
              <span className="text-[10px] font-bold tracking-[0.2em] text-gold uppercase">Studio Blueprint Note</span>
              <p className="text-xs text-gray-400 leading-relaxed font-light">
                The villa is oriented 32 degrees south-southwest to naturally capture twilight gradients. Floor-to-ceiling glass tracks are recessed into the concrete ceiling to guarantee absolute architectural boundary omission.
              </p>
            </div>
          </div>

          {/* Right Column: Acquisition Tiers & Booking Form */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <h3 className="text-xs font-bold tracking-widest text-gold uppercase">02 / Financial Allocations</h3>
              <p className="text-sm text-gray-400 font-light leading-relaxed">
                Choose the custody tier matching your residency model. Each allocation receives full property security and localized tax routing assets.
              </p>
            </div>

            {/* Acquisition Tier Selector Buttons */}
            <div className="grid grid-cols-3 gap-2 p-1.5 rounded-xl bg-white/[0.02] border border-white/5">
              {acquisitionTiers.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTier(t.id as any)}
                  className={`py-3 rounded-lg text-[10px] md:text-xs font-bold tracking-wider uppercase transition-all duration-300 ${
                    tier === t.id
                      ? 'bg-gold text-black shadow-md'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {t.id === 'full' ? 'Acquisition' : t.id === 'fractional' ? 'Fractional' : 'Lease'}
                </button>
              ))}
            </div>

            {/* Selected Tier Details Panel */}
            <div className="p-8 rounded-3xl bg-white/[0.01] border border-white/5 flex flex-col gap-6 relative overflow-hidden">
              {/* Highlight badge */}
              <div className="flex justify-between items-start">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-black text-gold tracking-widest uppercase">
                    {acquisitionTiers.find((t) => t.id === tier)?.label}
                  </span>
                  <h4 className="text-xl font-extrabold text-white uppercase tracking-tight">
                    {acquisitionTiers.find((t) => t.id === tier)?.title}
                  </h4>
                </div>
                <span className="text-xl md:text-2xl font-black text-gold tracking-tight font-mono">
                  {acquisitionTiers.find((t) => t.id === tier)?.price}
                </span>
              </div>

              {/* Perks List */}
              <ul className="flex flex-col gap-3.5 border-t border-white/5 pt-6">
                {acquisitionTiers
                  .find((t) => t.id === tier)
                  ?.perks.map((perk, i) => (
                    <li key={i} className="flex gap-3 items-start">
                      <span className="mt-1 flex-shrink-0 w-3 h-3 rounded-full border border-gold/40 flex items-center justify-center">
                        <span className="w-1 h-1 rounded-full bg-gold" />
                      </span>
                      <span className="text-xs text-gray-300 font-light leading-relaxed">
                        {perk}
                      </span>
                    </li>
                  ))}
              </ul>

              {/* Booking/Acquisition Form */}
              <form onSubmit={handleSubmit} className="flex flex-col gap-4 border-t border-white/5 pt-6 mt-2 relative">
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">
                  Initiate Secure Inquiry
                </span>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Private Representative Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 bg-white/[0.02] border border-white/10 rounded-lg text-xs text-white placeholder-gray-600 focus:outline-none focus:border-gold/50 transition-colors"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Secure Email or Telephone"
                    value={form.contact}
                    onChange={(e) => setForm({ ...form, contact: e.target.value })}
                    className="w-full px-4 py-3 bg-white/[0.02] border border-white/10 rounded-lg text-xs text-white placeholder-gray-600 focus:outline-none focus:border-gold/50 transition-colors"
                  />
                </div>
                
                <textarea
                  rows={3}
                  placeholder="Notes regarding representative authorization or escrow timeline..."
                  value={form.msg}
                  onChange={(e) => setForm({ ...form, msg: e.target.value })}
                  className="w-full px-4 py-3 bg-white/[0.02] border border-white/10 rounded-lg text-xs text-white placeholder-gray-600 focus:outline-none focus:border-gold/50 transition-colors resize-none"
                />

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-lg bg-gold hover:bg-gold-hover text-black text-xs font-black tracking-wider uppercase transition-all duration-300"
                >
                  Request Private Acquisition Protocol
                </button>

                {success && (
                  <div className="absolute inset-0 bg-[#121212] rounded-2xl flex flex-col items-center justify-center text-center p-6 z-10">
                    <span className="w-8 h-8 rounded-full border border-gold flex items-center justify-center text-gold mb-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5"></path>
                      </svg>
                    </span>
                    <h5 className="text-xs font-bold text-white uppercase tracking-wider">Protocol Initialized</h5>
                    <p className="text-[10px] text-gray-500 font-light mt-1 max-w-[240px]">
                      Your request has been routed to our directorship desk. A private link will be dispatched shortly.
                    </p>
                  </div>
                )}
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
