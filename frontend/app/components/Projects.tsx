'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Projects() {
  const projectsList = [
    {
      id: 'project-1',
      title: 'Aura Cliff Residence',
      category: 'Architecture',
      desc: 'A brutalist concrete villa resting on a sheer cliffside overlooking the Aegean sea. Embraces raw natural stone and seamless floor-to-ceiling glass.',
      image: '/image/luxury/project_residence.png'
    },
    {
      id: 'project-2',
      title: 'Solitude Art Gallery',
      category: 'Interior Design',
      desc: 'An organic curved exhibition space in travertine stone and terrazzo. Uses architectural lightwells to cast dramatics spotlights on minimalist sculptures.',
      image: '/image/luxury/project_gallery.png'
    },
    {
      id: 'project-3',
      title: 'Nocturnal Studio Identity',
      category: 'Brand Design',
      desc: 'A complete branding suite featuring custom grid typography and copper foil embossed print collateral for a premium design consultancy.',
      image: '/image/luxury/project_branding.png'
    }
  ];

  const gridVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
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
    <section id="projects" className="py-24 md:py-32 bg-[#0D0D0D] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 md:mb-24"
        >
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <span className="w-8 h-px bg-gold"></span>
              <span className="text-xs font-semibold tracking-[0.25em] uppercase text-gold">Portfolio</span>
            </div>
            <h2 id="projects-title" className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white uppercase">
              Featured <span className="text-gold font-light italic">Projects</span>
            </h2>
          </div>
          <p className="text-xs md:text-sm text-gray-400 font-light max-w-sm">
            Explore a curated selection of our work across structural design, premium interiors, and digital identities.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          id="projects-grid"
        >
          {projectsList.map((project) => (
            <motion.div
              key={project.id}
              id={project.id}
              variants={cardVariants}
              className="flex flex-col bg-white/[0.01] border border-white/5 rounded-2xl overflow-hidden hover:border-gold/20 transition-all duration-300 group cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300 z-10" />
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>

              {/* Card Body */}
              <div className="p-6 md:p-8 flex flex-col flex-grow gap-4">
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] font-bold tracking-[0.2em] text-gold uppercase">
                    {project.category}
                  </span>
                  <h3 className="text-lg md:text-xl font-bold text-white tracking-wide uppercase group-hover:text-gold transition-colors duration-300">
                    {project.title}
                  </h3>
                </div>

                <p className="text-xs md:text-sm text-gray-400 font-light leading-relaxed">
                  {project.desc}
                </p>

                {/* View Project Button */}
                <div className="pt-2 mt-auto">
                  <span
                    id={`${project.id}-btn-view`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 group-hover:border-gold/50 text-white group-hover:text-gold text-[10px] font-bold tracking-wider uppercase hover:bg-gold/5 transition-all duration-300"
                  >
                    View Project
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25"></path>
                    </svg>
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
