import React from 'react';
import { motion } from 'motion/react';
import { DivisionWrapper } from './DivisionWrapper';
import { GOALS_DATA } from '../../data/portfolioData';

export const GoalsDivision: React.FC = () => {
  return (
    <DivisionWrapper
      id="goals"
      title="GOALS"
      subtitle="Strategic roadmap, technical research milestones & long-term venture objectives"
      iconName="Target"
      badgeText="2026 – 2027 ROADMAP"
    >
      <div className="space-y-4">
        {GOALS_DATA.map((goal, idx) => (
          <div
            key={goal.id}
            className="p-4 md:p-5 rounded-xl bg-[#faf8f2] dark:bg-[#141414] border border-[#e8dfcf] dark:border-[#2a261c] hover:border-[#c5a059] dark:hover:border-[#d4af37] shadow-xs transition-all space-y-3 relative overflow-hidden group"
          >
            {/* Header */}
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-white dark:bg-[#1e1e1e] text-[#8c6b23] dark:text-[#d4af37] border border-[#c5a059]/40 dark:border-[#d4af37]/40 font-bold shadow-xs">
                    {goal.period}
                  </span>
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-white dark:bg-[#1e1e1e] text-[#555555] dark:text-[#a0a0a0] border border-[#e8dfcf] dark:border-[#2a261c] font-medium">
                    {goal.category}
                  </span>
                </div>
                <h4 className="text-sm md:text-base font-serif font-bold text-[#0a0a0a] dark:text-[#ffffff] group-hover:text-[#8c6b23] dark:group-hover:text-[#d4af37] transition-colors">
                  {goal.title}
                </h4>
              </div>

              <div className="flex items-center gap-2">
                <span
                  className={`text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded font-bold ${
                    goal.status === 'In Progress'
                      ? 'bg-white dark:bg-[#1e1e1e] text-[#8c6b23] dark:text-[#d4af37] border border-[#c5a059]/60 dark:border-[#d4af37]/50 shadow-xs'
                      : 'bg-white dark:bg-[#1e1e1e] text-[#666666] dark:text-[#a0a0a0] border border-[#e8dfcf] dark:border-[#2a261c]'
                  }`}
                >
                  {goal.status}
                </span>
                <span className="text-xs font-mono font-bold text-[#8c6b23] dark:text-[#d4af37]">
                  {goal.progressPercentage}%
                </span>
              </div>
            </div>

            {/* Progress bar */}
            <div className="w-full h-1.5 bg-[#e8dfcf] dark:bg-[#2a261c] rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${goal.progressPercentage}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.05 }}
                className="h-full bg-[#b89047] dark:bg-[#d4af37] rounded-full"
              />
            </div>

            <p className="text-xs text-[#444444] dark:text-[#cccccc] leading-relaxed font-normal">
              {goal.description}
            </p>

            <div className="flex items-center justify-between pt-1 border-t border-[#e8dfcf] dark:border-[#2a261c] text-[10px]">
              <span className="text-[#666666] dark:text-[#999999] uppercase tracking-[0.2em] font-bold">
                Target Metric:
              </span>
              <span className="font-mono text-[#8c6b23] dark:text-[#d4af37] font-bold">
                {goal.targetMetrics}
              </span>
            </div>
          </div>
        ))}
      </div>
    </DivisionWrapper>
  );
};
