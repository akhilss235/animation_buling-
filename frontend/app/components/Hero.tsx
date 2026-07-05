import Image from 'next/image';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-start overflow-hidden bg-[#0D0D0D] pt-24"
    >
      {/* Background Image Container (Right aligned) */}
      <div className="absolute inset-y-0 right-0 w-full lg:w-7/12 h-full z-0">
        <Image
          src="/image/luxury/hero_villa.png"
          alt="Premium Luxury Brutalist Concrete and Glass Villa"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="object-cover object-center opacity-80"
        />
        {/* Subtle vignette/fade at bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-transparent z-10" />
      </div>

      {/* Dark gradient overlay from left to right */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D] via-[#0D0D0D] via-40% lg:via-55% lg:to-[#0D0D0D]/10 to-transparent z-10" />

      {/* Hero Content (Left aligned) */}
      <div className="relative max-w-7xl mx-auto px-6 md:px-12 w-full z-20 pt-12 pb-16">
        <div className="max-w-2xl lg:max-w-xl xl:max-w-2xl flex flex-col gap-6 lg:gap-8">
          {/* Small subtitle */}
          <div className="flex items-center gap-3">
            <span className="w-8 h-px bg-gold"></span>
            <span
              id="hero-subtitle"
              className="text-xs md:text-sm font-semibold tracking-[0.25em] uppercase text-gold"
            >
              Aura Design Studio
            </span>
          </div>

          {/* Large luxury heading */}
          <h1
            id="hero-title"
            className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-extrabold tracking-tight text-white leading-[1.08] uppercase"
          >
            Crafting <br />
            <span className="text-gold">Sovereign</span> <br />
            Spaces
          </h1>

          {/* Supporting paragraph */}
          <p
            id="hero-description"
            className="text-sm md:text-base text-gray-400 leading-relaxed font-light max-w-lg"
          >
            We merge brutalist architectural minimalism with warm luxury interior aesthetics. 
            Creating highly-curated residences, boutiques, and digital identities for visionaries 
            who appreciate the beauty of pure forms.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#contact"
              id="hero-cta-primary"
              className="px-8 py-3.5 rounded-full bg-gold hover:bg-gold-hover text-black text-xs font-bold tracking-wider uppercase transition-all duration-300 shadow-lg shadow-gold/10"
            >
              Initiate Project
            </a>
            <a
              href="#projects"
              id="hero-cta-secondary"
              className="px-8 py-3.5 rounded-full border border-white/20 hover:border-gold/50 text-white text-xs font-bold tracking-wider uppercase hover:bg-white/5 transition-all duration-300"
            >
              View Portfolio
            </a>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-3 gap-3 md:gap-6 pt-8 md:pt-12 border-t border-white/5 mt-4">
            <div className="flex flex-col gap-1 md:gap-2" id="hero-stat-experience">
              <span className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                10+
              </span>
              <span className="text-[10px] md:text-xs font-semibold tracking-wider text-gray-500 uppercase">
                Years Experience
              </span>
            </div>
            <div className="flex flex-col gap-1 md:gap-2" id="hero-stat-completed">
              <span className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-gold tracking-tight">
                150+
              </span>
              <span className="text-[10px] md:text-xs font-semibold tracking-wider text-gray-500 uppercase">
                Projects Completed
              </span>
            </div>
            <div className="flex flex-col gap-1 md:gap-2" id="hero-stat-clients">
              <span className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                50+
              </span>
              <span className="text-[10px] md:text-xs font-semibold tracking-wider text-gray-500 uppercase">
                Happy Clients
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
