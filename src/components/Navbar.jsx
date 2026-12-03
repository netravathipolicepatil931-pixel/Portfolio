import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, ExternalLink, Code2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { personalInfo } from '../data/portfolioData.js';
import { useTheme } from '../context/ThemeContext.jsx';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { theme, setTheme } = useTheme();

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Resume', href: '#resume' },
    { name: 'Contact', href: '#contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        'home',
        'about',
        'skills',
        'projects',
        'github',
        'education',
        'certifications',
        'resume',
        'roadmap',
        'contact'
      ];
      const scrollPosition = window.scrollY + 180;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="fixed top-4 sm:top-5 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-7xl">
      <nav
        className="glass-nav rounded-full px-3.5 sm:px-5 py-2 sm:py-2.5 flex items-center justify-between gap-3 transition-all duration-300"
        aria-label="Primary Navigation"
      >
        {/* NP Monogram & Name */}
        <a
          href="#home"
          className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7655D9] dark:focus-visible:ring-[#9B7BFF] rounded-full shrink-0"
          aria-label="Netravathi Police Patil - Home"
        >
          <div className="w-9 h-9 rounded-xl p-[1px] bg-gradient-to-tr from-[#7655D9] to-[#087EAB] dark:from-[#9B7BFF] dark:to-[#38BDF8] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
            <div className="w-full h-full bg-white dark:bg-[#080B14] rounded-[11px] flex items-center justify-center">
              <span className="font-display text-sm font-bold text-[#172033] dark:text-[#EAF1FF] tracking-wider">
                NP
              </span>
            </div>
          </div>
          <span className="font-display font-semibold text-sm tracking-wide text-[#172033] dark:text-[#EAF1FF] hidden 2xl:inline whitespace-nowrap group-hover:text-[#7655D9] dark:group-hover:text-[#9B7BFF] transition-colors">
            {personalInfo.name}
          </span>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-3 xl:gap-5 text-xs xl:text-sm text-[#64708A] dark:text-[#9AA8BF]">
          {navLinks.map((link) => {
            const isActive =
              activeSection === link.href.substring(1) ||
              (link.href === '#projects' && activeSection === 'github');
            return (
              <a
                key={link.name}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`py-1.5 px-1 transition-colors relative whitespace-nowrap shrink-0 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7655D9] dark:focus-visible:ring-[#9B7BFF] ${
                  isActive
                    ? 'text-[#172033] dark:text-[#EAF1FF] font-semibold'
                    : 'hover:text-[#172033] dark:hover:text-[#EAF1FF]'
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.span
                    layoutId="stitch-nav-dot"
                    className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#087EAB] dark:bg-[#38BDF8]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Right Controls: Theme Toggle, GitHub Button, Mobile Menu Toggle */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Light / Dark Mode Switcher */}
          <div
            role="group"
            aria-label="Theme selection"
            className="inline-flex items-center p-1 rounded-full bg-[#EEF1F8] dark:bg-[#121A2B] border border-[#E1E5EF] dark:border-white/10"
          >
            <button
              type="button"
              onClick={() => setTheme('light')}
              aria-label="Switch to Light Mode"
              aria-pressed={theme === 'light'}
              title="Light Mode"
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7655D9] ${
                theme === 'light'
                  ? 'bg-white text-[#7655D9] shadow-sm border border-[#E1E5EF]'
                  : 'text-[#64708A] dark:text-[#9AA8BF] hover:text-[#172033] dark:hover:text-[#EAF1FF]'
              }`}
            >
              <Sun className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setTheme('dark')}
              aria-label="Switch to Dark Mode"
              aria-pressed={theme === 'dark'}
              title="Dark Mode"
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7BFF] ${
                theme === 'dark'
                  ? 'bg-[#080B14] text-[#38BDF8] shadow-sm border border-white/15'
                  : 'text-[#64708A] dark:text-[#9AA8BF] hover:text-[#172033] dark:hover:text-[#EAF1FF]'
              }`}
            >
              <Moon className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Prominent GitHub Profile Button */}
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Netravathi Police Patil GitHub profile (opens in a new tab)"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] rounded-full text-xs font-mono font-medium text-[#172033] dark:text-[#EAF1FF] bg-[#EEF1F8] dark:bg-[#121A2B] border border-[#E1E5EF] dark:border-white/10 hover:border-[#087EAB] dark:hover:border-[#38BDF8] hover:text-[#087EAB] dark:hover:text-[#38BDF8] transition-all shadow-sm whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087EAB] dark:focus-visible:ring-[#38BDF8]"
          >
            <Code2 className="w-3.5 h-3.5 text-[#087EAB] dark:text-[#38BDF8]" aria-hidden="true" />
            <span>GitHub</span>
            <ExternalLink className="w-3 h-3 opacity-75" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden w-10 h-10 rounded-full bg-[#EEF1F8] dark:bg-[#121A2B] border border-[#E1E5EF] dark:border-white/10 flex items-center justify-center text-[#64708A] dark:text-[#9AA8BF] hover:text-[#172033] dark:hover:text-[#EAF1FF] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7655D9] dark:focus-visible:ring-[#9B7BFF] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="lg:hidden mt-2 p-4 rounded-2xl glass-card flex flex-col space-y-1 font-mono text-sm shadow-2xl max-h-[80vh] overflow-y-auto"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-2.5 px-3 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7655D9] dark:focus-visible:ring-[#9B7BFF] ${
                    isActive
                      ? 'text-[#7655D9] dark:text-[#EAF1FF] bg-[#7655D9]/10 dark:bg-[#9B7BFF]/15 border border-[#7655D9]/25 dark:border-[#9B7BFF]/30 font-semibold'
                      : 'text-[#64708A] dark:text-[#9AA8BF] hover:text-[#172033] dark:hover:text-[#EAF1FF] hover:bg-[#EEF1F8] dark:hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
            <div className="pt-2 mt-1 border-t border-[#E1E5EF] dark:border-white/10 grid grid-cols-2 gap-2">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="text-[#087EAB] dark:text-[#38BDF8] font-semibold py-2.5 px-3 rounded-xl bg-[#EEF1F8] dark:bg-[#080B14] border border-[#E1E5EF] dark:border-white/10 flex items-center justify-center gap-1.5 text-xs"
              >
                <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="text-[#7655D9] dark:text-[#9B7BFF] font-semibold py-2.5 px-3 rounded-xl bg-[#EEF1F8] dark:bg-[#080B14] border border-[#E1E5EF] dark:border-white/10 flex items-center justify-center gap-1.5 text-xs"
              >
                <span>LinkedIn</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
