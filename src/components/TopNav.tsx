import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sun, Moon, Sparkles } from 'lucide-react';
import { SectionId } from '../types';
import { NAV_ITEMS } from '../data/portfolioData';
import { DynamicIcon } from './DynamicIcon';
import { useTheme } from '../context/ThemeContext';

interface TopNavProps {
  activeSection: SectionId;
  onSelectSection: (id: SectionId) => void;
}

export const TopNav: React.FC<TopNavProps> = ({ activeSection, onSelectSection }) => {
  const { theme, isDark, toggleTheme } = useTheme();
  const row1 = NAV_ITEMS.filter((item) => item.row === 1);
  const row2 = NAV_ITEMS.filter((item) => item.row === 2);

  const renderButton = (item: typeof NAV_ITEMS[0]) => {
    const isActive = activeSection === item.id;

    return (
      <motion.button
        key={item.id}
        id={`nav-btn-${item.id}`}
        onClick={() => onSelectSection(item.id)}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        className={`flex-1 min-w-[95px] sm:min-w-[105px] md:min-w-[115px] py-1.5 sm:py-2 px-2 sm:px-2.5 rounded-xl text-[9px] sm:text-[10px] uppercase tracking-[0.18em] sm:tracking-[0.2em] transition-all duration-200 flex items-center justify-center gap-1 sm:gap-1.5 shadow-sm select-none relative overflow-hidden group cursor-pointer ${
          isActive
            ? 'bg-[#fcf8ef] dark:bg-[#1c180f] text-[#0a0a0a] dark:text-[#ffffff] font-bold shadow-[0_0_15px_rgba(197,160,89,0.22)] dark:shadow-[0_0_20px_rgba(212,175,55,0.3)] border-2 border-[#b89047] dark:border-[#d4af37]'
            : 'bg-white dark:bg-[#121212] text-[#444444] dark:text-[#a0a0a0] font-semibold hover:text-[#0a0a0a] dark:hover:text-[#ffffff] hover:bg-[#faf7f0] dark:hover:bg-[#1a1a1a] border border-[#e8dfcf] dark:border-[#2b251a] hover:border-[#c5a059]/50 dark:hover:border-[#d4af37]/50'
        }`}
      >
        {/* Subtle hover golden gleam */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#c5a059]/[0.08] dark:via-[#d4af37]/[0.12] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none" />

        <DynamicIcon
          name={item.iconName}
          className={`w-3 h-3 sm:w-3.5 sm:h-3.5 transition-transform duration-200 ${
            isActive
              ? 'text-[#b89047] dark:text-[#d4af37] scale-110'
              : 'text-[#666666] dark:text-[#888888] group-hover:text-[#b89047] dark:group-hover:text-[#d4af37]'
          }`}
        />
        <span className="truncate">{item.label}</span>

        {/* Active bottom gold glow bar */}
        {isActive && (
          <motion.div
            layoutId="activeNavIndicator"
            className="absolute bottom-0 inset-x-2 h-[2.5px] bg-[#b89047] dark:bg-[#d4af37] rounded-full"
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          />
        )}
      </motion.button>
    );
  };

  return (
    <header
      id="portfolio-top-nav"
      aria-label="Portfolio section navigation"
      className="w-full bg-white/95 dark:bg-[#0e0e0e]/95 backdrop-blur-xl border border-[#c5a059]/30 dark:border-[#d4af37]/35 rounded-2xl p-2.5 sm:p-3 shadow-xl shadow-[#c5a059]/5 dark:shadow-[#000000]/50 space-y-2 transition-colors duration-300"
    >
      {/* Top Header Bar with Mode Toggle */}
      <div className="flex items-center justify-between px-1 pb-1 border-b border-[#e8dfcf]/80 dark:border-[#242018]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#b89047] dark:bg-[#d4af37] animate-pulse" />
          <span className="text-[9px] sm:text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[#666666] dark:text-[#a59473] flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-[#b89047] dark:text-[#d4af37]" />
            <span>PORTFOLIO DIVISIONS</span>
          </span>
        </div>

        {/* Theme Toggle Button */}
        <button
          id="theme-toggle-btn"
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
          title={`Switch to ${isDark ? 'light' : 'dark'} theme`}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#faf7f0] dark:bg-[#181510] hover:bg-[#f3ede0] dark:hover:bg-[#231e15] border border-[#c5a059]/50 dark:border-[#d4af37]/60 text-[#0a0a0a] dark:text-[#f5f5f5] text-[10px] font-mono font-bold transition-all duration-200 cursor-pointer shadow-xs active:scale-95 group select-none"
        >
          <AnimatePresence mode="wait" initial={false}>
            {isDark ? (
              <motion.div
                key="moon"
                initial={{ rotate: -90, opacity: 0, scale: 0.8 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 90, opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-1.5 text-[#e5c158]"
              >
                <Moon className="w-3.5 h-3.5 fill-[#e5c158]" />
                <span className="text-[9px] uppercase tracking-wider text-[#d4af37] font-bold">
                  DARK THEME
                </span>
              </motion.div>
            ) : (
              <motion.div
                key="sun"
                initial={{ rotate: 90, opacity: 0, scale: 0.8 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: -90, opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-1.5 text-[#b89047]"
              >
                <Sun className="w-3.5 h-3.5 text-[#b89047]" />
                <span className="text-[9px] uppercase tracking-wider text-[#8c6b23] font-bold">
                  LIGHT THEME
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Navigation Rows */}
      {/* Row 1 */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 sm:gap-2">
        {row1.map(renderButton)}
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 sm:gap-2">
        {row2.map(renderButton)}
      </div>
    </header>
  );
};
