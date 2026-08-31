import React from 'react';
import { motion } from 'motion/react';
import { SectionId } from '../../types';
import { DynamicIcon } from '../DynamicIcon';

interface DivisionWrapperProps {
  id: SectionId;
  title: string;
  subtitle?: string;
  iconName: string;
  badgeText?: string;
  children: React.ReactNode;
  className?: string;
}

export const DivisionWrapper: React.FC<DivisionWrapperProps> = ({
  id,
  title,
  subtitle,
  iconName,
  badgeText,
  children,
  className = '',
}) => {
  return (
    <section
      id={`section-${id}`}
      data-section={id}
      className={`w-full h-full flex flex-col bg-white dark:bg-[#0e0e0e] border border-[#c5a059]/30 dark:border-[#d4af37]/30 rounded-2xl shadow-xl shadow-[#c5a059]/5 dark:shadow-[#000000]/60 relative overflow-hidden transition-colors duration-300 ${className}`}
    >
      {/* Subtle top ambient champagne gold glow */}
      <div className="absolute top-0 right-0 w-72 h-28 bg-[#c5a059]/[0.08] dark:bg-[#d4af37]/[0.08] blur-3xl pointer-events-none" />

      {/* Fixed Section Header (Fixed in place, does not scroll) */}
      <header className="flex-shrink-0 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 md:px-7 py-3.5 sm:py-4 border-b border-[#e8dfcf] dark:border-[#242018] bg-white/95 dark:bg-[#0e0e0e]/95 backdrop-blur-md relative z-20 transition-colors duration-300">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#fcf8ef] dark:bg-[#1c180f] border border-[#c5a059]/60 dark:border-[#d4af37]/50 flex items-center justify-center text-[#b89047] dark:text-[#d4af37] shadow-xs flex-shrink-0">
            <DynamicIcon name={iconName} className="w-4 h-4 text-[#b89047] dark:text-[#d4af37]" />
          </div>
          <div className="min-w-0">
            <h2 className="text-base sm:text-lg md:text-xl font-serif font-bold tracking-tight text-[#0a0a0a] dark:text-[#ffffff] uppercase flex items-center gap-2 truncate">
              {title}
            </h2>
            {subtitle && (
              <p className="text-[10px] sm:text-[11px] md:text-xs text-[#555555] dark:text-[#a0a0a0] font-medium tracking-wide mt-0.5 truncate">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {badgeText && (
          <span className="text-[8px] sm:text-[9px] font-mono tracking-[0.2em] uppercase px-2.5 py-1 rounded-full bg-[#fcf8ef] dark:bg-[#1c180f] text-[#8c6b23] dark:text-[#d4af37] border border-[#c5a059]/50 dark:border-[#d4af37]/50 shadow-xs flex-shrink-0 font-bold">
            {badgeText}
          </span>
        )}
      </header>

      {/* Scrollable Body Content (Only this body section scrolls) */}
      <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6 md:p-7 relative z-10 custom-scrollbar space-y-4 text-[#0a0a0a] dark:text-[#f5f5f5]">
        {children}
      </div>
    </section>
  );
};
