export default function Footer() {
  const socialLinks = [
    {
      name: 'Instagram',
      href: '#instagram',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
          <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zM17.5 6.5h.01"></path>
        </svg>
      )
    },
    {
      name: 'LinkedIn',
      href: '#linkedin',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"></path>
          <circle cx="4" cy="4" r="2"></circle>
        </svg>
      )
    },
    {
      name: 'Pinterest',
      href: '#pinterest',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.08 3.16 9.42 7.62 11.16-.1-.95-.2-2.4.04-3.43.22-.93 1.4-5.93 1.4-5.93s-.36-.72-.36-1.77c0-1.66.96-2.9 2.17-2.9 1.02 0 1.51.77 1.51 1.68 0 1.03-.65 2.56-.99 3.98-.28 1.19.6 2.16 1.77 2.16 2.12 0 3.76-2.24 3.76-5.48 0-2.87-2.06-4.88-5.01-4.88-3.41 0-5.42 2.56-5.42 5.21 0 1.03.4 2.14.89 2.74.1.12.11.23.08.35-.09.37-.3 1.22-.34 1.39-.06.23-.19.28-.43.17-1.58-.74-2.57-3.05-2.57-4.91 0-4 2.91-7.68 8.39-7.68 4.4 0 7.82 3.14 7.82 7.33 0 4.38-2.76 7.9-6.59 7.9-1.29 0-2.5-1.04-2.5-1.04l-.8 3.05c-.32 1.22-1.18 2.75-1.76 3.69A12 12 0 1012 0z" />
        </svg>
      )
    },
    {
      name: 'Twitter',
      href: '#twitter',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      )
    }
  ];

  const footerLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <footer className="bg-[#0D0D0D] border-t border-white/5 py-16 md:py-24" id="footer">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-16">
        
        {/* Top footer row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-start">
          
          {/* Logo & Description */}
          <div className="md:col-span-6 flex flex-col gap-6">
            <a href="#home" className="flex items-center gap-2 self-start" id="footer-logo">
              <span className="text-xl font-bold tracking-widest text-white uppercase">AURA</span>
              <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
            </a>
            <p className="text-xs md:text-sm text-gray-500 font-light max-w-sm leading-relaxed">
              Merging brutalist spatial minimalism with warm, luxury material palettes. Creating architectural landmarks and sovereign digital identities for visionaries globally.
            </p>

            {/* Social Icons */}
            <div className="flex gap-4" id="footer-social-icons">
              {socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  id={`footer-social-${item.name.toLowerCase()}`}
                  aria-label={`Follow AURA on ${item.name}`}
                  className="p-3 rounded-full border border-white/10 text-gray-400 hover:text-gold hover:border-gold/30 transition-all duration-300"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links Column */}
          <div className="md:col-span-3 flex flex-col gap-6">
            <h4 className="text-[10px] font-bold text-white uppercase tracking-widest">Studio</h4>
            <nav className="flex flex-col gap-3">
              {footerLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  id={`footer-link-${link.name.toLowerCase()}`}
                  className="text-xs md:text-sm text-gray-400 hover:text-gold transition-colors duration-300"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Hours/Disclaimer Column */}
          <div className="md:col-span-3 flex flex-col gap-6">
            <h4 className="text-[10px] font-bold text-white uppercase tracking-widest">Office Hours</h4>
            <p className="text-xs md:text-sm text-gray-400 font-light leading-relaxed">
              Monday – Friday<br />
              09:00 AM – 06:00 PM EST<br />
              <span className="text-gray-600">By consultation only.</span>
            </p>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6 pt-8 border-t border-white/5 text-[10px] font-bold text-gray-600 tracking-wider uppercase">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 text-center sm:text-left">
            <span id="footer-copyright">
              © {new Date().getFullYear()} AURA Studio. All rights reserved.
            </span>
            <div className="flex gap-4">
              <a href="#privacy" id="footer-link-privacy" className="hover:text-gold transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#terms" id="footer-link-terms" className="hover:text-gold transition-colors duration-300">
                Terms & Conditions
              </a>
            </div>
          </div>
          
          {/* Back to top */}
          <a
            href="#home"
            id="footer-back-to-top"
            aria-label="Back to top"
            className="flex items-center gap-2 text-gray-400 hover:text-gold transition-colors duration-300 focus:outline-none"
          >
            Top
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5"></path>
            </svg>
          </a>
        </div>

      </div>
    </footer>
  );
}
