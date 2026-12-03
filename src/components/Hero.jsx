import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Download, Code2, Share2, School, ChevronDown, FileText } from 'lucide-react';
import { personalInfo } from '../data/portfolioData.js';
import { useTheme } from '../context/ThemeContext.jsx';

export default function Hero() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handleChange = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Interactive neural constellation canvas adapting cleanly to Light & Dark Mode
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isDark = theme === 'dark';
    const primaryRgb = isDark ? '155, 123, 255' : '118, 85, 217';
    const secondaryRgb = isDark ? '56, 189, 248' : '8, 126, 171';

    let animationFrameId = null;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let particles = [];
    const pointer = { x: null, y: null };
    const particleCount = 24;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = canvas.width = Math.max(rect.width, 240);
      height = canvas.height = Math.max(rect.height, 240);
    };

    const initParticles = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          radius: Math.random() * 1.5 + 1,
          rgb: i % 2 === 0 ? primaryRgb : secondaryRgb
        });
      }
    };

    const drawFrame = (animateMovement) => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 90) {
            const alpha = (1 - dist / 90) * (isDark ? 0.24 : 0.2);
            ctx.strokeStyle = `rgba(${primaryRgb}, ${alpha})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }

        if (pointer.x !== null && pointer.y !== null) {
          const pdx = particles[i].x - pointer.x;
          const pdy = particles[i].y - pointer.y;
          const pdist = Math.sqrt(pdx * pdx + pdy * pdy);
          if (pdist < 110) {
            const alpha = (1 - pdist / 110) * 0.35;
            ctx.strokeStyle = `rgba(${secondaryRgb}, ${alpha})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      for (const p of particles) {
        if (animateMovement) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
        }

        ctx.fillStyle = `rgba(${p.rgb}, ${isDark ? 0.7 : 0.65})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      if (!isVisible || prefersReducedMotion) return;
      drawFrame(true);
      animationFrameId = requestAnimationFrame(tick);
    };

    const handlePointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      if (prefersReducedMotion) drawFrame(false);
    };

    const handlePointerLeave = () => {
      pointer.x = null;
      pointer.y = null;
      if (prefersReducedMotion) drawFrame(false);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !prefersReducedMotion && !animationFrameId) {
          tick();
        } else if ((!isVisible || prefersReducedMotion) && animationFrameId) {
          cancelAnimationFrame(animationFrameId);
          animationFrameId = null;
        }
      },
      { threshold: 0.05 }
    );

    resize();
    initParticles();
    drawFrame(false);

    observer.observe(container);
    window.addEventListener('resize', resize);
    container.addEventListener('mousemove', handlePointerMove);
    container.addEventListener('mouseleave', handlePointerLeave);

    if (!prefersReducedMotion) {
      tick();
    }

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      container.removeEventListener('mousemove', handlePointerMove);
      container.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [prefersReducedMotion, theme]);

  return (
    <section
      className="min-h-[calc(100vh-4rem)] flex flex-col justify-center px-5 sm:px-6 md:px-12 max-w-7xl mx-auto pt-28 pb-12 md:py-24 scroll-mt-24 relative"
      id="home"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Column: Editorial Intro */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col items-start space-y-5 sm:space-y-6"
        >
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#121A2B] border border-[#087EAB]/30 dark:border-[#38BDF8]/30 shadow-sm">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="inline-flex rounded-full h-2 w-2 bg-[#087EAB] dark:bg-[#38BDF8]"></span>
            </span>
            <span className="font-mono text-[11px] text-[#087EAB] dark:text-[#38BDF8] tracking-widest uppercase">
              {personalInfo.eyebrow}
            </span>
          </div>

          {/* Main Headlines */}
          <div className="space-y-3">
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.08] text-[#172033] dark:text-[#EAF1FF]">
              {personalInfo.name.split(' ')[0]}{' '}
              <span className="text-[#7655D9] dark:text-[#9B7BFF]">
                {personalInfo.name.split(' ').slice(1).join(' ')}.
              </span>
            </h1>
            <p className="font-display text-lg sm:text-xl md:text-2xl font-semibold tracking-tight text-gradient leading-snug">
              {personalInfo.role}
            </p>
          </div>

          {/* Concise Bio */}
          <p className="font-body text-[#64708A] dark:text-[#9AA8BF] text-base md:text-lg max-w-xl leading-relaxed">
            {personalInfo.bio}
          </p>

          {/* Primary & Secondary CTAs + Social Profiles */}
          <div className="pt-1 flex flex-col items-start gap-3 w-full">
            <div className="flex flex-wrap items-center gap-3 w-full">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 min-h-[44px] rounded-xl font-mono text-xs font-semibold uppercase tracking-wider bg-[#7655D9] hover:bg-[#6444C7] dark:bg-gradient-to-r dark:from-[#9B7BFF] dark:to-[#7f5af0] text-white dark:text-[#080B14] shadow-lg shadow-[#7655D9]/20 dark:shadow-[#9B7BFF]/25 hover:scale-[1.02] active:scale-95 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087EAB] dark:focus-visible:ring-[#38BDF8] whitespace-nowrap"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              {personalInfo.resume.available ? (
                <a
                  href={personalInfo.resume.url}
                  download={personalInfo.resume.filename}
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 min-h-[44px] rounded-xl font-mono text-xs font-semibold uppercase tracking-wider bg-white dark:bg-[#121A2B] border border-[#E1E5EF] dark:border-white/15 hover:border-[#087EAB] dark:hover:border-[#38BDF8] text-[#172033] dark:text-[#EAF1FF] hover:text-[#087EAB] dark:hover:text-[#38BDF8] shadow-sm transition-all duration-300 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7655D9] dark:focus-visible:ring-[#9B7BFF] whitespace-nowrap"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-xl font-mono text-xs font-semibold uppercase tracking-wider bg-[#EEF1F8] dark:bg-[#121A2B]/60 border border-[#E1E5EF] dark:border-white/10 text-[#64708A] dark:text-[#9AA8BF] opacity-80 cursor-not-allowed whitespace-nowrap"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>Resume Pending PDF</span>
                </button>
              )}

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Netravathi Police Patil GitHub Profile (opens in a new tab)"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-xl font-mono text-xs font-medium bg-white dark:bg-[#121A2B] border border-[#E1E5EF] dark:border-white/10 text-[#172033] dark:text-[#EAF1FF] hover:text-[#087EAB] dark:hover:text-[#38BDF8] hover:border-[#087EAB]/45 dark:hover:border-[#38BDF8]/45 shadow-sm transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087EAB] dark:focus-visible:ring-[#38BDF8] whitespace-nowrap"
              >
                <Code2 className="w-4 h-4 text-[#087EAB] dark:text-[#38BDF8]" aria-hidden="true" />
                <span>GitHub Profile</span>
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Netravathi Police Patil LinkedIn Profile (opens in a new tab)"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-xl font-mono text-xs font-medium bg-white dark:bg-[#121A2B] border border-[#E1E5EF] dark:border-white/10 text-[#172033] dark:text-[#EAF1FF] hover:text-[#7655D9] dark:hover:text-[#9B7BFF] hover:border-[#7655D9]/45 dark:hover:border-[#9B7BFF]/45 shadow-sm transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7655D9] dark:focus-visible:ring-[#9B7BFF] whitespace-nowrap"
              >
                <Share2 className="w-4 h-4 text-[#7655D9] dark:text-[#9B7BFF]" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Academic Affiliation metadata */}
          <div className="pt-2 flex flex-wrap items-center gap-2 text-[#64708A] dark:text-[#9AA8BF] font-mono text-xs">
            <School className="w-4 h-4 text-[#087EAB] dark:text-[#38BDF8] shrink-0" aria-hidden="true" />
            <span>
              {personalInfo.currentYear} {personalInfo.degree} (AI &amp; ML) • {personalInfo.university} • CGPA: {personalInfo.cgpa} • Expected {personalInfo.expectedGraduation}
            </span>
          </div>
        </motion.div>

        {/* Right Column: Neural Constellation Visualization & Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.12 }}
          className="lg:col-span-5 relative w-full flex items-center justify-center"
        >
          <div className="relative w-full max-w-[360px] sm:max-w-md aspect-square rounded-3xl p-1 bg-gradient-to-b from-[#7655D9]/25 via-[#E1E5EF] to-transparent dark:from-[#9B7BFF]/30 dark:via-white/5 dark:to-transparent shadow-xl dark:shadow-none">
            <div
              ref={containerRef}
              className="w-full h-full rounded-[23px] bg-white/95 dark:bg-[#121A2B]/85 backdrop-blur-2xl p-5 sm:p-6 relative overflow-hidden border border-[#E1E5EF] dark:border-white/10 flex items-center justify-center"
            >
              {/* Subtle Matrix Grid */}
              <div
                className="absolute inset-0 bg-[radial-gradient(#7655D9_1px,transparent_1px)] dark:bg-[radial-gradient(#9B7BFF_1px,transparent_1px)] [background-size:20px_20px] opacity-15 pointer-events-none"
                aria-hidden="true"
              />

              {/* Interactive Neural Constellation Canvas */}
              <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              />

              {/* Central Tech Portrait Container */}
              <div className="relative z-10 w-40 h-40 sm:w-52 sm:h-52 rounded-full p-[2px] bg-gradient-to-tr from-[#7655D9] via-[#087EAB] to-[#7655D9] dark:from-[#9B7BFF] dark:via-[#38BDF8] dark:to-[#9B7BFF] shadow-2xl shadow-[#7655D9]/20 dark:shadow-[#9B7BFF]/30 group transition-transform duration-500 hover:scale-[1.03]">
                <div className="w-full h-full rounded-full overflow-hidden bg-[#EEF1F8] dark:bg-[#080B14]">
                  <img
                    src={personalInfo.avatar}
                    alt="Portrait of Netravathi Police Patil, B.Tech AI and ML student at REVA University"
                    width={384}
                    height={384}
                    className="w-full h-full object-cover object-center"
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                  />
                </div>
              </div>

              {/* Floating Telemetry Chips */}
              <div className="absolute top-3.5 left-3.5 z-20 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg bg-white/95 dark:bg-[#080B14]/90 backdrop-blur-md border border-[#7655D9]/25 dark:border-[#9B7BFF]/30 shadow-sm font-mono text-[9px] sm:text-[10px] text-[#7655D9] dark:text-[#9B7BFF]">
                <span>Python • TypeScript • React</span>
              </div>

              <div className="hidden sm:flex absolute bottom-4 left-4 z-20 px-3 py-1.5 rounded-lg bg-white/95 dark:bg-[#080B14]/90 backdrop-blur-md border border-[#087EAB]/25 dark:border-[#38BDF8]/30 shadow-sm font-mono text-[10px] text-[#087EAB] dark:text-[#38BDF8]">
                <span>Focus: AI / ML &amp; Full-Stack</span>
              </div>

              <div className="hidden sm:flex absolute top-4 right-4 z-20 px-3 py-1.5 rounded-lg bg-white/95 dark:bg-[#080B14]/90 backdrop-blur-md border border-[#E1E5EF] dark:border-white/10 shadow-sm font-mono text-[10px] text-[#172033] dark:text-[#EAF1FF]">
                <span>CGPA: <span className="text-[#7655D9] dark:text-[#9B7BFF] font-semibold">{personalInfo.cgpa}</span></span>
              </div>

              <div className="absolute bottom-3.5 right-3.5 z-20 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg bg-white/95 dark:bg-[#080B14]/90 backdrop-blur-md border border-[#E1E5EF] dark:border-white/10 text-[#64708A] dark:text-[#9AA8BF] shadow-sm font-mono text-[9px] sm:text-[10px]">
                <span>REVA Univ • {personalInfo.expectedGraduation}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Prompt */}
      <div className="mt-10 sm:mt-14 flex flex-col items-center justify-center">
        <a
          href="#about"
          className="inline-flex flex-col items-center gap-1 py-2 px-4 text-[#64708A] dark:text-[#9AA8BF] hover:text-[#7655D9] dark:hover:text-[#9B7BFF] transition-colors rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7655D9] dark:focus-visible:ring-[#9B7BFF]"
        >
          <span className="font-mono text-[10px] tracking-widest uppercase">Scroll To Explore</span>
          <ChevronDown className="w-4 h-4 text-[#7655D9] dark:text-[#9B7BFF]" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
