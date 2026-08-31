import React from 'react';
import { motion } from 'motion/react';
import { DivisionWrapper } from './DivisionWrapper';
import { LANGUAGES_DATA } from '../../data/portfolioData';
import { Code2, Globe } from 'lucide-react';

export const LanguagesDivision: React.FC = () => {
  const programmingLangs = LANGUAGES_DATA.filter((l) => l.type === 'programming');
  const spokenLangs = LANGUAGES_DATA.filter((l) => l.type === 'spoken');

  return (
    <DivisionWrapper
      id="languages"
      title="LANGUAGES"
      subtitle="Syntactic & linguistic fluency across computational and natural languages"
      iconName="Code2"
      badgeText="SYSTEMS & SPOKEN"
    >
      <div className="space-y-6">
        {/* Programming Languages */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#666666] dark:text-[#a0a0a0]">
            <Code2 className="w-3.5 h-3.5 text-[#b89047] dark:text-[#d4af37]" />
            <span>Core Computational Languages</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {programmingLangs.map((lang, idx) => (
              <div
                key={lang.name}
                className="p-4 rounded-xl bg-[#faf8f2] dark:bg-[#141414] border border-[#e8dfcf] dark:border-[#2a261c] hover:border-[#c5a059] dark:hover:border-[#d4af37] shadow-xs transition-all space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-bold text-[#0a0a0a] dark:text-[#f5f5f5] flex items-center gap-2">
                      {lang.name}
                    </h4>
                    <p className="text-[10px] text-[#8c6b23] dark:text-[#d4af37] uppercase tracking-wider font-bold">
                      {lang.proficiency}
                    </p>
                  </div>
                  <span className="text-xs font-mono font-bold text-[#8c6b23] dark:text-[#d4af37]">
                    {lang.levelPercentage}%
                  </span>
                </div>

                <div className="w-full h-1.5 bg-[#e8dfcf] dark:bg-[#2a261c] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${lang.levelPercentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: idx * 0.05 }}
                    className="h-full bg-[#b89047] dark:bg-[#d4af37] rounded-full"
                  />
                </div>

                <p className="text-xs text-[#444444] dark:text-[#cccccc] leading-relaxed font-normal">
                  {lang.context}
                </p>

                {lang.favoriteFrameworks && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {lang.favoriteFrameworks.map((fw, fwIdx) => (
                      <span
                        key={fwIdx}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-white dark:bg-[#1e1e1e] text-[#555555] dark:text-[#a0a0a0] border border-[#e8dfcf] dark:border-[#2a261c] font-medium"
                      >
                        {fw}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Spoken Languages */}
        <div className="space-y-3 pt-2 border-t border-[#e8dfcf] dark:border-[#2a261c]">
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#666666] dark:text-[#a0a0a0]">
            <Globe className="w-3.5 h-3.5 text-[#b89047] dark:text-[#d4af37]" />
            <span>Spoken & Communication Languages</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {spokenLangs.map((lang) => (
              <div
                key={lang.name}
                className="p-4 rounded-xl bg-[#faf8f2] dark:bg-[#141414] border border-[#e8dfcf] dark:border-[#2a261c] hover:border-[#c5a059] dark:hover:border-[#d4af37] shadow-xs transition-all flex items-start gap-3"
              >
                <div className="w-9 h-9 rounded-xl bg-white dark:bg-[#1e1e1e] border border-[#c5a059]/50 dark:border-[#d4af37]/50 flex items-center justify-center text-[#b89047] dark:text-[#d4af37] shadow-xs flex-shrink-0">
                  <Globe className="w-4 h-4 text-[#b89047] dark:text-[#d4af37]" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-[#0a0a0a] dark:text-[#ffffff]">{lang.name}</h4>
                    <span className="text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-white dark:bg-[#1e1e1e] text-[#8c6b23] dark:text-[#d4af37] border border-[#c5a059]/40 dark:border-[#d4af37]/40 font-bold shadow-xs">
                      {lang.proficiency}
                    </span>
                  </div>
                  <p className="text-xs text-[#555555] dark:text-[#a0a0a0] font-normal">{lang.context}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DivisionWrapper>
  );
};
