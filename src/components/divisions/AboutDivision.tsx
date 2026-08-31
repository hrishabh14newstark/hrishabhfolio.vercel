import React from 'react';
import { motion } from 'motion/react';
import { DivisionWrapper } from './DivisionWrapper';
import { Sparkles, Brain, Cpu, Rocket, Terminal, ShieldCheck } from 'lucide-react';
import { useProfile } from '../../context/ProfileContext';

export const AboutDivision: React.FC = () => {
  const { profile } = useProfile();

  const pillars = [
    {
      title: 'Autonomous Multi-Agent Swarms',
      desc: 'Architecting self-correcting agent state machines with asynchronous memory graphs and deterministic tool verification.',
      icon: Brain,
      tag: 'Agentic Workflows',
    },
    {
      title: 'Edge & Hardware Acceleration',
      desc: 'Compiling neural models with FP8/INT4 quantization and custom TensorRT / CUDA kernels for sub-10ms edge execution.',
      icon: Cpu,
      tag: 'High Throughput',
    },
    {
      title: 'Venture & Product Execution',
      desc: 'Translating breakthrough research into commercial-grade systems, rapid prototype loops, and scalable cloud pipelines.',
      icon: Rocket,
      tag: '0-to-1 Founding',
    },
    {
      title: 'Zero-Leakage Security & Privacy',
      desc: 'Designing air-gapped knowledge networks with cryptographic audit chains, verifiable citations, and guardrail enforcement.',
      icon: ShieldCheck,
      tag: 'Enterprise Safety',
    },
  ];

  return (
    <DivisionWrapper
      id="about"
      title="ABOUT"
      subtitle="Executive statement, vision & core engineering pillars"
      iconName="User"
      badgeText="FOUNDING & AI ARCHITECTURE"
    >
      <div className="space-y-6">
        {/* Main hero statement */}
        <div className="p-4 md:p-5 rounded-xl bg-[#faf8f2] dark:bg-[#141414] border border-[#e8dfcf] dark:border-[#2a261c] shadow-xs relative overflow-hidden transition-colors">
          <div className="flex items-center gap-2 text-[#8c6b23] dark:text-[#d4af37] text-[10px] font-bold uppercase tracking-[0.25em] mb-2 font-mono">
            <Sparkles className="w-3.5 h-3.5 text-[#b89047] dark:text-[#d4af37]" />
            <span>{profile.title || 'AI Engineer & Tech Entrepreneur'}</span>
          </div>
          <p className="text-[#0a0a0a] dark:text-[#ffffff] text-sm md:text-base leading-relaxed mb-2 font-medium">
            {profile.bio}
          </p>
          <p className="text-[#444444] dark:text-[#a0a0a0] text-xs md:text-sm leading-relaxed font-normal">
            {profile.summary}
          </p>
        </div>

        {/* 4 Metric Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {profile.metrics.map((m, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -2 }}
              className="p-3.5 rounded-xl bg-white dark:bg-[#141414] border border-[#e8dfcf] dark:border-[#2a261c] hover:border-[#c5a059] dark:hover:border-[#d4af37] shadow-xs hover:shadow-md transition-all text-center group"
            >
              <span className="text-2xl md:text-3xl font-serif font-bold text-[#0a0a0a] dark:text-[#f5f5f5] group-hover:text-[#8c6b23] dark:group-hover:text-[#d4af37] tracking-tight transition-colors">
                {m.value}
              </span>
              <p className="text-[10px] font-bold text-[#8c6b23] dark:text-[#d4af37] mt-1 uppercase tracking-[0.2em]">
                {m.label}
              </p>
              <p className="text-[10px] text-[#555555] dark:text-[#999999] mt-0.5 line-clamp-1 font-medium">
                {m.detail}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Core Pillars */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#555555] dark:text-[#a0a0a0]">
            <Terminal className="w-3.5 h-3.5 text-[#b89047] dark:text-[#d4af37]" />
            <span>Core Technical Pillars</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#fdfbf7] dark:bg-[#141414] border border-[#e8dfcf] dark:border-[#2a261c] hover:border-[#c5a059]/70 dark:hover:border-[#d4af37]/70 shadow-xs transition-all flex items-start gap-3.5 group"
                >
                  <div className="p-2 rounded-lg bg-white dark:bg-[#1e1e1e] border border-[#c5a059]/50 dark:border-[#d4af37]/50 text-[#b89047] dark:text-[#d4af37] group-hover:text-[#8c6b23] dark:group-hover:text-[#e5c158] shadow-xs transition-all flex-shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-xs md:text-sm font-bold text-[#0a0a0a] dark:text-[#ffffff] group-hover:text-[#8c6b23] dark:group-hover:text-[#d4af37] transition-colors">
                        {pillar.title}
                      </h4>
                      <span className="text-[8px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-white dark:bg-[#1e1e1e] text-[#8c6b23] dark:text-[#d4af37] border border-[#c5a059]/40 dark:border-[#d4af37]/40 font-bold flex-shrink-0">
                        {pillar.tag}
                      </span>
                    </div>
                    <p className="text-xs text-[#444444] dark:text-[#a0a0a0] leading-relaxed font-normal">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </DivisionWrapper>
  );
};
