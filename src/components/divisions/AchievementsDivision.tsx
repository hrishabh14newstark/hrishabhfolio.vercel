import React from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { DivisionWrapper } from './DivisionWrapper';
import { ACHIEVEMENTS_DATA } from '../../data/portfolioData';
import { Trophy, Calendar } from 'lucide-react';

export const AchievementsDivision: React.FC = () => {
  const triggerConfetti = (e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 40,
      spread: 60,
      origin: { x, y },
      colors: ['#b89047', '#c5a059', '#111111', '#e8dfcf'],
    });
  };

  return (
    <DivisionWrapper
      id="achievements"
      title="ACHIEVEMENTS"
      subtitle="Honors, hackathon victories, research publications & venture recognitions"
      iconName="Trophy"
      badgeText="HONORS & MILESTONES"
    >
      <div className="space-y-3.5">
        {ACHIEVEMENTS_DATA.map((item) => (
          <motion.div
            key={item.id}
            onClick={triggerConfetti}
            whileHover={{ scale: 1.01 }}
            className="p-4 md:p-5 rounded-xl bg-[#faf8f2] dark:bg-[#141414] border border-[#e8dfcf] dark:border-[#2a261c] hover:border-[#c5a059] dark:hover:border-[#d4af37] shadow-xs hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer group relative overflow-hidden"
          >
            {/* Subtle glow on hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#c5a059]/0 via-[#c5a059]/10 dark:via-[#d4af37]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-white dark:bg-[#1e1e1e] border border-[#c5a059]/60 dark:border-[#d4af37]/50 flex items-center justify-center text-[#b89047] dark:text-[#d4af37] flex-shrink-0 group-hover:scale-105 shadow-xs transition-transform">
                <Trophy className="w-5 h-5 text-[#b89047] dark:text-[#d4af37]" />
              </div>

              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="text-sm md:text-base font-serif font-bold text-[#0a0a0a] dark:text-[#f5f5f5] group-hover:text-[#8c6b23] dark:group-hover:text-[#d4af37] transition-colors">
                    {item.title}
                  </h4>
                  <span className="text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-white dark:bg-[#1e1e1e] text-[#8c6b23] dark:text-[#d4af37] border border-[#c5a059]/40 dark:border-[#d4af37]/40 font-bold shadow-xs">
                    {item.badge}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs text-[#555555] dark:text-[#aaaaaa]">
                  <span className="font-semibold text-[#333333] dark:text-[#cccccc]">{item.organization}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1 font-mono text-[10px]">
                    <Calendar className="w-3 h-3 text-[#b89047] dark:text-[#d4af37]" />
                    {item.date}
                  </span>
                </div>

                <p className="text-xs text-[#444444] dark:text-[#cccccc] leading-relaxed pt-0.5 font-normal">
                  {item.description}
                </p>
              </div>
            </div>

            {item.metric && (
              <div className="flex md:flex-col items-center md:items-end justify-between md:justify-center border-t md:border-t-0 md:border-l border-[#e8dfcf] dark:border-[#2a261c] pt-2 md:pt-0 md:pl-4 flex-shrink-0">
                <span className="text-[9px] text-[#666666] dark:text-[#999999] uppercase tracking-[0.2em] font-bold">
                  Impact Rank
                </span>
                <span className="text-xs font-mono font-bold text-[#8c6b23] dark:text-[#d4af37] bg-white dark:bg-[#1e1e1e] px-2 py-0.5 rounded border border-[#c5a059]/50 dark:border-[#d4af37]/50 shadow-xs">
                  {item.metric}
                </span>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </DivisionWrapper>
  );
};
