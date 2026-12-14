import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { AuthenticityCta } from './components/AuthenticityCta';
import { Footer } from './components/Footer';
import { Gallery } from './components/Gallery';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { Navbar } from './components/Navbar';
import { ProductShowcase } from './components/ProductShowcase';
import { Story } from './components/Story';
import { WhyUs } from './components/WhyUs';

export function App() {
  // Initialize Lenis smooth scroll unless user prefers reduced motion
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    // Smooth anchor links via Lenis with sticky header offset
    const handleAnchorClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest('a[href^="#"]');
      if (!target) return;
      const hash = target.getAttribute('href');
      if (!hash || hash === '#') return;
      const destination = document.querySelector(hash);
      if (destination instanceof HTMLElement) {
        event.preventDefault();
        lenis.scrollTo(destination, { offset: -76 });
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener('click', handleAnchorClick);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full overflow-x-hidden bg-[#FFF9F2] text-[#2D1810]">
        <a href="#main-content" className="skip-link">
          Langsung ke konten utama
        </a>

        <Navbar />

        <main id="main-content" className="w-full">
          <Hero />
          <Story />
          <Marquee />
          <WhyUs />
          <Gallery />
          <ProductShowcase />
          <AuthenticityCta />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
