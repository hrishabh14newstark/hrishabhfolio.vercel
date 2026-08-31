import React, { useState } from 'react';
import { DivisionWrapper } from './DivisionWrapper';
import { TOOLS_DATA } from '../../data/portfolioData';
import { DynamicIcon } from '../DynamicIcon';

export const ToolsDivision: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Toolchains' },
    { id: 'AI & ML Frameworks', label: 'AI & ML Frameworks' },
    { id: 'Cloud & Distributed', label: 'Cloud & Distributed' },
    { id: 'Development & DevSecOps', label: 'DevSecOps & IDEs' },
    { id: 'Edge & Embedded', label: 'Edge & Hardware' },
  ];

  const filteredTools = selectedCat === 'all'
    ? TOOLS_DATA
    : TOOLS_DATA.filter((t) => t.category === selectedCat);

  return (
    <DivisionWrapper
      id="tools"
      title="TOOLS"
      subtitle="Developer toolchain, neural compilers, cloud orchestrators & hardware SDKs"
      iconName="Wrench"
      badgeText="MODERN STACK"
    >
      <div className="space-y-5">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCat(c.id)}
              className={`text-[10px] uppercase tracking-[0.2em] px-3 py-1.5 rounded-xl font-bold transition-all select-none cursor-pointer ${
                selectedCat === c.id
                  ? 'bg-[#fcf8ef] dark:bg-[#1c180f] text-[#0a0a0a] dark:text-[#ffffff] shadow-xs border-2 border-[#b89047] dark:border-[#d4af37]'
                  : 'bg-white dark:bg-[#121212] text-[#555555] dark:text-[#a0a0a0] hover:text-[#0a0a0a] dark:hover:text-[#ffffff] border border-[#e8dfcf] dark:border-[#2a261c] hover:bg-[#faf7f0] dark:hover:bg-[#1c1c1c]'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {filteredTools.map((tool) => (
            <div
              key={tool.name}
              className="p-3.5 rounded-xl bg-[#faf8f2] dark:bg-[#141414] border border-[#e8dfcf] dark:border-[#2a261c] hover:border-[#c5a059] dark:hover:border-[#d4af37] shadow-xs transition-all flex items-start gap-3 group"
            >
              <div className="w-9 h-9 rounded-lg bg-white dark:bg-[#1e1e1e] border border-[#c5a059]/50 dark:border-[#d4af37]/50 flex items-center justify-center text-[#b89047] dark:text-[#d4af37] group-hover:text-[#8c6b23] dark:group-hover:text-[#e5c158] shadow-xs transition-all flex-shrink-0 mt-0.5">
                <DynamicIcon name={tool.icon || 'Wrench'} className="w-4 h-4" />
              </div>

              <div className="space-y-1 min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <h4 className="text-xs font-bold text-[#0a0a0a] dark:text-[#f5f5f5] group-hover:text-[#8c6b23] dark:group-hover:text-[#d4af37] truncate">
                    {tool.name}
                  </h4>
                  <span className="text-[9px] font-mono text-[#8c6b23] dark:text-[#d4af37] bg-white dark:bg-[#1e1e1e] px-1.5 py-0.5 rounded border border-[#c5a059]/40 dark:border-[#d4af37]/40 font-bold flex-shrink-0">
                    {tool.experience}
                  </span>
                </div>
                <p className="text-[10px] text-[#555555] dark:text-[#aaaaaa] line-clamp-2 leading-relaxed font-normal">
                  {tool.useCase}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DivisionWrapper>
  );
};
