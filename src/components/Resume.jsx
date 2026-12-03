import React from 'react';
import { motion } from 'motion/react';
import { FileText, Download, Mail, ExternalLink, GraduationCap, Code2, Award } from 'lucide-react';
import { personalInfo, projects, certificationsData } from '../data/portfolioData.js';

export default function Resume() {
  const { resume } = personalInfo;

  return (
    <section
      className="py-20 sm:py-24 px-5 sm:px-6 md:px-12 max-w-7xl mx-auto border-t border-[#E1E5EF] dark:border-white/5 scroll-mt-24"
      id="resume"
    >
      {/* Section Header */}
      <div className="flex flex-col space-y-2 mb-10 sm:mb-12">
        <div className="flex items-center gap-2 font-mono text-xs text-[#087EAB] dark:text-[#38BDF8] tracking-widest uppercase">
          <FileText className="w-4 h-4 text-[#087EAB] dark:text-[#38BDF8]" aria-hidden="true" />
          <span>07 / RESUME</span>
        </div>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#172033] dark:text-[#EAF1FF]">
          Academic &amp; Technical Resume.
        </h2>
        <p className="font-body text-sm md:text-base text-[#64708A] dark:text-[#9AA8BF] max-w-2xl">
          Recruiter summary of verified education, technical stack, and projects, paired with direct PDF download support.
        </p>
      </div>

      {/* Bento Grid: Structured Snapshot + Real Download Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Structured Recruiter Overview */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.35 }}
          className="lg:col-span-7 glass-card rounded-2xl p-6 md:p-8 flex flex-col justify-between space-y-6"
        >
          <div className="space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#E1E5EF] dark:border-white/10">
              <div>
                <h3 className="font-display text-xl font-bold text-[#172033] dark:text-[#EAF1FF]">
                  {personalInfo.name}
                </h3>
                <p className="font-mono text-xs text-[#087EAB] dark:text-[#38BDF8] mt-0.5">
                  {personalInfo.role} • {personalInfo.university}
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#7655D9]/10 dark:bg-[#9B7BFF]/15 border border-[#7655D9]/30 dark:border-[#9B7BFF]/35 font-mono text-xs text-[#7655D9] dark:text-[#9B7BFF] font-medium">
                CGPA: {personalInfo.cgpa}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-[#EEF1F8] dark:bg-[#080B14]/70 border border-[#E1E5EF] dark:border-white/5 space-y-1.5">
                <div className="flex items-center gap-2 font-mono text-[11px] text-[#087EAB] dark:text-[#38BDF8] uppercase">
                  <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Education</span>
                </div>
                <p className="font-display font-semibold text-[#172033] dark:text-[#EAF1FF] text-sm">
                  {personalInfo.degree}
                </p>
                <p className="font-body text-[#64708A] dark:text-[#9AA8BF]">
                  {personalInfo.specialization} • {personalInfo.academicPeriod}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#EEF1F8] dark:bg-[#080B14]/70 border border-[#E1E5EF] dark:border-white/5 space-y-1.5">
                <div className="flex items-center gap-2 font-mono text-[11px] text-[#7655D9] dark:text-[#9B7BFF] uppercase">
                  <Award className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Certifications</span>
                </div>
                <ul className="space-y-1 font-body text-[#64708A] dark:text-[#9AA8BF]">
                  {certificationsData.map((c) => (
                    <li key={c.id} className="truncate text-[#172033] dark:text-[#EAF1FF]/90">
                      • {c.title}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#EEF1F8] dark:bg-[#080B14]/70 border border-[#E1E5EF] dark:border-white/5 space-y-2">
              <div className="flex items-center gap-2 font-mono text-[11px] text-[#087EAB] dark:text-[#38BDF8] uppercase">
                <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Featured Projects</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {projects.map((p) => (
                  <span
                    key={p.id}
                    className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#121A2B] border border-[#E1E5EF] dark:border-white/10 font-mono text-xs text-[#172033] dark:text-[#EAF1FF]"
                  >
                    {p.title}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E1E5EF] dark:border-white/10 flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-[#64708A] dark:text-[#9AA8BF]">
            <span>Document: {resume.filename}</span>
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-[#087EAB] dark:text-[#38BDF8] hover:underline"
            >
              {personalInfo.email}
            </a>
          </div>
        </motion.div>

        {/* Right: PDF Download Control Card */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.35, delay: 0.08 }}
          className="lg:col-span-5 glass-card rounded-2xl p-6 md:p-8 border-[#087EAB]/25 dark:border-[#38BDF8]/30 flex flex-col justify-between space-y-6"
        >
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#087EAB]/10 dark:bg-[#38BDF8]/10 border border-[#087EAB]/25 dark:border-[#38BDF8]/30 flex items-center justify-center text-[#087EAB] dark:text-[#38BDF8]">
              <FileText className="w-6 h-6" aria-hidden="true" />
            </div>

            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#7655D9] dark:text-[#9B7BFF] block">
                DOCUMENT DOWNLOAD
              </span>
              <h3 className="font-display text-xl font-bold text-[#172033] dark:text-[#EAF1FF] mt-1">
                {resume.available ? 'Download Resume PDF' : 'Resume PDF Pending Upload'}
              </h3>
            </div>

            {resume.available ? (
              <p className="font-body text-sm text-[#64708A] dark:text-[#9AA8BF] leading-relaxed">
                Download a complete copy of my official resume in PDF format, or open it directly in a new browser tab for quick review.
              </p>
            ) : (
              <div className="space-y-2.5">
                <p className="font-body text-sm text-[#64708A] dark:text-[#9AA8BF] leading-relaxed">
                  The resume PDF has not been added to the project repository yet, so direct download is currently disabled.
                </p>
                <p className="font-mono text-[11px] text-[#172033] dark:text-[#EAF1FF]/90 p-3 rounded-xl bg-[#EEF1F8] dark:bg-[#080B14] border border-[#E1E5EF] dark:border-white/10 break-all">
                  Expected path: {resume.expectedPath}
                </p>
              </div>
            )}
          </div>

          <div className="space-y-3 pt-2">
            {resume.available ? (
              <div className="flex flex-col gap-3">
                <a
                  href={resume.url}
                  download={resume.filename}
                  className="w-full py-3 px-5 min-h-[46px] rounded-xl font-mono text-xs font-semibold uppercase tracking-wider bg-[#7655D9] hover:bg-[#6444C7] dark:bg-gradient-to-r dark:from-[#9B7BFF] dark:to-[#7f5af0] text-white dark:text-[#080B14] shadow-lg shadow-[#7655D9]/20 dark:shadow-[#9B7BFF]/25 hover:scale-[1.01] transition-all flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087EAB] dark:focus-visible:ring-[#38BDF8]"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
                <a
                  href={resume.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-5 min-h-[44px] rounded-xl font-mono text-xs font-semibold uppercase tracking-wider bg-[#EEF1F8] hover:bg-white dark:bg-[#121A2B] border border-[#E1E5EF] dark:border-white/15 hover:border-[#087EAB] dark:hover:border-[#38BDF8] text-[#172033] dark:text-[#EAF1FF] hover:text-[#087EAB] dark:hover:text-[#38BDF8] transition-colors flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087EAB] dark:focus-visible:ring-[#38BDF8]"
                >
                  <span>View PDF in Browser</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="w-full py-3 px-5 min-h-[46px] rounded-xl font-mono text-xs font-semibold uppercase tracking-wider bg-[#EEF1F8] dark:bg-[#121A2B]/60 border border-[#E1E5EF] dark:border-white/10 text-[#64708A] dark:text-[#9AA8BF] opacity-75 cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download Resume (Unavailable)</span>
                </button>
                <a
                  href={`mailto:${personalInfo.email}?subject=${encodeURIComponent('Resume Request - Netravathi Police Patil')}`}
                  className="w-full py-3 px-5 min-h-[44px] rounded-xl font-mono text-xs font-semibold uppercase tracking-wider bg-white dark:bg-[#121A2B] border border-[#087EAB]/35 dark:border-[#38BDF8]/40 hover:border-[#087EAB] dark:hover:border-[#38BDF8] text-[#087EAB] dark:text-[#38BDF8] transition-colors flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087EAB] dark:focus-visible:ring-[#38BDF8]"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Request Resume via Email</span>
                </a>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
