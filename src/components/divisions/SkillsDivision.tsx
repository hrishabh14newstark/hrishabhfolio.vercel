import React, { useState } from 'react';
import { motion } from 'motion/react';
import { DivisionWrapper } from './DivisionWrapper';
import { SKILLS_DATA } from '../../data/portfolioData';

export const SkillsDivision: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Domains' },
    { id: 'ai-ml', label: 'AI & Neural Systems' },
    { id: 'engineering', label: 'Systems & Hardware' },
    { id: 'architecture', label: 'Cloud & Infrastructure' },
    { id: 'leadership', label: 'AI Product & Strategy' },
  ];

  const filteredSkills = selectedCategory === 'all'
    ? SKILLS_DATA
    : SKILLS_DATA.filter((s) => s.category === selectedCategory);

  return (
    <DivisionWrapper
      id="skills"
      title="SKILLS"
      subtitle="Depth matrix across machine learning, agentic engines & systems engineering"
      iconName="Cpu"
      badgeText="PRODUCTION TESTED"
    >
      <div className="space-y-5">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`text-[10px] uppercase tracking-[0.2em] px-3 py-1.5 rounded-xl font-bold transition-all select-none cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#fcf8ef] dark:bg-[#1c180f] text-[#0a0a0a] dark:text-[#ffffff] shadow-xs border-2 border-[#b89047] dark:border-[#d4af37]'
                  : 'bg-white dark:bg-[#121212] text-[#555555] dark:text-[#a0a0a0] hover:text-[#0a0a0a] dark:hover:text-[#ffffff] border border-[#e8dfcf] dark:border-[#2a261c] hover:bg-[#faf7f0] dark:hover:bg-[#1c1c1c]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filteredSkills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.04 }}
              className="p-3.5 rounded-xl bg-[#faf8f2] dark:bg-[#141414] border border-[#e8dfcf] dark:border-[#2a261c] hover:border-[#c5a059] dark:hover:border-[#d4af37] shadow-xs transition-all space-y-2 group"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-2">
                <h4 className="text-xs md:text-sm font-bold text-[#0a0a0a] dark:text-[#f5f5f5] group-hover:text-[#8c6b23] dark:group-hover:text-[#d4af37] leading-snug">
                  {skill.name}
                </h4>
                <span className="text-xs font-mono font-bold text-[#8c6b23] dark:text-[#d4af37] flex-shrink-0">
                  {skill.level}%
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full h-1.5 bg-[#e8dfcf] dark:bg-[#2a261c] rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className="h-full bg-[#b89047] dark:bg-[#d4af37] rounded-full"
                />
              </div>

              <div className="flex items-center justify-between text-[10px] text-[#555555] dark:text-[#a0a0a0] pt-0.5">
                <p className="text-[10px] text-[#444444] dark:text-[#cccccc] line-clamp-1 font-normal">
                  {skill.highlight}
                </p>
                <span className="font-mono text-[9px] text-[#8c6b23] dark:text-[#d4af37] font-bold flex-shrink-0 ml-2">
                  {skill.years}y exp
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </DivisionWrapper>
  );
};
