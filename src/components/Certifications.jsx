import React from 'react';
import { motion } from 'motion/react';
import { Award, CheckCircle, BarChart3, Network, ExternalLink, FileCheck2 } from 'lucide-react';
import { certificationsData } from '../data/portfolioData.js';

export default function Certifications() {
  return (
    <section
      className="py-20 sm:py-24 px-5 sm:px-6 md:px-12 max-w-7xl mx-auto border-t border-[#E1E5EF] dark:border-white/5 scroll-mt-24"
      id="certifications"
    >
      {/* Section Header */}
      <div className="flex flex-col space-y-2 mb-10 sm:mb-12">
        <div className="flex items-center gap-2 font-mono text-xs text-[#087EAB] dark:text-[#38BDF8] tracking-widest uppercase">
          <Award className="w-4 h-4 text-[#087EAB] dark:text-[#38BDF8]" aria-hidden="true" />
          <span>06 / CERTIFICATIONS</span>
        </div>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#172033] dark:text-[#EAF1FF]">
          Learning Beyond the Classroom.
        </h2>
        <p className="font-body text-sm md:text-base text-[#64708A] dark:text-[#9AA8BF] max-w-2xl">
          Structured certifications and foundational technical programs completed alongside undergraduate study.
        </p>
      </div>

      {/* Credential Showcase Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certificationsData.map((cert, idx) => {
          const Icon = idx === 0 ? Award : idx === 1 ? BarChart3 : Network;
          const isCyan = cert.color === '#38BDF8';
          const borderHover = isCyan
            ? 'hover:border-[#087EAB]/45 dark:hover:border-[#38BDF8]/40'
            : 'hover:border-[#7655D9]/45 dark:hover:border-[#9B7BFF]/40';
          const titleHover = isCyan
            ? 'group-hover:text-[#087EAB] dark:group-hover:text-[#38BDF8]'
            : 'group-hover:text-[#7655D9] dark:group-hover:text-[#9B7BFF]';
          const iconColor = isCyan
            ? 'text-[#087EAB] dark:text-[#38BDF8]'
            : 'text-[#7655D9] dark:text-[#9B7BFF]';
          const iconBg = isCyan
            ? 'bg-[#087EAB]/10 border-[#087EAB]/25 dark:bg-[#38BDF8]/10 dark:border-[#38BDF8]/30'
            : 'bg-[#7655D9]/10 border-[#7655D9]/25 dark:bg-[#9B7BFF]/10 dark:border-[#9B7BFF]/30';

          return (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              whileHover={{ y: -3 }}
              className={`glass-card rounded-2xl p-6 flex flex-col justify-between ${borderHover} transition-all duration-300 group`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={`w-10 h-10 rounded-xl ${iconBg} border flex items-center justify-center ${iconColor} group-hover:scale-105 transition-transform`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#087EAB] dark:text-[#38BDF8] px-2.5 py-1 rounded-full bg-[#087EAB]/10 dark:bg-[#38BDF8]/10 border border-[#087EAB]/25 dark:border-[#38BDF8]/25">
                    <CheckCircle className="w-3 h-3 text-[#087EAB] dark:text-[#38BDF8]" aria-hidden="true" />
                    COMPLETED
                  </span>
                </div>

                <div>
                  <h3 className={`font-display text-base font-semibold text-[#172033] dark:text-[#EAF1FF] ${titleHover} transition-colors`}>
                    {cert.title}
                  </h3>
                  <p className="font-mono text-xs text-[#087EAB] dark:text-[#38BDF8] mt-1">{cert.issuer}</p>
                </div>

                <p className="font-body text-xs sm:text-sm text-[#64708A] dark:text-[#9AA8BF] leading-relaxed">
                  {cert.description}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-[#E1E5EF] dark:border-white/10 flex items-center justify-between gap-2 font-mono text-[10px]">
                <span className="text-[#64708A] dark:text-[#9AA8BF] truncate">{cert.domainTag}</span>
                {cert.certificateUrl ? (
                  <a
                    href={cert.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1 ${iconColor} hover:underline shrink-0`}
                  >
                    <span>View Certificate</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[#64708A] dark:text-[#9AA8BF]/80 shrink-0">
                    <FileCheck2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Verified Coursework</span>
                  </span>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
