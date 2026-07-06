'use client';

import { motion } from 'framer-motion';

export default function Services() {
  const servicesList = [
    {
      id: 'service-interior',
      title: 'Interior Design',
      desc: 'Sophisticated interior environments blending premium raw materials, spatial fluidity, and customized bespoke furniture.',
      icon: (
        <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h5.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3.75h.008v.008h-.008V3.75Z"></path>
        </svg>
      )
    },
    {
      id: 'service-architecture',
      title: 'Architecture',
      desc: 'High-end brutalist concrete and glass structural designs integrated harmoniously with their natural topological settings.',
      icon: (
        <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21V3m0 18H3.75a1.5 1.5 0 0 1-1.5-1.5V12a1.5 1.5 0 0 1 1.5-1.5H12m0 10.5H20.25a1.5 1.5 0 0 0 1.5-1.5V12a1.5 1.5 0 0 0-1.5-1.5H12M3 10.5l9-7.5 9 7.5"></path>
        </svg>
      )
    },
    {
      id: 'service-branding',
      title: 'Brand Identity',
      desc: 'Exclusive, publication-grade brand development, minimalist logos, premium stationery mockups, and typography curation.',
      icon: (
        <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.4 2.245 4.5 4.5 0 0 0 8.4-2.245c0-.399-.078-.78-.22-1.128Zm0 0a15.998 15.998 0 0 0 3.388-1.62m-5.012 4.512a15.99 15.99 0 0 1-3.388-1.62m12.012 1.62a15.99 15.99 0 0 0 3.388-1.62m-5.012 4.512a15.99 15.99 0 0 1-3.388-1.62M18 10.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0Z"></path>
        </svg>
      )
    },
    {
      id: 'service-uiux',
      title: 'UI/UX Design',
      desc: 'Premium, tactile, and highly responsive user interfaces inspired by Swiss graphic grids and organic hardware aesthetics.',
      icon: (
        <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25m18 0A2.25 2.25 0 0 0 18.75 3H5.25A2.25 2.25 0 0 0 3 5.25m18 0V12a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 12V5.25"></path>
        </svg>
      )
    },
    {
      id: 'service-development',
      title: 'Web Development',
      desc: 'Production-ready Next.js web experiences featuring robust architectures, blazing-fast speed, and pixel-perfect responsiveness.',
      icon: (
        <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5"></path>
        </svg>
      )
    },
    {
      id: 'service-strategy',
      title: 'Creative Strategy',
      desc: 'Comprehensive market positioning, digital mapping, and design audit advisory to elevate startups to premium luxury levels.',
      icon: (
        <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"></path>
        </svg>
      )
    }
  ];

  const gridVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <section id="services" className="py-24 md:py-32 bg-[#0A0A0A] border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center gap-4 mb-16 md:mb-24"
        >
          <div className="flex items-center gap-3">
            <span className="w-8 h-px bg-gold"></span>
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-gold">Our Offerings</span>
            <span className="w-8 h-px bg-gold"></span>
          </div>
          <h2 id="services-title" className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white uppercase">
            Bespoke Creative <span className="text-gold font-light italic">Services</span>
          </h2>
          <p className="text-sm text-gray-400 font-light max-w-lg mt-2">
            Tailored capabilities engineered to deliver architectural coherence and premium brand communication.
          </p>
        </motion.div>

        {/* Services Grid (Staggered Entrance) */}
        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          id="services-grid"
        >
          {servicesList.map((service) => (
            <motion.div
              key={service.id}
              id={service.id}
              variants={cardVariants}
              className="glass-card hover:-translate-y-1.5 p-8 md:p-10 rounded-2xl flex flex-col items-start gap-6 cursor-pointer"
            >
              {/* Icon Container */}
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-center">
                {service.icon}
              </div>

              {/* Title & Description */}
              <div className="flex flex-col gap-3">
                <h3 className="text-lg font-bold text-white tracking-wide uppercase group-hover:text-gold transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-xs md:text-sm text-gray-400 font-light leading-relaxed">
                  {service.desc}
                </p>
              </div>

              {/* Learn More link */}
              <span className="text-[10px] md:text-xs font-semibold tracking-wider text-gold uppercase flex items-center gap-1.5 mt-auto pt-4 group">
                Service Details
                <svg className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"></path>
                </svg>
              </span>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
