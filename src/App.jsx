import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Education from './components/Education.jsx';
import Certifications from './components/Certifications.jsx';
import GitHubSection from './components/GitHubSection.jsx';
import Goals from './components/Goals.jsx';
import Resume from './components/Resume.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { ArrowUp } from 'lucide-react';
import { motion, AnimatePresence, MotionConfig, useScroll, useSpring, useReducedMotion } from 'motion/react';

export default function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[#F7F8FC] text-[#172033] dark:bg-[#080B14] dark:text-[#EAF1FF] font-body antialiased relative overflow-x-hidden selection:bg-[#7655D9] selection:text-white dark:selection:bg-[#9B7BFF] dark:selection:text-[#080B14] transition-colors duration-200">
          {/* Skip to Main Content for Keyboard Navigation */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-white dark:focus:bg-[#121A2B] focus:text-[#172033] dark:focus:text-[#EAF1FF] focus:border focus:border-[#087EAB] dark:focus:border-[#38BDF8] focus:font-mono focus:text-xs focus:shadow-xl"
          >
            Skip to main content
          </a>

          {/* Subtle Top Scroll Progress Indicator */}
          <motion.div
            aria-hidden="true"
            style={{ scaleX: prefersReducedMotion ? scrollYProgress : smoothProgress }}
            className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#7655D9] via-[#087EAB] to-[#7655D9] dark:from-[#9B7BFF] dark:via-[#38BDF8] dark:to-[#9B7BFF] origin-left z-[60] pointer-events-none"
          />

          {/* Ambient Glow Orbs & Matrix Backdrop */}
          <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
            <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[720px] h-[520px] bg-[#7655D9]/8 dark:bg-[#9B7BFF]/10 rounded-full blur-[150px]" />
            <div className="absolute top-[32%] -left-36 w-[550px] h-[550px] bg-[#087EAB]/7 dark:bg-[#38BDF8]/8 rounded-full blur-[170px]" />
            <div className="absolute top-[68%] -right-36 w-[600px] h-[600px] bg-[#7655D9]/7 dark:bg-[#9B7BFF]/9 rounded-full blur-[180px]" />
            <div className="absolute bottom-8 left-1/4 w-[500px] h-[450px] bg-[#087EAB]/6 dark:bg-[#38BDF8]/7 rounded-full blur-[160px]" />
            <div className="absolute inset-0 bg-[radial-gradient(#7655D9_1px,transparent_1px)] dark:bg-[radial-gradient(#9B7BFF_1px,transparent_1px)] [background-size:36px_36px] opacity-[0.04] dark:opacity-[0.035]" />
          </div>

          {/* FLOATING NAVIGATION BAR */}
          <Navbar />

          {/* MAIN SECTIONS */}
          <main id="main-content" className="relative z-10 w-full">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <GitHubSection />
            <Education />
            <Certifications />
            <Resume />
            <Goals />
            <Contact />
          </main>

          {/* FOOTER */}
          <Footer />

          {/* Subtle Floating Back to Top Trigger */}
          <AnimatePresence>
            {showScrollTop && (
              <motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={scrollToTop}
                className="fixed bottom-6 right-6 z-40 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-white hover:bg-[#EEF1F8] dark:bg-[#121A2B] dark:hover:bg-[#1c2942] border border-[#087EAB]/35 dark:border-[#38BDF8]/40 text-[#087EAB] dark:text-[#38BDF8] shadow-xl transition-all hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7655D9] dark:focus-visible:ring-[#9B7BFF] cursor-pointer"
                aria-label="Scroll back to top"
              >
                <ArrowUp className="w-4 h-4" aria-hidden="true" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </MotionConfig>
    </ThemeProvider>
  );
}
