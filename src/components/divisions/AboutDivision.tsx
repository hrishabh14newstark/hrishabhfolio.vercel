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
        <div className="p-4 md:p-5 rounded-xl bg-[#faf8f2] border border-[#e8dfcf] shadow-xs relative overflow-hidden">
          <div className="flex items-center gap-2 text-[#8c6b23] text-[10px] font-bold uppercase tracking-[0.25em] mb-2 font-mono">
            <Sparkles className="w-3.5 h-3.5 text-[#b89047]" />
            <span>{profile.title || 'AI Engineer & Tech Entrepreneur'}</span>
          </div>
          <p className="text-[#0a0a0a] text-sm md:text-base leading-relaxed mb-2 font-medium">
            {profile.bio}
          </p>
          <p className="text-[#444444] text-xs md:text-sm leading-relaxed font-normal">
            {profile.summary}
          </p>
        </div>

        {/* 4 Metric Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {profile.metrics.map((m, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -2 }}
              className="p-3.5 rounded-xl bg-white border border-[#e8dfcf] hover:border-[#c5a059] shadow-xs hover:shadow-md transition-all text-center group"
            >
              <span className="text-2xl md:text-3xl font-serif font-bold text-[#0a0a0a] group-hover:text-[#8c6b23] tracking-tight transition-colors">
                {m.value}
              </span>
              <p className="text-[10px] font-bold text-[#8c6b23] mt-1 uppercase tracking-[0.2em]">
                {m.label}
              </p>
              <p className="text-[10px] text-[#555555] mt-0.5 line-clamp-1 font-medium">
                {m.detail}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Core Pillars */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#555555]">
            <Terminal className="w-3.5 h-3.5 text-[#b89047]" />
            <span>Core Technical Pillars</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#fdfbf7] border border-[#e8dfcf] hover:border-[#c5a059]/70 shadow-xs transition-all flex items-start gap-3.5 group"
                >
                  <div className="p-2 rounded-lg bg-white border border-[#c5a059]/50 text-[#b89047] group-hover:text-[#8c6b23] shadow-xs transition-all flex-shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-xs md:text-sm font-bold text-[#0a0a0a] group-hover:text-[#8c6b23] transition-colors">
                        {pillar.title}
                      </h4>
                      <span className="text-[8px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-white text-[#8c6b23] border border-[#c5a059]/40 font-bold flex-shrink-0">
                        {pillar.tag}
                      </span>
                    </div>
                    <p className="text-xs text-[#444444] leading-relaxed font-normal">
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
