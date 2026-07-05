import type { Metadata, Viewport } from 'next';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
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
    <div className="bg-[#0D0D0D] text-[#F5F5F7] min-h-screen flex flex-col font-sans antialiased selection:bg-gold selection:text-black">
      {/* Navigation Header */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-grow">
        {/* 1. Hero Section (Static) */}
        <Hero />

        {/* 2. Trusted Companies */}
        <TrustedCompanies />

        {/* 3. About Section */}
        <About />

        {/* 4. Services Section */}
        <Services />

        {/* 5. Featured Projects */}
        <Projects />

        {/* 6. Work Process Timeline */}
        <Process />

        {/* 7. Testimonials */}
        <Testimonials />

        {/* 8. Skills & Expertise */}
        <Skills />

        {/* 9. FAQ Accordion */}
        <FAQ />

        {/* 10. Contact Section & Form */}
        <Contact />
      </main>

      {/* Footer Section */}
      <Footer />
    </div>
  );
}

