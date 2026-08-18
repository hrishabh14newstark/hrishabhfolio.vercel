import React from 'react';
import { motion } from 'motion/react';
import { SectionId } from '../types';
import { NAV_ITEMS } from '../data/portfolioData';
import { DynamicIcon } from './DynamicIcon';

interface TopNavProps {
  activeSection: SectionId;
  onSelectSection: (id: SectionId) => void;
}

export const TopNav: React.FC<TopNavProps> = ({ activeSection, onSelectSection }) => {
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
        className={`flex-1 min-w-[100px] sm:min-w-[110px] md:min-w-[120px] py-2 px-2.5 rounded-xl text-[10px] uppercase tracking-[0.2em] transition-all duration-200 flex items-center justify-center gap-1.5 shadow-sm select-none relative overflow-hidden group cursor-pointer ${
          isActive
            ? 'bg-[#fcf8ef] text-[#0a0a0a] font-bold shadow-[0_0_15px_rgba(197,160,89,0.22)] border-2 border-[#b89047]'
            : 'bg-white text-[#444444] font-semibold hover:text-[#0a0a0a] hover:bg-[#faf7f0] border border-[#e8dfcf] hover:border-[#c5a059]/50'
        }`}
      >
        {/* Subtle hover golden gleam */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#c5a059]/[0.08] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none" />

        <DynamicIcon
          name={item.iconName}
          className={`w-3.5 h-3.5 transition-transform duration-200 ${
            isActive ? 'text-[#b89047] scale-110' : 'text-[#666666] group-hover:text-[#b89047]'
          }`}
        />
        <span className="truncate">{item.label}</span>

        {/* Active bottom gold glow bar */}
        {isActive && (
          <motion.div
            layoutId="activeNavIndicator"
            className="absolute bottom-0 inset-x-2 h-[2.5px] bg-[#b89047] rounded-full"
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
      className="w-full bg-white/95 backdrop-blur-xl border border-[#c5a059]/30 rounded-2xl p-2.5 sm:p-3 shadow-xl shadow-[#c5a059]/5 space-y-2"
    >
      {/* Row 1 */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {row1.map(renderButton)}
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {row2.map(renderButton)}
      </div>
    </header>
  );
};
