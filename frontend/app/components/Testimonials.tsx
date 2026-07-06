'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Testimonials() {
  const testimonialsList = [
    {
      id: 'testimonial-1',
      name: 'Marcus Vance',
      company: 'Vance Development Group',
      review: 'AURA transformed our vision for the luxury seaside residences. Their attention to raw material textures, organic structural grids, and twilight lighting was peerless.',
      rating: 5,
      image: '/image/luxury/client_1.png'
    },
    {
      id: 'testimonial-2',
      name: 'Elena Rostova',
      company: 'Solitude Gallery',
      review: 'The curved white travertine walls and dynamic lightwells designed by AURA elevated our art gallery into a physical masterpiece. Quiet luxury at its absolute finest.',
      rating: 5,
      initials: 'ER'
    },
    {
      id: 'testimonial-3',
      name: 'Harrison Sterling',
      company: 'Sterling Capital',
      review: 'Their visual strategy and brand identity suite captured our high-end consulting aesthetic flawlessly. Their execution of gold foil print collateral is exceptional.',
      rating: 5,
      initials: 'HS'
    }
  ];

  const gridVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
    <section id="testimonials" className="py-24 md:py-32 bg-[#0D0D0D] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center gap-4 mb-16 md:mb-24"
        >
          <div className="flex items-center gap-3">
            <span className="w-8 h-px bg-gold"></span>
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-gold">Endorsements</span>
            <span className="w-8 h-px bg-gold"></span>
          </div>
          <h2 id="testimonials-title" className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white uppercase">
            Client <span className="text-gold font-light italic">Perspectives</span>
          </h2>
          <p className="text-sm text-gray-400 font-light max-w-lg mt-2">
            Reviews from luxury property developers, gallery directors, and high-end enterprise firms.
          </p>
        </motion.div>

        {/* Testimonials Grid (Staggered Entrance) */}
        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          id="testimonials-grid"
        >
          {testimonialsList.map((item) => (
            <motion.div
              key={item.id}
              id={item.id}
              variants={cardVariants}
              className="glass-card p-8 md:p-10 rounded-2xl flex flex-col justify-between gap-8 cursor-default"
            >
              {/* Quote Icon & Rating */}
              <div className="flex justify-between items-center">
                <span className="text-gold opacity-30">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M11.19 12.117c0 2.89-2.281 5.883-5.737 6.924l-.83-1.365c2.14-.819 3.562-2.083 3.562-3.471 0-.76-.538-1.428-1.27-1.428-1.011 0-1.808-.861-1.808-1.9 0-1.401 1.159-2.5 2.766-2.5 1.83 0 3.317 1.636 3.317 3.74zm10.5 0c0 2.89-2.283 5.883-5.739 6.924l-.83-1.365c2.14-.819 3.562-2.083 3.562-3.471 0-.76-.538-1.428-1.27-1.428-1.011 0-1.808-.861-1.808-1.9 0-1.401 1.159-2.5 2.766-2.5 1.83 0 3.317 1.636 3.317 3.74z" />
                  </svg>
                </span>
                
                {/* Rating (Stars) */}
                <div className="flex gap-1">
                  {[...Array(item.rating)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-gold" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>

              {/* Review Text */}
              <p className="text-xs md:text-sm text-gray-300 leading-relaxed font-light italic">
                "{item.review}"
              </p>

              {/* Client Info Block */}
              <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                {item.image ? (
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border border-gold/20 flex-shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="48px"
                      className="object-cover object-center grayscale"
                    />
                  </div>
                ) : (
                  <div className="w-12 h-12 rounded-full bg-[#111111] border border-gold/20 flex items-center justify-center text-gold text-xs font-black tracking-widest flex-shrink-0">
                    {item.initials}
                  </div>
                )}

                <div className="flex flex-col">
                  <span className="text-xs font-bold text-white uppercase tracking-wider">
                    {item.name}
                  </span>
                  <span className="text-[10px] text-gray-500 font-semibold tracking-wide uppercase mt-0.5">
                    {item.company}
                  </span>
                </div>
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
