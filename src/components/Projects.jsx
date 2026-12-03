import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FolderGit2,
  ArrowUpRight,
  FileDiff,
  Brain,
  Building2,
  ShieldCheck,
  CheckSquare,
  Globe,
  X,
  Check,
  Lock,
  ExternalLink,
  Code2
} from 'lucide-react';
import { projects, personalInfo } from '../data/portfolioData.js';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeModalProject, setActiveModalProject] = useState(null);
  const lastTriggerRef = useRef(null);
  const modalRef = useRef(null);

  const filterTabs = [
    { label: 'All Projects', key: 'all', count: projects.length },
    {
      label: 'AI Platforms',
      key: 'ai-platforms',
      count: projects.filter((p) => p.filterKey === 'ai-platforms').length
    },
    {
      label: 'Full-Stack & Ops',
      key: 'full-stack',
      count: projects.filter((p) => p.filterKey === 'full-stack').length
    }
  ];

  const filteredProjects =
    activeFilter === 'all' ? projects : projects.filter((p) => p.filterKey === activeFilter);

  const closeModal = useCallback(() => {
    setActiveModalProject(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const openModal = (project, event) => {
    lastTriggerRef.current = event?.currentTarget || document.activeElement;
    setActiveModalProject(project);
  };

  useEffect(() => {
    if (!activeModalProject) {
      document.body.style.overflow = '';
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      const dialog = modalRef.current;
      if (!dialog) return;
      const focusable = dialog.querySelectorAll(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length > 0) {
        focusable[0].focus();
      } else {
        dialog.focus();
      }
    }, 30);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
        return;
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusable = Array.from(
          modalRef.current.querySelectorAll(
            'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || !modalRef.current.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !modalRef.current.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeModalProject, closeModal]);

  const getProjectIcon = (id) => {
    switch (id) {
      case 'circulardiff':
        return FileDiff;
      case 'living-memory':
        return Brain;
      case 'neuralcity':
        return Building2;
      case 'veilops':
        return ShieldCheck;
      case 'taskflow':
        return CheckSquare;
      default:
        return Globe;
    }
  };

  return (
    <section
      className="py-20 sm:py-24 px-5 sm:px-6 md:px-12 max-w-7xl mx-auto border-t border-[#E1E5EF] dark:border-white/5 scroll-mt-24"
      id="projects"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div className="space-y-2">
          <div className="flex items-center gap-2 font-mono text-xs text-[#087EAB] dark:text-[#38BDF8] tracking-widest uppercase">
            <FolderGit2 className="w-4 h-4 text-[#087EAB] dark:text-[#38BDF8]" aria-hidden="true" />
            <span>03 / SELECTED PROJECTS</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#172033] dark:text-[#EAF1FF]">
            Featured Engineering Projects.
          </h2>
          <p className="font-body text-sm md:text-base text-[#64708A] dark:text-[#9AA8BF] max-w-2xl">
            Five practical AI and full-stack software projects spanning circular intelligence, urban digital twins, personal knowledge organization, observability, and task workflows.
          </p>
        </div>

        <a
          href={personalInfo.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl bg-white dark:bg-[#121A2B] border border-[#E1E5EF] dark:border-white/10 hover:border-[#087EAB]/50 dark:hover:border-[#38BDF8]/50 font-mono text-xs text-[#172033] dark:text-[#EAF1FF] hover:text-[#087EAB] dark:hover:text-[#38BDF8] shadow-sm transition-colors self-start md:self-auto shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087EAB] dark:focus-visible:ring-[#38BDF8]"
        >
          <Code2 className="w-4 h-4 text-[#087EAB] dark:text-[#38BDF8]" aria-hidden="true" />
          <span>GitHub Profile</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>

      {/* Category Filter Tabs */}
      <div
        className="flex flex-wrap gap-2 mb-10 pb-3 border-b border-[#E1E5EF] dark:border-white/5 font-mono text-xs"
        role="tablist"
        aria-label="Filter projects by category"
      >
        {filterTabs.map((tab) => {
          const isSelected = activeFilter === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveFilter(tab.key)}
              className={`px-4 py-2 min-h-[40px] rounded-lg border transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7655D9] dark:focus-visible:ring-[#9B7BFF] ${
                isSelected
                  ? 'bg-[#7655D9] text-white border-[#7655D9] dark:bg-[#9B7BFF] dark:text-[#080B14] dark:border-[#9B7BFF] font-semibold shadow-sm'
                  : 'border-[#E1E5EF] dark:border-white/10 text-[#64708A] dark:text-[#9AA8BF] hover:text-[#172033] dark:hover:text-[#EAF1FF] hover:border-[#64708A]/40 dark:hover:border-white/25 bg-white dark:bg-[#121A2B]/40'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`ml-1.5 text-[10px] tabular-nums ${
                  isSelected ? 'text-white/85 dark:text-[#080B14]/80' : 'text-[#64708A] dark:text-[#9AA8BF]'
                }`}
              >
                ({tab.count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6" id="projects-grid">
        {filteredProjects.map((project, idx) => {
          const ProjectIcon = getProjectIcon(project.id);
          const isFeaturedSlot = activeFilter === 'all' && project.isFeatured;
          const isVioletAccent = idx % 2 === 0;
          const borderTheme = isVioletAccent
            ? 'border-[#7655D9]/20 hover:border-[#7655D9]/55 dark:border-[#9B7BFF]/25 dark:hover:border-[#9B7BFF]/60'
            : 'border-[#087EAB]/20 hover:border-[#087EAB]/55 dark:border-[#38BDF8]/25 dark:hover:border-[#38BDF8]/60';
          const iconBg = isVioletAccent
            ? 'bg-[#7655D9]/10 text-[#7655D9] dark:bg-[#9B7BFF]/10 dark:text-[#9B7BFF]'
            : 'bg-[#087EAB]/10 text-[#087EAB] dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]';
          const titleHover = isVioletAccent
            ? 'group-hover:text-[#7655D9] dark:group-hover:text-[#9B7BFF]'
            : 'group-hover:text-[#087EAB] dark:group-hover:text-[#38BDF8]';

          const colSpanClass = isFeaturedSlot
            ? 'lg:col-span-6'
            : activeFilter === 'full-stack'
            ? 'lg:col-span-6'
            : 'lg:col-span-4';

          return (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              className={`${colSpanClass} glass-card rounded-2xl p-6 ${borderTheme} flex flex-col justify-between group transition-all duration-300`}
            >
              <div className="space-y-4">
                {/* Header Metadata */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className={`w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center shrink-0`}>
                      <ProjectIcon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <span className="font-mono text-[11px] text-[#087EAB] dark:text-[#38BDF8] block truncate">
                        {project.category}
                      </span>
                      <h3 className={`font-display text-lg sm:text-xl font-bold text-[#172033] dark:text-[#EAF1FF] ${titleHover} transition-colors truncate`}>
                        {project.title}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Concise Summary */}
                <p className="font-body text-sm text-[#64708A] dark:text-[#9AA8BF] leading-relaxed">
                  {project.shortDescription}
                </p>

                {/* Problem Statement */}
                <div className="p-3.5 rounded-xl bg-[#EEF1F8] dark:bg-[#080B14]/75 border border-[#E1E5EF] dark:border-white/5 space-y-1.5 text-xs">
                  <p className="text-[#64708A] dark:text-[#9AA8BF] leading-snug">
                    <span className="font-mono text-[#172033] dark:text-[#EAF1FF] font-semibold">Problem:</span>{' '}
                    {project.details.problem}
                  </p>
                </div>

                {/* Key Features */}
                <ul className="space-y-1.5">
                  {project.details.features.slice(0, isFeaturedSlot ? 3 : 2).map((feat, fIdx) => (
                    <li key={fIdx} className="text-xs text-[#172033] dark:text-[#EAF1FF]/90 flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#087EAB] dark:text-[#38BDF8] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Technologies */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-[#EEF1F8] dark:bg-[#080B14] border border-[#E1E5EF] dark:border-white/10 font-mono text-[11px] text-[#172033] dark:text-[#EAF1FF]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="pt-4 mt-6 border-t border-[#E1E5EF] dark:border-white/10 flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
                <div className="flex flex-wrap items-center gap-3">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title} GitHub repository (opens in a new tab)`}
                      className="inline-flex items-center gap-1.5 min-h-[36px] text-[#087EAB] dark:text-[#38BDF8] hover:text-[#172033] dark:hover:text-[#EAF1FF] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087EAB] dark:focus-visible:ring-[#38BDF8] rounded px-1"
                    >
                      <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>GitHub</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  ) : (
                    <span
                      className="inline-flex items-center gap-1.5 text-[#64708A] dark:text-[#9AA8BF]/85 text-[11px]"
                      title={project.githubUnavailableReason || 'Repository unavailable'}
                    >
                      <Lock className="w-3 h-3" aria-hidden="true" />
                      <span>Repo Private / Unverified</span>
                    </span>
                  )}

                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title} Live Demo (opens in a new tab)`}
                      className="inline-flex items-center gap-1.5 min-h-[36px] text-[#7655D9] dark:text-[#9B7BFF] hover:text-[#172033] dark:hover:text-[#EAF1FF] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7655D9] dark:focus-visible:ring-[#9B7BFF] rounded px-1"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={(e) => openModal(project, e)}
                  aria-label={`View full details for ${project.title}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] rounded-lg bg-[#EEF1F8] hover:bg-white dark:bg-[#121A2B] dark:hover:bg-[#1a253d] border border-[#E1E5EF] dark:border-white/10 hover:border-[#7655D9]/50 dark:hover:border-[#9B7BFF]/50 text-[#7655D9] dark:text-[#9B7BFF] hover:text-[#172033] dark:hover:text-[#EAF1FF] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7655D9] dark:focus-visible:ring-[#9B7BFF]"
                >
                  <span>Details</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Accessible Project Details Dialog with Focus Trap */}
      <AnimatePresence>
        {activeModalProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#172033]/55 dark:bg-black/85 backdrop-blur-md"
            onClick={closeModal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
          >
            <motion.div
              ref={modalRef}
              tabIndex={-1}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-[#0e1322] border border-[#E1E5EF] dark:border-[#9B7BFF]/35 rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 relative focus:outline-none"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E1E5EF] dark:border-white/10">
                <div>
                  <span className="font-mono text-xs text-[#087EAB] dark:text-[#38BDF8] block mb-1">
                    {activeModalProject.category}
                  </span>
                  <h3 id="project-dialog-title" className="font-display text-2xl font-bold text-[#172033] dark:text-[#EAF1FF]">
                    {activeModalProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close project details dialog"
                  className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg bg-[#EEF1F8] dark:bg-[#121A2B] border border-[#E1E5EF] dark:border-white/10 text-[#64708A] dark:text-[#9AA8BF] hover:text-[#172033] dark:hover:text-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7655D9] dark:focus-visible:ring-[#9B7BFF]"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="py-6 space-y-5 text-sm">
                <div>
                  <h4 className="font-mono text-xs uppercase text-[#64708A] dark:text-[#9AA8BF] mb-1.5">Problem Statement</h4>
                  <p className="text-[#172033] dark:text-[#EAF1FF] font-body leading-relaxed">
                    {activeModalProject.details.problem}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase text-[#64708A] dark:text-[#9AA8BF] mb-1.5">Engineering Approach</h4>
                  <p className="text-[#64708A] dark:text-[#9AA8BF] font-body leading-relaxed">
                    {activeModalProject.details.solution}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase text-[#64708A] dark:text-[#9AA8BF] mb-2">Key Highlights</h4>
                  <ul className="space-y-2">
                    {activeModalProject.details.features.map((feat, fIdx) => (
                      <li key={fIdx} className="text-xs sm:text-sm text-[#172033] dark:text-[#EAF1FF] flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#087EAB] dark:text-[#38BDF8] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase text-[#64708A] dark:text-[#9AA8BF] mb-2">Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {activeModalProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded bg-[#EEF1F8] dark:bg-[#080B14] border border-[#E1E5EF] dark:border-white/10 font-mono text-xs text-[#087EAB] dark:text-[#38BDF8]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E1E5EF] dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  {activeModalProject.githubUrl ? (
                    <a
                      href={activeModalProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-xl bg-[#EEF1F8] dark:bg-[#121A2B] border border-[#E1E5EF] dark:border-white/10 text-xs font-mono text-[#172033] dark:text-[#EAF1FF] hover:border-[#087EAB] dark:hover:border-[#38BDF8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087EAB] dark:focus-visible:ring-[#38BDF8]"
                    >
                      <Code2 className="w-4 h-4 text-[#087EAB] dark:text-[#38BDF8]" aria-hidden="true" />
                      <span>GitHub Repository</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#EEF1F8] dark:bg-[#080B14] border border-[#E1E5EF] dark:border-white/10 text-xs font-mono text-[#64708A] dark:text-[#9AA8BF]">
                      <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Repository Private / Unverified</span>
                    </span>
                  )}

                  {activeModalProject.demoUrl && (
                    <a
                      href={activeModalProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-xl bg-[#EEF1F8] dark:bg-[#121A2B] border border-[#087EAB]/35 dark:border-[#38BDF8]/30 text-xs font-mono text-[#087EAB] dark:text-[#38BDF8] hover:border-[#087EAB] dark:hover:border-[#38BDF8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087EAB] dark:focus-visible:ring-[#38BDF8]"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={closeModal}
                  className="px-5 py-2 min-h-[40px] rounded-xl bg-[#7655D9] hover:bg-[#6444C7] dark:bg-[#9B7BFF] dark:hover:bg-[#a98cff] text-white dark:text-[#080B14] font-mono text-xs font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087EAB] dark:focus-visible:ring-[#38BDF8]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
