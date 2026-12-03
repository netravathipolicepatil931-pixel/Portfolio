import React from 'react';
import { motion } from 'motion/react';
import { Cpu, Terminal, Code2, Database, Brain, Globe, Wrench } from 'lucide-react';
import { skillsCategories } from '../data/portfolioData.js';

export default function Skills() {
  const {
    programmingLanguages,
    webDevelopment,
    aiMl,
    databases,
    developerTools
  } = skillsCategories;

  return (
    <section
      className="py-20 sm:py-24 px-5 sm:px-6 md:px-12 max-w-7xl mx-auto border-t border-[#E1E5EF] dark:border-white/5 scroll-mt-24"
      id="skills"
    >
      {/* Section Header */}
      <div className="flex flex-col space-y-2 mb-10 sm:mb-12">
        <div className="flex items-center gap-2 font-mono text-xs text-[#087EAB] dark:text-[#38BDF8] tracking-widest uppercase">
          <Cpu className="w-4 h-4 text-[#087EAB] dark:text-[#38BDF8]" aria-hidden="true" />
          <span>02 / TECHNICAL SKILLS</span>
        </div>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#172033] dark:text-[#EAF1FF]">
          Tools &amp; Technologies I Build With.
        </h2>
        <p className="font-body text-sm md:text-base text-[#64708A] dark:text-[#9AA8BF] max-w-2xl">
          Languages, web frameworks, AI/ML areas, databases, and developer tools applied across coursework and projects.
        </p>
      </div>

      {/* Bento Grid for 5 Verified Skill Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
        {/* 1. Programming Languages */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.35 }}
          className="lg:col-span-6 glass-card rounded-2xl p-6 relative overflow-hidden"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2.5">
              <Code2 className="w-4 h-4 text-[#7655D9] dark:text-[#9B7BFF]" aria-hidden="true" />
              <h3 className="font-display text-base font-semibold text-[#172033] dark:text-[#EAF1FF]">
                {programmingLanguages.title}
              </h3>
            </div>
            <span className="font-mono text-[10px] text-[#64708A] dark:text-[#9AA8BF]">
              {programmingLanguages.subtitle}
            </span>
          </div>
          <p className="font-body text-xs text-[#64708A] dark:text-[#9AA8BF] mb-4 leading-relaxed">
            {programmingLanguages.description}
          </p>
          <div className="flex flex-wrap gap-2.5">
            {programmingLanguages.skills.map((skill) => {
              const Icon = skill.icon === 'code' ? Code2 : skill.icon === 'terminal' ? Terminal : Globe;
              return (
                <div
                  key={skill.name}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-xl font-mono text-xs border transition-colors ${
                    skill.focus
                      ? 'bg-[#7655D9]/10 border-[#7655D9]/35 text-[#172033] dark:bg-[#9B7BFF]/15 dark:border-[#9B7BFF]/40 dark:text-[#EAF1FF]'
                      : 'bg-[#EEF1F8] border-[#E1E5EF] text-[#172033] dark:bg-[#080B14] dark:border-white/10 dark:text-[#EAF1FF]'
                  }`}
                >
                  <Icon
                    className={`w-3.5 h-3.5 ${
                      skill.focus
                        ? 'text-[#7655D9] dark:text-[#9B7BFF]'
                        : 'text-[#087EAB] dark:text-[#38BDF8]'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{skill.name}</span>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* 2. Web Development */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.35, delay: 0.05 }}
          className="lg:col-span-6 glass-card rounded-2xl p-6 relative overflow-hidden"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2.5">
              <Globe className="w-4 h-4 text-[#087EAB] dark:text-[#38BDF8]" aria-hidden="true" />
              <h3 className="font-display text-base font-semibold text-[#172033] dark:text-[#EAF1FF]">
                {webDevelopment.title}
              </h3>
            </div>
            <span className="font-mono text-[10px] text-[#64708A] dark:text-[#9AA8BF]">
              {webDevelopment.subtitle}
            </span>
          </div>
          <p className="font-body text-xs text-[#64708A] dark:text-[#9AA8BF] mb-4 leading-relaxed">
            {webDevelopment.description}
          </p>
          <div className="flex flex-wrap gap-2.5">
            {webDevelopment.skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 rounded-xl bg-[#EEF1F8] dark:bg-[#080B14] border border-[#E1E5EF] dark:border-white/10 text-[#172033] dark:text-[#EAF1FF] font-mono text-xs"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>

        {/* 3. AI & Machine Learning */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.35, delay: 0.1 }}
          className="lg:col-span-4 glass-card rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-display text-base font-semibold text-[#172033] dark:text-[#EAF1FF]">
              {aiMl.title}
            </h3>
            <Brain className="w-4 h-4 text-[#7655D9] dark:text-[#9B7BFF]" aria-hidden="true" />
          </div>
          <p className="font-body text-xs text-[#64708A] dark:text-[#9AA8BF] mb-4 leading-relaxed">
            {aiMl.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {aiMl.skills.map((area) => (
              <span
                key={area.name}
                className={`px-2.5 py-1 rounded-lg font-mono text-xs border ${
                  area.highlight === 'purple'
                    ? 'bg-[#7655D9]/10 border-[#7655D9]/25 text-[#5D3EC2] dark:bg-[#9B7BFF]/10 dark:border-[#9B7BFF]/30 dark:text-[#9B7BFF]'
                    : area.highlight === 'cyan'
                    ? 'bg-[#087EAB]/10 border-[#087EAB]/25 text-[#087EAB] dark:bg-[#38BDF8]/10 dark:border-[#38BDF8]/30 dark:text-[#38BDF8]'
                    : 'bg-[#EEF1F8] border-[#E1E5EF] text-[#172033] dark:bg-[#080B14] dark:border-white/10 dark:text-[#EAF1FF]'
                }`}
              >
                {area.name}
              </span>
            ))}
          </div>
        </motion.div>

        {/* 4. Databases */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.35, delay: 0.15 }}
          className="lg:col-span-4 glass-card rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-display text-base font-semibold text-[#172033] dark:text-[#EAF1FF]">
              {databases.title}
            </h3>
            <Database className="w-4 h-4 text-[#087EAB] dark:text-[#38BDF8]" aria-hidden="true" />
          </div>
          <p className="font-body text-xs text-[#64708A] dark:text-[#9AA8BF] mb-4 leading-relaxed">
            {databases.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {databases.skills.map((db) => (
              <span
                key={db}
                className="px-2.5 py-1 rounded-lg bg-[#EEF1F8] dark:bg-[#080B14] border border-[#E1E5EF] dark:border-white/10 font-mono text-xs text-[#172033] dark:text-[#EAF1FF]"
              >
                {db}
              </span>
            ))}
          </div>
        </motion.div>

        {/* 5. Developer Tools */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.35, delay: 0.2 }}
          className="lg:col-span-4 glass-card rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-display text-base font-semibold text-[#172033] dark:text-[#EAF1FF]">
              {developerTools.title}
            </h3>
            <Wrench className="w-4 h-4 text-[#7655D9] dark:text-[#9B7BFF]" aria-hidden="true" />
          </div>
          <p className="font-body text-xs text-[#64708A] dark:text-[#9AA8BF] mb-4 leading-relaxed">
            {developerTools.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {developerTools.skills.map((tool) => (
              <span
                key={tool}
                className="px-2.5 py-1 rounded-lg bg-[#EEF1F8] dark:bg-[#080B14] border border-[#E1E5EF] dark:border-white/10 font-mono text-xs text-[#172033] dark:text-[#EAF1FF]"
              >
                {tool}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
