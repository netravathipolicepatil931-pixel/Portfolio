import React from 'react';
import { motion } from 'motion/react';
import { Activity, Terminal, Brain, Globe, Database, Sparkles, Users } from 'lucide-react';
import { roadmapMilestones } from '../data/portfolioData.js';

export default function Goals() {
  const iconComponents = [Terminal, Brain, Globe, Database, Sparkles, Users];

  return (
    <section
      className="py-20 sm:py-24 px-5 sm:px-6 md:px-12 max-w-7xl mx-auto border-t border-[#E1E5EF] dark:border-white/5 scroll-mt-24"
      id="roadmap"
    >
      {/* Section Header */}
      <div className="flex flex-col space-y-2 mb-10 sm:mb-12">
        <div className="flex items-center gap-2 font-mono text-xs text-[#087EAB] dark:text-[#38BDF8] tracking-widest uppercase">
          <Activity className="w-4 h-4 text-[#087EAB] dark:text-[#38BDF8]" aria-hidden="true" />
          <span>08 / ENGINEERING ROADMAP</span>
        </div>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#172033] dark:text-[#EAF1FF]">
          What&apos;s Next in My Journey.
        </h2>
        <p className="font-body text-sm md:text-base text-[#64708A] dark:text-[#9AA8BF] max-w-2xl">
          Six structured learning goals guiding my technical growth toward AI/ML engineering and software development internships.
        </p>
      </div>

      {/* Subtle Progress Bar Header */}
      <div className="mb-8 hidden lg:flex items-center gap-3 px-2" aria-hidden="true">
        <span className="font-mono text-[10px] text-[#7655D9] dark:text-[#9B7BFF] uppercase tracking-wider shrink-0">
          Milestone Progression (01 → 06)
        </span>
        <div className="h-[1px] flex-1 bg-gradient-to-r from-[#7655D9]/50 via-[#087EAB]/50 to-[#E1E5EF] dark:from-[#9B7BFF]/50 dark:via-[#38BDF8]/50 dark:to-white/10" />
        <span className="font-mono text-[10px] text-[#087EAB] dark:text-[#38BDF8] uppercase tracking-wider shrink-0">
          2025 – 2029 B.Tech Horizon
        </span>
      </div>

      {/* Roadmap 6-Node Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {roadmapMilestones.map((milestone, idx) => {
          const IconComp = iconComponents[idx % iconComponents.length];
          const isPurple = milestone.color === '#9B7BFF';
          const borderStyle = isPurple
            ? 'border-[#7655D9]/25 hover:border-[#7655D9] dark:border-[#9B7BFF]/30 dark:hover:border-[#9B7BFF]'
            : 'border-[#E1E5EF] hover:border-[#087EAB] dark:border-white/10 dark:hover:border-[#38BDF8]';
          const numColor = isPurple ? 'text-[#7655D9] dark:text-[#9B7BFF]' : 'text-[#087EAB] dark:text-[#38BDF8]';
          const iconColor = isPurple ? 'text-[#087EAB] dark:text-[#38BDF8]' : 'text-[#7655D9] dark:text-[#9B7BFF]';

          return (
            <motion.article
              key={milestone.num}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className={`glass-card rounded-2xl p-6 ${borderStyle} relative overflow-hidden group transition-all duration-300 flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2.5">
                    <span className={`font-mono text-2xl font-bold ${numColor}`}>
                      {milestone.num}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#EEF1F8] dark:bg-[#080B14] border border-[#E1E5EF] dark:border-white/10 text-[#64708A] dark:text-[#9AA8BF]">
                      {milestone.status}
                    </span>
                  </div>
                  <span className="w-9 h-9 rounded-lg bg-[#EEF1F8] dark:bg-[#080B14] border border-[#E1E5EF] dark:border-white/5 flex items-center justify-center">
                    <IconComp className={`w-4 h-4 ${iconColor}`} aria-hidden="true" />
                  </span>
                </div>

                <h3 className="font-display text-base font-semibold text-[#172033] dark:text-[#EAF1FF] mb-2">
                  {milestone.title}
                </h3>

                <p className="font-body text-xs sm:text-sm text-[#64708A] dark:text-[#9AA8BF] leading-relaxed">
                  {milestone.description}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-[#E1E5EF] dark:border-white/5 flex items-center justify-between font-mono text-[10px] text-[#64708A] dark:text-[#9AA8BF]">
                <span>Step {idx + 1} of {roadmapMilestones.length}</span>
                <span className={numColor}>Planned Focus</span>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
