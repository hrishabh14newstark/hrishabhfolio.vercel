import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROFILE_DATA, ACADEMIC_DATA, EXPERIENCE_DATA, SKILLS_DATA } from '../data/portfolioData';
import { X, Printer, Mail, Phone, MapPin } from 'lucide-react';
import { DefaultAvatarSvg } from './DefaultAvatarSvg';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [avatarSrc, setAvatarSrc] = useState<string>(() => {
    return localStorage.getItem('custom_portfolio_avatar') || '/image.jpg';
  });
  const [imageLoadFailed, setImageLoadFailed] = useState<boolean>(false);

  useEffect(() => {
    const handleAvatarUpdate = () => {
      const saved = localStorage.getItem('custom_portfolio_avatar');
      if (saved) {
        setAvatarSrc(saved);
        setImageLoadFailed(false);
      }
    };
    window.addEventListener('avatarUpdated', handleAvatarUpdate);
    return () => window.removeEventListener('avatarUpdated', handleAvatarUpdate);
  }, []);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-md overflow-y-auto print:p-0 print:bg-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          className="w-full max-w-4xl bg-white border-2 border-[#c5a059]/40 rounded-2xl shadow-2xl overflow-hidden my-6 print:border-0 print:shadow-none print:bg-white print:text-black"
        >
          {/* Top Bar for Modal Controls (Hidden in Print) */}
          <div className="p-4 bg-[#faf8f2] border-b border-[#e8dfcf] flex items-center justify-between print:hidden">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#b89047]" />
              <h3 className="text-xs font-mono font-bold text-[#0a0a0a] uppercase tracking-[0.2em]">
                Curriculum Vitae — {PROFILE_DATA.name}
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#c5a059] hover:bg-[#b89047] text-[#0a0a0a] text-xs font-bold transition-all shadow-md active:scale-95 cursor-pointer uppercase tracking-wider border border-[#b89047]"
              >
                <Printer className="w-3.5 h-3.5 text-[#0a0a0a]" />
                <span>Print / Save PDF</span>
              </button>
              <button
                onClick={onClose}
                className="p-1.5 rounded-xl bg-white hover:bg-[#f5eedf] text-[#555555] hover:text-[#0a0a0a] border border-[#e8dfcf] transition-colors cursor-pointer shadow-xs"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Printable Resume Canvas */}
          <div className="p-6 md:p-8 space-y-6 max-h-[80vh] overflow-y-auto print:max-h-none print:overflow-visible text-[#0a0a0a] print:text-black print:p-8 custom-scrollbar">
            {/* Resume Header */}
            <div className="border-b border-[#e8dfcf] print:border-zinc-300 pb-5 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#c5a059] print:border-black shadow-md flex-shrink-0 bg-[#faf8f2] flex items-center justify-center">
                    {!imageLoadFailed && avatarSrc ? (
                      <img
                        src={avatarSrc}
                        alt={PROFILE_DATA.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover rounded-full"
                        onError={() => setImageLoadFailed(true)}
                      />
                    ) : (
                      <DefaultAvatarSvg className="w-full h-full object-cover" />
                    )}
                  </div>
                  <div>
                    <h1 className="text-xl md:text-2xl font-serif font-bold tracking-wider text-[#0a0a0a] print:text-black uppercase">
                      {PROFILE_DATA.name}
                    </h1>
                    <p className="text-xs font-bold text-[#8c6b23] print:text-zinc-800 tracking-[0.2em] uppercase mt-0.5">
                      {PROFILE_DATA.title}
                    </p>
                  </div>
                </div>

                <div className="text-xs font-mono text-[#444444] print:text-zinc-700 space-y-1 sm:text-right">
                  <div className="flex sm:justify-end items-center gap-1.5">
                    <Phone className="w-3 h-3 text-[#b89047] print:text-zinc-700" />
                    <span>{PROFILE_DATA.phone}</span>
                  </div>
                  <div className="flex sm:justify-end items-center gap-1.5">
                    <Mail className="w-3 h-3 text-[#b89047] print:text-zinc-700" />
                    <span>{PROFILE_DATA.email}</span>
                  </div>
                  <div className="flex sm:justify-end items-center gap-1.5">
                    <MapPin className="w-3 h-3 text-[#b89047] print:text-zinc-700" />
                    <span>{PROFILE_DATA.location}</span>
                  </div>
                </div>
              </div>

              <p className="text-xs text-[#444444] print:text-zinc-700 leading-relaxed pt-2 font-normal">
                {PROFILE_DATA.bio} {PROFILE_DATA.summary}
              </p>
            </div>

            {/* Experience */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#8c6b23] print:text-zinc-900 border-b border-[#e8dfcf] print:border-zinc-300 pb-1">
                Professional Experience & Founding
              </h2>
              <div className="space-y-4">
                {EXPERIENCE_DATA.map((exp) => (
                  <div key={exp.id} className="space-y-1.5">
                    <div className="flex flex-wrap justify-between items-baseline text-xs">
                      <div>
                        <span className="font-serif font-bold text-[#0a0a0a] print:text-black text-sm">
                          {exp.role}
                        </span>
                        <span className="text-[#666666] print:text-zinc-600 ml-1.5">
                          — {exp.company} ({exp.companyType})
                        </span>
                      </div>
                      <span className="font-mono text-[#666666] print:text-zinc-600 text-[10px]">
                        {exp.period} | {exp.location}
                      </span>
                    </div>
                    <ul className="list-disc list-inside text-xs text-[#444444] print:text-zinc-700 space-y-1 font-normal">
                      {exp.achievements.map((ach, idx) => (
                        <li key={idx} className="leading-relaxed">
                          {ach}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Academic & Research */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#8c6b23] print:text-zinc-900 border-b border-[#e8dfcf] print:border-zinc-300 pb-1">
                Academic Background & Research
              </h2>
              <div className="space-y-3">
                {ACADEMIC_DATA.map((item) => (
                  <div key={item.id} className="space-y-1 text-xs">
                    <div className="flex flex-wrap justify-between items-baseline">
                      <span className="font-serif font-bold text-[#0a0a0a] print:text-black">
                        {item.degree}
                      </span>
                      <span className="font-mono text-[#666666] print:text-zinc-600 text-[10px]">
                        {item.period} | {item.grade}
                      </span>
                    </div>
                    <p className="text-[#666666] print:text-zinc-600 font-normal">{item.institution}</p>
                    {item.researchTopic && (
                      <p className="text-[#333333] print:text-zinc-800 italic font-normal">
                        Research: {item.researchTopic}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Key Skills */}
            <div className="space-y-2">
              <h2 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#8c6b23] print:text-zinc-900 border-b border-[#e8dfcf] print:border-zinc-300 pb-1">
                Core Technical Proficiencies
              </h2>
              <div className="grid grid-cols-2 gap-2 text-xs text-[#333333] print:text-zinc-800 font-normal">
                {SKILLS_DATA.slice(0, 8).map((s) => (
                  <div key={s.name} className="flex items-center justify-between pr-2">
                    <span>{s.name}</span>
                    <span className="font-mono text-[#8c6b23] print:text-zinc-900 font-bold text-[11px]">
                      {s.level}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
