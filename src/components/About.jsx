import React from 'react';
import { motion } from 'motion/react';
import { Terminal, BookOpen, Lightbulb, Wrench, Code2, ExternalLink } from 'lucide-react';
import { personalInfo, aboutNarrative } from '../data/portfolioData.js';

export default function About() {
  const iconMap = {
    book: BookOpen,
    lightbulb: Lightbulb,
    wrench: Wrench
  };

  return (
    <section
      className="py-20 sm:py-24 px-5 sm:px-6 md:px-12 max-w-7xl mx-auto border-t border-[#E1E5EF] dark:border-white/5 scroll-mt-24"
      id="about"
    >
      {/* Section Header */}
      <div className="flex flex-col space-y-2 mb-10 sm:mb-12">
        <div className="flex items-center gap-2 font-mono text-xs text-[#087EAB] dark:text-[#38BDF8] tracking-widest uppercase">
          <Terminal className="w-4 h-4 text-[#087EAB] dark:text-[#38BDF8]" aria-hidden="true" />
          <span>01 / ABOUT ME</span>
        </div>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#172033] dark:text-[#EAF1FF]">
          Driven by Curiosity. Defined by Creation.
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Profile Card Frame + Academic Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-5 glass-card rounded-2xl p-6 relative overflow-hidden"
        >
          <div className="flex items-center justify-between pb-4 border-b border-[#E1E5EF] dark:border-white/5 mb-6 font-mono text-[11px] text-[#64708A] dark:text-[#9AA8BF]">
            <span>IDENTITY_OVERVIEW</span>
            <span className="inline-flex items-center gap-1.5 text-[#087EAB] dark:text-[#38BDF8]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#087EAB] dark:bg-[#38BDF8]" aria-hidden="true"></span>
              2ND YEAR B.TECH
            </span>
          </div>

          {/* Profile Photograph Window Frame */}
          <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#EEF1F8] dark:bg-[#080B14] border border-[#E1E5EF] dark:border-white/10 flex items-center justify-center group">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#7655D9]/10 via-transparent to-[#087EAB]/10 dark:from-[#9B7BFF]/15 dark:to-[#38BDF8]/15 z-10 pointer-events-none" />
            <img
              src={personalInfo.avatar}
              alt="Portrait of Netravathi Police Patil, B.Tech CSE (AI & ML) student at REVA University"
              width={400}
              height={300}
              className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute bottom-2.5 left-3 z-20 font-mono text-[10px] text-[#172033] dark:text-white/95 bg-white/90 dark:bg-[#080B14]/85 px-2.5 py-1 rounded backdrop-blur-sm border border-[#E1E5EF] dark:border-white/10">
              {personalInfo.university}
            </div>
          </div>

          {/* Prominent Academic Highlight Badge: 9.19 / 10 CGPA */}
          <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-[#7655D9]/10 via-[#EEF1F8] to-[#087EAB]/10 dark:from-[#9B7BFF]/15 dark:via-[#121A2B] dark:to-[#38BDF8]/15 border border-[#7655D9]/25 dark:border-[#9B7BFF]/40 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <span className="font-mono text-[10px] uppercase text-[#087EAB] dark:text-[#38BDF8] tracking-wider block">
                ACADEMIC STANDING
              </span>
              <span className="font-display font-bold text-xl text-[#172033] dark:text-[#EAF1FF]">
                9.19 <span className="text-sm font-normal text-[#64708A] dark:text-[#9AA8BF]">/ 10 CGPA</span>
              </span>
            </div>
            <div className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#080B14] border border-[#E1E5EF] dark:border-white/10 text-left sm:text-right">
              <span className="font-mono text-xs text-[#7655D9] dark:text-[#9B7BFF] font-medium block">
                {personalInfo.currentYear} B.Tech
              </span>
              <span className="font-mono text-[10px] text-[#64708A] dark:text-[#9AA8BF]">
                Expected {personalInfo.expectedGraduation}
              </span>
            </div>
          </div>

          {/* Metadata Spec Grid */}
          <div className="grid grid-cols-2 gap-3 mt-4">
            <div className="p-3 rounded-xl bg-[#EEF1F8] dark:bg-[#080B14]/70 border border-[#E1E5EF] dark:border-white/5">
              <span className="block font-mono text-[10px] text-[#64708A] dark:text-[#9AA8BF]">SPECIALIZATION</span>
              <span className="font-mono text-xs text-[#172033] dark:text-[#EAF1FF] font-medium">CSE (AI &amp; ML)</span>
            </div>
            <div className="p-3 rounded-xl bg-[#EEF1F8] dark:bg-[#080B14]/70 border border-[#E1E5EF] dark:border-white/5">
              <span className="block font-mono text-[10px] text-[#64708A] dark:text-[#9AA8BF]">LOCATION</span>
              <span className="font-mono text-xs text-[#172033] dark:text-[#EAF1FF] font-medium">{personalInfo.locationShort}</span>
            </div>
          </div>

          {/* Verified GitHub Profile Button */}
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Netravathi Police Patil GitHub Profile (opens in a new tab)"
            className="mt-4 w-full py-2.5 px-4 min-h-[42px] rounded-xl font-mono text-xs font-medium bg-[#EEF1F8] hover:bg-white dark:bg-[#080B14]/85 dark:hover:bg-[#080B14] border border-[#E1E5EF] dark:border-white/10 hover:border-[#087EAB] dark:hover:border-[#38BDF8] text-[#172033] dark:text-[#EAF1FF] hover:text-[#087EAB] dark:hover:text-[#38BDF8] transition-all flex items-center justify-between gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087EAB] dark:focus-visible:ring-[#38BDF8]"
          >
            <span className="inline-flex items-center gap-2 min-w-0 truncate">
              <Code2 className="w-4 h-4 text-[#087EAB] dark:text-[#38BDF8] shrink-0" aria-hidden="true" />
              <span className="truncate">GitHub Profile (@{personalInfo.githubUsername})</span>
            </span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-75" aria-hidden="true" />
          </a>
        </motion.div>

        {/* Right: Centralized Narrative & 3 Core Value Cards */}
        <div className="lg:col-span-7 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="glass-card rounded-2xl p-6 md:p-8 space-y-4"
          >
            {aboutNarrative.paragraphs.map((para, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? 'font-body text-[#172033] dark:text-[#EAF1FF] text-base md:text-lg leading-relaxed'
                    : 'font-body text-[#64708A] dark:text-[#9AA8BF] leading-relaxed text-sm md:text-base'
                }
              >
                {para}
              </p>
            ))}
          </motion.div>

          {/* Three Core Value Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {aboutNarrative.coreValues.map((val, idx) => {
              const IconComp = iconMap[val.icon] || BookOpen;
              const isPurple = val.color === '#9B7BFF';
              const isCyan = val.color === '#38BDF8';
              const hoverBorder = isPurple
                ? 'hover:border-[#7655D9]/45 dark:hover:border-[#9B7BFF]/40'
                : isCyan
                ? 'hover:border-[#087EAB]/45 dark:hover:border-[#38BDF8]/40'
                : 'hover:border-[#64708A]/40 dark:hover:border-white/25';
              const iconBg = isPurple
                ? 'bg-[#7655D9]/10 text-[#7655D9] dark:bg-[#9B7BFF]/10 dark:text-[#9B7BFF]'
                : isCyan
                ? 'bg-[#087EAB]/10 text-[#087EAB] dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]'
                : 'bg-[#EEF1F8] text-[#172033] dark:bg-white/10 dark:text-[#EAF1FF]';

              return (
                <motion.div
                  key={val.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  whileHover={{ y: -3 }}
                  className={`glass-card rounded-xl p-5 ${hoverBorder} transition-all duration-200`}
                >
                  <div className={`w-8 h-8 rounded-lg ${iconBg} flex items-center justify-center mb-3`}>
                    <IconComp className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-sm font-semibold text-[#172033] dark:text-[#EAF1FF] mb-1.5">
                    {val.title}
                  </h3>
                  <p className="font-body text-xs text-[#64708A] dark:text-[#9AA8BF] leading-relaxed">
                    {val.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
