import React from 'react';
import { DivisionWrapper } from './DivisionWrapper';
import { HOBBIES_DATA } from '../../data/portfolioData';
import { DynamicIcon } from '../DynamicIcon';
import { Gamepad2, Sparkles, CheckCircle2 } from 'lucide-react';

export const HobbyDivision: React.FC = () => {
  return (
    <DivisionWrapper
      id="hobby"
      title="HOBBY"
      subtitle="Creative outlets, robotics tinkering, astrophotography & strategic pursuits"
      iconName="Gamepad2"
      badgeText="BEYOND CODE"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {HOBBIES_DATA.map((hobby) => (
          <div
            key={hobby.id}
            className="p-4 rounded-xl bg-[#faf8f2] border border-[#e8dfcf] hover:border-[#c5a059] shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-3 group"
          >
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-white border border-[#c5a059]/50 flex items-center justify-center text-[#b89047] group-hover:scale-105 shadow-xs transition-transform">
                  <DynamicIcon name={hobby.icon} className="w-4 h-4 text-[#b89047]" />
                </div>
                <div>
                  <h4 className="text-sm font-serif font-bold text-[#0a0a0a] group-hover:text-[#8c6b23] transition-colors">
                    {hobby.title}
                  </h4>
                  <p className="text-[10px] text-[#8c6b23] font-bold uppercase tracking-wider">{hobby.subtitle}</p>
                </div>
              </div>

              <p className="text-xs text-[#444444] leading-relaxed font-normal">
                {hobby.description}
              </p>
            </div>

            {hobby.highlights && (
              <div className="pt-2 border-t border-[#e8dfcf] space-y-1">
                {hobby.highlights.map((hl, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 text-[10px] text-[#555555] font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#b89047]" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </DivisionWrapper>
  );
};
