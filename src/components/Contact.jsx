import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  AtSign,
  Copy,
  Check,
  Mail,
  Share2,
  Code2,
  MapPin,
  AlertCircle,
  ArrowUpRight,
  GraduationCap
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData.js';

export default function Contact() {
  const [copyStatus, setCopyStatus] = useState('idle');

  const handleCopyEmail = async () => {
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(personalInfo.email);
      setCopyStatus('copied');
      setTimeout(() => setCopyStatus('idle'), 2600);
    } catch {
      setCopyStatus('error');
      setTimeout(() => setCopyStatus('idle'), 4000);
    }
  };

  return (
    <section
      className="py-20 sm:py-24 px-5 sm:px-6 md:px-12 max-w-7xl mx-auto border-t border-[#E1E5EF] dark:border-white/5 relative scroll-mt-24"
      id="contact"
    >
      {/* Ambient Glow Behind Contact */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 bg-[#7655D9]/8 dark:bg-[#9B7BFF]/10 rounded-full blur-[140px] pointer-events-none"
        aria-hidden="true"
      />

      {/* Section Header */}
      <div className="flex flex-col space-y-2 mb-10 sm:mb-12 text-center items-center relative z-10">
        <div className="flex items-center gap-2 font-mono text-xs text-[#087EAB] dark:text-[#38BDF8] tracking-widest uppercase">
          <AtSign className="w-4 h-4 text-[#087EAB] dark:text-[#38BDF8]" aria-hidden="true" />
          <span>09 / CONTACT</span>
        </div>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#172033] dark:text-[#EAF1FF] max-w-2xl">
          Let&apos;s Connect.
        </h2>
        <p className="font-body text-sm md:text-base text-[#64708A] dark:text-[#9AA8BF] max-w-xl">
          I welcome opportunities to connect with recruiters, hiring managers, professors, and fellow developers regarding AI/ML internships, academic projects, and software engineering collaborations.
        </p>
      </div>

      {/* Clean Bento Contact Grid (No Nonfunctional Form) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch relative z-10">
        {/* Left: Direct Contact Message & Primary Email CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-6 glass-card rounded-2xl p-6 md:p-8 flex flex-col justify-between space-y-6"
        >
          <div className="space-y-4">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#7655D9] dark:text-[#9B7BFF] block">
              OPEN FOR CONVERSATIONS
            </span>
            <h3 className="font-display text-2xl font-bold text-[#172033] dark:text-[#EAF1FF]">
              Get in Touch Directly
            </h3>
            <p className="font-body text-sm md:text-base text-[#64708A] dark:text-[#9AA8BF] leading-relaxed">
              The fastest way to reach me is via email. Whether you are reviewing my portfolio for an internship, technical interview, or project collaboration, feel free to reach out directly.
            </p>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
              <div className="p-3.5 rounded-xl bg-[#EEF1F8] dark:bg-[#080B14] border border-[#E1E5EF] dark:border-white/10 flex items-center gap-2.5 text-[#172033] dark:text-[#EAF1FF]">
                <GraduationCap className="w-4 h-4 text-[#7655D9] dark:text-[#9B7BFF] shrink-0" aria-hidden="true" />
                <span>REVA University • {personalInfo.expectedGraduation}</span>
              </div>
              <div className="p-3.5 rounded-xl bg-[#EEF1F8] dark:bg-[#080B14] border border-[#E1E5EF] dark:border-white/10 flex items-center gap-2.5 text-[#64708A] dark:text-[#9AA8BF]">
                <MapPin className="w-4 h-4 text-[#087EAB] dark:text-[#38BDF8] shrink-0" aria-hidden="true" />
                <span>Bengaluru, India</span>
              </div>
            </div>

            <a
              href={`mailto:${personalInfo.email}?subject=${encodeURIComponent('Connecting via Portfolio - Netravathi Police Patil')}`}
              className="w-full py-3.5 px-6 min-h-[48px] rounded-xl font-mono text-xs font-semibold uppercase tracking-wider bg-[#7655D9] hover:bg-[#6444C7] dark:bg-gradient-to-r dark:from-[#9B7BFF] dark:to-[#7f5af0] text-white dark:text-[#080B14] shadow-lg shadow-[#7655D9]/20 dark:shadow-[#9B7BFF]/25 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087EAB] dark:focus-visible:ring-[#38BDF8]"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Send Email</span>
            </a>
          </div>
        </motion.div>

        {/* Right: Clickable Email + Copy, GitHub, and LinkedIn Cards */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.4, delay: 0.08 }}
          className="lg:col-span-6 space-y-4 flex flex-col justify-between"
        >
          {/* Email Address Card */}
          <div className="glass-card rounded-2xl p-6 border-[#087EAB]/25 dark:border-[#38BDF8]/30">
            <span className="font-mono text-[10px] text-[#087EAB] dark:text-[#38BDF8] uppercase tracking-widest block mb-2.5">
              EMAIL ADDRESS
            </span>
            <div className="p-3 rounded-xl bg-[#EEF1F8] dark:bg-[#080B14] border border-[#E1E5EF] dark:border-white/10 flex items-center justify-between gap-2.5">
              <a
                href={`mailto:${personalInfo.email}`}
                className="font-mono text-xs sm:text-sm text-[#172033] dark:text-[#EAF1FF] hover:text-[#087EAB] dark:hover:text-[#38BDF8] transition-colors truncate"
              >
                {personalInfo.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="shrink-0 px-3 py-2 min-h-[38px] rounded-lg bg-white hover:bg-[#F7F8FC] dark:bg-[#121A2B] dark:hover:bg-[#1a253d] text-[#087EAB] dark:text-[#38BDF8] hover:text-[#172033] dark:hover:text-white transition-all flex items-center gap-1.5 font-mono text-xs border border-[#E1E5EF] dark:border-white/10 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087EAB] dark:focus-visible:ring-[#38BDF8]"
                aria-label="Copy email address to clipboard"
              >
                {copyStatus === 'copied' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                  </>
                ) : copyStatus === 'error' ? (
                  <>
                    <AlertCircle className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" aria-hidden="true" />
                    <span className="text-rose-600 dark:text-rose-400">Failed</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <div aria-live="polite" className="mt-2 min-h-[16px]">
              {copyStatus === 'copied' && (
                <p className="font-mono text-[11px] text-emerald-700 dark:text-emerald-400">
                  Copied {personalInfo.email} to clipboard.
                </p>
              )}
              {copyStatus === 'error' && (
                <p className="font-mono text-[11px] text-rose-600 dark:text-rose-400">
                  Clipboard access blocked. Please click or copy the email directly.
                </p>
              )}
            </div>
          </div>

          {/* LinkedIn Card */}
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card rounded-2xl p-5 flex items-center justify-between hover:border-[#7655D9]/50 dark:hover:border-[#9B7BFF]/50 transition-all duration-200 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7655D9] dark:focus-visible:ring-[#9B7BFF]"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#7655D9]/10 dark:bg-[#9B7BFF]/10 text-[#7655D9] dark:text-[#9B7BFF] flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
                <Share2 className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold text-[#172033] dark:text-[#EAF1FF]">
                  LinkedIn Profile
                </h3>
                <p className="font-body text-xs text-[#64708A] dark:text-[#9AA8BF]">
                  Connect for academic, internship &amp; interview inquiries
                </p>
              </div>
            </div>
            <ArrowUpRight
              className="w-4 h-4 text-[#7655D9] dark:text-[#9B7BFF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
              aria-hidden="true"
            />
          </a>

          {/* GitHub Card */}
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card rounded-2xl p-5 flex items-center justify-between hover:border-[#087EAB]/50 dark:hover:border-[#38BDF8]/50 transition-all duration-200 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087EAB] dark:focus-visible:ring-[#38BDF8]"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#087EAB]/10 dark:bg-[#38BDF8]/10 text-[#087EAB] dark:text-[#38BDF8] flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
                <Code2 className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold text-[#172033] dark:text-[#EAF1FF]">
                  GitHub Profile
                </h3>
                <p className="font-body text-xs text-[#64708A] dark:text-[#9AA8BF]">
                  Explore code, projects, and repositories
                </p>
              </div>
            </div>
            <ArrowUpRight
              className="w-4 h-4 text-[#087EAB] dark:text-[#38BDF8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
              aria-hidden="true"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
