import React from 'react';
import { ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/portfolioData.js';

export default function Footer() {
  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer className="bg-white dark:bg-[#080B14] border-t border-[#E1E5EF] dark:border-white/5 relative z-10 transition-colors duration-200">
      <div className="w-full py-12 px-6 md:px-12 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand & Tagline */}
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <a
            href="#home"
            aria-label="Go to top of page"
            className="w-10 h-10 rounded-lg bg-[#EEF1F8] dark:bg-[#121A2B] border border-[#E1E5EF] dark:border-white/10 flex items-center justify-center font-display text-xs font-bold text-[#172033] dark:text-[#EAF1FF] hover:border-[#7655D9] dark:hover:border-[#9B7BFF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087EAB] dark:focus-visible:ring-[#38BDF8]"
          >
            NP
          </a>
          <div>
            <span className="font-display font-semibold text-sm text-[#172033] dark:text-[#EAF1FF] block">
              {personalInfo.name}
            </span>
            <p className="font-body text-xs text-[#64708A] dark:text-[#9AA8BF]">
              {personalInfo.subheadline}
            </p>
          </div>
        </div>

        {/* Quick Navigation & Socials */}
        <nav aria-label="Footer social and navigation links" className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 font-mono text-xs text-[#64708A] dark:text-[#9AA8BF]">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile (opens in a new tab)"
            className="min-h-[40px] inline-flex items-center px-2 hover:text-[#087EAB] dark:hover:text-[#38BDF8] transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087EAB] dark:focus-visible:ring-[#38BDF8]"
          >
            GitHub
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile (opens in a new tab)"
            className="min-h-[40px] inline-flex items-center px-2 hover:text-[#087EAB] dark:hover:text-[#38BDF8] transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087EAB] dark:focus-visible:ring-[#38BDF8]"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            aria-label={`Send email to ${personalInfo.email}`}
            className="min-h-[40px] inline-flex items-center px-2 hover:text-[#087EAB] dark:hover:text-[#38BDF8] transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087EAB] dark:focus-visible:ring-[#38BDF8]"
          >
            Email
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-2.5 text-[#087EAB] dark:text-[#38BDF8] hover:underline font-semibold cursor-pointer rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087EAB] dark:focus-visible:ring-[#38BDF8]"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </nav>
      </div>

      {/* Copyright */}
      <div className="border-t border-[#E1E5EF] dark:border-white/5 py-4 px-6 text-center">
        <p className="font-mono text-[11px] text-[#64708A] dark:text-[#9AA8BF]/85">
          © {new Date().getFullYear()} Netravathi Police Patil • REVA University CSE (AI &amp; ML), Bengaluru.
        </p>
      </div>
    </footer>
  );
}
