import React from 'react';
import { motion } from 'motion/react';
import { Code2, ExternalLink, FolderGit2, ArrowUpRight } from 'lucide-react';
import { personalInfo, projects } from '../data/portfolioData.js';

export default function GitHubSection() {
  const verifiedRepos = projects.filter((p) => Boolean(p.githubUrl));

  return (
    <section
      className="py-20 sm:py-24 px-5 sm:px-6 md:px-12 max-w-7xl mx-auto border-t border-[#E1E5EF] dark:border-white/5 scroll-mt-24"
      id="github"
    >
      {/* Section Header */}
      <div className="flex flex-col space-y-2 mb-10 sm:mb-12">
        <div className="flex items-center gap-2 font-mono text-xs text-[#087EAB] dark:text-[#38BDF8] tracking-widest uppercase">
          <Code2 className="w-4 h-4 text-[#087EAB] dark:text-[#38BDF8]" aria-hidden="true" />
          <span>04 / GITHUB PROFILE</span>
        </div>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#172033] dark:text-[#EAF1FF]">
          Explore My GitHub
        </h2>
        <p className="font-body text-sm md:text-base text-[#64708A] dark:text-[#9AA8BF] max-w-2xl">
          Browse my code, full-stack web builds, and applied AI/ML repositories hosted on GitHub.
        </p>
      </div>

      {/* Bento Grid: GitHub Profile Card + Verified Public Repositories */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.35 }}
          className="lg:col-span-5 glass-card rounded-2xl p-6 md:p-8 border-[#087EAB]/25 dark:border-[#38BDF8]/30 flex flex-col justify-between space-y-6"
        >
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#087EAB]/10 dark:bg-[#38BDF8]/10 border border-[#087EAB]/25 dark:border-[#38BDF8]/30 flex items-center justify-center text-[#087EAB] dark:text-[#38BDF8]">
              <svg
                className="w-6 h-6 fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                />
              </svg>
            </div>

            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#7655D9] dark:text-[#9B7BFF] block">
                OPEN SOURCE &amp; COURSEWORK
              </span>
              <h3 className="font-display text-xl font-bold text-[#172033] dark:text-[#EAF1FF] mt-1">
                {personalInfo.name}
              </h3>
              <p className="font-mono text-xs text-[#64708A] dark:text-[#9AA8BF] mt-1 break-all">
                github.com/{personalInfo.githubUsername}
              </p>
            </div>

            <p className="font-body text-sm text-[#64708A] dark:text-[#9AA8BF] leading-relaxed">
              Explore my software engineering coursework, TypeScript and Python applications, and practical AI prototypes across my GitHub repositories.
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit My GitHub Profile (opens in a new tab)"
              className="w-full py-3 px-5 min-h-[46px] rounded-xl font-mono text-xs font-semibold uppercase tracking-wider bg-[#7655D9] hover:bg-[#6444C7] dark:bg-gradient-to-r dark:from-[#9B7BFF] dark:to-[#7f5af0] text-white dark:text-[#080B14] shadow-lg shadow-[#7655D9]/20 dark:shadow-[#9B7BFF]/25 hover:scale-[1.01] transition-all flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087EAB] dark:focus-visible:ring-[#38BDF8]"
            >
              <span>Visit My GitHub Profile</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={`${personalInfo.github}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-5 min-h-[42px] rounded-xl font-mono text-xs font-medium bg-[#EEF1F8] hover:bg-white dark:bg-[#121A2B] border border-[#E1E5EF] dark:border-white/15 hover:border-[#087EAB] dark:hover:border-[#38BDF8] text-[#172033] dark:text-[#EAF1FF] hover:text-[#087EAB] dark:hover:text-[#38BDF8] transition-colors flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087EAB] dark:focus-visible:ring-[#38BDF8]"
            >
              <span>Explore Repositories</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {/* Right: Verified Public Repositories */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {verifiedRepos.map((repo, idx) => (
            <motion.a
              key={repo.id}
              href={repo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="glass-card rounded-2xl p-5 flex flex-col justify-between hover:border-[#7655D9]/50 dark:hover:border-[#9B7BFF]/50 transition-all duration-200 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7655D9] dark:focus-visible:ring-[#9B7BFF]"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <FolderGit2 className="w-4 h-4 text-[#087EAB] dark:text-[#38BDF8] shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-base font-semibold text-[#172033] dark:text-[#EAF1FF] group-hover:text-[#7655D9] dark:group-hover:text-[#9B7BFF] transition-colors truncate">
                      {repo.title}
                    </h3>
                  </div>
                  <ExternalLink
                    className="w-3.5 h-3.5 text-[#64708A] dark:text-[#9AA8BF] group-hover:text-[#087EAB] dark:group-hover:text-[#38BDF8] shrink-0"
                    aria-hidden="true"
                  />
                </div>
                <p className="font-body text-xs text-[#64708A] dark:text-[#9AA8BF] leading-relaxed">
                  {repo.shortDescription}
                </p>
              </div>

              <div className="pt-3 mt-4 border-t border-[#E1E5EF] dark:border-white/5 flex items-center justify-between font-mono text-[11px] text-[#64708A] dark:text-[#9AA8BF]">
                <span>{repo.technologies.slice(0, 2).join(' · ')}</span>
                <span className="text-[#087EAB] dark:text-[#38BDF8]">Public Repo</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
