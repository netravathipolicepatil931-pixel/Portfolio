import React from 'react';
import { motion } from 'motion/react';
import { School, Star } from 'lucide-react';
import { educationData } from '../data/portfolioData.js';

export default function Education() {
  const [btech, puc] = educationData;

  return (
    <section
      className="py-20 sm:py-24 px-5 sm:px-6 md:px-12 max-w-7xl mx-auto border-t border-[#E1E5EF] dark:border-white/5 scroll-mt-24"
      id="education"
    >
      {/* Section Header */}
      <div className="flex flex-col space-y-2 mb-10 sm:mb-12">
        <div className="flex items-center gap-2 font-mono text-xs text-[#087EAB] dark:text-[#38BDF8] tracking-widest uppercase">
          <School className="w-4 h-4 text-[#087EAB] dark:text-[#38BDF8]" aria-hidden="true" />
          <span>05 / EDUCATION</span>
        </div>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#172033] dark:text-[#EAF1FF]">
          Building a Strong Engineering Foundation.
        </h2>
        <p className="font-body text-sm md:text-base text-[#64708A] dark:text-[#9AA8BF] max-w-2xl">
          Academic milestones and foundational preparation in computer science, programming, and Artificial Intelligence.
        </p>
      </div>

      {/* Vertical Timeline Track */}
      <div className="relative pl-6 md:pl-10 border-l border-[#E1E5EF] dark:border-white/10 ml-2.5 md:ml-6 space-y-8 sm:space-y-10">
        {/* Timeline Item 1: B.Tech Degree */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.4 }}
          className="relative"
        >
          {/* Timeline Node */}
          <div
            className="absolute -left-[31px] md:-left-[47px] top-1.5 w-5 h-5 rounded-full bg-[#F7F8FC] dark:bg-[#080B14] border-2 border-[#087EAB] dark:border-[#38BDF8] flex items-center justify-center"
            aria-hidden="true"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#087EAB] dark:bg-[#38BDF8]"></span>
          </div>

          {/* Academic Card */}
          <div className="glass-card rounded-2xl p-6 md:p-8 border-[#087EAB]/25 dark:border-[#38BDF8]/30 relative">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
              <div>
                <span className="font-mono text-xs text-[#087EAB] dark:text-[#38BDF8] uppercase tracking-wider block">
                  CURRENT DEGREE PROGRAM
                </span>
                <h3 className="font-display text-lg md:text-xl font-bold text-[#172033] dark:text-[#EAF1FF] mt-1">
                  {btech.title}
                </h3>
                <p className="font-body text-sm text-[#7655D9] dark:text-[#9B7BFF] font-medium mt-0.5">
                  {btech.specialization}
                </p>
              </div>
              <div className="md:text-right space-y-1 shrink-0">
                <span className="inline-block px-3 py-1 rounded-full bg-[#EEF1F8] dark:bg-[#080B14] border border-[#087EAB]/35 dark:border-[#38BDF8]/40 font-mono text-xs text-[#087EAB] dark:text-[#38BDF8]">
                  {btech.period}
                </span>
                <p className="font-mono text-[11px] text-[#64708A] dark:text-[#9AA8BF]">{btech.institution}</p>
              </div>
            </div>

            {/* Highlight Banner: CGPA 9.19 / 10 */}
            <div className="mb-5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#7655D9]/10 dark:bg-[#9B7BFF]/10 border border-[#7655D9]/30 dark:border-[#9B7BFF]/35 text-[#172033] dark:text-[#EAF1FF] font-mono text-xs font-semibold">
              <Star className="w-4 h-4 fill-[#7655D9] text-[#7655D9] dark:fill-[#9B7BFF] dark:text-[#9B7BFF]" aria-hidden="true" />
              <span>{btech.distinction}</span>
            </div>

            <p className="font-body text-sm text-[#64708A] dark:text-[#9AA8BF] leading-relaxed mb-5">
              {btech.description}
            </p>

            {/* Relevant Coursework */}
            <div className="space-y-2.5">
              <span className="font-mono text-[10px] text-[#64708A] dark:text-[#9AA8BF] tracking-wider uppercase block">
                Relevant Coursework:
              </span>
              <div className="flex flex-wrap gap-2">
                {btech.coursework.map((course, idx) => {
                  const borderStyle =
                    idx === 2
                      ? 'border-[#7655D9]/30 text-[#7655D9] dark:border-[#9B7BFF]/35 dark:text-[#9B7BFF]'
                      : idx === 1
                      ? 'border-[#087EAB]/30 text-[#087EAB] dark:border-[#38BDF8]/35 dark:text-[#38BDF8]'
                      : 'border-[#E1E5EF] text-[#172033] dark:border-white/10 dark:text-[#EAF1FF]';
                  return (
                    <span
                      key={course}
                      className={`px-3 py-1 rounded-lg bg-[#EEF1F8] dark:bg-[#080B14] border font-mono text-xs ${borderStyle}`}
                    >
                      {course}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Timeline Item 2: Pre-University Milestone */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.4, delay: 0.08 }}
          className="relative"
        >
          {/* Timeline Node */}
          <div
            className="absolute -left-[31px] md:-left-[47px] top-1.5 w-5 h-5 rounded-full bg-[#F7F8FC] dark:bg-[#080B14] border-2 border-[#7655D9] dark:border-[#9B7BFF] flex items-center justify-center"
            aria-hidden="true"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#7655D9] dark:bg-[#9B7BFF]"></span>
          </div>

          <div className="glass-card rounded-2xl p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
              <div>
                <span className="font-mono text-xs text-[#64708A] dark:text-[#9AA8BF] uppercase tracking-wider">
                  {puc.specialization}
                </span>
                <h3 className="font-display text-base font-semibold text-[#172033] dark:text-[#EAF1FF] mt-0.5">
                  {puc.title}
                </h3>
              </div>
              <span className="font-mono text-xs text-[#64708A] dark:text-[#9AA8BF] shrink-0">
                {puc.institution} • {puc.period}
              </span>
            </div>
            <p className="font-body text-xs sm:text-sm text-[#64708A] dark:text-[#9AA8BF] leading-relaxed">
              {puc.description}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
