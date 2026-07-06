'use client';

import { motion } from 'framer-motion';

export default function Process() {
  const stepsList = [
    {
      num: '01',
      title: 'Discovery',
      desc: 'We map site topology, audit architectural conditions, and interview client aspirations.',
      icon: (
        <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 15.75l-2.489-2.489m0 0a3.375 3.375 0 10-4.773-4.773 3.375 3.375 0 004.774 4.774zM21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
      )
    },
    {
      num: '02',
      title: 'Planning',
      desc: 'Developing blueprints, detailing specifications, and securing regulatory documentation.',
      icon: (
        <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5.586a1 1 0 0 1 .707.293l5.414 5.414a1 1 0 0 1 .293.707V19a2 2 0 0 1-2 2z"></path>
        </svg>
      )
    },
    {
      num: '03',
      title: 'Design',
      desc: 'Refining 3D renders, physical moodboards, and engineering structures to absolute scale.',
      icon: (
        <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.4 2.245 4.5 4.5 0 0 0 8.4-2.245c0-.399-.078-.78-.22-1.128Zm0 0a15.998 15.998 0 0 0 3.388-1.62m-5.012 4.512a15.99 15.99 0 0 1-3.388-1.62m12.012 1.62a15.99 15.99 0 0 0 3.388-1.62m-5.012 4.512a15.99 15.99 0 0 1-3.388-1.62M18 10.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0Z"></path>
        </svg>
      )
    },
    {
      num: '04',
      title: 'Development',
      desc: 'Physical construction execution and digital development alignment in high precision.',
      icon: (
        <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 9.75L16.5 12l-2.25 2.25m-4.5 0L7.5 12l2.25-2.25M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z"></path>
        </svg>
      )
    },
    {
      num: '05',
      title: 'Delivery',
      desc: 'Meticulous site inspection, detail hand-over, and long-term project support launch.',
      icon: (
        <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0110.5 21a3.745 3.745 0 01-3.296-1.043 3.745 3.745 0 01-3.296-1.043A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.745 3.745 0 013.296-1.043A3.745 3.745 0 0113.5 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z"></path>
        </svg>
      )
    }
  ];

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.12
      }
    }
  };

  const nodeVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    show: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <section id="process" className="py-24 md:py-32 bg-[#0A0A0A] border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center gap-4 mb-20 md:mb-28"
        >
          <div className="flex items-center gap-3">
            <span className="w-8 h-px bg-gold"></span>
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-gold">Our Blueprint</span>
            <span className="w-8 h-px bg-gold"></span>
          </div>
          <h2 id="process-title" className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white uppercase">
            Work <span className="text-gold font-light italic">Process</span>
          </h2>
          <p className="text-sm text-gray-400 font-light max-w-lg mt-2">
            A linear progression of high-integrity checkpoints designed to assure architectural excellence.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative" id="process-timeline">
          {/* Horizontal Connecting Line (Desktop) with grow animation */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block absolute top-[44px] left-[5%] right-[5%] h-px bg-gradient-to-r from-gold/5 via-gold/30 to-gold/5 z-0 origin-left"
          />

          {/* Timeline Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8 relative z-10"
          >
            {stepsList.map((step) => (
              <motion.div
                key={step.num}
                id={`process-step-${step.num}`}
                variants={nodeVariants}
                className="flex flex-col items-center lg:items-start text-center lg:text-left gap-4 group"
              >
                {/* Timeline Node & Icon */}
                <div className="relative">
                  <div className="w-[88px] h-[88px] rounded-full bg-[#111111] border border-white/5 flex items-center justify-center group-hover:border-gold/50 transition-colors duration-300 shadow-xl">
                    <div className="w-[72px] h-[72px] rounded-full bg-[#0D0D0D] border border-white/5 flex items-center justify-center">
                      {step.icon}
                    </div>
                  </div>
                  <span className="absolute -top-1.5 -right-1.5 bg-gold text-black text-[10px] font-black w-6 h-6 rounded-full flex items-center justify-center shadow-md">
                    {step.num}
                  </span>
                </div>

                {/* Text Content */}
                <div className="flex flex-col gap-2 pt-2">
                  <h3 className="text-base font-bold text-white uppercase tracking-wider group-hover:text-gold transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-xs text-gray-400 font-light leading-relaxed max-w-[240px]">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}
