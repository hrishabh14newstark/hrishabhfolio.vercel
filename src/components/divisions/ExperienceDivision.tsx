import React from 'react';
import { DivisionWrapper } from './DivisionWrapper';
import { EXPERIENCE_DATA } from '../../data/portfolioData';
import { Calendar, MapPin, CheckCircle, TrendingUp } from 'lucide-react';

export const ExperienceDivision: React.FC = () => {
  return (
    <DivisionWrapper
      id="experience"
      title="EXPERIENCE"
      subtitle="Engineering leadership, venture founding & research track"
      iconName="Briefcase"
      badgeText="4+ YEARS IN DEEP TECH"
    >
      <div className="space-y-4">
        {EXPERIENCE_DATA.map((exp) => (
          <div
            key={exp.id}
            className="p-4 md:p-5 rounded-xl bg-[#faf8f2] dark:bg-[#141414] border border-[#e8dfcf] dark:border-[#2a261c] hover:border-[#c5a059] dark:hover:border-[#d4af37] shadow-xs transition-all space-y-3.5 relative overflow-hidden group"
          >
            {exp.isCurrent && (
              <div className="absolute top-0 right-0 px-3 py-0.5 bg-[#c5a059] dark:bg-[#d4af37] text-black text-[9px] font-bold uppercase tracking-[0.2em] rounded-bl-lg shadow-xs">
                Current Role
              </div>
            )}

            {/* Header */}
            <div className="flex flex-wrap items-start justify-between gap-2 pr-12">
              <div>
                <h3 className="text-sm md:text-base font-serif font-bold text-[#0a0a0a] dark:text-[#ffffff] group-hover:text-[#8c6b23] dark:group-hover:text-[#d4af37] transition-colors">
                  {exp.role}
                </h3>
                <div className="flex items-center gap-2 mt-0.5 text-xs text-[#8c6b23] dark:text-[#d4af37] font-semibold">
                  <span>{exp.company}</span>
                  <span className="text-[#999999]">•</span>
                  <span className="text-[#555555] dark:text-[#a0a0a0] font-normal">{exp.companyType}</span>
                </div>
              </div>

              <div className="flex flex-col items-end text-xs text-[#555555] dark:text-[#a0a0a0]">
                <span className="flex items-center gap-1 font-mono text-[#333333] dark:text-[#d4d4d4] text-[10px] font-medium">
                  <Calendar className="w-3 h-3 text-[#b89047] dark:text-[#d4af37]" />
                  {exp.period}
                </span>
                <span className="flex items-center gap-1 text-[10px] text-[#666666] dark:text-[#999999] mt-0.5">
                  <MapPin className="w-3 h-3 text-[#b89047] dark:text-[#d4af37]" />
                  {exp.location}
                </span>
              </div>
            </div>

            <p className="text-xs text-[#333333] dark:text-[#cccccc] leading-relaxed font-normal">
              {exp.summary}
            </p>

            {/* Key Achievements */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[9px] font-bold text-[#666666] dark:text-[#999999] uppercase tracking-[0.2em] block">
                Impact & Key Milestones:
              </span>
              <div className="space-y-1.5">
                {exp.achievements.map((ach, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-[#333333] dark:text-[#cccccc] font-normal">
                    <CheckCircle className="w-3.5 h-3.5 text-[#b89047] dark:text-[#d4af37] mt-0.5 flex-shrink-0" />
                    <span>{ach}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Metrics & Tech Stack */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#e8dfcf] dark:border-[#2a261c]">
              <div className="flex flex-wrap gap-1.5">
                {exp.technologies.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-white dark:bg-[#1e1e1e] text-[#8c6b23] dark:text-[#d4af37] border border-[#c5a059]/40 dark:border-[#d4af37]/40 font-semibold"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {exp.metrics && (
                <div className="flex items-center gap-3">
                  {exp.metrics.map((m, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 text-xs font-mono">
                      <TrendingUp className="w-3.5 h-3.5 text-[#b89047] dark:text-[#d4af37]" />
                      <span className="text-[#666666] dark:text-[#999999] text-[10px] uppercase tracking-wider">{m.label}:</span>
                      <span className="text-[#0a0a0a] dark:text-[#ffffff] font-bold">{m.value}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </DivisionWrapper>
  );
};
