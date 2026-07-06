'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const faqList = [
    {
      q: 'What is your typical project timeline?',
      a: 'Depending on scale, residential renovations take between 3 to 6 months. High-end bespoke architectural builds from the ground up generally range between 12 to 18 months, inclusive of municipal permits and interior styling phases.'
    },
    {
      q: 'Do you offer full-service contractor coordination?',
      a: 'Yes. We provide complete design-build project management. We source licensed general contractors, supervise physical site construction, audit material deliveries, and maintain regular inspections to safeguard architectural integrity.'
    },
    {
      q: 'How do you source your premium materials?',
      a: 'We work with an exclusive network of boutique quarries, woodmills, and artisans globally. From custom-carved Italian travertine to sustainable French white oak, we inspect and procure every major material slab directly.'
    },
    {
      q: 'Do you accept international project commissions?',
      a: 'Absolutely. While our physical studio is based locally, we take on structural and digital branding commissions globally. We coordinate logistics, site visits, and localized engineering requirements to maintain our standard worldwide.'
    }
  ];

  const toggleFAQ = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-24 md:py-32 bg-[#0D0D0D] overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center gap-4 mb-16 md:mb-20"
        >
          <div className="flex items-center gap-3">
            <span className="w-8 h-px bg-gold"></span>
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-gold">Inquiries</span>
            <span className="w-8 h-px bg-gold"></span>
          </div>
          <h2 id="faq-title" className="text-3xl sm:text-4xl font-bold tracking-tight text-white uppercase">
            Frequently Asked <span className="text-gold font-light italic">Questions</span>
          </h2>
        </motion.div>

        {/* Accordion List */}
        <div className="flex flex-col border-t border-white/5" id="faq-accordion-list">
          {faqList.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="border-b border-white/5"
                id={`faq-item-${idx}`}
              >
                {/* Accordion Header Button */}
                <button
                  onClick={() => toggleFAQ(idx)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${idx}`}
                  id={`faq-btn-${idx}`}
                  className="w-full flex items-center justify-between py-6 text-left text-white hover:text-gold transition-colors duration-300 focus:outline-none group"
                >
                  <span className="text-sm md:text-base font-bold uppercase tracking-wide">
                    {item.q}
                  </span>
                  
                  {/* Rotating Toggle Icon */}
                  <span className="flex-shrink-0 ml-4 p-1 rounded-full border border-white/10 text-gray-400 group-hover:text-gold group-hover:border-gold/30 transition-colors duration-300">
                    <svg
                      className={`w-4 h-4 transform transition-transform duration-300 ${isOpen ? 'rotate-45 text-gold border-gold/30' : 'rotate-0'}`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15"></path>
                    </svg>
                  </span>
                </button>

                {/* Accordion Body with Framer Motion height transitions */}
                <motion.div
                  id={`faq-answer-${idx}`}
                  role="region"
                  aria-labelledby={`faq-btn-${idx}`}
                  initial={false}
                  animate={{
                    height: isOpen ? 'auto' : 0,
                    opacity: isOpen ? 1 : 0
                  }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pb-6 text-xs md:text-sm text-gray-400 font-light leading-relaxed pr-6 md:pr-12">
                    {item.a}
                  </p>
                </motion.div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
