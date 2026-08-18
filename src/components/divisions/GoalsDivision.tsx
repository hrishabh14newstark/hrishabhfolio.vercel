import React from 'react';
import { motion } from 'motion/react';
import { DivisionWrapper } from './DivisionWrapper';
import { GOALS_DATA } from '../../data/portfolioData';
import { Target, Flag, Calendar, Rocket, Sparkles, CheckCircle2 } from 'lucide-react';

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
            className="p-4 md:p-5 rounded-xl bg-[#faf8f2] border border-[#e8dfcf] hover:border-[#c5a059] shadow-xs transition-all space-y-3 relative overflow-hidden group"
          >
            {/* Header */}
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-white text-[#8c6b23] border border-[#c5a059]/40 font-bold shadow-xs">
                    {goal.period}
                  </span>
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-white text-[#555555] border border-[#e8dfcf] font-medium">
                    {goal.category}
                  </span>
                </div>
                <h4 className="text-sm md:text-base font-serif font-bold text-[#0a0a0a] group-hover:text-[#8c6b23] transition-colors">
                  {goal.title}
                </h4>
              </div>

              <div className="flex items-center gap-2">
                <span
                  className={`text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded font-bold ${
                    goal.status === 'In Progress'
                      ? 'bg-white text-[#8c6b23] border border-[#c5a059]/60 shadow-xs'
                      : 'bg-white text-[#666666] border border-[#e8dfcf]'
                  }`}
                >
                  {goal.status}
                </span>
                <span className="text-xs font-mono font-bold text-[#8c6b23]">
                  {goal.progressPercentage}%
                </span>
              </div>
            </div>

            {/* Progress bar */}
            <div className="w-full h-1.5 bg-[#e8dfcf] rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${goal.progressPercentage}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.05 }}
                className="h-full bg-[#b89047] rounded-full"
              />
            </div>

            <p className="text-xs text-[#444444] leading-relaxed font-normal">
              {goal.description}
            </p>

            <div className="flex items-center justify-between pt-1 border-t border-[#e8dfcf] text-[10px]">
              <span className="text-[#666666] uppercase tracking-[0.2em] font-bold">
                Target Metric:
              </span>
              <span className="font-mono text-[#8c6b23] font-bold">
                {goal.targetMetrics}
              </span>
            </div>
          </div>
        ))}
      </div>
    </DivisionWrapper>
  );
};
