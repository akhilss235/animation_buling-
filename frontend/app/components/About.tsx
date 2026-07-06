'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function About() {
  const highlights = [
    { title: 'Bespoke Architectural Planning', desc: 'Crafting spatial layouts tailored to site typography and natural light paths.' },
    { title: 'Premium Material Curation', desc: 'Sourcing exclusive travertine, brushed gold, raw concrete, and walnut wood.' },
    { title: 'Client-Centric Collaboration', desc: 'Facilitating an immersive design dialogue from initial discovery to delivery.' }
  ];

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const childVariants = {
    hidden: { opacity: 0, y: 25 },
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
    <section id="about" className="py-24 md:py-32 bg-[#0D0D0D] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Animated Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative h-[400px] sm:h-[500px] lg:h-[600px] w-full rounded-2xl overflow-hidden border border-white/5 shadow-2xl group"
          >
            <div className="absolute inset-0 border border-gold/15 rounded-2xl z-10 pointer-events-none m-3 group-hover:border-gold/30 transition-colors duration-300" />
            <Image
              src="/image/luxury/about_studio.png"
              alt="Minimalist luxury interior studio workspace"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-500"
            />
          </motion.div>

          {/* Right Column: Animated Text & Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-100px' }}
            className="lg:col-span-6 flex flex-col gap-6 md:gap-8"
          >
            {/* Title Block */}
            <motion.div variants={childVariants} className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <span className="w-8 h-px bg-gold"></span>
                <span className="text-xs font-semibold tracking-[0.25em] uppercase text-gold">Who We Are</span>
              </div>
              <h2 id="about-title" className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white uppercase">
                A Synthesis of <br />
                <span className="text-gold font-light italic">Art & Structure</span>
              </h2>
            </motion.div>

            {/* Company Introduction */}
            <motion.p variants={childVariants} id="about-intro" className="text-sm md:text-base text-gray-400 font-light leading-relaxed">
              Founded in 2016, AURA is an international architectural design firm specializing in high-end residential interiors and commercial brand spaces. We operate at the intersection of stark minimalism and comfortable luxury, ensuring every line has a purpose and every space evokes emotion.
            </motion.p>

            {/* Mission */}
            <motion.div variants={childVariants} className="p-6 rounded-2xl bg-white/[0.02] border border-white/5" id="about-mission">
              <h3 className="text-xs font-bold tracking-widest text-gold uppercase mb-2">Our Mission</h3>
              <p className="text-xs md:text-sm text-gray-300 leading-relaxed font-light">
                To elevate the human experience through pure, elegant spatial designs that honor their environment and project a quiet, sovereign beauty.
              </p>
            </motion.div>

            {/* Experience Highlights */}
            <motion.div variants={childVariants} className="flex flex-col gap-4" id="about-highlights">
              <h3 className="text-xs font-bold tracking-widest text-gray-400 uppercase">Studio Competencies</h3>
              <ul className="flex flex-col gap-4">
                {highlights.map((item, idx) => (
                  <li key={idx} className="flex gap-4 items-start">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full border border-gold/30 flex items-center justify-center mt-0.5">
                      <svg className="w-2.5 h-2.5 text-gold" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5"></path>
                      </svg>
                    </span>
                    <div>
                      <h4 className="text-sm font-semibold text-white">{item.title}</h4>
                      <p className="text-xs text-gray-400 font-light mt-0.5">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Download Button */}
            <motion.div variants={childVariants} className="pt-2">
              <a
                href="#download-profile"
                id="about-btn-download"
                className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full border border-gold/30 hover:border-gold text-gold hover:text-white hover:bg-gold/5 text-xs font-bold tracking-wider uppercase transition-all duration-300"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"></path>
                </svg>
                Download Company Profile
              </a>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
