export default function Skills() {
  const skillsList = [
    { name: 'Branding', value: 95 },
    { name: 'UI Design', value: 90 },
    { name: 'React', value: 85 },
    { name: 'Next.js', value: 90 },
    { name: 'Figma', value: 95 },
    { name: 'Motion Design', value: 80 }
  ];

  return (
    <section id="skills" className="py-24 md:py-32 bg-[#0A0A0A] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Title */}
        <div className="flex flex-col items-center text-center gap-4 mb-16 md:mb-24">
          <div className="flex items-center gap-3">
            <span className="w-8 h-px bg-gold"></span>
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-gold">Capabilities</span>
            <span className="w-8 h-px bg-gold"></span>
          </div>
          <h2 id="skills-title" className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white uppercase">
            Skills & <span className="text-gold font-light italic">Expertise</span>
          </h2>
          <p className="text-sm text-gray-400 font-light max-w-lg mt-2">
            A reflection of our multi-disciplinary fluency in structural graphics, engineering, and spatial movement.
          </p>
        </div>

        {/* Progress Bars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 md:gap-y-10 max-w-4xl mx-auto" id="skills-grid">
          {skillsList.map((skill) => (
            <div
              key={skill.name}
              id={`skill-bar-${skill.name.toLowerCase().replace('.', '')}`}
              className="flex flex-col gap-3"
            >
              {/* Name & Value labels */}
              <div className="flex justify-between items-end">
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  {skill.name}
                </span>
                <span className="text-xs font-semibold text-gold font-mono">
                  {skill.value}%
                </span>
              </div>

              {/* Progress Bar Track */}
              <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden relative">
                {/* Gold Progress Fill */}
                <div
                  className="h-full bg-gold rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${skill.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
