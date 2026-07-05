export default function TrustedCompanies() {
  return (
    <section className="bg-[#0A0A0A] py-12 border-y border-white/5" id="trusted-companies">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <p className="text-[10px] md:text-xs font-semibold tracking-[0.3em] text-center text-gray-500 uppercase mb-8">
          Featured & Published In
        </p>
        
        <div className="flex flex-wrap items-center justify-center gap-12 md:gap-16 lg:gap-24 opacity-60">
          {/* Logo 1: Architectural Digest */}
          <div className="flex items-center gap-1.5 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-pointer" id="company-logo-ad">
            <span className="text-sm md:text-base font-extrabold tracking-[0.25em] text-white">ARCHITECTURAL</span>
            <span className="text-xs px-1 bg-gold text-black font-extrabold">DIGEST</span>
          </div>

          {/* Logo 2: Dezeen */}
          <div className="flex items-center grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-pointer font-sans" id="company-logo-dezeen">
            <span className="text-lg md:text-xl font-black tracking-tighter text-white">de</span>
            <span className="text-lg md:text-xl font-bold tracking-tighter text-gold">zeen</span>
          </div>

          {/* Logo 3: Dwell */}
          <div className="flex items-center grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-pointer" id="company-logo-dwell">
            <span className="text-base md:text-lg font-serif font-semibold tracking-wide text-white italic">dwell</span>
          </div>

          {/* Logo 4: Wallpaper* */}
          <div className="flex items-center gap-0.5 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-pointer" id="company-logo-wallpaper">
            <span className="text-sm md:text-base font-semibold tracking-[0.1em] text-white uppercase">Wallpaper</span>
            <span className="text-gold font-bold text-sm">*</span>
          </div>

          {/* Logo 5: Frame */}
          <div className="flex items-center grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-pointer" id="company-logo-frame">
            <span className="text-base md:text-lg font-mono font-bold tracking-widest text-white">FRAME</span>
          </div>
        </div>
      </div>
    </section>
  );
}
