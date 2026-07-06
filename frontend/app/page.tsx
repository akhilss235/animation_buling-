import type { Metadata, Viewport } from 'next';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DetailsPrice from './components/DetailsPrice';
import TrustedCompanies from './components/TrustedCompanies';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Skills from './components/Skills';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'AURA | Premium Architectural & Interior Design Studio',
  description: 'Merging brutalist spatial minimalism with warm, luxury material palettes. Creating architectural landmarks and sovereign digital identities for visionaries globally.',
  keywords: 'architecture, interior design, luxury branding, brutalist architecture, minimal interior, bespoke furniture',
  authors: [{ name: 'AURA Studio' }],
  robots: 'index, follow'
};


export default function Home() {
  return (
    <div className="bg-[#0D0D0D] text-[#F5F5F7] min-h-screen flex flex-col font-sans antialiased selection:bg-gold selection:text-black selection:bg-gold/80">
      {/* Navigation Header */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-grow">
        {/* 1. Immersive Scroll-Scrubbed Hero Section */}
        <Hero />

        {/* 2. Custom Details & Pricing Brochure Section */}
        <DetailsPrice />

        {/* 3. Trusted Companies */}
        <TrustedCompanies />

        {/* 4. About Section */}
        <About />

        {/* 5. Services Section */}
        <Services />

        {/* 6. Featured Projects */}
        <Projects />

        {/* 7. Work Process Timeline */}
        <Process />

        {/* 8. Testimonials */}
        <Testimonials />

        {/* 9. Skills & Expertise */}
        <Skills />

        {/* 10. FAQ Accordion */}
        <FAQ />

        {/* 11. Contact Section & Form */}
        <Contact />
      </main>

      {/* Footer Section */}
      <Footer />
    </div>
  );
}


